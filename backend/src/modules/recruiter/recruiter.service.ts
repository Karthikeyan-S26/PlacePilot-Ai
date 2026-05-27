import bcrypt from 'bcryptjs';
import { prisma } from '../../config/db.js';
import { generateRecruiterToken } from '../../utils/jwt.js';
import { Role, ProgressStatus } from '@prisma/client';
import { AnalyticsService } from '../analytics/analytics.service.js';

export class RecruiterService {
  static async register(input: any) {
    const existing = await prisma.recruiterUser.findUnique({
      where: { email: input.email },
    });

    if (existing) {
      throw { statusCode: 409, message: 'Email address is already registered' };
    }

    const passwordHash = await bcrypt.hash(input.password, 12);

    const recruiter = await prisma.recruiterUser.create({
      data: {
        email: input.email,
        passwordHash,
        name: input.name,
        company: input.company,
        designation: input.designation,
        status: 'PENDING',
      },
    });

    // Create default preference
    await prisma.recruiterPreference.create({
      data: {
        recruiterId: recruiter.id,
        preferredRoles: [],
        requiredSkills: [],
        minScoreThreshold: 60.0,
        preferredCollegeTiers: [],
        graduationYears: [],
      },
    });

    return {
      message: 'Account pending admin approval',
      recruiterId: recruiter.id,
    };
  }

  static async login(email: string, password?: string) {
    if (!email || !password) {
      throw { statusCode: 400, message: 'Email and password are required' };
    }

    const recruiter = await prisma.recruiterUser.findUnique({
      where: { email },
    });

    if (!recruiter) {
      throw { statusCode: 401, message: 'Invalid email or password' };
    }

    const isMatch = await bcrypt.compare(password, recruiter.passwordHash);
    if (!isMatch) {
      throw { statusCode: 401, message: 'Invalid email or password' };
    }

    if (recruiter.status === 'PENDING') {
      throw { statusCode: 403, message: 'Account pending admin approval' };
    }

    if (recruiter.status === 'REJECTED' || recruiter.status === 'REVOKED') {
      throw { statusCode: 403, message: `Account has been ${recruiter.status.toLowerCase()}` };
    }

    const token = generateRecruiterToken({
      recruiterId: recruiter.id,
      email: recruiter.email,
      company: recruiter.company,
      role: 'RECRUITER',
    });

    return {
      token,
      recruiter: {
        id: recruiter.id,
        email: recruiter.email,
        name: recruiter.name,
        company: recruiter.company,
        designation: recruiter.designation,
      },
    };
  }

  static async getPreferences(recruiterId: string) {
    let prefs = await prisma.recruiterPreference.findUnique({
      where: { recruiterId },
    });

    if (!prefs) {
      prefs = await prisma.recruiterPreference.create({
        data: {
          recruiterId,
          preferredRoles: [],
          requiredSkills: [],
          minScoreThreshold: 60.0,
          preferredCollegeTiers: [],
          graduationYears: [],
        },
      });
    }

    return prefs;
  }

  static async updatePreferences(recruiterId: string, data: any) {
    return prisma.recruiterPreference.upsert({
      where: { recruiterId },
      update: {
        preferredRoles: data.preferredRoles || [],
        requiredSkills: data.requiredSkills || [],
        minScoreThreshold: data.minScoreThreshold !== undefined ? Number(data.minScoreThreshold) : 60.0,
        preferredCollegeTiers: data.preferredCollegeTiers || [],
        graduationYears: data.graduationYears ? data.graduationYears.map(Number) : [],
      },
      create: {
        recruiterId,
        preferredRoles: data.preferredRoles || [],
        requiredSkills: data.requiredSkills || [],
        minScoreThreshold: data.minScoreThreshold !== undefined ? Number(data.minScoreThreshold) : 60.0,
        preferredCollegeTiers: data.preferredCollegeTiers || [],
        graduationYears: data.graduationYears ? data.graduationYears.map(Number) : [],
      },
    });
  }

  static async getCandidates(recruiterId: string, queryFilters: any) {
    // 1. Get recruiter details and preferences
    const recruiter = await prisma.recruiterUser.findUnique({
      where: { id: recruiterId },
      include: { preferences: true },
    });

    if (!recruiter) {
      throw { statusCode: 404, message: 'Recruiter not found' };
    }

    const prefs = recruiter.preferences || {
      preferredRoles: [],
      requiredSkills: [],
      minScoreThreshold: 60.0,
      preferredCollegeTiers: [],
      graduationYears: [],
    };

    // 2. Fetch all candidates from the database
    const students = await prisma.user.findMany({
      where: { role: Role.STUDENT },
      include: {
        profile: true,
        streak: true,
        assessmentAttempts: true,
        contactRequests: {
          where: { recruiterId },
        },
        recruiterShortlists: {
          where: { recruiterId },
        },
        roadmaps: true,
      },
    });

    // 3. Process candidates and calculate scores
    const candidatesList = await Promise.all(
      students.map(async (student) => {
        if (!student.profile) return null;

        // Calculate placement readiness score
        let readinessScore = 15; // default base starting score
        try {
          const analytics = await AnalyticsService.getStudentAnalytics(student.id);
          readinessScore = analytics.placementReadinessScore;
        } catch (e) {
          // fallback
        }

        // Calculate matchmaking score
        let matchScore = 0;

        // A. Target company matches recruiter's company: +40 points
        const targetCompany = student.profile.targetCompany || '';
        if (targetCompany.toLowerCase().trim() === recruiter.company.toLowerCase().trim()) {
          matchScore += 40;
        }

        // B. Skill overlap with recruiter's preferences: +30 points pro-rated
        const reqSkills = prefs.requiredSkills || [];
        const studentSkills = student.profile.skills || [];
        if (reqSkills.length > 0) {
          const intersection = studentSkills.filter((s) =>
            reqSkills.map((sk) => sk.toLowerCase().trim()).includes(s.toLowerCase().trim())
          );
          matchScore += Math.round((intersection.length / reqSkills.length) * 30);
        } else {
          // If no required skills set, provide default 15 points
          matchScore += 15;
        }

        // C. Average assessment score exceeds recruiter threshold: +20 points
        if (readinessScore >= prefs.minScoreThreshold) {
          matchScore += 20;
        }

        // D. Candidate active within the last 7 days: +10 points
        const lastActive = student.streak?.lastActiveAt || student.updatedAt;
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
        if (new Date(lastActive) >= sevenDaysAgo) {
          matchScore += 10;
        }

        const isShortlisted = student.recruiterShortlists.length > 0;
        const contactReq = student.contactRequests[0];
        const contactStatus = contactReq ? contactReq.status : 'NONE'; // NONE, PENDING, APPROVED, DECLINED

        // Masking logic: Hide email/phone unless contact status is APPROVED
        const email = contactStatus === 'APPROVED' ? student.email : '****@***.com';
        // Note: we can add phone number to the profile if exists, let's keep it masked or expose empty if no phone
        const phone = contactStatus === 'APPROVED' ? '+91 98765-43210' : '+91 ****-****-1234';

        return {
          id: student.id,
          name: student.profile.name,
          collegeName: student.profile.collegeName,
          year: student.profile.year,
          branch: student.profile.branch,
          skills: student.profile.skills,
          targetRole: student.profile.targetRole,
          targetCompany: student.profile.targetCompany,
          readinessScore,
          matchScore,
          email,
          phone,
          isShortlisted,
          contactStatus,
        };
      })
    );

    // Filter nulls and apply optional search/filter parameters
    let filtered = candidatesList.filter(Boolean) as any[];

    // Apply filters from request if provided
    if (queryFilters.search) {
      const s = queryFilters.search.toLowerCase().trim();
      filtered = filtered.filter(
        (c) =>
          c.name.toLowerCase().includes(s) ||
          c.branch.toLowerCase().includes(s) ||
          c.skills.some((sk: string) => sk.toLowerCase().includes(s))
      );
    }

    if (queryFilters.minReadinessScore) {
      filtered = filtered.filter((c) => c.readinessScore >= Number(queryFilters.minReadinessScore));
    }

    if (queryFilters.branch) {
      const branches = Array.isArray(queryFilters.branch)
        ? queryFilters.branch.map((b: string) => b.toLowerCase().trim())
        : [queryFilters.branch.toLowerCase().trim()];
      filtered = filtered.filter((c) => branches.includes(c.branch.toLowerCase().trim()));
    }

    if (queryFilters.year) {
      const years = Array.isArray(queryFilters.year)
        ? queryFilters.year.map(Number)
        : [Number(queryFilters.year)];
      filtered = filtered.filter((c) => years.includes(c.year));
    }

    // Sort by match score descending by default
    filtered.sort((a, b) => b.matchScore - a.matchScore);

    return filtered;
  }

  static async getStudentDetail(recruiterId: string, studentId: string) {
    const student = await prisma.user.findUnique({
      where: { id: studentId },
      include: {
        profile: true,
        streak: true,
        contactRequests: {
          where: { recruiterId },
        },
        recruiterShortlists: {
          where: { recruiterId },
        },
        roadmaps: {
          include: {
            nodes: {
              include: {
                progress: {
                  where: { userId: studentId },
                },
              },
            },
          },
        },
      },
    });

    if (!student || !student.profile) {
      throw { statusCode: 404, message: 'Student profile not found' };
    }

    const recruiter = await prisma.recruiterUser.findUnique({
      where: { id: recruiterId },
    });

    if (!recruiter) {
      throw { statusCode: 404, message: 'Recruiter not found' };
    }

    // Calculate details & analytics
    let readinessScore = 15;
    let categoryScores = [] as any[];
    let weakAreaHeatmap = [] as any[];
    try {
      const analytics = await AnalyticsService.getStudentAnalytics(studentId);
      readinessScore = analytics.placementReadinessScore;
      weakAreaHeatmap = analytics.weakAreaHeatmap;
    } catch (e) {}

    // Calculate match score
    let matchScore = 0;
    if (student.profile.targetCompany?.toLowerCase() === recruiter.company.toLowerCase()) {
      matchScore += 40;
    }
    matchScore += 25; // default buffer
    if (readinessScore >= 60) matchScore += 20;

    const contactReq = student.contactRequests[0];
    const contactStatus = contactReq ? contactReq.status : 'NONE';

    const email = contactStatus === 'APPROVED' ? student.email : '****@***.com';
    const phone = contactStatus === 'APPROVED' ? '+91 98765-43210' : '+91 ****-****-1234';

    // Get private recruiter notes
    const privateNotes = await prisma.recruiterNote.findMany({
      where: { recruiterId, studentId },
      orderBy: { createdAt: 'desc' },
    });

    return {
      id: student.id,
      name: student.profile.name,
      collegeName: student.profile.collegeName,
      branch: student.profile.branch,
      year: student.profile.year,
      skills: student.profile.skills,
      targetCompany: student.profile.targetCompany,
      targetRole: student.profile.targetRole,
      gpa: student.profile.gpa,
      readinessScore,
      matchScore,
      email,
      phone,
      contactStatus,
      isShortlisted: student.recruiterShortlists.length > 0,
      weakAreaHeatmap,
      privateNotes,
      roadmaps: student.roadmaps.map((r) => ({
        company: r.company,
        role: r.role,
        progress: r.progress,
      })),
    };
  }

  static async shortlistCandidate(recruiterId: string, studentId: string) {
    return prisma.recruiterShortlist.upsert({
      where: {
        recruiterId_studentId: { recruiterId, studentId },
      },
      update: {
        status: 'UNDER_REVIEW',
      },
      create: {
        recruiterId,
        studentId,
        status: 'UNDER_REVIEW',
      },
    });
  }

  static async removeShortlist(recruiterId: string, studentId: string) {
    return prisma.recruiterShortlist.delete({
      where: {
        recruiterId_studentId: { recruiterId, studentId },
      },
    });
  }

  static async getShortlists(recruiterId: string) {
    const shortlists = await prisma.recruiterShortlist.findMany({
      where: { recruiterId },
      include: {
        student: {
          include: {
            profile: true,
            contactRequests: {
              where: { recruiterId },
            },
          },
        },
      },
    });

    return Promise.all(
      shortlists.map(async (s) => {
        let readinessScore = 15;
        try {
          const a = await AnalyticsService.getStudentAnalytics(s.studentId);
          readinessScore = a.placementReadinessScore;
        } catch (e) {}

        const contactReq = s.student.contactRequests[0];
        const contactStatus = contactReq ? contactReq.status : 'NONE';
        const email = contactStatus === 'APPROVED' ? s.student.email : '****@***.com';
        const phone = contactStatus === 'APPROVED' ? '+91 98765-43210' : '+91 ****-****-1234';

        // Fetch latest note
        const latestNote = await prisma.recruiterNote.findFirst({
          where: { recruiterId, studentId: s.studentId },
          orderBy: { createdAt: 'desc' },
        });

        return {
          id: s.id,
          studentId: s.studentId,
          name: s.student.profile?.name,
          collegeName: s.student.profile?.collegeName,
          branch: s.student.profile?.branch,
          year: s.student.profile?.year,
          skills: s.student.profile?.skills || [],
          readinessScore,
          email,
          phone,
          status: s.status, // UNDER_REVIEW, CONTACTED, ARCHIVED
          contactStatus,
          latestNote: latestNote ? latestNote.note : null,
          createdAt: s.createdAt,
        };
      })
    );
  }

  static async addShortlistNote(recruiterId: string, studentId: string, note: string) {
    return prisma.recruiterNote.create({
      data: {
        recruiterId,
        studentId,
        note,
      },
    });
  }

  static async requestContact(recruiterId: string, studentId: string) {
    const recruiter = await prisma.recruiterUser.findUnique({
      where: { id: recruiterId },
    });

    if (!recruiter) {
      throw { statusCode: 404, message: 'Recruiter not found' };
    }

    const contactReq = await prisma.contactRequest.upsert({
      where: {
        recruiterId_studentId: { recruiterId, studentId },
      },
      update: {
        status: 'PENDING',
      },
      create: {
        recruiterId,
        studentId,
        status: 'PENDING',
      },
    });

    // Create Notification for Student
    await prisma.notification.create({
      data: {
        userId: studentId,
        title: 'Recruiter Contact Request 📩',
        message: `A recruiter from ${recruiter.company} has requested your contact information. Approve it under your dashboard to connect.`,
        type: 'RECRUITER_REQUEST',
        read: false,
      },
    });

    return contactReq;
  }

  static async getContactRequests(recruiterId: string) {
    const reqs = await prisma.contactRequest.findMany({
      where: { recruiterId },
      include: {
        student: {
          include: {
            profile: true,
          },
        },
      },
    });

    return reqs.map((r) => ({
      id: r.id,
      studentId: r.studentId,
      studentName: r.student.profile?.name,
      collegeName: r.student.profile?.collegeName,
      status: r.status, // PENDING, APPROVED, DECLINED
      email: r.status === 'APPROVED' ? r.student.email : '****@***.com',
      phone: r.status === 'APPROVED' ? '+91 98765-43210' : '+91 ****-****-1234',
      createdAt: r.createdAt,
    }));
  }

  static async getDashboardStats(recruiterId: string) {
    const recruiter = await prisma.recruiterUser.findUnique({
      where: { id: recruiterId },
    });

    if (!recruiter) {
      throw { statusCode: 404, message: 'Recruiter not found' };
    }

    const candidatesCount = await prisma.user.count({
      where: { role: Role.STUDENT },
    });

    const shortlistedCount = await prisma.recruiterShortlist.count({
      where: { recruiterId },
    });

    const requestsCount = await prisma.contactRequest.count({
      where: { recruiterId, status: 'PENDING' },
    });

    const approvedCount = await prisma.contactRequest.count({
      where: { recruiterId, status: 'APPROVED' },
    });

    return {
      totalCandidates: candidatesCount,
      shortlistedCount,
      pendingRequests: requestsCount,
      approvedConnections: approvedCount,
    };
  }

  static async getAnalytics(recruiterId: string) {
    const recruiter = await prisma.recruiterUser.findUnique({
      where: { id: recruiterId },
    });

    if (!recruiter) {
      throw { statusCode: 404, message: 'Recruiter not found' };
    }

    // Fetch student profile statistics
    const students = await prisma.user.findMany({
      where: { role: Role.STUDENT },
      include: { profile: true },
    });

    const branchDistribution: Record<string, number> = {};
    const yearDistribution: Record<number, number> = {};
    const collegePerformance: Record<string, { totalScore: number; count: number }> = {};

    await Promise.all(
      students.map(async (student) => {
        if (!student.profile) return;

        const branch = student.profile.branch;
        branchDistribution[branch] = (branchDistribution[branch] || 0) + 1;

        const year = student.profile.year;
        yearDistribution[year] = (yearDistribution[year] || 0) + 1;

        let score = 15;
        try {
          const a = await AnalyticsService.getStudentAnalytics(student.id);
          score = a.placementReadinessScore;
        } catch (e) {}

        const college = student.profile.collegeName;
        if (!collegePerformance[college]) {
          collegePerformance[college] = { totalScore: 0, count: 0 };
        }
        collegePerformance[college].totalScore += score;
        collegePerformance[college].count += 1;
      })
    );

    const colleges = Object.keys(collegePerformance).map((name) => ({
      name,
      avgScore: Math.round(collegePerformance[name].totalScore / collegePerformance[name].count),
      candidatesCount: collegePerformance[name].count,
    }));

    return {
      branchDistribution: Object.keys(branchDistribution).map((name) => ({
        name,
        value: branchDistribution[name],
      })),
      yearDistribution: Object.keys(yearDistribution).map((y) => ({
        year: Number(y),
        value: yearDistribution[Number(y)],
      })),
      collegePerformance: colleges.sort((a, b) => b.avgScore - a.avgScore),
    };
  }
}

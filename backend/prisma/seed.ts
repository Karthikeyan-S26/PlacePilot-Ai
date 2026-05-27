import { PrismaClient, Role, Difficulty, NodeCategory, AdminRole, ProgressStatus } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...');

  // 1. Clean existing records to avoid conflicts
  console.log('🧹 Cleaning existing database records...');
  await prisma.notification.deleteMany();
  await prisma.adminNote.deleteMany();
  await prisma.studentStatus.deleteMany();
  await prisma.adminUser.deleteMany();
  await prisma.assessmentAttempt.deleteMany();
  await prisma.assessment.deleteMany();
  await prisma.studentNodeProgress.deleteMany();
  await prisma.roadmapNode.deleteMany();
  await prisma.roadmap.deleteMany();
  await prisma.streakHistory.deleteMany();
  await prisma.streak.deleteMany();
  await prisma.xPHistory.deleteMany();
  await prisma.profile.deleteMany();
  await prisma.user.deleteMany();
  await prisma.college.deleteMany();

  // 2. Seed Colleges
  console.log('🏫 Seeding colleges...');
  const college = await prisma.college.create({
    data: {
      name: 'PlacePilot Institute of Technology',
      code: 'PPIT-101',
      domain: 'placepilot.ai',
    },
  });

  // 3. Seed Admin Users (Placement Officers)
  console.log('👮 Seeding admin users...');
  const adminPasswordHash = await bcrypt.hash('Admin@1234', 10);
  const adminHead = await prisma.adminUser.create({
    data: {
      email: 'head@placepilot.ai',
      passwordHash: adminPasswordHash,
      name: 'Dr. Karthik M.',
      college: college.name,
      role: AdminRole.PLACEMENT_HEAD,
    },
  });

  const adminOfficer = await prisma.adminUser.create({
    data: {
      email: 'officer@placepilot.ai',
      passwordHash: adminPasswordHash,
      name: 'Prof. Priya Sharma',
      college: college.name,
      role: AdminRole.PLACEMENT_OFFICER,
    },
  });

  // 4. Seed Demo Student
  console.log('👨‍🎓 Seeding demo student...');
  const studentPasswordHash = await bcrypt.hash('Demo@1234', 10);
  const demoStudent = await prisma.user.create({
    data: {
      email: 'demo@placepilot.ai',
      passwordHash: studentPasswordHash,
      role: Role.STUDENT,
    },
  });

  await prisma.profile.create({
    data: {
      userId: demoStudent.id,
      name: 'Arjun S. Nair',
      collegeName: college.name,
      year: 4,
      branch: 'Computer Science & Engineering',
      targetRole: 'Software Engineer',
      targetCompany: 'TCS',
      skills: ['React', 'Node.js', 'Python', 'SQL', 'Data Structures'],
      gpa: 8.4,
    },
  });

  await prisma.streak.create({
    data: {
      userId: demoStudent.id,
      currentCount: 5,
      longestStreak: 14,
      freezesRemaining: 2,
      lastActiveAt: new Date(),
    },
  });

  // Seed XP History
  await prisma.xPHistory.createMany({
    data: [
      { userId: demoStudent.id, amount: 150, activityType: 'MOCK_TEST', timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000) },
      { userId: demoStudent.id, amount: 50, activityType: 'DAILY_CHECKIN', timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) },
      { userId: demoStudent.id, amount: 100, activityType: 'DAILY_CHECKIN', timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000) },
    ],
  });

  // 5. Seed Roadmaps and Assessment Questions for 5 Companies
  const companies = [
    { name: 'TCS', role: 'Software Engineer', branch: 'CSE' },
    { name: 'Infosys', role: 'Systems Engineer', branch: 'ECE' },
    { name: 'Zoho', role: 'Software Developer', branch: 'IT' },
    { name: 'Amazon', role: 'Software Development Engineer', branch: 'CSE' },
    { name: 'Google', role: 'Software Engineer', branch: 'CSE' },
  ];

  console.log('🗺️ Seeding roadmaps, nodes, and assessments...');

  for (const comp of companies) {
    const isTarget = comp.name === 'TCS';
    
    // Create Roadmap
    const roadmap = await prisma.roadmap.create({
      data: {
        userId: demoStudent.id,
        company: comp.name,
        role: comp.role,
        progress: isTarget ? 20.0 : 0.0, // Completed first node for target company
      },
    });

    // Create 5 Nodes per Company
    const nodeTemplates = [
      {
        title: 'Basic Data Structures & Big-O',
        category: NodeCategory.DSA,
        difficulty: Difficulty.BEGINNER,
        description: `Core data structures required for ${comp.name} recruitment. Covers Arrays, Strings, and Time Complexity.`,
      },
      {
        title: 'Relational Databases & SQL Queries',
        category: NodeCategory.DBMS,
        difficulty: Difficulty.BEGINNER,
        description: `Focuses on writing SQL queries, understanding schemas, Joins, and Indexing.`,
      },
      {
        title: 'Object-Oriented Programming (OOP) Principles',
        category: NodeCategory.OOP,
        difficulty: Difficulty.INTERMEDIATE,
        description: `Deep dive into classes, inheritance, polymorphism, and modular structure design.`,
      },
      {
        title: 'Operating Systems & Threading',
        category: NodeCategory.OS,
        difficulty: Difficulty.INTERMEDIATE,
        description: `Basics of processes, threads, virtual memory, and deadlocks in ${comp.name} interviews.`,
      },
      {
        title: 'System Design & Scalability',
        category: NodeCategory.WEB,
        difficulty: Difficulty.ADVANCED,
        description: `Designing reliable, scalable, and secure system architectures.`,
      },
    ];

    for (let i = 0; i < nodeTemplates.length; i++) {
      const template = nodeTemplates[i];
      const isFirst = i === 0;
      
      const node = await prisma.roadmapNode.create({
        data: {
          roadmapId: roadmap.id,
          title: template.title,
          category: template.category,
          difficulty: template.difficulty,
          description: template.description,
          orderIndex: i + 1,
          isLocked: isTarget ? (isFirst ? false : i === 1 ? false : true) : !isFirst,
        },
      });

      // Create Node Progress records for demo student
      let progressStatus = ProgressStatus.LOCKED;
      let nodeScore: number | null = null;

      if (isTarget) {
        if (i === 0) {
          progressStatus = ProgressStatus.COMPLETED;
          nodeScore = 80.0;
        } else if (i === 1) {
          progressStatus = ProgressStatus.IN_PROGRESS;
        }
      } else {
        if (isFirst) {
          progressStatus = ProgressStatus.IN_PROGRESS;
        }
      }

      await prisma.studentNodeProgress.create({
        data: {
          userId: demoStudent.id,
          nodeId: node.id,
          status: progressStatus,
          score: nodeScore,
        },
      });

      // Generate 4 unique questions for this node (4 questions * 5 nodes = 20 questions per company)
      const questions = [
        {
          id: 'q1',
          question: `In standard preparation for ${comp.name}, what is the time complexity of searching a value in an unsorted array of size N?`,
          options: ['O(1)', 'O(log N)', 'O(N)', 'O(N^2)'],
          correctAnswer: 'O(N)',
        },
        {
          id: 'q2',
          question: `Which database key uniquely identifies a record in a relational database system like those used at ${comp.name}?`,
          options: ['Foreign Key', 'Primary Key', 'Candidate Key', 'Super Key'],
          correctAnswer: 'Primary Key',
        },
        {
          id: 'q3',
          question: `What OOP concept is highlighted when a subclass provides a specific implementation of a method that is already defined in its parent class?`,
          options: ['Method Overloading', 'Method Overriding', 'Encapsulation', 'Abstraction'],
          correctAnswer: 'Method Overriding',
        },
        {
          id: 'q4',
          question: `Under heavy memory usage, what OS technique utilizes disk space as an extension of main process memory?`,
          options: ['Caching', 'Virtual Memory', 'Segmentation', 'Paging'],
          correctAnswer: 'Virtual Memory',
        },
      ];

      const assessment = await prisma.assessment.create({
        data: {
          nodeId: node.id,
          title: `${template.title} Assessment`,
          duration: 15,
          totalMarks: 100,
          passMark: 60,
          questions: questions,
        },
      });

      // Create an Assessment Attempt if completed
      if (isTarget && i === 0) {
        const attempt = await prisma.assessmentAttempt.create({
          data: {
            userId: demoStudent.id,
            assessmentId: assessment.id,
            score: 80.0,
            credibilityScore: 95.0,
            passed: true,
            answersSubmitted: [
              { questionId: 'q1', selectedOption: 'O(N)' },
              { questionId: 'q2', selectedOption: 'Primary Key' },
              { questionId: 'q3', selectedOption: 'Method Overriding' },
              { questionId: 'q4', selectedOption: 'Virtual Memory' },
            ],
            createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
          },
        });

        // Add a mock proctoring flag
        await prisma.proctoringFlag.create({
          data: {
            attemptId: attempt.id,
            type: 'TAB_SWITCH',
            timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 + 5000),
            metadata: { count: 1, durationMs: 2500 },
          },
        });
      }
    }
  }

  // 6. Seed student statuses & admin logs
  console.log('🏷️ Seeding admin tracking elements...');
  await prisma.studentStatus.create({
    data: {
      studentId: demoStudent.id,
      status: 'ACTIVE',
      updatedBy: adminHead.name,
      updatedAt: new Date(),
    },
  });

  await prisma.adminNote.create({
    data: {
      adminId: adminHead.id,
      studentId: demoStudent.id,
      note: 'Arjun is doing great with TCS prep. Score is high. Recommend mock interviews.',
      createdAt: new Date(),
    },
  });

  // Seed 3 more students to make lists look professional
  console.log('📈 Seeding additional mock students for dashboard lists...');
  const additionalStudents = [
    { email: 'priya.r@placepilot.ai', name: 'Priya R.', company: 'Zoho', status: 'ACTIVE', score: 72 },
    { email: 'karthik.m@placepilot.ai', name: 'Karthik M.', company: 'Infosys', status: 'AT_RISK', score: 38 },
    { email: 'sneha.g@placepilot.ai', name: 'Sneha G.', company: 'Google', status: 'ACTIVE', score: 88 },
  ];

  for (const stud of additionalStudents) {
    const user = await prisma.user.create({
      data: {
        email: stud.email,
        passwordHash: studentPasswordHash,
        role: Role.STUDENT,
      },
    });

    await prisma.profile.create({
      data: {
        userId: user.id,
        name: stud.name,
        collegeName: college.name,
        year: 4,
        branch: 'Computer Science & Engineering',
        targetRole: 'Software Engineer',
        targetCompany: stud.company,
        skills: ['Python', 'Django', 'React'],
        gpa: stud.score / 10,
      },
    });

    await prisma.studentStatus.create({
      data: {
        studentId: user.id,
        status: stud.status,
        updatedBy: adminOfficer.name,
        updatedAt: new Date(),
      },
    });

    // Create a mock Roadmap
    const rmap = await prisma.roadmap.create({
      data: {
        userId: user.id,
        company: stud.company,
        role: 'Software Developer',
        progress: stud.score > 50 ? 40.0 : 0.0,
      },
    });

    // Create single Node
    const n = await prisma.roadmapNode.create({
      data: {
        roadmapId: rmap.id,
        title: 'Introduction & Algorithms',
        category: NodeCategory.DSA,
        difficulty: Difficulty.BEGINNER,
        description: 'Core concepts.',
        orderIndex: 1,
        isLocked: false,
      },
    });

    await prisma.studentNodeProgress.create({
      data: {
        userId: user.id,
        nodeId: n.id,
        status: stud.score > 50 ? ProgressStatus.COMPLETED : ProgressStatus.IN_PROGRESS,
        score: stud.score,
      },
    });

    // Seed Assessment
    const ass = await prisma.assessment.create({
      data: {
        nodeId: n.id,
        title: 'Basics Assessment',
        duration: 10,
        questions: [],
      },
    });

    if (stud.score > 50) {
      await prisma.assessmentAttempt.create({
        data: {
          userId: user.id,
          assessmentId: ass.id,
          score: stud.score,
          passed: true,
          answersSubmitted: [],
        },
      });
    }
  }

  // 7. Seed sample notification (Nudges)
  console.log('🔔 Seeding nudges...');
  await prisma.notification.create({
    data: {
      userId: demoStudent.id,
      title: '⚠️ Attention: Complete OS Preparation',
      message: 'Placement cell has noticed your OS progress is empty. Please complete it soon!',
      type: 'NUDGE',
      read: false,
    },
  });

  console.log('✅ Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

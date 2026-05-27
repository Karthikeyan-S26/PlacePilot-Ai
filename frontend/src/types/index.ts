export type Role = 'STUDENT' | 'ADMIN' | 'RECRUITER';
export type Difficulty = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
export type ProgressStatus = 'LOCKED' | 'IN_PROGRESS' | 'COMPLETED';
export type NodeCategory =
  | 'DSA'
  | 'DBMS'
  | 'OS'
  | 'CN'
  | 'OOP'
  | 'QUANT'
  | 'LOGICAL'
  | 'VERBAL'
  | 'WEB'
  | 'DATA'
  | 'CLOUD'
  | 'DEVOPS';

export interface User {
  id: string;
  email: string;
  role: Role;
  createdAt: string;
  profile?: Profile;
  streak?: Streak;
}

export interface Profile {
  id: string;
  userId: string;
  name: string;
  collegeName: string;
  year: number;
  branch: string;
  targetRole: string | null;
  targetCompany: string | null;
  skills: string[];
  gpa: number | null;
}

export interface College {
  id: string;
  name: string;
  code: string;
  domain: string | null;
}

export interface Roadmap {
  id: string;
  userId: string;
  company: string;
  role: string;
  progress: number;
  createdAt: string;
  updatedAt: string;
  nodes?: RoadmapNode[];
}

export interface RoadmapNode {
  id: string;
  roadmapId: string;
  title: string;
  category: NodeCategory;
  difficulty: Difficulty;
  description: string;
  orderIndex: number;
  isLocked: boolean;
  createdAt: string;
  progress?: StudentNodeProgress[];
}

export interface StudentNodeProgress {
  id: string;
  userId: string;
  nodeId: string;
  status: ProgressStatus;
  score: number | null;
  updatedAt: string;
}

export interface Assessment {
  id: string;
  nodeId: string;
  title: string;
  duration: number; // minutes
  totalMarks: number;
  passMark: number;
  questions: Question[];
}

export interface Question {
  id: string;
  question: string;
  options: string[];
}

export interface AssessmentAttempt {
  id: string;
  userId: string;
  assessmentId: string;
  score: number;
  credibilityScore: number;
  passed: boolean;
  answersSubmitted: any;
  createdAt: string;
  flags?: ProctoringFlag[];
}

export interface ProctoringFlag {
  id: string;
  attemptId: string;
  type: string; // TAB_SWITCH, MULTI_FACE, NO_FACE, COPY_PASTE
  timestamp: string;
  metadata?: any;
}

export interface Streak {
  id: string;
  userId: string;
  currentCount: number;
  longestStreak: number;
  freezesRemaining: number;
  lastActiveAt: string;
}

export interface StreakHistory {
  id: string;
  userId: string;
  date: string;
}

export interface XPHistory {
  id: string;
  userId: string;
  amount: number;
  activityType: string;
  timestamp: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  iconUrl: string;
}

export interface UserBadge {
  id: string;
  userId: string;
  badgeId: string;
  awardedAt: string;
  badge?: Badge;
}

export interface Resume {
  id: string;
  userId: string;
  fileUrl: string;
  atsScore: number;
  rawText: string;
  feedback: any;
  createdAt: string;
  keywordGaps?: ResumeKeywordGap[];
}

export interface ResumeKeywordGap {
  id: string;
  resumeId: string;
  keyword: string;
}

// Custom responses and metrics
export interface HeatmapData {
  category: NodeCategory;
  averageScore: number | null;
  status: 'UNATTEMPTED' | 'STRONG' | 'AVERAGE' | 'WEAK';
}

export interface CompanyEligibilityPrediction {
  company: string;
  role: string;
  completionPercentage: number;
  selectionProbability: number;
  isEligible: boolean;
}

export interface RecentActivityFeedItem {
  type: 'ASSESSMENT' | 'XP_GAIN';
  title: string;
  score?: number;
  passed?: boolean;
  amount?: number;
  timestamp: string;
}

export interface StudentAnalytics {
  placementReadinessScore: number;
  xpTotal: number;
  weakAreaHeatmap: HeatmapData[];
  companiesReady: CompanyEligibilityPrediction[];
  streakData: {
    currentStreak: number;
    longestStreak: number;
    freezesRemaining: number;
    lastActiveAt: string;
  } | null;
  recentActivity: RecentActivityFeedItem[];
}

export interface ApiResponse<T = any> {
  success: boolean;
  data: T | null;
  message: string;
  error?: string;
}

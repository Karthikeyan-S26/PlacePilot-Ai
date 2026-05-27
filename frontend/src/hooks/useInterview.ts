// src/hooks/useInterview.ts
"use client";

import { useState, useEffect, useRef } from "react";
import { api, extractErrorMessage } from "../lib/api";
import { useAppStore, AppState } from "../lib/store";
import { toast } from "react-hot-toast";

export type InterviewState = "SETUP" | "ACTIVE" | "RESULTS" | "HISTORY";
export type RoundType = "TECHNICAL" | "HR" | "FULL";
export type InterviewMode = "TEXT" | "VOICE";

export interface EvaluationItem {
  relevanceScore: number;
  clarityScore: number;
  accuracyScore: number;
  whatYouDidWell: string[];
  whatToImprove: string[];
  modelAnswerHint: string;
}

export interface QAPair {
  question: string;
  answer: string;
  category: string;
  evaluation: EvaluationItem;
}

export interface InterviewResultsData {
  overallScore: number;
  gradeLabel: string;
  hireProbability: number;
  techScore: number;
  commScore: number;
  problemSolvingScore: number;
  culturalFitScore: number;
  qaBreakdown: QAPair[];
  improvements: string[];
  company: string;
  round: string;
  durationText: string;
  analyzedAt: string;
}

export interface InterviewHistoryItem {
  id: string;
  date: string;
  company: string;
  role: string;
  round: string;
  overallScore: number;
  hireProbability: number;
  duration: string;
}

interface UseInterviewReturn {
  interviewState: InterviewState;
  setInterviewState: (s: InterviewState) => void;
  company: string;
  setCompany: (c: string) => void;
  role: string;
  setRole: (r: string) => void;
  round: RoundType;
  setRound: (round: RoundType) => void;
  mode: InterviewMode;
  setMode: (mode: InterviewMode) => void;
  
  // Active session parameters
  sessionId: string | null;
  currentQuestionIndex: number; // 0-based
  currentQuestion: string;
  currentQuestionCategory: string;
  timeLeft: number;
  isLoading: boolean;
  error: string | null;
  results: InterviewResultsData | null;
  history: InterviewHistoryItem[];
  
  // Actions
  startInterview: () => Promise<void>;
  submitAnswer: (answer: string) => Promise<boolean>; // Returns true if complete
  skipQuestion: () => Promise<boolean>;
  endInterviewPrematurely: () => void;
  resetInterview: () => void;
  loadHistoryResult: (item: InterviewHistoryItem) => void;
  mockDirectResults: () => void;
}

export function useInterview(): UseInterviewReturn {
  const user = useAppStore((s: AppState) => s.user);
  const studentId = user?.id;

  const [interviewState, setInterviewState] = useState<InterviewState>("SETUP");
  const [company, setCompany] = useState<string>("");
  const [role, setRole] = useState<string>("");
  const [round, setRound] = useState<RoundType>("TECHNICAL");
  const [mode, setMode] = useState<InterviewMode>("TEXT");

  // Active Session state
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [questionsList, setQuestionsList] = useState<string[]>([]);
  const [qaPairs, setQaPairs] = useState<QAPair[]>([]);
  
  const [timeLeft, setTimeLeft] = useState<number>(1800); // Technical default: 30 minutes
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<InterviewResultsData | null>(null);
  const [history, setHistory] = useState<InterviewHistoryItem[]>([]);

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);

  // Load target company/role from Zustand profile on mount
  useEffect(() => {
    if (user?.profile?.targetCompany) {
      setCompany(user.profile.targetCompany);
    } else {
      setCompany("TCS");
    }

    if (user?.profile?.targetRole) {
      setRole(user.profile.targetRole);
    } else {
      setRole("Software Engineer");
    }
  }, [user]);

  // Load mock history
  useEffect(() => {
    const mockHistory: InterviewHistoryItem[] = [
      { id: "int1", date: "3 days ago", company: "TCS", role: "Software Engineer", round: "Technical Round", overallScore: 74, hireProbability: 68, duration: "24:12" },
      { id: "int2", date: "1 week ago", company: "Zoho", role: "Full Stack Developer", round: "Full Interview", overallScore: 68, hireProbability: 55, duration: "38:40" },
      { id: "int3", date: "2 weeks ago", company: "Infosys", role: "System Engineer", round: "HR Round", overallScore: 82, hireProbability: 85, duration: "14:15" },
    ];
    setHistory(mockHistory);
  }, []);

  // Timer Countdown Effect
  useEffect(() => {
    if (interviewState === "ACTIVE" && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            handleTimeExpiration();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [interviewState]);

  const handleTimeExpiration = () => {
    toast.error("Time's up! Submitting your interview for final grading.");
    finalizeInterview();
  };

  const startInterview = async () => {
    setIsLoading(true);
    setError(null);
    try {
      // Simulate API startup lag (2.5 seconds)
      await new Promise((resolve) => setTimeout(resolve, 2500));
      
      const genQuestions = getMockQuestions(company, role, round);
      setQuestionsList(genQuestions);
      setQaPairs([]);
      setCurrentQuestionIndex(0);
      setSessionId(`sess_${Math.random().toString(36).substr(2, 9)}`);
      
      // Configure countdown clock
      const initialSeconds = round === "TECHNICAL" ? 1800 : round === "HR" ? 1200 : 2700;
      setTimeLeft(initialSeconds);
      startTimeRef.current = Date.now();

      setInterviewState("ACTIVE");
      toast.success("AI Mock Interview has started! Focus and do your best 🎙️");
    } catch (err: unknown) {
      const msg = extractErrorMessage(err);
      setError(msg);
      toast.error(`Could not start interview: ${msg}`);
    } finally {
      setIsLoading(false);
    }
  };

  const submitAnswer = async (answerText: string): Promise<boolean> => {
    setIsLoading(true);
    const qText = questionsList[currentQuestionIndex];
    const category = getQuestionCategory(qText, round);

    try {
      // Simulate evaluation lag (1.5 seconds)
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const evaluation = generateMockEvaluation(qText, answerText, category);
      const newQa: QAPair = {
        question: qText,
        answer: answerText,
        category,
        evaluation,
      };

      const updatedQa = [...qaPairs, newQa];
      setQaPairs(updatedQa);

      // Check if it was the last question
      if (currentQuestionIndex + 1 >= questionsList.length) {
        // Complete interview!
        await finalizeInterview(updatedQa);
        return true;
      } else {
        // Move to next question
        setCurrentQuestionIndex((prev) => prev + 1);
        return false;
      }
    } catch (err) {
      console.error("[Interview Hook] Submission failed:", err);
      toast.error("Failed to save answer. Please try again.");
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const skipQuestion = async (): Promise<boolean> => {
    return submitAnswer("Skipped. I would like to skip this question.");
  };

  const finalizeInterview = async (currentQa = qaPairs) => {
    setIsLoading(true);
    if (timerRef.current) clearInterval(timerRef.current);

    try {
      // Simulate compiling final grading reports
      await new Promise((resolve) => setTimeout(resolve, 3000));

      const durationSecs = Math.floor((Date.now() - startTimeRef.current) / 1000);
      const mins = Math.floor(durationSecs / 60);
      const secs = durationSecs % 60;
      const durationText = `${mins}:${secs < 10 ? "0" : ""}${secs}`;

      const finalReport = compileFinalResults(company, role, round, currentQa, durationText);
      setResults(finalReport);
      
      // Update history list locally
      const newItem: InterviewHistoryItem = {
        id: sessionId || `int_${Date.now()}`,
        date: "Just now",
        company,
        role,
        round: round === "TECHNICAL" ? "Technical Round" : round === "HR" ? "HR Round" : "Full Interview",
        overallScore: finalReport.overallScore,
        hireProbability: finalReport.hireProbability,
        duration: durationText,
      };
      setHistory((prev) => [newItem, ...prev]);

      setInterviewState("RESULTS");
      toast.success("Interview completed! AI evaluation report generated successfully 🎉");
    } catch (err) {
      console.error("Compilation failed:", err);
      toast.error("Failed to grade interview.");
    } finally {
      setIsLoading(false);
    }
  };

  const endInterviewPrematurely = () => {
    if (confirm("Are you sure you want to end this interview now? Your answers so far will be evaluated.")) {
      finalizeInterview();
    }
  };

  const resetInterview = () => {
    setInterviewState("SETUP");
    setSessionId(null);
    setCurrentQuestionIndex(0);
    setQuestionsList([]);
    setQaPairs([]);
    setResults(null);
  };

  const loadHistoryResult = (item: InterviewHistoryItem) => {
    setIsLoading(true);
    // Simulate loading details
    setTimeout(() => {
      const demoQAs: QAPair[] = [
        {
          question: "Explain the difference between stack and queue data structures.",
          answer: "A stack is Last In First Out (LIFO), whereas a queue is First In First Out (FIFO). Stacks support push and pop operations, whereas queues support enqueue and dequeue.",
          category: "DSA",
          evaluation: {
            relevanceScore: 85,
            clarityScore: 90,
            accuracyScore: 88,
            whatYouDidWell: ["Clearly explained LIFO vs FIFO", "Accurately listed core operations"],
            whatToImprove: ["Could give real-world execution examples like undo stacks or task queues."],
            modelAnswerHint: "A stack is a linear data structure using LIFO (Last In First Out), popular in function calling. A queue is FIFO (First In First Out), standard in print spools.",
          }
        },
        {
          question: "Why do you want to join our organization?",
          answer: "I want to join your organization because you are a pioneer in technology solutions, and your training program is one of the best for engineering freshers. I am excited to contribute and grow.",
          category: "HR",
          evaluation: {
            relevanceScore: 78,
            clarityScore: 82,
            accuracyScore: 80,
            whatYouDidWell: ["Expressed enthusiasm for the brand", "Aligned goals with training avenues"],
            whatToImprove: ["Mention specific product domains or core initiatives that excite you."],
            modelAnswerHint: "Highlight specific reasons such as the company culture, specific engineering projects, recent technological milestones, or direct alignments with your career objectives.",
          }
        }
      ];

      const report: InterviewResultsData = {
        overallScore: item.overallScore,
        gradeLabel: item.overallScore >= 80 ? "Outstanding 🏆" : "Good Performance ✅",
        hireProbability: item.hireProbability,
        techScore: item.overallScore - 2,
        commScore: item.overallScore + 4,
        problemSolvingScore: item.overallScore - 5,
        culturalFitScore: item.overallScore + 1,
        qaBreakdown: demoQAs,
        improvements: [
          "Technical Knowledge: Improve deep database indices concepts.",
          "Filler Words: Work on pausing instead of using vocal fillers.",
          "STAR Method: Build more structured behavioral project answers.",
        ],
        company: item.company,
        round: item.round,
        durationText: item.duration,
        analyzedAt: new Date().toISOString(),
      };
      setResults(report);
      setInterviewState("RESULTS");
      setIsLoading(false);
    }, 1000);
  };

  const mockDirectResults = () => {
    // Quick developer backdoor to test results UI instantly
    const demoItem = history[0] || { id: "demo", company: "TCS", role: "Software Engineer", round: "Technical Round", overallScore: 74, hireProbability: 68, duration: "24:12" };
    loadHistoryResult(demoItem);
  };

  const currentQuestion = questionsList[currentQuestionIndex] || "";
  const currentQuestionCategory = getQuestionCategory(currentQuestion, round);

  return {
    interviewState,
    setInterviewState,
    company,
    setCompany,
    role,
    setRole,
    round,
    setRound,
    mode,
    setMode,
    sessionId,
    currentQuestionIndex,
    currentQuestion,
    currentQuestionCategory,
    timeLeft,
    isLoading,
    error,
    results,
    history,
    startInterview,
    submitAnswer,
    skipQuestion,
    endInterviewPrematurely,
    resetInterview,
    loadHistoryResult,
    mockDirectResults,
  };
}

// Mock Questions Bank
function getMockQuestions(company: string, role: string, round: RoundType): string[] {
  if (round === "HR") {
    return [
      "Tell me about yourself.",
      "What are your greatest strengths and weaknesses?",
      "Why do you want to join our organization specifically?",
      "Describe a situation where you worked in a team to resolve a challenging conflict.",
      "Where do you see yourself in 5 years?",
      "Why should we hire you over other candidates today?",
    ];
  }

  const isTech = round === "TECHNICAL";
  
  // Default technical/full questions
  const genericTech = [
    "Explain the difference between a stack and a queue, and give real-world applications of each.",
    "What are indexes in SQL databases? How do they work, and what are their drawbacks?",
    "Explain the four main principles of Object-Oriented Programming (OOP) with examples.",
    "What is the difference between TCP and UDP? When would you use one over the other?",
    "How does database normalization work? Explain 1NF, 2NF, and 3NF with a simple example.",
    "Explain the difference between a process and a thread. What is multi-threading?",
    "Describe the working principles of RESTful APIs. What makes an API stateless?",
    "Explain the difference between HTTP GET and POST requests. When is POST mandatory?",
  ];

  if (isTech) {
    return genericTech.slice(0, 8);
  }

  // Full Combined Interview (Tech + HR)
  return [
    "Tell me about yourself.",
    "Explain the difference between a stack and a queue, and give real-world applications of each.",
    "What are indexes in SQL databases? How do they work, and what are their drawbacks?",
    "Describe a situation where you had to lead an engineering team or resolve a conflict.",
    "Explain the four main principles of Object-Oriented Programming (OOP) with examples.",
    "Why do you want to join our organization specifically?",
    "What is the difference between TCP and UDP? When would you use one over the other?",
    "Where do you see yourself in 5 years?",
  ];
}

function getQuestionCategory(q: string, round: RoundType): string {
  if (round === "HR") return "HR";
  const dsaKeywords = ["stack", "queue", "tree", "array", "binary", "list", "search", "sort", "algorithm"];
  const dbKeywords = ["database", "sql", "index", "normalization", "queries", "table", "schema"];
  const netKeywords = ["tcp", "udp", "http", "ip", "dns", "api", "network", "socket"];
  const oopKeywords = ["oop", "class", "object", "inheritance", "polymorphism", "encapsulation"];
  
  const qLower = q.toLowerCase();
  if (dsaKeywords.some(kw => qLower.includes(kw))) return "DSA";
  if (dbKeywords.some(kw => qLower.includes(kw))) return "DBMS";
  if (netKeywords.some(kw => qLower.includes(kw))) return "CN";
  if (oopKeywords.some(kw => qLower.includes(kw))) return "OOP";
  return "HR";
}

function generateMockEvaluation(q: string, a: string, category: string): EvaluationItem {
  if (a.toLowerCase().includes("skipped") || a.length < 5) {
    return {
      relevanceScore: 0,
      clarityScore: 0,
      accuracyScore: 0,
      whatYouDidWell: [],
      whatToImprove: ["Question was skipped or answered too briefly. You must state core concepts to receive points."],
      modelAnswerHint: "Provide core concepts and walk through them. Keep answers structured.",
    };
  }

  // Analyze answer length and keyword matches
  const aLower = a.toLowerCase();
  let relevance = 75 + Math.floor(Math.random() * 15);
  let clarity = 70 + Math.floor(Math.random() * 20);
  let accuracy = 65 + Math.floor(Math.random() * 25);

  const well = ["Showed clear effort in articulating the response."];
  const improve = ["Support your response with more specific technical examples."];

  if (category === "DSA") {
    if (aLower.includes("lifo") || aLower.includes("fifo")) {
      well.push("Correctly identified linear data order patterns (LIFO vs FIFO).");
      accuracy = Math.min(accuracy + 10, 100);
    } else {
      improve.push("Mention core memory order definitions (LIFO for Stack, FIFO for Queue) to improve accuracy.");
    }
  } else if (category === "DBMS") {
    if (aLower.includes("speed") || aLower.includes("faster") || aLower.includes("performance")) {
      well.push("Correctly identified indexing performance gains.");
      relevance = Math.min(relevance + 10, 100);
    } else {
      improve.push("Explain how indexing avoids full table scans to speed up data lookups.");
    }
  } else if (category === "HR") {
    if (aLower.includes("passion") || aLower.includes("grow") || aLower.includes("learn")) {
      well.push("Conveyed excellent behavioral energy and growth metrics.");
      clarity = Math.min(clarity + 10, 100);
    }
  }

  return {
    relevanceScore: relevance,
    clarityScore: clarity,
    accuracyScore: accuracy,
    whatYouDidWell: well,
    whatToImprove: improve,
    modelAnswerHint: `A strong answer should define core abstract keywords, detail underlying mechanics (e.g. stack LIFO pointers, DBMS index trees), and outline practical uses (e.g. undo features, unique index keys).`,
  };
}

function compileFinalResults(
  company: string,
  role: string,
  round: RoundType,
  qa: QAPair[],
  durationText: string
): InterviewResultsData {
  let totalRelevance = 0;
  let totalClarity = 0;
  let totalAccuracy = 0;
  let skippedCount = 0;

  qa.forEach((item) => {
    if (item.answer.includes("Skipped")) {
      skippedCount++;
    }
    totalRelevance += item.evaluation.relevanceScore;
    totalClarity += item.evaluation.clarityScore;
    totalAccuracy += item.evaluation.accuracyScore;
  });

  const count = qa.length || 1;
  const avgRelevance = Math.round(totalRelevance / count);
  const avgClarity = Math.round(totalClarity / count);
  const avgAccuracy = Math.round(totalAccuracy / count);

  // Overall Score formula
  let overall = Math.round((avgRelevance + avgClarity + avgAccuracy) / 3);
  if (skippedCount > 0) {
    overall = Math.max(overall - skippedCount * 8, 20); // Penalty for skipping
  }

  const grade = overall >= 85 ? "Outstanding 🏆" : overall >= 70 ? "Good Performance ✅" : overall >= 50 ? "Needs Improvement 📈" : "Keep Practicing 🎯";
  const probability = Math.round(overall * 0.9 + (overall >= 70 ? 5 : -10));

  const improvements = [
    `${round === "HR" ? "HR Delivery" : "Technical Depth"}: Structure major answers more carefully using step-by-step points.`,
    "Articulation Clarity: Reduce hesitations and back-tracking in voice deliveries.",
    "Case Exercises: Practice more mock layouts under strictly timed regimes to build stamina.",
  ];

  return {
    overallScore: overall,
    gradeLabel: grade,
    hireProbability: Math.min(Math.max(probability, 15), 98),
    techScore: avgAccuracy,
    commScore: avgClarity,
    problemSolvingScore: Math.round(avgRelevance * 0.95),
    culturalFitScore: round === "TECHNICAL" ? 75 : avgClarity + 2,
    qaBreakdown: qa,
    improvements,
    company,
    round: round === "TECHNICAL" ? "Technical Round" : round === "HR" ? "HR Round" : "Full Interview",
    durationText,
    analyzedAt: new Date().toISOString(),
  };
}

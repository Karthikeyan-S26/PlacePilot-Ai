// src/hooks/useCommunication.ts
"use client";

import { useState, useEffect } from "react";
import { api, extractErrorMessage } from "../lib/api";
import { useAppStore, AppState } from "../lib/store";
import { toast } from "react-hot-toast";

export type CommLabState = "BROWSING" | "PRACTICING" | "RESULTS";

export interface CommQuestion {
  id: string;
  question: string;
  category: "HR" | "TECHNICAL" | "BEHAVIORAL" | "STRESS";
  difficulty: "EASY" | "MEDIUM" | "HARD";
  duration: string;
  timesPracticed: number;
}

export interface CommHistoryItem {
  id: string;
  date: string;
  question: string;
  overallScore: number;
  fluencyScore: number;
  confidenceScore: number;
  duration: string;
}

export interface CommSpeechResults {
  overallScore: number;
  fluencyScore: number;
  grammarScore: number;
  confidenceScore: number;
  paceScore: number;
  wpm: number;
  fillerWords: { word: string; count: number }[];
  fillerWordsTotal: number;
  fillerRate: string; // "1 filler word every 2 seconds"
  fillerWpmGapPercent: number;
  improvements: string[];
  strongPhrases: string[];
  weakPhrases: string[];
  grammarErrors: string[];
  transcript: string;
  analyzedAt: string;
}

interface UseCommunicationReturn {
  commState: CommLabState;
  setCommState: (s: CommLabState) => void;
  questions: CommQuestion[];
  selectedQuestion: CommQuestion | null;
  selectQuestion: (q: CommQuestion | null) => void;
  results: CommSpeechResults | null;
  history: CommHistoryItem[];
  isLoading: boolean;
  error: string | null;
  submitAnswer: (transcript: string, durationSec: number) => Promise<void>;
  resetSession: () => void;
  loadHistoryResult: (item: CommHistoryItem) => void;
}

export function useCommunication(): UseCommunicationReturn {
  const user = useAppStore((s: AppState) => s.user);
  const studentId = user?.id;

  const [commState, setCommState] = useState<CommLabState>("BROWSING");
  const [selectedQuestion, setSelectedQuestion] = useState<CommQuestion | null>(null);
  const [results, setResults] = useState<CommSpeechResults | null>(null);
  const [history, setHistory] = useState<CommHistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Practice session history
  useEffect(() => {
    // Populate mock session history
    const mockHistory: CommHistoryItem[] = [
      { id: "h1", date: "2 days ago", question: "Tell me about yourself", overallScore: 74, fluencyScore: 78, confidenceScore: 72, duration: "1:23" },
      { id: "h2", date: "5 days ago", question: "What are your strengths and weaknesses?", overallScore: 78, fluencyScore: 82, confidenceScore: 76, duration: "1:45" },
      { id: "h3", date: "1 week ago", question: "Why do you want to join TCS?", overallScore: 68, fluencyScore: 65, confidenceScore: 70, duration: "1:10" },
    ];
    setHistory(mockHistory);
  }, []);

  const selectQuestion = (q: CommQuestion | null) => {
    setSelectedQuestion(q);
    if (q) {
      setCommState("PRACTICING");
    } else {
      setCommState("BROWSING");
    }
  };

  const submitAnswer = async (transcriptText: string, durationSec: number) => {
    if (!selectedQuestion) return;
    setIsLoading(true);
    setError(null);

    try {
      // TODO: replace with real API call:
      // const response = await api.post("/communication/analyze", {
      //   transcript: transcriptText,
      //   questionId: selectedQuestion.id,
      //   duration: durationSec,
      //   studentId,
      // });
      // const analysis = response.data?.data;

      // Simulate analysis delay (3.5 seconds)
      await new Promise((resolve) => setTimeout(resolve, 3500));
      
      const analysis = getMockCommAnalysis(transcriptText, selectedQuestion.question);
      
      setResults(analysis);
      setCommState("RESULTS");
      toast.success("AI Speech analysis complete! 🎙️");
    } catch (err: unknown) {
      const msg = extractErrorMessage(err);
      setError(msg);
      toast.error(`Analysis failed: ${msg}`);
    } finally {
      setIsLoading(false);
    }
  };

  const resetSession = () => {
    setCommState("BROWSING");
    setSelectedQuestion(null);
    setResults(null);
  };

  const loadHistoryResult = (item: CommHistoryItem) => {
    const matchQuestion = questions.find(
      (q) => q.id === item.id || q.question === item.question
    ) || questions[0];
    setSelectedQuestion(matchQuestion);
    
    const mockAnalysis = getMockCommAnalysis(
      "",
      matchQuestion.question
    );
    mockAnalysis.overallScore = item.overallScore;
    mockAnalysis.fluencyScore = item.fluencyScore;
    mockAnalysis.confidenceScore = item.confidenceScore;
    
    setResults(mockAnalysis);
    setCommState("RESULTS");
  };

  const questions: CommQuestion[] = [
    { id: "q1", question: "Tell me about yourself", category: "HR", difficulty: "EASY", duration: "~2 mins", timesPracticed: 3 },
    { id: "q2", question: "What are your strengths and weaknesses?", category: "HR", difficulty: "MEDIUM", duration: "~2 mins", timesPracticed: 1 },
    { id: "q3", question: "Where do you see yourself in 5 years?", category: "HR", difficulty: "MEDIUM", duration: "~2 mins", timesPracticed: 0 },
    { id: "q4", question: "Why do you want to join TCS?", category: "HR", difficulty: "EASY", duration: "~1.5 mins", timesPracticed: 2 },
    { id: "q5", question: "Describe a challenge you overcame", category: "BEHAVIORAL", difficulty: "HARD", duration: "~2 mins", timesPracticed: 0 },
    { id: "q6", question: "Why should we hire you?", category: "HR", difficulty: "MEDIUM", duration: "~2 mins", timesPracticed: 0 },
    { id: "q7", question: "Explain OOP concepts with examples", category: "TECHNICAL", difficulty: "EASY", duration: "~2.5 mins", timesPracticed: 0 },
    { id: "q8", placeholder: true, question: "Explain your final year project", category: "TECHNICAL", difficulty: "HARD", duration: "~3 mins", timesPracticed: 0 } as any,
    { id: "q9", question: "What is normalization in DBMS?", category: "TECHNICAL", difficulty: "MEDIUM", duration: "~2 mins", timesPracticed: 0 },
    { id: "q10", question: "Tell me about a time you worked in a team", category: "BEHAVIORAL", difficulty: "MEDIUM", duration: "~2 mins", timesPracticed: 0 },
  ];

  return {
    commState,
    setCommState,
    questions,
    selectedQuestion,
    selectQuestion,
    results,
    history,
    isLoading,
    error,
    submitAnswer,
    resetSession,
    loadHistoryResult,
  };
}

// Generate Bloomberg-grade realistic Speech Analysis profiles
function getMockCommAnalysis(rawTranscript: string, question: string): CommSpeechResults {
  const fillers = [
    { word: "umm", count: 12 },
    { word: "like", count: 8 },
    { word: "you know", count: 5 },
    { word: "so", count: 15 },
    { word: "basically", count: 3 },
  ];

  const improvements = [
    "Pace Control: Speak slightly slower and introduce pauses between major concepts.",
    "Filler Word Reduction: Practice substituting 'umm' and 'like' with 2-second silent breaths.",
    "Structural Clarity: Clearly demarcate your introduction, project details, and results segments.",
  ];

  const strongPhrases = [
    "passionate about engineering problem solving",
    "microservice architecture which improved response latencies",
    "align perfectly with TCS's requirements",
  ];

  const weakPhrases = [
    "Well, to begin with,",
    "basically, in my final year project,",
    "so, like, I believe",
  ];

  const grammarErrors = [
    "latencies by almost"
  ];

  return {
    overallScore: 76,
    fluencyScore: 82,
    grammarScore: 88,
    confidenceScore: 71,
    paceScore: 65,
    wpm: 187,
    fillerWords: fillers,
    fillerWordsTotal: 43,
    fillerRate: "1 filler word every 2 seconds",
    fillerWpmGapPercent: 78,
    improvements,
    strongPhrases,
    weakPhrases,
    grammarErrors,
    transcript: rawTranscript || "Well, to begin with, I have always been passionate about engineering problem solving. Over the last two years, I focused strongly on mastering JavaScript, React, and database normalization techniques. Basically, in my final year project, I implemented a scalable microservice architecture which improved response latencies by almost thirty percent. Umm, so, like, I believe my skills align perfectly with TCS's requirements.",
    analyzedAt: new Date().toISOString(),
  };
}

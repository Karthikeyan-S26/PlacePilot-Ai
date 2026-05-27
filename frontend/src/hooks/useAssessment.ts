// src/hooks/useAssessment.ts
"use client";

import { useState, useEffect, useRef } from "react";
import { api, extractErrorMessage } from "../lib/api";
import { Question } from "../types/index";
import { toast } from "react-hot-toast";

export interface AssessmentData {
  assessmentId: string;
  nodeId: string;
  title: string;
  duration: number; // minutes
  totalMarks: number;
  questions: Question[];
}

export type AssessmentStep = "PRE" | "ACTIVE" | "RESULTS";

interface UseAssessmentReturn {
  assessment: AssessmentData | null;
  answers: Record<string, string>;
  timeLeft: number;
  isTimerLow: boolean;
  currentQuestionIndex: number;
  isLoading: boolean;
  error: string | null;
  activeStep: AssessmentStep;
  results: any | null;
  isSubmitting: boolean;
  fetchAssessment: (nodeId: string) => Promise<void>;
  selectOption: (questionId: string, option: string) => void;
  nextQuestion: () => void;
  prevQuestion: () => void;
  setQuestionIndex: (idx: number) => void;
  startAssessment: () => void;
  submitAssessment: (flags: any[]) => Promise<any>;
  setStep: (step: AssessmentStep) => void;
}

export function useAssessment(): UseAssessmentReturn {
  const [assessment, setAssessment] = useState<AssessmentData | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [activeStep, setActiveStep] = useState<AssessmentStep>("PRE");
  const [results, setResults] = useState<any | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const autoSubmitTriggered = useRef<boolean>(false);
  const answersRef = useRef<Record<string, string>>({});
  const assessmentIdRef = useRef<string | null>(null);

  // Keep ref synchronized to prevent closure values in timer interval
  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);

  useEffect(() => {
    assessmentIdRef.current = assessment?.assessmentId || null;
  }, [assessment]);

  // Fetch assessment questions from the API
  const fetchAssessment = async (nodeId: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await api.get(`/assessment/${nodeId}`);
      if (response.data?.success && response.data?.data) {
        const data = response.data.data;
        setAssessment({
          assessmentId: data.assessmentId,
          nodeId: data.nodeId,
          title: data.title,
          duration: data.duration,
          totalMarks: data.totalMarks,
          questions: data.questions,
        });
        // Convert minutes to seconds
        setTimeLeft(data.duration * 60);
      } else {
        throw new Error("Failed to load assessment data.");
      }
    } catch (err: any) {
      const msg = extractErrorMessage(err);
      setError(msg);
      toast.error(`Error loading assessment: ${msg}`);
    } finally {
      setIsLoading(false);
    }
  };

  const selectOption = (questionId: string, option: string) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: option,
    }));
  };

  const nextQuestion = () => {
    if (assessment && currentQuestionIndex < assessment.questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  };

  const prevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  };

  const setQuestionIndex = (idx: number) => {
    if (assessment && idx >= 0 && idx < assessment.questions.length) {
      setCurrentQuestionIndex(idx);
    }
  };

  const startAssessment = () => {
    setActiveStep("ACTIVE");
    autoSubmitTriggered.current = false;
  };

  // Submit answers payload to the grading endpoints
  const submitAssessment = async (flags: any[]): Promise<any> => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    stopTimer();

    const formattedAnswers = Object.entries(answersRef.current).map(
      ([qId, selOption]) => ({
        questionId: qId,
        selectedOption: selOption,
      })
    );

    // Make sure we have answered something or supply empty submissions
    const finalAnswers = assessment?.questions.map((q) => {
      const existing = formattedAnswers.find((ans) => ans.questionId === q.id);
      return (
        existing || {
          questionId: q.id,
          selectedOption: "",
        }
      );
    }) || [];

    try {
      const payload = {
        assessmentId: assessmentIdRef.current,
        answers: finalAnswers,
        flags: flags.map((f) => ({
          type: f.type,
          timestamp: f.timestamp,
        })),
      };

      const response = await api.post("/assessment/submit", payload);
      const data = response.data?.data;
      setResults(data);
      setActiveStep("RESULTS");
      toast.success("Assessment submitted successfully!");
      return data;
    } catch (err: any) {
      const msg = extractErrorMessage(err);
      toast.error(`Submission failed: ${msg}`);
      throw new Error(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Timer runner
  useEffect(() => {
    if (activeStep === "ACTIVE" && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            if (!autoSubmitTriggered.current) {
              autoSubmitTriggered.current = true;
              toast.error("Time is up! Auto-submitting your test...");
              // Invoke immediate submit using ref values to avoid state closures
              submitAssessment([]);
            }
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      stopTimer();
    };
  }, [activeStep]);

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const isTimerLow = timeLeft > 0 && timeLeft < 180; // Less than 3 minutes (180 seconds)

  const setStep = (step: AssessmentStep) => {
    setActiveStep(step);
  };

  return {
    assessment,
    answers,
    timeLeft,
    isTimerLow,
    currentQuestionIndex,
    isLoading,
    error,
    activeStep,
    results,
    isSubmitting,
    fetchAssessment,
    selectOption,
    nextQuestion,
    prevQuestion,
    setQuestionIndex,
    startAssessment,
    submitAssessment,
    setStep,
  };
}

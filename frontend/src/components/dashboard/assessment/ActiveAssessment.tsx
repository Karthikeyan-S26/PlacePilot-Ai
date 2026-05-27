// src/components/dashboard/assessment/ActiveAssessment.tsx
"use client";

import { useState, useEffect } from "react";
import { AssessmentData } from "../../../hooks/useAssessment";
import { ProctoringFlagInput, ProctorFlagType } from "../../../hooks/useProctoring";
import QuestionCard from "./QuestionCard";
import TimerDisplay from "./TimerDisplay";
import ProctoringCamera from "./ProctoringCamera";
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Shield,
  Loader2,
  AlertOctagon,
  HelpCircle
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-hot-toast";

interface ActiveAssessmentProps {
  assessment: AssessmentData;
  answers: Record<string, string>;
  timeLeft: number;
  isTimerLow: boolean;
  currentQuestionIndex: number;
  onSelectOption: (questionId: string, option: string) => void;
  nextQuestion: () => void;
  prevQuestion: () => void;
  setQuestionIndex: (idx: number) => void;
  onSubmit: () => void;
  isSubmitting: boolean;

  // Proctoring properties
  flags: ProctoringFlagInput[];
  violationCount: number;
  activeViolation: ProctorFlagType | null;
  dismissViolation: () => void;
  cameraStream: MediaStream | null;
  videoRef: React.RefObject<HTMLVideoElement>;
}

export default function ActiveAssessment({
  assessment,
  answers,
  timeLeft,
  isTimerLow,
  currentQuestionIndex,
  onSelectOption,
  nextQuestion,
  prevQuestion,
  setQuestionIndex,
  onSubmit,
  isSubmitting,

  flags,
  violationCount,
  activeViolation,
  dismissViolation,
  cameraStream,
  videoRef,
}: ActiveAssessmentProps) {
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const totalQuestions = assessment.questions.length;
  const currentQuestion = assessment.questions[currentQuestionIndex];
  const progressPercent = Math.round(((currentQuestionIndex + 1) / totalQuestions) * 100);

  // Monitor total violations and trigger automatic force submission at 3
  useEffect(() => {
    if (violationCount >= 3) {
      toast.error("Proctoring threshold exceeded (3 violations)! Automatically submitting your answers.");
      onSubmit();
    }
  }, [violationCount, onSubmit]);

  const handleNextClick = () => {
    if (currentQuestionIndex === totalQuestions - 1) {
      setShowConfirmModal(true);
    } else {
      nextQuestion();
    }
  };

  const countAnswered = Object.keys(answers).length;
  const countUnanswered = totalQuestions - countAnswered;

  // Get breach-specific copy for the proctoring alert
  const getViolationMessage = (type: ProctorFlagType | null): string => {
    switch (type) {
      case "TAB_SWITCH":
        return "You switched tabs or focused away. This violation has been logged to your proctor record.";
      case "COPY_PASTE":
        return "Copy-paste action detected. Keyboard shortcuts are disabled to maintain assessment integrity.";
      case "NO_FACE":
        return "No face detected in camera stream. Position your face clearly inside the frame.";
      case "MULTI_FACE":
        return "Multiple faces detected. Ensure you are taking this assessment entirely alone.";
      default:
        return "Unusual activity detected by the proctoring layer.";
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0A0A0F] text-white flex flex-col justify-between overflow-y-auto select-none">
      
      {/* 1. TOP NAVIGATION BAR */}
      <header className="bg-[#12121A] border-b border-white/10 px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4 sticky top-0 z-20">
        <div className="flex flex-col gap-0.5">
          <span className="text-[10px] text-white/50 uppercase tracking-widest font-black">
            {assessment.title.replace("Assessment: ", "")}
          </span>
          <span className="text-xs text-[#6C63FF] font-bold">
            Question {currentQuestionIndex + 1} of {totalQuestions}
          </span>
        </div>

        {/* Center Progress Bar */}
        <div className="hidden md:flex flex-1 max-w-sm h-2 bg-white/5 rounded-full overflow-hidden relative">
          <div
            className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="flex items-center gap-3">
          <TimerDisplay timeLeft={timeLeft} isTimerLow={isTimerLow} />
          <div className="hidden sm:flex items-center gap-1 bg-[#6C63FF]/15 border border-[#6C63FF]/30 text-white text-[10px] font-extrabold tracking-wide px-2.5 py-1.5 rounded-lg uppercase">
            <Shield className="w-3.5 h-3.5 text-[#6C63FF] animate-pulse" /> Proctored Mode
          </div>
        </div>
      </header>

      {/* 2. QUESTION LAYOUT BODY */}
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-8 flex flex-col justify-center">
        <QuestionCard
          question={currentQuestion}
          questionNumber={currentQuestionIndex + 1}
          selectedOption={answers[currentQuestion.id] || null}
          onSelectOption={(opt) => onSelectOption(currentQuestion.id, opt)}
        />
      </main>

      {/* 3. BOTTOM UTILITY NAV BAR */}
      <footer className="bg-[#12121A] border-t border-white/10 px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 sticky bottom-0 z-20">
        <button
          type="button"
          disabled={currentQuestionIndex === 0}
          onClick={prevQuestion}
          className="w-full sm:w-auto px-4 py-2 border border-white/10 hover:bg-white/5 disabled:opacity-30 disabled:hover:bg-transparent text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" /> Previous
        </button>

        {/* Dots Navigator */}
        <div className="flex items-center gap-2 max-w-full overflow-x-auto py-1">
          {assessment.questions.map((q, idx) => {
            const isCurrent = idx === currentQuestionIndex;
            const isAnswered = answers[q.id] !== undefined;

            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setQuestionIndex(idx)}
                className={`w-3.5 h-3.5 rounded-full flex-shrink-0 transition-all duration-300 ${
                  isCurrent
                    ? "bg-transparent border-2 border-primary ring-2 ring-primary/40 ring-offset-2 ring-offset-[#12121A]"
                    : isAnswered
                    ? "bg-primary border-transparent"
                    : "bg-white/10 border-transparent hover:bg-white/20"
                }`}
                title={`Jump to Question ${idx + 1}`}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleNextClick}
          className={`w-full sm:w-auto px-5 py-2.5 text-white text-xs font-black rounded-xl uppercase flex items-center justify-center gap-1 transition-all shadow-md ${
            currentQuestionIndex === totalQuestions - 1
              ? "bg-[#FF6B6B] hover:bg-[#FF6B6B]/90 shadow-red-500/10 hover:shadow-red-500/25"
              : "bg-primary hover:bg-primary/90 shadow-primary/10 hover:shadow-primary/25"
          }`}
        >
          {currentQuestionIndex === totalQuestions - 1 ? "Submit" : "Next"}{" "}
          <ChevronRight className="w-4 h-4" />
        </button>
      </footer>

      {/* 4. FLOATING CAMERA FEED OVERLAY (Always visible in bottom right) */}
      <div className="fixed bottom-20 right-4 sm:bottom-24 sm:right-6 z-30">
        <ProctoringCamera
          videoRef={videoRef}
          isStreaming={cameraStream !== null}
          size="sm"
        />
      </div>

      {/* 5. SUBMIT CONFIRMATION MODAL OVERLAY */}
      <AnimatePresence>
        {showConfirmModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowConfirmModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-sm bg-[#12121A] border border-white/10 p-6 rounded-2xl shadow-2xl z-10 text-center"
            >
              <div className="w-12 h-12 rounded-full bg-[#FF6B6B]/15 border border-[#FF6B6B]/20 text-[#FF6B6B] flex items-center justify-center mx-auto mb-4">
                <HelpCircle className="w-6 h-6" />
              </div>

              <h3 className="text-xl font-bold text-white mb-2">Submit Assessment?</h3>
              <p className="text-xs text-white/60 mb-5 leading-relaxed">
                You have answered <span className="text-white font-extrabold">{countAnswered} of {totalQuestions}</span> questions.
                {countUnanswered > 0 && (
                  <span className="block text-[#FF6B6B] font-extrabold uppercase mt-1">
                    ⚠️ Warning: You have {countUnanswered} unanswered question{countUnanswered > 1 ? "s" : ""}!
                  </span>
                )}
              </p>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowConfirmModal(false)}
                  className="flex-1 py-2.5 border border-white/10 hover:bg-white/5 text-white font-bold rounded-xl text-xs uppercase"
                >
                  Review Answers
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowConfirmModal(false);
                    onSubmit();
                  }}
                  className="flex-1 py-2.5 bg-gradient-to-r from-[#FF6B6B] to-rose-600 text-white font-bold rounded-xl text-xs uppercase shadow hover:scale-[1.01]"
                >
                  Submit Now
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 6. PROCTORING WARNING MODAL OVERLAY */}
      <AnimatePresence>
        {activeViolation !== null && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            {/* Blurs background entirely */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-sm bg-[#12121A] border border-red-500/25 p-6 rounded-2xl shadow-2xl z-10 text-center space-y-4"
            >
              <div className="w-14 h-14 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-500 flex items-center justify-center mx-auto animate-pulse">
                <AlertOctagon className="w-8 h-8" />
              </div>

              <div>
                <h3 className="text-lg font-black text-white uppercase tracking-wider">⚠️ Proctoring Alert</h3>
                <span className="text-[10px] text-rose-500 font-extrabold uppercase bg-rose-500/10 px-2.5 py-1 rounded-full mt-1.5 inline-block">
                  Warning {violationCount} of 3
                </span>
              </div>

              <p className="text-xs text-white/70 leading-relaxed font-medium">
                {getViolationMessage(activeViolation)}
              </p>

              <div className="p-3 bg-white/5 rounded-xl border border-white/5 text-[10px] text-white/50 text-left leading-normal">
                **Security Policy Reminder**: Logging 3 violations triggers automatic submission. Switching applications is locked.
              </div>

              <button
                type="button"
                onClick={dismissViolation}
                className="w-full py-2.5 bg-rose-500 hover:bg-rose-600 text-white text-xs font-extrabold rounded-xl uppercase tracking-wider transition-colors"
              >
                I Understand
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 7. LOADING SUBMITTING SPIN OVERLAY */}
      <AnimatePresence>
        {isSubmitting && (
          <div className="fixed inset-0 z-[70] bg-black/90 backdrop-blur-md flex flex-col items-center justify-center gap-4 text-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
              className="text-primary"
            >
              <Loader2 className="w-12 h-12 animate-spin" />
            </motion.div>
            <div>
              <p className="text-sm font-bold text-white tracking-widest uppercase animate-pulse">
                Grading Attempt...
              </p>
              <p className="text-xs text-white/40 mt-1">
                Checking proctor logs and evaluating chosen metrics.
              </p>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

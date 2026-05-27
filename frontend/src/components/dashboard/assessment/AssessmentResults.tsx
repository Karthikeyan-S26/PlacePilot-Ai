// src/components/dashboard/assessment/AssessmentResults.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Confetti from "react-confetti";
import {
  CheckCircle,
  XCircle,
  HelpCircle,
  Award,
  Calendar,
  Sparkles,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  RotateCcw,
  BookOpen
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-hot-toast";

interface QuestionFeedback {
  questionId: string;
  question: string;
  selectedOption: string | null;
  correctAnswer: string;
  isCorrect: boolean;
}

interface ResultsData {
  attemptId: string;
  score: number;
  credibilityScore: number;
  passed: boolean;
  xpEarned: number;
  nextNodeUnlockedDetails: {
    id: string;
    title: string;
    category: string;
  } | null;
  questionsFeedback: QuestionFeedback[];
}

interface AssessmentResultsProps {
  results: ResultsData;
  onRetake: () => void;
}

export default function AssessmentResults({
  results,
  onRetake,
}: AssessmentResultsProps) {
  const router = useRouter();
  const [showReview, setShowReview] = useState(false);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [showCredibilityTooltip, setShowCredibilityTooltip] = useState(false);

  // Failure Countdown Timer
  const [retryTime, setRetryTime] = useState<number>(24 * 60 * 60 - 1); // 24 hours in seconds

  useEffect(() => {
    if (typeof window !== "undefined") {
      setDimensions({ width: window.innerWidth, height: window.innerHeight });
    }

    // Set countdown timer for failure cases
    const interval = setInterval(() => {
      setRetryTime((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatRetryTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600).toString().padStart(2, "0");
    const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${h}:${m}:${s}`;
  };

  const { passed, score, credibilityScore, xpEarned, nextNodeUnlockedDetails, questionsFeedback } = results;

  // Grade Badges
  const getGradeInfo = () => {
    if (score >= 90) return { label: "Excellent", color: "text-amber-400 bg-amber-400/10 border-amber-400/25" };
    if (score >= 70) return { label: "Passed", color: "text-emerald-400 bg-emerald-400/10 border-emerald-400/25" };
    if (score >= 50) return { label: "Almost", color: "text-amber-500 bg-amber-500/10 border-amber-500/25" };
    return { label: "Keep Practicing", color: "text-rose-400 bg-rose-400/10 border-rose-500/25" };
  };

  const grade = getGradeInfo();

  // Deduce flags
  const proctorFlags = 100 - credibilityScore;
  const flagCount = Math.round(proctorFlags / 15); // estimation based on deductions

  const handleNextStep = () => {
    if (passed && nextNodeUnlockedDetails) {
      router.push(`/dashboard/assessment/${nextNodeUnlockedDetails.id}`);
    } else {
      router.push("/dashboard/roadmap");
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-white flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 max-w-2xl mx-auto space-y-6 relative select-none">
      
      {/* SSR-safe confetti animation on pass */}
      {passed && dimensions.width > 0 && (
        <Confetti
          width={dimensions.width}
          height={dimensions.height}
          recycle={false}
          numberOfPieces={160}
          colors={["#6C63FF", "#00D4AA", "#FF6B6B"]}
        />
      )}

      {/* Background radial glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      {/* 1. SCORING CARD HEADER */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full bg-[#12121A] border border-white/10 p-6 rounded-2xl shadow-2xl text-center space-y-4 relative"
      >
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-secondary" />

        {/* Vector SVG Animation Checkmark / Fail cross */}
        <div className="flex justify-center">
          {passed ? (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", damping: 10, stiffness: 100 }}
              className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shadow-lg shadow-emerald-500/5"
            >
              {/* Green Animated check icon */}
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                <motion.path
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </motion.div>
          ) : (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", damping: 10, stiffness: 100 }}
              className="w-16 h-16 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-400 flex items-center justify-center shadow-lg shadow-red-500/5"
            >
              {/* Red Animated cross icon */}
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                <motion.path
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </motion.div>
          )}
        </div>

        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight">
            {passed ? "Assessment Passed! 🎉" : "Not Quite There Yet"}
          </h1>
          <p className="text-xs text-white/50 leading-relaxed font-semibold uppercase mt-1">
            {passed ? "Prep target successfully conquered" : "You need 70% threshold score to unlock target"}
          </p>
        </div>

        {/* Core metrics badges */}
        <div className="flex items-center justify-center gap-3 pt-2">
          <span className={`text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full border ${grade.color}`}>
            {grade.label}
          </span>
          <div className="relative">
            <span
              onClick={() => setShowCredibilityTooltip(!showCredibilityTooltip)}
              className="text-xs font-black uppercase bg-white/5 border border-white/10 hover:border-white/20 text-white/70 px-3 py-1 rounded-full cursor-pointer flex items-center gap-1"
            >
              Credibility: {credibilityScore}%
              <HelpCircle className="w-3.5 h-3.5" />
            </span>
            {showCredibilityTooltip && (
              <div className="absolute left-1/2 -translate-x-1/2 bottom-8 w-48 bg-black border border-white/10 p-2.5 rounded-lg text-[10px] text-white/70 shadow-2xl leading-normal text-left z-20">
                **Credibility Rating** maps proctor compliance. Switching tabs, copy/pasting, or camera failures reduce this rating.
              </div>
            )}
          </div>
        </div>

        {/* Score Ring with XP Flying Animation */}
        <div className="py-4 flex flex-col items-center relative">
          <div className="text-6xl font-black text-white tracking-tight leading-none">
            {score}%
          </div>
          <span className="text-[10px] text-white/40 uppercase tracking-widest font-black mt-2">
            Final Grading
          </span>

          {/* Floating XP Animation */}
          <AnimatePresence>
            {xpEarned > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: [0, 1, 1, 0], y: [-15, -45, -70] }}
                transition={{ duration: 2.2, ease: "easeOut" }}
                className="absolute text-emerald-400 font-extrabold text-sm tracking-wide z-10 flex flex-col items-center leading-none"
                style={{ top: "30%" }}
              >
                <span>+{xpEarned} XP</span>
                {passed && <span className="text-[9px] text-[#6C63FF] font-bold mt-1">+10 XP Streak Bonus</span>}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* 2. PROCTORING VIOLATION PANEL (if flags captured) */}
      {credibilityScore < 100 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full bg-rose-500/5 border border-rose-500/10 p-4 rounded-xl flex items-start gap-3"
        >
          <AlertTriangle className="w-5 h-5 text-rose-400 mt-0.5 flex-shrink-0 animate-bounce" />
          <div className="space-y-1">
            <h4 className="text-xs font-black text-rose-400 uppercase tracking-wide">
              Proctoring Flags Recorded
            </h4>
            <p className="text-[11px] text-white/60 leading-relaxed font-medium">
              We flagged minor browser swaps or keyboard events ({flagCount} incidents detected) that reduced your prep credibility ratings. Focus on strict environment rules next time!
            </p>
          </div>
        </motion.div>
      )}

      {/* 3. NEXT STEPS OR RECOVERY ACTION CARD */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full bg-[#12121A] border border-white/10 p-5 rounded-2xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-6"
      >
        {passed ? (
          <>
            <div className="space-y-1.5 text-center md:text-left">
              <span className="text-[10px] uppercase font-black text-emerald-400 tracking-wider flex items-center justify-center md:justify-start gap-1">
                🔓 Prep Target Unlocked!
              </span>
              <h3 className="text-base font-bold text-white leading-tight">
                {nextNodeUnlockedDetails?.title || "Next Preparation Topic"}
              </h3>
              <p className="text-xs text-white/55 font-medium">
                Advanced learning nodes unlocked inside your AI readiness dashboard.
              </p>
            </div>
            <button
              onClick={handleNextStep}
              className="w-full md:w-auto px-5 py-2.5 bg-gradient-to-r from-primary to-secondary text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1 hover:scale-[1.01] transition-transform shadow shadow-primary/10 whitespace-nowrap"
            >
              Start Next Topic <ArrowRight className="w-4 h-4" />
            </button>
          </>
        ) : (
          <>
            <div className="space-y-1.5 text-center md:text-left">
              <span className="text-[10px] uppercase font-black text-rose-400 tracking-wider">
                ⏳ Retake Lock Active
              </span>
              <h3 className="text-base font-bold text-white leading-tight">
                Retry in: <span className="font-mono text-rose-400 font-extrabold">{formatRetryTime(retryTime)}</span>
              </h3>
              <p className="text-xs text-white/55 font-medium leading-relaxed">
                Review study notes, complete exercises, and watch video lessons before retaking the assessment.
              </p>
            </div>
            <div className="flex gap-3 w-full md:w-auto">
              <button
                onClick={() => router.push("/dashboard/roadmap")}
                className="flex-1 md:flex-none px-4 py-2 bg-white/5 border border-white/10 hover:bg-white/10 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1 transition-colors"
              >
                <BookOpen className="w-3.5 h-3.5" /> Study
              </button>
              <button
                onClick={onRetake}
                className="flex-1 md:flex-none px-4 py-2 border border-white/10 hover:border-primary/45 hover:bg-primary/10 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1 transition-colors whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Force Retry
              </button>
            </div>
          </>
        )}
      </motion.div>

      {/* 4. EXPANDABLE ANSWER SOLUTIONS REVIEW */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full bg-[#12121A] border border-white/10 rounded-2xl overflow-hidden shadow-xl"
      >
        <button
          onClick={() => setShowReview(!showReview)}
          className="w-full px-5 py-4 flex items-center justify-between hover:bg-white/5 transition-colors border-b border-white/5"
        >
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-[#6C63FF]" />
            <h3 className="text-sm font-bold text-white">Review Answers & AI Tutor Feedback</h3>
          </div>
          {showReview ? <ChevronUp className="w-4 h-4 text-white/40" /> : <ChevronDown className="w-4 h-4 text-white/40" />}
        </button>

        <AnimatePresence>
          {showReview && (
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: "auto" }}
              exit={{ height: 0 }}
              className="overflow-hidden bg-[#0A0A0F]/50 divide-y divide-white/5 max-h-[50vh] overflow-y-auto"
            >
              {questionsFeedback.map((fb, idx) => (
                <div key={fb.questionId} className="p-4 space-y-2.5">
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                      fb.isCorrect
                        ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                        : "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                    }`}>
                      Question {idx + 1}: {fb.isCorrect ? "Correct ✓" : "Incorrect ✗"}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-white leading-relaxed select-none">
                    {fb.question}
                  </h4>

                  <div className="text-xs space-y-1.5">
                    {fb.selectedOption ? (
                      <p className={`p-2.5 rounded-lg border font-semibold ${
                        fb.isCorrect
                          ? "bg-emerald-500/5 border-emerald-500/25 text-emerald-400"
                          : "bg-rose-500/5 border-rose-500/25 text-rose-400"
                      }`}>
                        Your Answer: {fb.selectedOption}
                      </p>
                    ) : (
                      <p className="p-2.5 rounded-lg border bg-rose-500/5 border-rose-500/25 text-rose-400 font-semibold">
                        Your Answer: Unanswered / Skipped
                      </p>
                    )}

                    {!fb.isCorrect && (
                      <p className="p-2.5 bg-emerald-500/5 border border-emerald-500/25 text-emerald-400 rounded-lg font-semibold">
                        Correct Answer: {fb.correctAnswer}
                      </p>
                    )}

                    <div className="p-3 bg-white/5 rounded-lg text-white/60 leading-relaxed font-normal">
                      <span className="text-[10px] text-white/40 block font-bold uppercase tracking-wider mb-1">
                        AI Tutor Explanation
                      </span>
                      This concept evaluates your parsing boundaries. The correct answer focuses on the theoretical optimized complexities. Recursive dividers reduce time down logarithmic divisions.
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* 5. BACK TO ROADMAP BUTTON LINK */}
      <button
        onClick={() => router.push("/dashboard/roadmap")}
        className="text-xs text-white/45 hover:text-white font-bold transition-colors underline"
      >
        Back to Roadmap
      </button>
    </div>
  );
}

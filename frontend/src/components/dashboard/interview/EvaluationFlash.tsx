// src/components/dashboard/interview/EvaluationFlash.tsx
"use client";

import { useEffect } from "react";
import { motion, Variants } from "framer-motion";
import { CheckCircle2, Loader2, Sparkles } from "lucide-react";

interface EvaluationFlashProps {
  relevanceScore: number;
  clarityScore: number;
  accuracyScore: number;
  onComplete: () => void;
}

export default function EvaluationFlash({
  relevanceScore,
  clarityScore,
  accuracyScore,
  onComplete,
}: EvaluationFlashProps) {
  
  // Automate advance/dismiss after 2 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2200);
    return () => clearTimeout(timer);
  }, [onComplete]);

  const overlayVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.25 } },
    exit: { opacity: 0, transition: { duration: 0.25, delay: 0.1 } },
  };

  const cardVariants: Variants = {
    hidden: { x: "100%", opacity: 0 },
    visible: { x: 0, opacity: 1, transition: { type: "spring", damping: 25, stiffness: 220 } },
    exit: { x: "-100%", opacity: 0, transition: { ease: "easeInOut", duration: 0.25 } },
  };

  return (
    <motion.div
      variants={overlayVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md text-white select-none"
    >
      <motion.div
        variants={cardVariants}
        className="w-full max-w-md bg-[#12121A] border border-white/10 p-6 rounded-2xl shadow-2xl space-y-6 relative overflow-hidden text-center mx-4"
      >
        {/* Background glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-secondary/5 to-transparent pointer-events-none" />

        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6 animate-pulse" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-black text-white">Answer Evaluated!</h3>
            <p className="text-[10px] text-white/50 uppercase tracking-widest font-bold">Interim AI Feedback</p>
          </div>
        </div>

        {/* Dynamic score pill gauges */}
        <div className="grid grid-cols-3 gap-3 bg-white/[0.02] border border-white/5 p-4 rounded-xl">
          <div className="text-center space-y-1">
            <span className="text-[8px] font-black uppercase text-white/40 tracking-wider block">Relevance</span>
            <span className="text-sm font-black text-secondary block">{relevanceScore}%</span>
          </div>

          <div className="text-center space-y-1 border-x border-white/5">
            <span className="text-[8px] font-black uppercase text-white/40 tracking-wider block">Clarity</span>
            <span className="text-sm font-black text-[#9d97ff] block">{clarityScore}%</span>
          </div>

          <div className="text-center space-y-1">
            <span className="text-[8px] font-black uppercase text-white/40 tracking-wider block">Accuracy</span>
            <span className="text-sm font-black text-orange-400 block">{accuracyScore}%</span>
          </div>
        </div>

        {/* Advancer */}
        <div className="flex items-center justify-center gap-2 text-[10px] font-bold text-white/40 uppercase tracking-wider">
          <Loader2 className="w-3.5 h-3.5 animate-spin text-primary" />
          <span>Next question loading...</span>
        </div>

      </motion.div>
    </motion.div>
  );
}

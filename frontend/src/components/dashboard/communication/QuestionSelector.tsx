// src/components/dashboard/communication/QuestionSelector.tsx
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, Clock, HelpCircle, ArrowRight } from "lucide-react";
import { CommQuestion } from "../../../hooks/useCommunication";

interface QuestionSelectorProps {
  questions: CommQuestion[];
  onSelect: (q: CommQuestion) => void;
}

export default function QuestionSelector({ questions, onSelect }: QuestionSelectorProps) {
  const [activeCategory, setActiveCategory] = useState<"ALL" | "HR" | "TECHNICAL" | "BEHAVIORAL" | "STRESS">("HR");

  const categories: { label: string; value: typeof activeCategory }[] = [
    { label: "HR Round", value: "HR" },
    { label: "Technical", value: "TECHNICAL" },
    { label: "Behavioral", value: "BEHAVIORAL" },
  ];

  // Filtering questions
  const filteredQuestions = questions.filter((q) => q.category === activeCategory);

  // Difficulty badge styler
  const getDifficultyBadge = (d: string) => {
    switch (d) {
      case "EASY":
        return "bg-emerald-500/10 border-emerald-500/20 text-emerald-400";
      case "MEDIUM":
        return "bg-orange-500/10 border-orange-500/20 text-orange-400";
      default:
        return "bg-rose-500/10 border-rose-500/20 text-[#FF6B6B]";
    }
  };

  return (
    <div className="w-full space-y-6 text-white select-none">
      
      {/* 1. TOP CATEGORY TABS SELECTOR */}
      <div className="flex justify-between items-center gap-4 flex-wrap border-b border-white/5 pb-4">
        <h2 className="text-lg font-bold text-white tracking-wide">
          Choose a question to practice
        </h2>

        <div className="bg-[#12121A] p-1 border border-white/5 rounded-xl flex items-center gap-1 select-none">
          {categories.map((c) => {
            const isActive = activeCategory === c.value;
            return (
              <button
                key={c.value}
                type="button"
                onClick={() => setActiveCategory(c.value)}
                className={`relative px-4 py-1.5 rounded-lg text-xs font-black transition-all cursor-pointer ${
                  isActive ? "text-white" : "text-white/45 hover:text-white/70"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeCommCatTab"
                    transition={{ type: "spring" as const, stiffness: 380, damping: 30 }}
                    className="absolute inset-0 bg-[#6C63FF] rounded-lg -z-10"
                  />
                )}
                {c.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. DUAL-COLUMN GRID DISPLAY */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <AnimatePresence mode="popLayout">
          {filteredQuestions.map((q, idx) => (
            <motion.div
              key={q.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25, delay: idx * 0.05 }}
              className="bg-[#12121A]/60 border border-white/5 p-5 rounded-2xl flex flex-col justify-between gap-5 hover:border-white/10 hover:bg-[#12121A]/85 transition-all group"
            >
              <div className="space-y-3">
                {/* Topic Badges row */}
                <div className="flex gap-2 text-[9px] font-black uppercase select-none">
                  <span className={`px-2 py-0.5 rounded border ${getDifficultyBadge(q.difficulty)}`}>
                    {q.difficulty}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-white/5 border border-white/5 text-white/50">
                    {q.category} Round
                  </span>
                </div>

                <h3 className="text-sm font-extrabold text-white leading-relaxed">
                  "{q.question}"
                </h3>
              </div>

              {/* Action and stats rows */}
              <div className="flex items-center justify-between border-t border-white/5 pt-4">
                <div className="flex gap-4 text-[10px] font-bold text-white/40">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {q.duration}
                  </span>
                  <span>•</span>
                  <span>Practiced {q.timesPracticed}×</span>
                </div>

                <button
                  type="button"
                  onClick={() => onSelect(q)}
                  className="flex items-center gap-1 text-[10px] font-black uppercase text-primary-light group-hover:text-white transition-colors cursor-pointer select-none"
                >
                  Practice This <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

    </div>
  );
}

// src/components/dashboard/assessment/QuestionCard.tsx
"use client";

import { Question } from "../../../types/index";
import { motion } from "framer-motion";

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  selectedOption: string | null;
  onSelectOption: (option: string) => void;
}

export default function QuestionCard({
  question,
  questionNumber,
  selectedOption,
  onSelectOption,
}: QuestionCardProps) {
  const letters = ["A", "B", "C", "D"];

  return (
    <motion.div
      key={question.id}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="bg-[#12121A] border border-white/10 p-6 rounded-2xl shadow-xl space-y-6 relative overflow-hidden"
    >
      {/* Background radial glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header Info */}
      <div className="flex items-center gap-2">
        <span className="px-2.5 py-1 bg-primary/20 border border-primary/35 text-white text-[10px] font-extrabold rounded-lg tracking-wider">
          QUESTION {questionNumber}
        </span>
      </div>

      {/* Question Text */}
      <h2 className="text-xl font-bold text-white leading-relaxed select-none">
        {question.question}
      </h2>

      {/* Options Stack */}
      <div className="grid grid-cols-1 gap-3.5 pt-2">
        {question.options.map((option, idx) => {
          const letter = letters[idx] || "-";
          const isSelected = selectedOption === option;

          return (
            <div
              key={idx}
              tabIndex={0}
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelectOption(option)}
              onKeyDown={(e) => {
                if (e.key === " " || e.key === "Enter") {
                  e.preventDefault();
                  onSelectOption(option);
                }
              }}
              className={`p-4 rounded-xl border flex items-center gap-4 cursor-pointer outline-none select-none transition-all duration-300 ${
                isSelected
                  ? "bg-[#6C63FF]/10 border-[#6C63FF] shadow-[0_0_15px_rgba(108,99,255,0.1)]"
                  : "bg-white/5 border-white/5 hover:border-[#6C63FF]/30 hover:bg-[#6C63FF]/5 focus:border-[#6C63FF]/50"
              }`}
            >
              {/* Option Letter Badge */}
              <div
                className={`w-7 h-7 rounded-lg font-black text-xs flex items-center justify-center transition-all duration-300 ${
                  isSelected
                    ? "bg-[#6C63FF] text-white shadow-md shadow-[#6C63FF]/25"
                    : "bg-[#0A0A0F] border border-white/10 text-white/55 group-hover:text-white"
                }`}
              >
                {letter}
              </div>

              {/* Option Choice Text */}
              <span
                className={`text-sm font-semibold transition-colors duration-300 ${
                  isSelected ? "text-white" : "text-white/70"
                }`}
              >
                {option}
              </span>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}

// src/components/dashboard/assessment/TimerDisplay.tsx
"use client";

import { Clock, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";

interface TimerDisplayProps {
  timeLeft: number;
  isTimerLow: boolean;
}

export default function TimerDisplay({ timeLeft, isTimerLow }: TimerDisplayProps) {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const formattedTime = `${minutes.toString().padStart(2, "0")}:${seconds
    .toString()
    .padStart(2, "0")}`;

  return (
    <motion.div
      animate={
        isTimerLow
          ? {
              scale: [1, 1.05, 1],
              borderColor: ["rgba(255, 107, 107, 0.2)", "rgba(255, 107, 107, 0.6)", "rgba(255, 107, 107, 0.2)"],
            }
          : {}
      }
      transition={{
        repeat: Infinity,
        duration: 1.5,
      }}
      className={`px-3.5 py-1.5 rounded-xl border flex items-center gap-2 shadow-md backdrop-blur transition-colors duration-300 ${
        isTimerLow
          ? "bg-rose-500/10 border-rose-500/30 text-rose-400 font-extrabold"
          : "bg-white/5 border-white/10 text-white font-bold"
      }`}
    >
      {isTimerLow ? (
        <AlertTriangle className="w-4 h-4 text-rose-400 animate-bounce" />
      ) : (
        <Clock className="w-4 h-4 text-[#6C63FF]" />
      )}
      
      <span className="text-sm tracking-widest font-mono select-none">
        {formattedTime}
      </span>
    </motion.div>
  );
}

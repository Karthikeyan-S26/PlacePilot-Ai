// src/components/dashboard/communication/CommHeader.tsx
"use client";

import { motion } from "framer-motion";
import { Mic, Award } from "lucide-react";

interface CommHeaderProps {
  sessionsCount: number;
  averageScore: number;
}

export default function CommHeader({ sessionsCount, averageScore }: CommHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/5 pb-6 w-full text-white">
      {/* Title Block */}
      <div className="space-y-1.5">
        <h1 className="text-3xl font-black tracking-tight flex items-center gap-2">
          Communication Lab 🎙️
        </h1>
        <p className="text-sm text-white/50 leading-relaxed font-medium">
          Practice speaking answers, reduce filler words, and get AI feedback to ace your HR rounds.
        </p>
      </div>

      {/* Right side stats badges */}
      <div className="flex items-center gap-3 select-none">
        <span className="text-[10px] text-white/50 font-black uppercase tracking-wider bg-white/5 border border-white/5 px-2.5 py-1.5 rounded-lg shadow leading-none">
          {sessionsCount} Sessions completed
        </span>
        
        <span className="flex items-center gap-1.5 px-3 py-1.5 bg-[#6C63FF]/15 border border-[#6C63FF]/30 text-white text-xs font-black rounded-xl leading-none">
          <Award className="w-3.5 h-3.5 text-primary" />
          Avg Score: {averageScore}%
        </span>
      </div>
    </div>
  );
}

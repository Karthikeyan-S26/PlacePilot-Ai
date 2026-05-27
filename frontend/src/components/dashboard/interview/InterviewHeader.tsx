// src/components/dashboard/interview/InterviewHeader.tsx
"use client";

import { motion } from "framer-motion";
import { Award, History, PlayCircle } from "lucide-react";

interface InterviewHeaderProps {
  sessionsCount: number;
  averageScore: number;
  activeTab: "practice" | "history";
  setActiveTab: (tab: "practice" | "history") => void;
  hideHeader: boolean; // Hide during active interview
}

export default function InterviewHeader({
  sessionsCount,
  averageScore,
  activeTab,
  setActiveTab,
  hideHeader,
}: InterviewHeaderProps) {
  if (hideHeader) return null;

  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/5 pb-6 w-full text-white">
      {/* Left Column: Titles */}
      <div className="space-y-1.5">
        <h1 className="text-3xl font-black tracking-tight flex items-center gap-2 select-none">
          Mock Interview 🎙️
        </h1>
        <p className="text-sm text-white/50 leading-relaxed font-medium">
          Conduct simulated AI interviews, speak or type your answers, and receive detailed evaluation sheets to perfect your performance.
        </p>
      </div>

      {/* Right Column: Stats Badges + History Button */}
      <div className="flex flex-wrap items-center gap-3 select-none">
        <span className="text-[10px] text-white/50 font-black uppercase tracking-wider bg-white/5 border border-white/5 px-2.5 py-1.5 rounded-lg shadow leading-none">
          {sessionsCount} Sessions Completed
        </span>

        <span className="flex items-center gap-1.5 px-3 py-1.5 bg-[#6C63FF]/15 border border-[#6C63FF]/30 text-white text-xs font-black rounded-xl leading-none">
          <Award className="w-3.5 h-3.5 text-primary" />
          Avg Score: {averageScore}%
        </span>

        {activeTab === "practice" ? (
          <button
            type="button"
            onClick={() => setActiveTab("history")}
            className="flex items-center gap-1.5 text-[10px] font-black uppercase text-secondary hover:text-white bg-secondary/5 hover:bg-secondary/10 border border-secondary/20 hover:border-secondary/35 px-3 py-1.5 rounded-xl transition-all cursor-pointer leading-none"
          >
            <History className="w-3.5 h-3.5" /> View History
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setActiveTab("practice")}
            className="flex items-center gap-1.5 text-[10px] font-black uppercase text-primary hover:text-white bg-primary/5 hover:bg-primary/10 border border-primary/20 hover:border-primary/35 px-3 py-1.5 rounded-xl transition-all cursor-pointer leading-none"
          >
            <PlayCircle className="w-3.5 h-3.5" /> Practice Now
          </button>
        )}
      </div>
    </div>
  );
}

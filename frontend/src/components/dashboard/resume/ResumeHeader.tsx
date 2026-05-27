// src/components/dashboard/resume/ResumeHeader.tsx
"use client";

import { motion } from "framer-motion";
import { RefreshCw } from "lucide-react";

interface ResumeHeaderProps {
  hasResults: boolean;
  onReset: () => void;
  analyzedAt: string | null;
}

export default function ResumeHeader({
  hasResults,
  onReset,
  analyzedAt,
}: ResumeHeaderProps) {
  
  const getRelativeTimeString = (timeStr: string): string => {
    const d = new Date(timeStr);
    const now = new Date();
    const diffMs = now.getTime() - d.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  };

  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/5 pb-6 w-full text-white">
      {/* Title block */}
      <div className="space-y-1.5">
        <h1 className="text-3xl font-black tracking-tight flex items-center gap-2">
          Resume Scanner 📄
        </h1>
        <p className="text-sm text-white/50 leading-relaxed font-medium">
          AI-powered ATS analysis, keyword gap tracking, and company‑targeted resume builder templates.
        </p>
      </div>

      {/* Right side last analyzed badges */}
      {hasResults && (
        <div className="flex items-center gap-3 select-none">
          {analyzedAt && (
            <span className="text-[10px] text-white/40 font-black uppercase tracking-wider bg-white/5 border border-white/5 px-2.5 py-1.5 rounded-lg shadow leading-none">
              Analyzed: {getRelativeTimeString(analyzedAt)}
            </span>
          )}
          
          <button
            type="button"
            onClick={onReset}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/5 text-white/80 hover:text-white text-xs font-black rounded-xl transition-all cursor-pointer shadow"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Re-Upload
          </button>
        </div>
      )}
    </div>
  );
}

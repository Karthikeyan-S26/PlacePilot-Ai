// src/components/dashboard/resume/KeywordAnalysis.tsx
"use client";

import { motion, Variants } from "framer-motion";
import { CheckCircle, AlertOctagon, Sparkles } from "lucide-react";
import { KeywordItem, MissingKeywordItem } from "../../../hooks/useResume";

interface KeywordAnalysisProps {
  foundKeywords: KeywordItem[];
  missingKeywords: MissingKeywordItem[];
  targetCompany: string;
}

export default function KeywordAnalysis({
  foundKeywords,
  missingKeywords,
  targetCompany,
}: KeywordAnalysisProps) {
  
  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  // Importance dot color mapping
  const getDotClass = (importance: string) => {
    if (importance === "HIGH") return "bg-[#00D4AA]";
    return "bg-[#00D4AA]/40";
  };

  // Missing importance badge mapping
  const getMissingBadge = (importance: string) => {
    switch (importance) {
      case "CRITICAL":
        return { label: "Critical", class: "bg-red-500/10 border-red-500/20 text-[#FF6B6B]" };
      case "IMPORTANT":
        return { label: "Important", class: "bg-orange-500/10 border-orange-500/20 text-orange-400" };
      default:
        return { label: "Nice to have", class: "bg-white/5 border-white/5 text-white/50" };
    }
  };

  // Top 3 most critical missing keywords
  const topCriticalMissing = missingKeywords
    .filter((item) => item.importance === "CRITICAL")
    .slice(0, 3);

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full text-white select-none"
    >
      
      {/* COLUMN 1: KEYWORDS FOUND */}
      <div className="bg-[#12121A]/60 border border-white/5 p-6 rounded-2xl shadow-xl backdrop-blur-xl relative overflow-hidden flex flex-col justify-between min-h-[300px]">
        <div className="space-y-4">
          <h3 className="text-xs font-black uppercase tracking-wider flex items-center gap-2 border-b border-white/5 pb-2 text-secondary">
            <CheckCircle className="w-4 h-4 text-[#00D4AA]" /> Keywords Found ✅
          </h3>

          <div className="flex flex-wrap gap-2.5 max-h-52 overflow-y-auto pr-1">
            {foundKeywords.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#00D4AA]/10 border border-[#00D4AA]/20 text-xs font-semibold"
              >
                {/* Importance dot */}
                <span className={`w-1.5 h-1.5 rounded-full ${getDotClass(item.importance)}`} />
                <span className="text-white/90">{item.keyword}</span>
                <span className="text-[10px] text-white/40 font-bold ml-1">×{item.frequency}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="text-[10px] text-white/35 font-bold uppercase tracking-wide leading-none select-none pt-4 border-t border-white/5">
          ✓ Found {foundKeywords.length} core technical keyword parameters
        </p>
      </div>

      {/* COLUMN 2: MISSING KEYWORDS */}
      <div className="bg-[#12121A]/60 border border-white/5 p-6 rounded-2xl shadow-xl backdrop-blur-xl relative overflow-hidden flex flex-col justify-between min-h-[300px]">
        <div className="space-y-4">
          <h3 className="text-xs font-black uppercase tracking-wider flex items-center gap-2 border-b border-white/5 pb-2 text-[#FF6B6B]">
            <AlertOctagon className="w-4 h-4 text-[#FF6B6B]" /> Missing Keywords ❌
          </h3>

          <div className="flex flex-wrap gap-2.5 max-h-40 overflow-y-auto pr-1">
            {missingKeywords.map((item, idx) => {
              const badge = getMissingBadge(item.importance);
              return (
                <div
                  key={idx}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/5 text-xs font-semibold relative group cursor-help transition-colors hover:bg-white/10"
                >
                  <span className="text-white/80">{item.keyword}</span>
                  <span className={`px-1.5 py-0.5 rounded text-[8px] font-black uppercase border select-none ${badge.class}`}>
                    {badge.label}
                  </span>
                  
                  {/* CSS Tooltip on hover */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block bg-[#12121A] border border-white/10 text-[9px] font-bold text-white px-2.5 py-1.5 rounded-lg shadow-2xl backdrop-blur-md select-none pointer-events-none whitespace-nowrap z-20">
                    Appears in {item.matchRate}% of {targetCompany} specifications
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Fix Box at bottom */}
        {topCriticalMissing.length > 0 && (
          <div className="mt-4 p-3 bg-[#FF6B6B]/5 border border-[#FF6B6B]/15 rounded-xl flex items-start gap-2.5 relative select-none">
            <div className="p-1 bg-[#FF6B6B]/10 border border-[#FF6B6B]/25 rounded-md text-[#FF6B6B] flex-shrink-0">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <div className="space-y-1">
              <h4 className="text-[10px] font-black text-white uppercase tracking-wider">
                💡 Quick Fix recommendations:
              </h4>
              <p className="text-[10px] text-white/70 leading-normal font-medium">
                Add <span className="text-[#FF6B6B] font-bold">{topCriticalMissing.map(m => `'${m.keyword}'`).join(", ")}</span> to your skills matrix immediately to pass initial screening.
              </p>
            </div>
          </div>
        )}
      </div>

    </motion.div>
  );
}

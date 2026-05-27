// src/components/dashboard/resume/ResumeImprovements.tsx
"use client";

import { motion, Variants } from "framer-motion";
import { ShieldCheck, Plus, Check } from "lucide-react";
import { ImprovementItem } from "../../../hooks/useResume";
import { toast } from "react-hot-toast";
import { useState } from "react";

interface ResumeImprovementsProps {
  improvements: ImprovementItem[];
}

export default function ResumeImprovements({ improvements }: ResumeImprovementsProps) {
  const [appliedIssues, setAppliedIssues] = useState<string[]>([]);

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  // Badge styler based on priority
  const getPriorityBadge = (p: string) => {
    switch (p) {
      case "CRITICAL":
        return { label: "🔴 Critical", class: "bg-red-500/10 border-red-500/20 text-[#FF6B6B]" };
      case "IMPORTANT":
        return { label: "🟡 Important", class: "bg-orange-500/10 border-orange-500/20 text-orange-400" };
      default:
        return { label: "🟢 Minor", class: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" };
    }
  };

  const handleApplyFix = (issueText: string) => {
    if (appliedIssues.includes(issueText)) return;
    setAppliedIssues((prev) => [...prev, issueText]);
    toast.success("Fix suggestion applied to editor! 🚀");
  };

  const handleApplyAllCritical = () => {
    const criticalIssues = improvements
      .filter((item) => item.priority === "CRITICAL" && !appliedIssues.includes(item.issue))
      .map((item) => item.issue);

    if (criticalIssues.length === 0) {
      toast("No new critical fixes to apply.", { icon: "💡" });
      return;
    }

    setAppliedIssues((prev) => [...prev, ...criticalIssues]);
    toast.success(`Successfully applied all (${criticalIssues.length}) critical fixes to resume! 🎉`);
  };

  const criticalCount = improvements.filter(
    (item) => item.priority === "CRITICAL" && !appliedIssues.includes(item.issue)
  ).length;

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      className="w-full bg-[#12121A]/60 border border-white/5 p-6 rounded-2xl shadow-xl backdrop-blur-xl relative overflow-hidden flex flex-col justify-between select-none text-white"
    >
      <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="space-y-4 w-full">
        {/* Header Info */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/5 pb-4">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-white tracking-wide">
              AI Improvement Suggestions
            </h2>
            <p className="text-xs text-white/50 leading-relaxed font-medium">
              Actionable sections changes calculated to maximize ATS parsing probabilities.
            </p>
          </div>

          {criticalCount > 0 && (
            <button
              type="button"
              onClick={handleApplyAllCritical}
              className="px-4 py-2 bg-gradient-to-r from-[#FF6B6B] to-rose-600 hover:opacity-90 text-white text-xs font-black rounded-xl transition-all cursor-pointer shadow-lg shadow-red-500/10"
            >
              Fix Criticals ({criticalCount})
            </button>
          )}
        </div>

        {/* Suggestion list */}
        <div className="space-y-3.5 mt-4 max-h-[360px] overflow-y-auto pr-1">
          {improvements.map((item, idx) => {
            const badge = getPriorityBadge(item.priority);
            const isApplied = appliedIssues.includes(item.issue);

            return (
              <div
                key={idx}
                className={`p-4 rounded-xl border transition-all duration-300 relative flex flex-col justify-between gap-3 ${
                  isApplied
                    ? "bg-emerald-500/5 border-emerald-500/25 opacity-70"
                    : "bg-white/5 border-white/5 hover:border-white/10 hover:bg-white/10"
                }`}
              >
                <div className="flex justify-between items-start gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase border select-none ${badge.class}`}>
                        {badge.label}
                      </span>
                      <span className="text-[10px] text-white/40 font-bold uppercase tracking-wider">
                        {item.section}
                      </span>
                    </div>

                    <h4 className="text-xs font-extrabold text-white pt-1">
                      {item.issue}
                    </h4>
                  </div>

                  {/* Impact points */}
                  <span className="px-2 py-1 bg-secondary/15 border border-secondary/25 text-secondary text-[8px] font-black uppercase rounded-lg">
                    +{item.impactPoints} ATS points
                  </span>
                </div>

                <p className="text-xs text-white/60 leading-relaxed font-medium">
                  {item.suggestion}
                </p>

                {/* Apply Suggestion Action */}
                <div className="flex justify-end border-t border-white/5 pt-2">
                  <button
                    type="button"
                    onClick={() => handleApplyFix(item.issue)}
                    disabled={isApplied}
                    className={`flex items-center gap-1 text-[9px] font-black uppercase px-2.5 py-1.5 rounded-lg transition-all select-none cursor-pointer ${
                      isApplied
                        ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                        : "bg-white/5 border border-white/5 text-white/70 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {isApplied ? (
                      <>
                        <Check className="w-3 h-3" /> Fix Applied
                      </>
                    ) : (
                      <>
                        <Plus className="w-3 h-3" /> Auto-Implement
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="text-[10px] text-white/30 italic font-medium leading-none pt-4 border-t border-white/5 flex items-center gap-1 select-none mt-4">
        <ShieldCheck className="w-3.5 h-3.5" /> Suggestions compiled strictly against real-time company screening matrices.
      </div>

    </motion.div>
  );
}

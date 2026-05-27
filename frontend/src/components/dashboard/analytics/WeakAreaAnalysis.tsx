// src/components/dashboard/analytics/WeakAreaAnalysis.tsx
"use client";

import { motion, Variants } from "framer-motion";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
} from "recharts";
import { Sparkles, AlertCircle } from "lucide-react";
import { HeatmapData } from "../../../types/index";

interface WeakAreaAnalysisProps {
  weakAreas: HeatmapData[];
}

export default function WeakAreaAnalysis({ weakAreas }: WeakAreaAnalysisProps) {
  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  // Safe categorization mapper
  const getCategoryName = (cat: string) => {
    switch (cat) {
      case "DSA":
        return "Data Structures";
      case "DBMS":
        return "Database Systems";
      case "OS":
        return "Operating Systems";
      case "QUANT":
        return "Quantitative Aptitude";
      case "LOGICAL":
        return "Logical Reasoning";
      case "VERBAL":
        return "Verbal Ability";
      default:
        return cat;
    }
  };

  // Re-format weakAreas for RadarChart
  const radarData = weakAreas.map((item) => ({
    subject: item.category,
    Score: item.averageScore || 0,
  }));

  // Style helper for pills
  const getStrengthStyle = (score: number) => {
    if (score >= 80) return { label: "Strong ↑", pillBg: "bg-secondary/15 border-secondary/30 text-secondary", color: "bg-[#00D4AA]" };
    if (score >= 60) return { label: "Average →", pillBg: "bg-orange-500/15 border-orange-500/30 text-orange-400", color: "bg-orange-400" };
    return { label: "Weak ↓", pillBg: "bg-[#FF6B6B]/15 border-[#FF6B6B]/30 text-[#FF6B6B]", color: "bg-[#FF6B6B]" };
  };

  // Sort: WEAK (<60), then AVERAGE (60-79), then STRONG (>=80)
  const sortedBreakdown = [...weakAreas].sort((a, b) => {
    const scoreA = a.averageScore || 0;
    const scoreB = b.averageScore || 0;
    return scoreA - scoreB; // Ascending order loads smallest/weakest scores first
  });

  const weakestCategory = sortedBreakdown[0];
  const weakestName = weakestCategory ? getCategoryName(weakestCategory.category) : "Operating Systems";
  const weakestScore = weakestCategory?.averageScore || 38;

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      className="w-full bg-[#12121A]/60 border border-white/5 p-6 rounded-2xl shadow-xl backdrop-blur-xl relative overflow-hidden"
    >
      <div className="absolute bottom-[-50px] left-[-50px] w-64 h-64 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header Info */}
      <div className="space-y-1 mb-6">
        <h2 className="text-lg font-bold text-white tracking-wide">
          Topic Strength Analysis
        </h2>
        <p className="text-xs text-white/50 leading-relaxed font-medium">
          Detailed cognitive skill analysis to guide focus areas.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 items-center">
        {/* LEFT RadarChart (60%) */}
        <div className="w-full lg:w-[45%] h-64 flex items-center justify-center relative select-none">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
              <PolarGrid stroke="rgba(255, 255, 255, 0.05)" />
              <PolarAngleAxis
                dataKey="subject"
                tick={{ fill: "rgba(255, 255, 255, 0.45)", fontSize: 10, fontWeight: "bold" }}
              />
              <PolarRadiusAxis
                angle={30}
                domain={[0, 100]}
                tick={{ fill: "rgba(255, 255, 255, 0.25)", fontSize: 8 }}
                axisLine={false}
              />
              <Radar
                name="Score"
                dataKey="Score"
                stroke="#6C63FF"
                fill="#6C63FF"
                fillOpacity={0.25}
                isAnimationActive={true}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* RIGHT Breakdown list (40%) */}
        <div className="flex-1 w-full space-y-4">
          {sortedBreakdown.map((item, idx) => {
            const score = item.averageScore || 0;
            const style = getStrengthStyle(score);
            const fullName = getCategoryName(item.category);
            const isWeak = score < 60;

            return (
              <div key={idx} className="space-y-2">
                <div className="flex justify-between items-center text-xs font-semibold">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white">{fullName}</span>
                    {isWeak && (
                      <span className="px-1.5 py-0.5 rounded bg-red-500/10 border border-red-500/20 text-[#FF6B6B] text-[8px] font-black uppercase tracking-wide">
                        Priority
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase border select-none ${style.pillBg}`}>
                      {style.label}
                    </span>
                    <span className="text-white font-extrabold">{score}%</span>
                  </div>
                </div>

                {/* Progress bar gauge */}
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden w-full relative">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${score}%` }}
                    transition={{ duration: 1, delay: idx * 0.1, ease: "easeOut" }}
                    className={`h-full rounded-full ${style.color}`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* AI Insight Box at bottom */}
      <div className="mt-6 p-4 bg-white/5 border border-white/5 rounded-xl flex items-start gap-3 relative overflow-hidden select-none">
        <div className="p-2 bg-primary/10 border border-primary/25 rounded-lg text-primary flex-shrink-0">
          <Sparkles className="w-4 h-4 animate-pulse" />
        </div>
        <div className="space-y-1">
          <h4 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-1">
            💡 AI Strength Insight
          </h4>
          <p className="text-xs text-white/70 leading-normal font-medium">
            Your weakest area is <span className="text-[#FF6B6B] font-bold">{weakestName} ({weakestScore}%)</span>.
            Students who improve {weakestCategory?.category || "OS"} to 60%+ see an average <span className="text-[#00D4AA] font-bold">15-point readiness score increase</span> in eligibility matching.
          </p>
        </div>
      </div>

    </motion.div>
  );
}

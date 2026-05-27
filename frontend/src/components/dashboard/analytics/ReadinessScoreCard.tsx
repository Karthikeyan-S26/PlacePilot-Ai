// src/components/dashboard/analytics/ReadinessScoreCard.tsx
"use client";

import { useEffect, useState } from "react";
import { motion, Variants } from "framer-motion";
import {
  RadialBarChart,
  RadialBar,
  ResponsiveContainer,
  PolarAngleAxis,
} from "recharts";
import { Sparkles, TrendingUp } from "lucide-react";

interface ReadinessScoreCardProps {
  score: number;
  roadmapDone: number;
  roadmapTotal: number;
  averageAssessmentScore: number;
  credibilityScore: number;
  streakDays: number;
}

export default function ReadinessScoreCard({
  score,
  roadmapDone,
  roadmapTotal,
  averageAssessmentScore,
  credibilityScore,
  streakDays,
}: ReadinessScoreCardProps) {
  const [animatedScore, setAnimatedScore] = useState(0);

  // Animated count-up on mount (1.5 seconds)
  useEffect(() => {
    let start = 0;
    const duration = 1500;
    const increment = Math.ceil(score / (duration / 16));
    const timer = setInterval(() => {
      start += increment;
      if (start >= score) {
        setAnimatedScore(score);
        clearInterval(timer);
      } else {
        setAnimatedScore(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [score]);

  // Determine readiness title and colors
  const getBadgeDetails = (val: number) => {
    if (val >= 90) return { label: "🏆 Interview Ready", bg: "bg-amber-500/15 border-amber-500/30 text-amber-400" };
    if (val >= 70) return { label: "✅ Nearly Ready", bg: "bg-secondary/15 border-secondary/30 text-secondary" };
    if (val >= 50) return { label: "📈 Good Progress", bg: "bg-orange-500/15 border-orange-500/30 text-orange-400" };
    return { label: "🎯 Keep Preparing", bg: "bg-red-500/15 border-red-500/30 text-red-400" };
  };

  const badge = getBadgeDetails(score);

  // Formatting percentages for the progress bars
  const roadmapPercent = Math.round((roadmapDone / roadmapTotal) * 100);
  const streakPercent = Math.min(Math.round((streakDays / 30) * 100), 100);

  const breakdownRows = [
    {
      label: "Assessment Performance",
      weight: "45% weight",
      valueText: `Avg Score: ${averageAssessmentScore}%`,
      percent: averageAssessmentScore,
      color: "bg-[#6C63FF]", // Purple
    },
    {
      label: "Roadmap Completion",
      weight: "35% weight",
      valueText: `${roadmapDone} of ${roadmapTotal} topics done`,
      percent: roadmapPercent,
      color: "bg-[#00D4AA]", // Teal
    },
    {
      label: "Assessment Integrity",
      weight: "10% weight",
      valueText: `Credibility Score: ${credibilityScore}%`,
      percent: credibilityScore,
      color: "bg-emerald-400", // Green
    },
    {
      label: "Streak Consistency",
      weight: "10% weight",
      valueText: `${streakDays}-day streak active`,
      percent: streakPercent,
      color: "bg-orange-400", // Orange
    },
  ];

  // Radial Bar Data formatted precisely for Recharts
  const chartData = [
    {
      name: "Readiness",
      value: score,
      fill: "url(#readinessGradient)",
    },
  ];

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      className="w-full bg-[#12121A]/60 border border-white/5 p-6 rounded-2xl shadow-xl backdrop-blur-xl relative overflow-hidden flex flex-col lg:flex-row gap-8 items-center justify-between"
    >
      {/* Background neon glows */}
      <div className="absolute top-[-50px] left-[-50px] w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-50px] right-[-50px] w-64 h-64 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />

      {/* Left content row (60%) */}
      <div className="flex-1 w-full space-y-6 z-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-[10px] text-white/50 font-black tracking-widest uppercase flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-secondary animate-pulse" /> Seeding Platform Metrics
          </span>
          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase border select-none ${badge.bg}`}>
            {badge.label}
          </span>
        </div>

        <div className="space-y-1">
          <h2 className="text-xl font-bold text-white tracking-wide">
            Placement Readiness Score
          </h2>
          <div className="flex items-baseline gap-2">
            <span className="text-6xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary via-[#9d97ff] to-secondary tracking-tight select-none">
              {animatedScore}
            </span>
            <span className="text-sm font-semibold text-white/40">/ 100</span>
          </div>
        </div>

        {/* Linear Weight Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          {breakdownRows.map((row, idx) => (
            <div key={idx} className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-white">{row.label}</span>
                <span className="text-[10px] text-white/40 font-bold">{row.weight}</span>
              </div>
              
              <div className="h-2 bg-white/5 rounded-full overflow-hidden w-full relative">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${row.percent}%` }}
                  transition={{ duration: 1.2, delay: idx * 0.15, ease: "easeOut" }}
                  className={`h-full rounded-full ${row.color}`}
                />
              </div>

              <span className="text-[10px] text-white/60 font-semibold block leading-none">
                {row.valueText}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2 border-t border-white/5 pt-4 text-xs font-semibold">
          <span className="text-emerald-400 flex items-center gap-0.5">
            <TrendingUp className="w-4 h-4" /> +5 points this week
          </span>
          <span className="text-white/35">•</span>
          <span className="text-white/40">Updated just now</span>
        </div>
      </div>

      {/* Right radial visualizer (40%) */}
      <div className="w-60 h-60 flex-shrink-0 flex items-center justify-center relative select-none z-10">
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart
            cx="50%"
            cy="50%"
            innerRadius="75%"
            outerRadius="100%"
            barSize={12}
            data={chartData}
            startAngle={225}
            endAngle={-45}
          >
            {/* Gradient definition */}
            <defs>
              <linearGradient id="readinessGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6C63FF" />
                <stop offset="100%" stopColor="#00D4AA" />
              </linearGradient>
            </defs>

            <PolarAngleAxis
              type="number"
              domain={[0, 100]}
              angleAxisId={0}
              tick={false}
            />

            <RadialBar
              background={{ fill: "rgba(255, 255, 255, 0.05)" }}
              dataKey="value"
              cornerRadius={8}
            />
          </RadialBarChart>
        </ResponsiveContainer>

        {/* Score overlay display in center */}
        <div className="absolute flex flex-col items-center justify-center text-center">
          <span className="text-4xl font-black text-white leading-none">
            {animatedScore}%
          </span>
          <span className="text-[10px] text-white/40 font-bold uppercase tracking-wider mt-1.5">
            Readiness
          </span>
        </div>
      </div>
    </motion.div>
  );
}

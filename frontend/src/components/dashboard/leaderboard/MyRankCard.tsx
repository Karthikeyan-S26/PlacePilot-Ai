// src/components/dashboard/leaderboard/MyRankCard.tsx
"use client";

import { motion, Variants } from "framer-motion";
import { TrendingUp, Flame, Zap, Award } from "lucide-react";
import { LeaderboardUserItem, LeaderboardMetric } from "../../../hooks/useLeaderboard";

interface MyRankCardProps {
  currentUserRank: LeaderboardUserItem | null;
  metric: LeaderboardMetric;
  scopeLabel: string;
}

export default function MyRankCard({
  currentUserRank,
  metric,
  scopeLabel,
}: MyRankCardProps) {
  
  if (!currentUserRank) return null;

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: -15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
  };

  const getMetricLabel = (m: LeaderboardMetric, val: number) => {
    switch (m) {
      case "XP":
        return (
          <span className="flex items-center gap-1 text-white">
            <Zap className="w-3.5 h-3.5 text-primary fill-primary" /> {val} XP
          </span>
        );
      case "STREAK":
        return (
          <span className="flex items-center gap-1 text-white">
            <Flame className="w-3.5 h-3.5 text-orange-400 fill-orange-400" /> 🔥 {val} Days
          </span>
        );
      case "READINESS":
        return (
          <span className="flex items-center gap-1 text-white">
            <Award className="w-3.5 h-3.5 text-secondary" /> {val}% Readiness
          </span>
        );
    }
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      className="w-full bg-gradient-to-r from-[#6C63FF]/10 to-[#00D4AA]/5 border border-white/10 p-4 rounded-2xl shadow-lg backdrop-blur-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-4 select-none"
    >
      {/* Background soft glowing blur */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

      {/* Left: Large Rank number */}
      <div className="flex items-center gap-4 w-full md:w-auto">
        <div className="flex flex-col text-center sm:text-left">
          <span className="text-[9px] text-white/40 font-black uppercase tracking-widest leading-none">Your Rank</span>
          <span className="text-3xl sm:text-4xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary leading-none tracking-tight select-none mt-1">
            #{currentUserRank.rank}
          </span>
          <span className="text-[10px] text-white/50 font-bold block mt-1">
            {scopeLabel}
          </span>
        </div>

        <div className="w-[1px] h-10 bg-white/10 hidden sm:block" />

        {/* Center: User identity */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center font-black text-xs text-white shadow-md">
            ME
          </div>
          <div>
            <h3 className="text-sm font-black text-white leading-tight flex items-center gap-1.5">
              You
              <span className="px-1.5 py-0.5 rounded bg-primary/20 border border-primary/35 text-white text-[8px] font-black uppercase tracking-wide">
                Active
              </span>
            </h3>
            <p className="text-[10px] text-white/50 font-bold mt-1">
              VIT Vellore • Target: {currentUserRank.targetCompany}
            </p>
          </div>
        </div>
      </div>

      {/* Right: Metrics progressions */}
      <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto justify-between md:justify-end">
        {/* Metric value display */}
        <div className="bg-[#0A0A0F] border border-white/5 px-4 py-2 rounded-xl text-xs font-black select-none">
          {getMetricLabel(metric, currentUserRank.scoreValue)}
        </div>

        {/* Progression and climber metrics */}
        <div className="space-y-1.5 w-full sm:w-auto min-w-[180px]">
          <div className="flex justify-between items-center text-[9px] font-extrabold">
            <span className="text-emerald-400 flex items-center gap-0.5">
              <TrendingUp className="w-3.5 h-3.5" /> ↑ {currentUserRank.rankChange} positions this week
            </span>
            <span className="text-white/40">142 XP to reach #{currentUserRank.rank - 1}</span>
          </div>

          {/* Mini progress bar */}
          <div className="h-1 bg-white/5 rounded-full overflow-hidden w-full relative">
            <div className="h-full rounded-full bg-secondary w-3/4" />
          </div>
        </div>
      </div>

    </motion.div>
  );
}

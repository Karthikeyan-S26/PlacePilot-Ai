// src/components/dashboard/leaderboard/TopThreePodium.tsx
"use client";

import { motion, Variants } from "framer-motion";
import { Zap, Flame, Award } from "lucide-react";
import { LeaderboardUserItem, LeaderboardMetric } from "../../../hooks/useLeaderboard";

interface TopThreePodiumProps {
  topThree: LeaderboardUserItem[];
  metric: LeaderboardMetric;
}

export default function TopThreePodium({ topThree, metric }: TopThreePodiumProps) {
  // Safe mapper if topThree list has less than 3 elements (highly unlikely but good standard practice)
  const first = topThree[0] || null;
  const second = topThree[1] || null;
  const third = topThree[2] || null;

  const getMetricIcon = (m: LeaderboardMetric) => {
    switch (m) {
      case "XP":
        return <Zap className="w-3.5 h-3.5 text-primary fill-primary" />;
      case "STREAK":
        return <Flame className="w-3.5 h-3.5 text-orange-400 fill-orange-400" />;
      case "READINESS":
        return <Award className="w-3.5 h-3.5 text-secondary" />;
    }
  };

  const getMetricValueText = (m: LeaderboardMetric, val: number) => {
    switch (m) {
      case "XP":
        return `${val} XP`;
      case "STREAK":
        return `🔥 ${val} days`;
      case "READINESS":
        return `${val}% Score`;
    }
  };

  // Animation variants
  const podiumVariants: Variants = {
    hidden: { y: 150, opacity: 0 },
    visible: (custom: number) => ({
      y: 0,
      opacity: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 15,
        delay: custom * 0.2,
      },
    }),
  };

  const crownVariants: Variants = {
    hidden: { scale: 0, y: 10 },
    visible: {
      scale: 1,
      y: [0, -6, 0],
      transition: {
        scale: { delay: 0.8, type: "spring" as const },
        y: {
          delay: 1.0,
          repeat: Infinity,
          duration: 1.8,
          ease: "easeInOut",
        },
      },
    },
  };

  return (
    <div className="w-full flex flex-col items-center py-8 relative overflow-hidden select-none">
      
      {/* Background ambient light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      {/* Main podium stack */}
      <div className="flex items-end justify-center gap-3 sm:gap-6 w-full max-w-2xl px-4 mt-6">
        
        {/* 2ND PLACE PODIUM (SILVER - LEFT) */}
        {second && (
          <motion.div
            custom={1}
            variants={podiumVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center flex-1 max-w-[160px]"
          >
            {/* User Card */}
            <div className="bg-[#12121A]/80 border border-white/5 p-4 rounded-t-2xl text-center space-y-2.5 w-full shadow-lg relative flex flex-col items-center">
              <span className="absolute top-2 left-2 text-xs">🥈</span>
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-slate-400 to-slate-200 p-0.5 flex items-center justify-center">
                <div className="w-full h-full rounded-full bg-[#0A0A0F] flex items-center justify-center font-black text-xs text-white">
                  {second.avatarInitials}
                </div>
              </div>
              <div>
                <p className="font-extrabold text-xs text-white leading-tight truncate max-w-full">
                  {second.name}
                </p>
                <p className="text-[9px] text-white/40 font-bold truncate mt-0.5 max-w-full">
                  {second.collegeName}
                </p>
              </div>
              <div className="flex items-center gap-1 bg-white/5 px-2 py-1 rounded-lg text-[9px] font-black uppercase text-white/70 leading-none">
                {getMetricIcon(metric)}
                {getMetricValueText(metric, second.scoreValue)}
              </div>
            </div>
            {/* Podium Block */}
            <div className="w-full h-20 bg-gradient-to-t from-[#1E293B] to-[#334155]/60 rounded-b-2xl border-t border-white/10 flex items-center justify-center shadow-inner">
              <span className="text-2xl font-black text-slate-400 select-none">2</span>
            </div>
          </motion.div>
        )}

        {/* 1ST PLACE PODIUM (GOLD - CENTER - HIGHER) */}
        {first && (
          <motion.div
            custom={0}
            variants={podiumVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center flex-1 max-w-[180px] z-10 -translate-y-2"
          >
            {/* Floating Gold Crown */}
            <motion.div
              variants={crownVariants}
              initial="hidden"
              animate="visible"
              className="mb-1 text-amber-400"
            >
              <svg className="w-8 h-8 drop-shadow-[0_0_8px_rgba(245,158,11,0.6)]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M5 16L3 5l5 5 4-7 4 7 5-5-2 11H5zm14 3c0 .6-.4 1-1 1H6c-.6 0-1-.4-1-1v-1h14v1z" />
              </svg>
            </motion.div>

            {/* User Card */}
            <div className="bg-[#12121A] border-2 border-amber-500/35 p-5 rounded-t-2xl text-center space-y-3 w-full shadow-2xl relative flex flex-col items-center">
              <span className="absolute top-2 left-2 text-xs">👑</span>
              <div className="w-14 h-14 rounded-full bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-300 p-0.5 flex items-center justify-center shadow-[0_0_12px_rgba(245,158,11,0.25)]">
                <div className="w-full h-full rounded-full bg-[#0A0A0F] flex items-center justify-center font-black text-sm text-white">
                  {first.avatarInitials}
                </div>
              </div>
              <div>
                <p className="font-extrabold text-sm text-amber-400 leading-tight truncate max-w-full">
                  {first.name}
                </p>
                <p className="text-[10px] text-white/40 font-bold truncate mt-0.5 max-w-full">
                  {first.collegeName}
                </p>
              </div>
              <div className="flex items-center gap-1 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1.5 rounded-lg text-[10px] font-black uppercase text-amber-400 leading-none">
                {getMetricIcon(metric)}
                {getMetricValueText(metric, first.scoreValue)}
              </div>
            </div>
            {/* Podium Block */}
            <div className="w-full h-28 bg-gradient-to-t from-[#78350F] to-[#B45309]/60 rounded-b-2xl border-t border-amber-500/20 flex items-center justify-center shadow-inner relative">
              <span className="text-3xl font-black text-amber-500 select-none">1</span>
            </div>
          </motion.div>
        )}

        {/* 3RD PLACE PODIUM (BRONZE - RIGHT) */}
        {third && (
          <motion.div
            custom={2}
            variants={podiumVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center flex-1 max-w-[160px]"
          >
            {/* User Card */}
            <div className="bg-[#12121A]/80 border border-white/5 p-4 rounded-t-2xl text-center space-y-2.5 w-full shadow-lg relative flex flex-col items-center">
              <span className="absolute top-2 left-2 text-xs">🥉</span>
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-amber-700 to-amber-900 p-0.5 flex items-center justify-center">
                <div className="w-full h-full rounded-full bg-[#0A0A0F] flex items-center justify-center font-black text-xs text-white">
                  {third.avatarInitials}
                </div>
              </div>
              <div>
                <p className="font-extrabold text-xs text-white leading-tight truncate max-w-full">
                  {third.name}
                </p>
                <p className="text-[9px] text-white/40 font-bold truncate mt-0.5 max-w-full">
                  {third.collegeName}
                </p>
              </div>
              <div className="flex items-center gap-1 bg-white/5 px-2 py-1 rounded-lg text-[9px] font-black uppercase text-white/70 leading-none">
                {getMetricIcon(metric)}
                {getMetricValueText(metric, third.scoreValue)}
              </div>
            </div>
            {/* Podium Block */}
            <div className="w-full h-16 bg-gradient-to-t from-[#451A03] to-[#78350F]/60 rounded-b-2xl border-t border-white/10 flex items-center justify-center shadow-inner">
              <span className="text-xl font-black text-amber-700 select-none">3</span>
            </div>
          </motion.div>
        )}

      </div>
    </div>
  );
}

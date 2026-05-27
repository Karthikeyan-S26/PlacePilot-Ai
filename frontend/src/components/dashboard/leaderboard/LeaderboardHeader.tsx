// src/components/dashboard/leaderboard/LeaderboardHeader.tsx
"use client";

import { motion } from "framer-motion";
import { Award, Eye, Calendar, Sparkles } from "lucide-react";
import {
  LeaderboardScope,
  LeaderboardMetric,
  LeaderboardTime,
} from "../../../hooks/useLeaderboard";

interface LeaderboardHeaderProps {
  scope: LeaderboardScope;
  setScope: (s: LeaderboardScope) => void;
  metric: LeaderboardMetric;
  setMetric: (m: LeaderboardMetric) => void;
  timeRange: LeaderboardTime;
  setTimeRange: (t: LeaderboardTime) => void;
}

export default function LeaderboardHeader({
  scope,
  setScope,
  metric,
  setMetric,
  timeRange,
  setTimeRange,
}: LeaderboardHeaderProps) {
  
  const scopes: { label: string; value: LeaderboardScope }[] = [
    { label: "My College", value: "COLLEGE" },
    { label: "All India", value: "NATIONAL" },
    { label: "By Company", value: "COMPANY" },
  ];

  const metrics: { label: string; value: LeaderboardMetric }[] = [
    { label: "XP Points", value: "XP" },
    { label: "Streak", value: "STREAK" },
    { label: "Readiness Score", value: "READINESS" },
  ];

  const times: { label: string; value: LeaderboardTime }[] = [
    { label: "This Week", value: "WEEK" },
    { label: "This Month", value: "MONTH" },
    { label: "All Time", value: "ALL" },
  ];

  return (
    <div className="space-y-6 w-full border-b border-white/5 pb-6">
      
      {/* 1. TOP TITLE BLOCK */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1.5">
          <h1 className="text-3xl font-black text-white tracking-tight flex items-center gap-2">
            Leaderboard 🏆
          </h1>
          <p className="text-sm text-white/50 leading-relaxed font-medium">
            Measure your active engineering skills and consistency standings against competitive peers.
          </p>
        </div>

        {/* Dropdown Time Range filter */}
        <div className="flex items-center gap-2 bg-[#12121A] border border-white/5 rounded-xl px-3.5 py-2 select-none">
          <Calendar className="w-4 h-4 text-white/40" />
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value as LeaderboardTime)}
            className="bg-transparent text-xs font-bold text-white outline-none cursor-pointer border-none"
          >
            {times.map((t) => (
              <option key={t.value} value={t.value} className="bg-[#12121A] text-white">
                {t.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 2. DUAL-ROW FILTERS BAR */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white/[0.02] border border-white/5 p-2 rounded-2xl w-full">
        {/* Scope selector tabs (My College | All India | By Company) */}
        <div className="flex items-center gap-1 bg-[#0A0A0F] p-1 border border-white/5 rounded-xl select-none w-full sm:w-auto">
          {scopes.map((s) => {
            const isActive = scope === s.value;
            return (
              <button
                key={s.value}
                type="button"
                onClick={() => setScope(s.value)}
                className={`relative flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-black transition-all cursor-pointer ${
                  isActive ? "text-white" : "text-white/45 hover:text-white/70"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeScopeTab"
                    transition={{ type: "spring" as const, stiffness: 380, damping: 30 }}
                    className="absolute inset-0 bg-[#6C63FF] rounded-lg -z-10"
                  />
                )}
                {s.label}
              </button>
            );
          })}
        </div>

        {/* Secondary Metric Filter underline tabs (XP Points | Streak | Readiness Score) */}
        <div className="flex items-center gap-4 sm:gap-6 px-2 w-full sm:w-auto justify-around sm:justify-start">
          {metrics.map((m) => {
            const isActive = metric === m.value;
            return (
              <button
                key={m.value}
                type="button"
                onClick={() => setMetric(m.value)}
                className={`relative py-2 text-xs font-black transition-all cursor-pointer flex items-center gap-1 ${
                  isActive ? "text-secondary font-black" : "text-white/45 hover:text-white/70"
                }`}
              >
                {m.label}
                {isActive && (
                  <motion.div
                    layoutId="activeMetricUnderline"
                    className="absolute bottom-[-9px] left-0 right-0 h-0.5 bg-[#00D4AA]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

    </div>
  );
}

// src/components/dashboard/analytics/XPProgressChart.tsx
"use client";

import { motion, Variants } from "framer-motion";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Award, Zap, Sparkles } from "lucide-react";
import { XPTimelineItem } from "../../../hooks/useAnalytics";

interface XPProgressChartProps {
  timeline: XPTimelineItem[];
  xpTotal: number;
  currentLevel: number;
  levelTitle: string;
  xpToNextLevel: number;
  xpNextLevelPercent: number;
}

export default function XPProgressChart({
  timeline,
  xpTotal,
  currentLevel,
  levelTitle,
  xpToNextLevel,
  xpNextLevelPercent,
}: XPProgressChartProps) {
  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  // Level up custom node visual marker (gold star)
  const CustomizedDot = (props: any) => {
    const { cx, cy, payload } = props;
    if (payload.milestone) {
      return (
        <svg
          x={cx - 9}
          y={cy - 9}
          width={18}
          height={18}
          viewBox="0 0 24 24"
          fill="currentColor"
          className="text-amber-400 drop-shadow-[0_0_8px_rgba(245,158,11,0.5)] animate-bounce"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      );
    }
    return <circle cx={cx} cy={cy} r={3} fill="#6C63FF" stroke="rgba(255,255,255,0.7)" strokeWidth={1} />;
  };

  // Custom tooltips styling
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-[#12121A]/95 border border-white/10 p-3.5 rounded-xl shadow-2xl backdrop-blur-md text-xs space-y-1.5 select-none min-w-[140px]">
          <p className="font-extrabold text-white/50 leading-none">
            {new Date(data.date).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
            })}
          </p>
          <div className="flex items-center gap-1.5 pt-1">
            <Zap className="w-4 h-4 text-primary fill-primary" />
            <span className="text-sm font-black text-white">{data.amount} XP</span>
          </div>
          {data.milestone && (
            <p className="text-[10px] text-amber-400 font-extrabold flex items-center gap-0.5 border-t border-white/5 pt-1 mt-1 uppercase tracking-wide">
              ⭐ {data.milestone}
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      className="w-full bg-[#12121A]/60 border border-white/5 p-6 rounded-2xl shadow-xl backdrop-blur-xl relative overflow-hidden"
    >
      <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header Info */}
      <div className="space-y-1 mb-6">
        <h2 className="text-lg font-bold text-white tracking-wide">
          XP & Level Progression
        </h2>
        <p className="text-xs text-white/50 leading-relaxed font-medium">
          Track preparation activity levels and structural milestones.
        </p>
      </div>

      {/* Level Summary Card (glassmorphism) */}
      <div className="bg-white/5 border border-white/5 p-4 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4 mb-6 relative overflow-hidden">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/25 text-primary flex items-center justify-center flex-shrink-0 relative">
            <Award className="w-6 h-6 animate-pulse" />
            <span className="absolute bottom-[-3px] right-[-3px] w-5 h-5 bg-[#00D4AA] border-2 border-[#12121A] text-[#12121A] text-[9px] font-black rounded-full flex items-center justify-center">
              {currentLevel}
            </span>
          </div>
          <div>
            <h3 className="text-sm font-black text-white leading-tight flex items-center gap-1.5">
              Level {currentLevel} — {levelTitle}
            </h3>
            <span className="text-[10px] text-white/55 font-bold uppercase tracking-wider block mt-1">
              Rank Title: Contender → Senior Aspirant → Champion
            </span>
          </div>
        </div>

        <div className="w-full sm:w-auto text-center sm:text-right space-y-1.5 flex-1 max-w-[240px]">
          <div className="flex justify-between items-center text-[10px] font-extrabold text-white/60">
            <span>Cumulative XP: <strong className="text-white">{xpTotal} XP</strong></span>
            <span>{xpToNextLevel} XP to Level {currentLevel + 1}</span>
          </div>
          
          <div className="h-2 bg-white/5 rounded-full overflow-hidden w-full relative">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${xpNextLevelPercent}%` }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="h-full rounded-full bg-gradient-to-r from-primary to-[#9d97ff]"
            />
          </div>
        </div>
      </div>

      {/* Area Chart */}
      <div className="h-44 w-full mt-4 select-none">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={timeline}
            margin={{ top: 10, right: 10, left: -25, bottom: 0 }}
          >
            <defs>
              <linearGradient id="xpFillGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#6C63FF" stopOpacity={0.25} />
                <stop offset="100%" stopColor="#6C63FF" stopOpacity={0} />
              </linearGradient>
            </defs>

            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tick={{ fill: "rgba(255, 255, 255, 0.35)", fontSize: 9, fontWeight: "bold" }}
            />

            <YAxis
              tickLine={false}
              axisLine={false}
              tick={{ fill: "rgba(255, 255, 255, 0.35)", fontSize: 9, fontWeight: "bold" }}
            />

            <Tooltip content={<CustomTooltip />} />

            <Area
              type="monotone"
              dataKey="amount"
              stroke="#6C63FF"
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#xpFillGradient)"
              dot={<CustomizedDot />}
              isAnimationActive={true}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="text-[10px] text-white/30 font-extrabold uppercase mt-3 flex items-center gap-1 leading-none select-none">
        <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Stars indicate level milestones. Keep leveling up to unlock badges!
      </div>

    </motion.div>
  );
}

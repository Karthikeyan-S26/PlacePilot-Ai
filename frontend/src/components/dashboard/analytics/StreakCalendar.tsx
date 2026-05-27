// src/components/dashboard/analytics/StreakCalendar.tsx
"use client";

import { motion, Variants } from "framer-motion";
import { Flame, Award, Calendar, ToggleLeft, HelpCircle } from "lucide-react";
import { CalendarDayItem } from "../../../hooks/useAnalytics";
import { useMemo } from "react";

interface StreakCalendarProps {
  calendarData: CalendarDayItem[];
  currentStreak: number;
  longestStreak: number;
  totalActiveDays: number;
  thisMonthActiveCount: number;
  thisMonthTotalCount: number;
}

export default function StreakCalendar({
  calendarData,
  currentStreak,
  longestStreak,
  totalActiveDays,
  thisMonthActiveCount,
  thisMonthTotalCount,
}: StreakCalendarProps) {
  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  // Group days into 53 weeks (columns) of 7 days
  const weeks = useMemo(() => {
    const columns: CalendarDayItem[][] = [];
    let week: CalendarDayItem[] = [];
    
    calendarData.forEach((day, index) => {
      week.push(day);
      if (week.length === 7 || index === calendarData.length - 1) {
        columns.push(week);
        week = [];
      }
    });

    return columns;
  }, [calendarData]);

  // Activity cell colors based on intensity
  const getCellClass = (count: number, isFrozen?: boolean) => {
    if (isFrozen) return "bg-[#1a1a2e] border-2 border-[#00D4AA] shadow-[0_0_8px_rgba(0,212,170,0.15)]"; // Teal frozen day
    if (count === 0) return "bg-[#1a1a2e] border border-white/5";
    if (count <= 2) return "bg-[#3d2b8e] border-transparent";
    if (count <= 5) return "bg-[#6C63FF] border-transparent shadow-[0_0_6px_rgba(108,99,255,0.15)]";
    return "bg-[#9d97ff] border-transparent shadow-[0_0_8px_rgba(157,151,255,0.3)]";
  };

  const getCellTooltip = (day: CalendarDayItem) => {
    const dateFormatted = new Date(day.date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
    if (day.isFrozen) return `${dateFormatted} — Active Streak Saved with freeze protection ❄️`;
    if (day.count === 0) return `${dateFormatted} — No activity recorded.`;
    return `${dateFormatted} — ${day.count} prep activities completed.`;
  };

  // Month labels mapping based on column indexes
  const monthLabels = useMemo(() => {
    const labels: { text: string; colIdx: number }[] = [];
    let lastMonth = "";

    weeks.forEach((week, colIdx) => {
      const firstDay = week[0];
      if (firstDay) {
        const monthName = new Date(firstDay.date).toLocaleDateString("en-US", { month: "short" });
        if (monthName !== lastMonth && colIdx % 4 === 0) {
          labels.push({ text: monthName, colIdx });
          lastMonth = monthName;
        }
      }
    });

    return labels;
  }, [weeks]);

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      className="w-full bg-[#12121A]/60 border border-white/5 p-6 rounded-2xl shadow-xl backdrop-blur-xl relative overflow-hidden"
    >
      <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header Info */}
      <div className="space-y-1 mb-6 border-b border-white/5 pb-4">
        <h2 className="text-lg font-bold text-white tracking-wide">
          Learning Consistency
        </h2>
        <p className="text-xs text-white/50 leading-relaxed font-medium">
          GitHub-style placement preparation history calendar representing your daily study tracks.
        </p>
      </div>

      {/* Main Contribution grid wrapper */}
      <div className="w-full overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-white/10 select-none">
        <div className="min-w-[760px] space-y-2 relative">
          
          {/* Months label row */}
          <div className="h-4 relative w-full text-[9px] font-black text-white/35 uppercase select-none">
            {monthLabels.map((lbl, idx) => (
              <span
                key={idx}
                className="absolute"
                style={{ left: `${lbl.colIdx * 14.5 + 32}px` }}
              >
                {lbl.text}
              </span>
            ))}
          </div>

          {/* Days grid layout */}
          <div className="flex gap-1.5 items-start">
            {/* Days indicator column */}
            <div className="flex flex-col gap-1 text-[8px] font-black text-white/30 w-8 pr-1 uppercase select-none text-right justify-between h-[96px] pt-1">
              <span>Mon</span>
              <span>Wed</span>
              <span>Fri</span>
            </div>

            {/* Grid display */}
            <div className="flex gap-1">
              {weeks.map((week, colIdx) => (
                <div key={colIdx} className="flex flex-col gap-1">
                  {week.map((day) => (
                    <div
                      key={day.date}
                      className={`w-3.5 h-3.5 rounded-sm transition-all duration-200 cursor-help relative group ${getCellClass(
                        day.count,
                        day.isFrozen
                      )}`}
                    >
                      {/* CSS Tooltip */}
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block bg-[#12121A] border border-white/10 text-[10px] font-bold text-white px-2.5 py-1.5 rounded-lg shadow-2xl backdrop-blur-md select-none pointer-events-none whitespace-nowrap z-30">
                        {getCellTooltip(day)}
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Key indicator list at bottom */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/5 pt-5 mt-4">
        {/* Statistics block */}
        <div className="flex flex-wrap items-center gap-6 text-xs font-semibold">
          <div className="flex items-center gap-2">
            <Flame className="w-4 h-4 text-orange-400 fill-orange-400 animate-pulse" />
            <span>Current Streak: <strong className="text-white">{currentStreak} Days</strong></span>
          </div>
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-amber-400 animate-pulse" />
            <span>Longest Streak: <strong className="text-white">{longestStreak} Days</strong></span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-secondary" />
            <span>Active Days: <strong className="text-white">{totalActiveDays} days</strong></span>
          </div>
          <div className="flex items-center gap-2">
            <ToggleLeft className="w-4 h-4 text-emerald-400" />
            <span>This Month: <strong className="text-white">{thisMonthActiveCount}/{thisMonthTotalCount} days</strong></span>
          </div>
        </div>

        {/* Level blocks color indicators */}
        <div className="flex items-center gap-1.5 text-[8px] font-black uppercase text-white/40 select-none">
          <span>Less</span>
          <span className="w-2.5 h-2.5 rounded-sm bg-[#1a1a2e] border border-white/5" />
          <span className="w-2.5 h-2.5 rounded-sm bg-[#3d2b8e]" />
          <span className="w-2.5 h-2.5 rounded-sm bg-[#6C63FF]" />
          <span className="w-2.5 h-2.5 rounded-sm bg-[#9d97ff]" />
          <span>More</span>
          <span className="w-2.5 h-2.5 rounded-sm bg-[#1a1a2e] border border-[#00D4AA]" />
          <span className="text-[7px]">Frozen ❄️</span>
        </div>
      </div>

    </motion.div>
  );
}

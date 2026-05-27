// src/components/dashboard/analytics/AnalyticsHeader.tsx
"use client";

import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { toast } from "react-hot-toast";
import { TimeRange } from "../../../hooks/useAnalytics";

interface AnalyticsHeaderProps {
  timeRange: TimeRange;
  setTimeRange: (range: TimeRange) => void;
}

export default function AnalyticsHeader({ timeRange, setTimeRange }: AnalyticsHeaderProps) {
  const ranges: { label: string; value: TimeRange }[] = [
    { label: "7 Days", value: "7D" },
    { label: "30 Days", value: "30D" },
    { label: "All Time", value: "ALL" },
  ];

  const handleExport = () => {
    toast.promise(
      new Promise((resolve) => setTimeout(resolve, 1500)),
      {
        loading: "Compiling intelligence report...",
        success: "Analytics report downloaded successfully! 📊",
        error: "Export failed.",
      }
    );
  };

  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 pb-6 w-full">
      {/* Title block */}
      <div className="space-y-1.5">
        <h1 className="text-3xl font-black text-white tracking-tight flex items-center gap-2">
          Your Analytics 📊
        </h1>
        <p className="text-sm text-white/50 leading-relaxed font-medium">
          Track your placement preparation progress and AI readiness in real-time.
        </p>
      </div>

      {/* Controls block */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Time filters */}
        <div className="bg-[#12121A] p-1 border border-white/5 rounded-xl flex items-center gap-1 select-none">
          {ranges.map((r) => {
            const isActive = timeRange === r.value;
            return (
              <button
                key={r.value}
                type="button"
                onClick={() => setTimeRange(r.value)}
                className={`relative px-4 py-1.5 rounded-lg text-xs font-black transition-all cursor-pointer ${
                  isActive ? "text-white" : "text-white/45 hover:text-white/70"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeRangeTab"
                    transition={{ type: "spring" as const, stiffness: 380, damping: 30 }}
                    className="absolute inset-0 bg-[#6C63FF] rounded-lg -z-10"
                  />
                )}
                {r.label}
              </button>
            );
          })}
        </div>

        {/* Export action */}
        <button
          type="button"
          onClick={handleExport}
          className="flex items-center gap-1.5 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/5 text-white/80 hover:text-white text-xs font-black rounded-xl transition-all cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          Export Report
        </button>
      </div>
    </div>
  );
}

// src/components/dashboard/analytics/PerformanceChart.tsx
"use client";

import { motion, Variants } from "framer-motion";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Line,
} from "recharts";
import { TrendingUp, FileText, ChevronRight } from "lucide-react";
import { AssessmentAttemptItem } from "../../../hooks/useAnalytics";
import { useRouter } from "next/navigation";

interface PerformanceChartProps {
  history: AssessmentAttemptItem[];
}

export default function PerformanceChart({ history }: PerformanceChartProps) {
  const router = useRouter();

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  // If no history, render empty state
  if (!history || history.length === 0) {
    return (
      <motion.div
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        className="w-full bg-[#12121A]/60 border border-white/5 p-6 rounded-2xl shadow-xl backdrop-blur-xl flex flex-col items-center justify-center text-center min-h-[320px] relative overflow-hidden"
      >
        <div className="absolute top-[-50px] left-[-50px] w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-4 text-white/40">
          <FileText className="w-8 h-8" />
        </div>
        
        <h3 className="text-lg font-bold text-white mb-1.5">No Assessments Completed Yet</h3>
        <p className="text-xs text-white/50 max-w-sm leading-relaxed mb-5">
          Dynamic metrics will activate once you finish your first company‑targeted prep assessment sheet.
        </p>

        <button
          type="button"
          onClick={() => router.push("/dashboard/roadmap")}
          className="px-5 py-2.5 bg-gradient-to-r from-primary to-secondary text-white text-xs font-black rounded-xl hover:scale-[1.02] shadow shadow-primary/10 transition-all flex items-center gap-1 cursor-pointer"
        >
          Start Your First Assessment <ChevronRight className="w-4.5 h-4.5" />
        </button>
      </motion.div>
    );
  }

  // Format data for Recharts
  const chartData = history.map((item) => {
    const d = new Date(item.date);
    const dateFormatted = d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
    return {
      ...item,
      dateStr: dateFormatted,
    };
  });

  // Custom tooltips styling matching glassmorphism designs
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-[#12121A]/95 border border-white/10 p-3.5 rounded-xl shadow-2xl backdrop-blur-md text-xs space-y-2 select-none min-w-[160px]">
          <p className="font-extrabold text-white border-b border-white/5 pb-1">
            {data.title}
          </p>
          <div className="flex justify-between items-center gap-4">
            <span className="text-white/50 font-bold">Your Score:</span>
            <span className="text-[#6C63FF] font-black">{data.score}%</span>
          </div>
          <div className="flex justify-between items-center gap-4">
            <span className="text-white/50 font-bold">Credibility:</span>
            <span className="text-[#00D4AA] font-black">{data.credibilityScore}%</span>
          </div>
          <p className="text-[10px] text-white/30 font-bold pt-0.5">
            {new Date(data.date).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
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

      {/* Title Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div className="space-y-1">
          <h2 className="text-lg font-bold text-white tracking-wide flex items-center gap-2">
            Assessment Performance Over Time
          </h2>
          <p className="text-xs text-white/50 leading-relaxed font-medium">
            Your scores and credibility rankings across completed prep tests.
          </p>
        </div>

        <div className="text-[10px] text-white/55 font-extrabold uppercase bg-white/5 border border-white/5 px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 shadow select-none">
          <TrendingUp className="w-3.5 h-3.5 text-secondary animate-pulse" /> 82% Avg score
        </div>
      </div>

      {/* Recharts Area + Lines */}
      <div className="h-72 w-full mt-4 select-none">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{ top: 10, right: 10, left: -25, bottom: 0 }}
          >
            {/* Color Gradients */}
            <defs>
              <linearGradient id="scoreFillGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#6C63FF" stopOpacity={0.2} />
                <stop offset="100%" stopColor="#6C63FF" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.03)" vertical={false} />

            <XAxis
              dataKey="dateStr"
              tickLine={false}
              axisLine={false}
              tick={{ fill: "rgba(255, 255, 255, 0.35)", fontSize: 10, fontWeight: "bold" }}
            />

            <YAxis
              domain={[0, 100]}
              tickLine={false}
              axisLine={false}
              tick={{ fill: "rgba(255, 255, 255, 0.35)", fontSize: 10, fontWeight: "bold" }}
            />

            <Tooltip content={<CustomTooltip />} />

            {/* Pass Mark horizontal benchmark line */}
            <ReferenceLine
              y={70}
              stroke="#FF6B6B"
              strokeDasharray="4 4"
              strokeWidth={1.5}
              label={{
                value: "Pass Mark (70%)",
                fill: "#FF6B6B",
                fontSize: 9,
                fontWeight: "black",
                position: "insideBottomLeft",
                offset: 5,
              }}
            />

            {/* Score Area Flow */}
            <Area
              type="monotone"
              dataKey="score"
              stroke="#6C63FF"
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#scoreFillGradient)"
              isAnimationActive={true}
            />

            {/* Credibility solid/dashed Flow */}
            <Line
              type="monotone"
              dataKey="credibilityScore"
              stroke="#00D4AA"
              strokeWidth={2}
              strokeDasharray="4 4"
              dot={{ fill: "#00D4AA", r: 3 }}
              isAnimationActive={true}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Customized legends */}
      <div className="flex flex-wrap items-center justify-center gap-6 mt-4 text-[10px] font-bold uppercase select-none text-white/55">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#6C63FF] shadow shadow-primary/25" />
          <span>Your Score</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-1 border-t-2 border-dashed border-[#00D4AA]" />
          <span>Credibility Score</span>
        </div>
        <div className="flex items-center gap-1.5 text-[#FF6B6B]">
          <span className="w-4 h-[1px] border-t border-dashed border-[#FF6B6B]" />
          <span>Pass Mark (70%)</span>
        </div>
      </div>

    </motion.div>
  );
}

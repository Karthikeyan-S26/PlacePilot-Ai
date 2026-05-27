// src/components/dashboard/communication/CommHistory.tsx
"use client";

import { motion, Variants } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Clock, Calendar, CheckCircle2, ArrowUpRight, MessageSquare, ShieldCheck } from "lucide-react";
import { CommHistoryItem } from "../../../hooks/useCommunication";

interface CommHistoryProps {
  history: CommHistoryItem[];
  onViewReport: (item: CommHistoryItem) => void;
}

export default function CommHistory({ history, onViewReport }: CommHistoryProps) {
  // Generate historical data for the LineChart (scores over last 10 sessions)
  const chartData = [
    { session: "S1", score: 62 },
    { session: "S2", score: 65 },
    { session: "S3", score: 68 },
    { session: "S4", score: 70 },
    { session: "S5", score: 72 },
    { session: "S6", score: 71 },
    { session: "S7", score: 74 },
    { session: "S8", score: 76 },
    { session: "S9", score: 75 },
    { session: "S10", score: 78 },
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut",
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  };

  const getScoreColor = (score: number) => {
    if (score >= 85) return "text-secondary bg-secondary/10 border-secondary/20";
    if (score >= 70) return "text-emerald-400 bg-emerald-500/10 border-emerald-500/20";
    if (score >= 50) return "text-orange-400 bg-orange-500/10 border-orange-500/20";
    return "text-red-400 bg-red-500/10 border-red-500/20";
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6 text-white"
    >
      {/* Chart Section */}
      <motion.div
        variants={itemVariants}
        className="w-full bg-[#12121A]/60 border border-white/5 p-6 rounded-2xl shadow-xl backdrop-blur-xl relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 z-10 relative">
          <div>
            <h3 className="text-base font-bold text-white tracking-wide">
              Performance Trend
            </h3>
            <p className="text-xs text-white/50 font-semibold mt-1">
              Overall score over your last 10 practice sessions
            </p>
          </div>
          <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-xl">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-black text-emerald-400 flex items-center gap-1">
              Your score improved +8 points over last 10 sessions <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>

        {/* Recharts Area/Line Chart */}
        <div className="w-full h-48 select-none z-10 relative">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="scoreGlow" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#6C63FF" />
                  <stop offset="100%" stopColor="#00D4AA" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.03)" vertical={false} />
              <XAxis
                dataKey="session"
                stroke="rgba(255, 255, 255, 0.3)"
                fontSize={10}
                fontWeight="bold"
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="rgba(255, 255, 255, 0.3)"
                fontSize={10}
                fontWeight="bold"
                domain={[50, 100]}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#12121A",
                  borderColor: "rgba(255, 255, 255, 0.08)",
                  borderRadius: "12px",
                  color: "#fff",
                  fontSize: "12px",
                  fontWeight: "bold",
                }}
              />
              <Line
                type="monotone"
                dataKey="score"
                stroke="url(#scoreGlow)"
                strokeWidth={3}
                dot={{ fill: "#00D4AA", r: 4, strokeWidth: 0 }}
                activeDot={{ r: 6, stroke: "#6C63FF", strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Table Section */}
      <motion.div
        variants={itemVariants}
        className="w-full bg-[#12121A]/60 border border-white/5 rounded-2xl shadow-xl backdrop-blur-xl relative overflow-hidden"
      >
        <div className="p-6 border-b border-white/5">
          <h3 className="text-base font-bold text-white tracking-wide">
            Practice History
          </h3>
          <p className="text-xs text-white/50 font-semibold mt-1">
            Detailed records of your past speaking answers
          </p>
        </div>

        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 text-[10px] font-black uppercase text-white/40 tracking-wider">
                <th className="py-4 px-6">Date</th>
                <th className="py-4 px-6">Question</th>
                <th className="py-4 px-6 text-center">Score</th>
                <th className="py-4 px-6 text-center">Fluency</th>
                <th className="py-4 px-6 text-center">Confidence</th>
                <th className="py-4 px-6 text-center">Duration</th>
                <th className="py-4 px-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-xs">
              {history.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-white/45 font-semibold">
                    <div className="flex flex-col items-center gap-2">
                      <MessageSquare className="w-8 h-8 text-white/20 animate-bounce" />
                      <span>No practice sessions completed yet.</span>
                    </div>
                  </td>
                </tr>
              ) : (
                history.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-white/[0.02] transition-colors font-medium text-white/80"
                  >
                    <td className="py-4 px-6 whitespace-nowrap">
                      <span className="flex items-center gap-2 text-white/60">
                        <Calendar className="w-4 h-4 text-primary" /> {item.date}
                      </span>
                    </td>
                    <td className="py-4 px-6 max-w-xs truncate" title={item.question}>
                      <span className="font-bold text-white leading-normal">
                        {item.question}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-center whitespace-nowrap">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border ${getScoreColor(item.overallScore)}`}>
                        {item.overallScore}/100
                      </span>
                    </td>
                    <td className="py-4 px-6 text-center whitespace-nowrap">
                      <span className="font-bold text-white/90">
                        {item.fluencyScore}%
                      </span>
                    </td>
                    <td className="py-4 px-6 text-center whitespace-nowrap">
                      <span className="font-bold text-white/90">
                        {item.confidenceScore}%
                      </span>
                    </td>
                    <td className="py-4 px-6 text-center whitespace-nowrap">
                      <span className="flex items-center justify-center gap-1.5 text-white/60">
                        <Clock className="w-3.5 h-3.5 text-secondary" /> {item.duration}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onViewReport(item)}
                        className="text-[10px] font-black uppercase text-secondary hover:text-white bg-secondary/5 hover:bg-secondary/10 border border-secondary/20 hover:border-secondary/35 px-3 py-1.5 rounded-xl transition-all cursor-pointer"
                      >
                        View Report
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </motion.div>
  );
}

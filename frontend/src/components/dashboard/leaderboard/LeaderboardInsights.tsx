// src/components/dashboard/leaderboard/LeaderboardInsights.tsx
"use client";

import { motion, Variants } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { Sparkles, TrendingUp, Zap, Clock } from "lucide-react";

export default function LeaderboardInsights() {
  
  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  // Mini Chart Data representing study hours
  const miniChartData = [
    { name: "Top 10%", hours: 3.2, fill: "#00D4AA" }, // Teal
    { name: "Top 30%", hours: 2.4, fill: "#6C63FF" }, // Purple
    { name: "Avg Pace", hours: 1.5, fill: "rgba(255, 255, 255, 0.15)" },
    { name: "You", hours: 1.8, fill: "#FF6B6B" },    // Coral
  ];

  // List of top climbing candidates
  const climbers = [
    { name: "Rohan Patel", initials: "RP", climb: 47 },
    { name: "Anjali Rao", initials: "AR", climb: 32 },
    { name: "Siddharth Nair", initials: "SN", climb: 28 },
    { name: "Priya Rao", initials: "PR", climb: 24 },
    { name: "Aditya Sharma", initials: "AS", climb: 19 },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full mt-6 select-none">
      
      {/* CARD 1 — "Top performers study..." (Hours per day vs Rank bracket) */}
      <motion.div
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        className="bg-[#12121A]/60 border border-white/5 p-6 rounded-2xl shadow-xl backdrop-blur-xl relative overflow-hidden flex flex-col justify-between"
      >
        <div className="absolute top-[-50px] left-[-50px] w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

        <div className="space-y-1 mb-4">
          <h3 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-[#00D4AA]" /> Learning Velocity Match
          </h3>
          <p className="text-xs text-white/55 font-medium leading-relaxed">
            Average hours of study per day categorized by placement leaderboard rankings.
          </p>
        </div>

        {/* Mini Recharts Bar Chart */}
        <div className="h-36 w-full my-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={miniChartData}
              margin={{ top: 5, right: 10, left: -25, bottom: 5 }}
            >
              <XAxis
                dataKey="name"
                tickLine={false}
                axisLine={false}
                tick={{ fill: "rgba(255, 255, 255, 0.35)", fontSize: 8, fontWeight: "bold" }}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tick={{ fill: "rgba(255, 255, 255, 0.35)", fontSize: 8, fontWeight: "bold" }}
              />
              <Bar dataKey="hours" radius={[4, 4, 0, 0]} barSize={20}>
                {miniChartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="text-[10px] text-white/40 leading-normal font-semibold mt-2 pt-2 border-t border-white/5 select-none">
          💡 **Study Insight**: The top 10% on the leaderboard study an average of **3.2 hrs/day**. Increasing your velocity by **45 minutes/day** puts you in the top 30% range bracket!
        </div>
      </motion.div>

      {/* CARD 2 — "Fastest climbers this week" */}
      <motion.div
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        className="bg-[#12121A]/60 border border-white/5 p-6 rounded-2xl shadow-xl backdrop-blur-xl relative overflow-hidden flex flex-col justify-between"
      >
        <div className="absolute bottom-[-50px] right-[-50px] w-64 h-64 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

        <div className="space-y-1 mb-4">
          <h3 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-primary" /> Fastest Climbers This Week
          </h3>
          <p className="text-xs text-white/55 font-medium leading-relaxed">
            Preparation candidate profiles that jumped the most ranks over the last 7 days.
          </p>
        </div>

        {/* Climbers List */}
        <div className="space-y-3 my-2">
          {climbers.map((climber, idx) => (
            <div key={idx} className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-full bg-white/5 border border-white/10 flex items-center justify-center font-black text-[9px] text-white/60">
                  {climber.initials}
                </div>
                <span className="text-xs font-bold text-white leading-none">{climber.name}</span>
              </div>
              
              <div className="flex items-center gap-1 text-emerald-400 text-xs font-black uppercase">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>↑ {climber.climb} Ranks</span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-[10px] text-white/40 leading-normal font-semibold mt-2 pt-2 border-t border-white/5 flex items-center gap-1 select-none">
          <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" /> Take another prep assessment today to climb the rankings!
        </div>
      </motion.div>

    </div>
  );
}

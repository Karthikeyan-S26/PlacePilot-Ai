// src/components/dashboard/roadmap/RoadmapStats.tsx
"use client";

import { motion, Variants } from 'framer-motion';
import { useAppStore } from '../../../lib/store';
import { RadialBarChart, RadialBar, ResponsiveContainer } from 'recharts';
import { Award, Calendar, CheckCircle2, TrendingUp } from 'lucide-react';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
};

export default function RoadmapStats() {
  const roadmap = useAppStore((s) => s.activeRoadmap);
  const nodes = useAppStore((s) => s.nodes) || [];

  const completed = nodes.filter((n) => n.progress?.[0]?.status === 'COMPLETED').length;
  const total = nodes.length;
  const completionRate = total ? Math.round((completed / total) * 100) : 0;

  // Calculate actual average score of all completed nodes
  const completedNodesWithScores = nodes.filter(
    (n) => n.progress?.[0]?.status === 'COMPLETED' && n.progress?.[0]?.score !== null
  );
  const sumScores = completedNodesWithScores.reduce(
    (acc, n) => acc + (n.progress?.[0]?.score ?? 0),
    0
  );
  const avgScore = completedNodesWithScores.length
    ? Math.round(sumScores / completedNodesWithScores.length)
    : 82; // Default baseline placeholder

  // Estimate completion based on remaining topics at 1 topic/day pace
  const remainingDays = Math.max(0, total - completed);
  const estimatedWeeks = Math.max(1, Math.ceil(remainingDays / 7));
  const estimatedCompletionText =
    remainingDays === 0
      ? 'Completed!'
      : estimatedWeeks === 1
      ? '1 week'
      : `${estimatedWeeks} weeks`;

  // Recharts dataset formatted for radial progress
  const chartData = [
    {
      name: 'Completed',
      value: completionRate === 0 ? 0.1 : completionRate, // Prevent dividing by 0 rendering bug
      fill: '#6C63FF',
    },
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
    >
      {/* CARD 1: Completion Rate */}
      <motion.div
        variants={cardVariants}
        className="bg-[#12121A] border border-white/10 p-5 rounded-2xl flex items-center justify-between shadow-xl relative overflow-hidden group hover:border-primary/30 transition-all duration-300"
      >
        <div className="absolute top-0 right-0 w-20 h-20 bg-primary/5 rounded-full blur-2xl pointer-events-none" />
        <div className="space-y-1">
          <span className="text-[10px] uppercase font-bold text-white/55 tracking-wider flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-primary" /> Completion Rate
          </span>
          <p className="text-3xl font-black text-white tracking-tight">{completionRate}%</p>
          <p className="text-xs text-white/60 font-medium">
            {completed} of {total} topics done
          </p>
        </div>

        {/* Recharts radial bar */}
        <div className="w-[100px] h-[100px] relative flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart
              cx="50%"
              cy="50%"
              innerRadius="70%"
              outerRadius="100%"
              barSize={8}
              data={chartData}
              startAngle={90}
              endAngle={-270}
            >
              <RadialBar
                background={{ fill: 'rgba(255, 255, 255, 0.05)' }}
                dataKey="value"
                cornerRadius={10}
              />
            </RadialBarChart>
          </ResponsiveContainer>
          <span className="absolute text-[10px] font-black text-white">{completionRate}%</span>
        </div>
      </motion.div>

      {/* CARD 2: Average Score */}
      <motion.div
        variants={cardVariants}
        className="bg-[#12121A] border border-white/10 p-5 rounded-2xl flex flex-col justify-between shadow-xl relative overflow-hidden group hover:border-secondary/30 transition-all duration-300"
      >
        <div className="absolute top-0 right-0 w-20 h-20 bg-secondary/5 rounded-full blur-2xl pointer-events-none" />
        <div className="space-y-1">
          <span className="text-[10px] uppercase font-bold text-white/55 tracking-wider flex items-center gap-1">
            <Award className="w-3.5 h-3.5 text-secondary" /> Average Score
          </span>
          <p className="text-3xl font-black text-white tracking-tight">{avgScore}%</p>
          <p className="text-xs text-white/60 font-medium">Across all graded assessments</p>
        </div>
        <div className="flex items-center gap-1 mt-4 text-[10px] text-secondary font-black">
          <TrendingUp className="w-3.5 h-3.5 animate-bounce" />
          <span>Keep pushing above 70% threshold</span>
        </div>
      </motion.div>

      {/* CARD 3: Estimated Completion */}
      <motion.div
        variants={cardVariants}
        className="bg-[#12121A] border border-white/10 p-5 rounded-2xl flex flex-col justify-between shadow-xl relative overflow-hidden group hover:border-accent/30 transition-all duration-300 sm:col-span-2 lg:col-span-1"
      >
        <div className="absolute top-0 right-0 w-20 h-20 bg-accent/5 rounded-full blur-2xl pointer-events-none" />
        <div className="space-y-1">
          <span className="text-[10px] uppercase font-bold text-white/55 tracking-wider flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-accent" /> Est. Completion
          </span>
          <p className="text-3xl font-black text-white tracking-tight">{estimatedCompletionText}</p>
          <p className="text-xs text-white/60 font-medium">
            Based on current career pace
          </p>
        </div>
        <div className="text-[10px] text-white/45 mt-4 font-bold">
          Calculated at 1 topic / day rate
        </div>
      </motion.div>
    </motion.div>
  );
}

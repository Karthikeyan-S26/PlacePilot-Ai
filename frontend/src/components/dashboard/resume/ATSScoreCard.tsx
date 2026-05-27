// src/components/dashboard/resume/ATSScoreCard.tsx
"use client";

import { useEffect, useState } from "react";
import { motion, Variants } from "framer-motion";
import {
  RadialBarChart,
  RadialBar,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Sparkles, Building2, Briefcase, FileText } from "lucide-react";
import { ResumeScanResults } from "../../../hooks/useResume";

interface ATSScoreCardProps {
  results: ResumeScanResults;
}

export default function ATSScoreCard({ results }: ATSScoreCardProps) {
  const [animatedScore, setAnimatedScore] = useState(0);

  // Animated count-up on mount (1.5 seconds)
  useEffect(() => {
    let start = 0;
    const duration = 1500;
    const increment = Math.ceil(results.atsScore / (duration / 16));
    const timer = setInterval(() => {
      start += increment;
      if (start >= results.atsScore) {
        setAnimatedScore(results.atsScore);
        clearInterval(timer);
      } else {
        setAnimatedScore(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [results.atsScore]);

  // Score badge details
  const getBadgeDetails = (score: number) => {
    if (score >= 85) return { label: "🏆 Excellent", bg: "bg-secondary/15 border-secondary/30 text-secondary" };
    if (score >= 70) return { label: "✅ Good", bg: "bg-emerald-500/15 border-emerald-500/30 text-emerald-400" };
    if (score >= 50) return { label: "⚠️ Needs Work", bg: "bg-orange-500/15 border-orange-500/30 text-orange-400" };
    return { label: "❌ Poor", bg: "bg-red-500/15 border-red-500/30 text-red-400" };
  };

  const badge = getBadgeDetails(results.atsScore);

  // Radial Bar Data formatted precisely for Recharts
  const chartData = [
    { name: "Format & Structure", value: results.formatScore, fill: "#3b82f6" },      // Blue
    { name: "Keywords Match", value: results.keywordScore, fill: "#00D4AA" },         // Teal
    { name: "Skills Alignment", value: results.alignmentScore, fill: "#6C63FF" },       // Purple
    { name: "Experience Relevance", value: results.relevanceScore, fill: "#F97316" }, // Orange
  ];

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  const quickStats = [
    { label: "Keywords Found", value: `${results.keywordsFoundCount}/${results.keywordsTotalCount}` },
    { label: "Missing Keywords", value: `${results.missingKeywordsCount}` },
    { label: "Sections Present", value: `${results.sectionsPresentCount}/${results.sectionsTotalCount}` },
    { label: "Readability Score", value: `${results.readabilityScore}/10` },
  ];

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      className="w-full bg-[#12121A]/60 border border-white/5 p-6 rounded-2xl shadow-xl backdrop-blur-xl relative overflow-hidden flex flex-col justify-between select-none text-white"
    >
      {/* Background neon glows */}
      <div className="absolute top-[-50px] left-[-50px] w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-50px] right-[-50px] w-64 h-64 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main split display */}
      <div className="flex flex-col lg:flex-row gap-8 items-center justify-between w-full">
        {/* Left Side Score interpretation (40%) */}
        <div className="flex-1 w-full space-y-6 z-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[10px] text-white/50 font-black tracking-widest uppercase flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-secondary animate-pulse" /> Seeding ATS Compatibility
            </span>
            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase border select-none ${badge.bg}`}>
              {badge.label}
            </span>
          </div>

          <div className="space-y-1">
            <h2 className="text-xl font-bold text-white tracking-wide">
              ATS Compatibility Score
            </h2>
            <div className="flex items-baseline gap-2">
              <span className="text-6xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary via-[#9d97ff] to-secondary tracking-tight select-none">
                {animatedScore}
              </span>
              <span className="text-sm font-semibold text-white/40">/ 100</span>
            </div>
          </div>

          {/* Badges row */}
          <div className="flex flex-wrap gap-2.5 text-xs font-semibold select-none">
            <span className="flex items-center gap-1.5 bg-white/5 border border-white/5 px-3 py-1.5 rounded-xl shadow leading-none text-white/80">
              <Building2 className="w-4 h-4 text-primary" /> {results.targetCompany}
            </span>
            <span className="flex items-center gap-1.5 bg-white/5 border border-white/5 px-3 py-1.5 rounded-xl shadow leading-none text-white/80">
              <Briefcase className="w-4 h-4 text-secondary" /> {results.targetRole}
            </span>
          </div>

          <p className="text-xs text-white/60 leading-relaxed font-semibold">
            {results.feedback}
          </p>
        </div>

        {/* Right Side Category scores multi radial bar (60%) */}
        <div className="w-full lg:w-[48%] h-64 flex items-center justify-center relative select-none z-10">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart
              cx="45%"
              cy="50%"
              innerRadius="25%"
              outerRadius="95%"
              barSize={8}
              data={chartData}
            >
              <RadialBar
                background={{ fill: "rgba(255, 255, 255, 0.03)" }}
                dataKey="value"
                cornerRadius={4}
              />
              <Legend
                iconSize={8}
                layout="vertical"
                verticalAlign="middle"
                align="right"
                wrapperStyle={{ fontSize: 9, fontWeight: "bold", fill: "white" }}
              />
            </RadialBarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Quick stats bottom row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-white/5 pt-5 mt-6 z-10">
        {quickStats.map((stat, idx) => (
          <div key={idx} className="bg-white/5 border border-white/5 p-3 rounded-xl flex flex-col justify-between">
            <span className="text-[9px] text-white/40 font-bold uppercase tracking-wider block">
              {stat.label}
            </span>
            <span className="text-sm font-black text-white mt-1 block">
              {stat.value}
            </span>
          </div>
        ))}
      </div>

    </motion.div>
  );
}

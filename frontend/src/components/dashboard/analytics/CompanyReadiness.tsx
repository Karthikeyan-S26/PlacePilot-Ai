// src/components/dashboard/analytics/CompanyReadiness.tsx
"use client";

import { motion, Variants } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { ShieldCheck, HelpCircle } from "lucide-react";
import { CompanyEligibilityPrediction } from "../../../types/index";

interface CompanyReadinessProps {
  predictions: CompanyEligibilityPrediction[];
}

export default function CompanyReadiness({ predictions }: CompanyReadinessProps) {
  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  // Color mapping based on probability brackets
  const getProbabilityDetails = (prob: number) => {
    if (prob >= 70) return { fill: "#00D4AA", label: "Highly Eligible", textClass: "text-[#00D4AA]" }; // Teal
    if (prob >= 40) return { fill: "#F97316", label: "Prep Required", textClass: "text-orange-400" };  // Orange
    return { fill: "#FF6B6B", label: "Gap Detected", textClass: "text-[#FF6B6B]" };      // Coral
  };

  // Prepare custom dataset matching Recharts structure
  const chartData = predictions.map((item) => {
    const details = getProbabilityDetails(item.selectionProbability);
    return {
      name: item.company,
      Probability: item.selectionProbability,
      fill: details.fill,
      role: item.role,
      details,
    };
  });

  // Custom tooltips styling
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      
      const getRecommendations = (name: string): string[] => {
        if (name === "TCS Digital") return ["Solve 5 more Arrays/Strings sets", "Revise OS Process Models"];
        if (name === "Capgemini") return ["Maintain streak for 5 days", "Finish 2 DBMS assessments"];
        if (name === "Infosys Systems") return ["Take 1 Logical reasoning test", "Improve DSA average score to 75%"];
        return ["Complete core OOP topics", "Clear all weak area assessments"];
      };

      const tips = getRecommendations(data.name);

      return (
        <div className="bg-[#12121A]/95 border border-white/10 p-3.5 rounded-xl shadow-2xl backdrop-blur-md text-xs space-y-2 select-none min-w-[200px]">
          <p className="font-extrabold text-white border-b border-white/5 pb-1">
            {data.name} — {data.role}
          </p>
          <div className="flex justify-between items-center">
            <span className="text-white/50 font-bold">Selection Chance:</span>
            <span className={`font-black ${data.details.textClass}`}>{data.Probability}%</span>
          </div>
          <div className="space-y-1 pt-1.5 border-t border-white/5">
            <span className="text-[10px] text-white/40 font-bold uppercase tracking-wider block">Recommended Focus:</span>
            <ul className="text-[10px] text-white/70 space-y-1 list-disc list-inside leading-relaxed font-semibold">
              {tips.map((tip, idx) => (
                <li key={idx} className="truncate">{tip}</li>
              ))}
            </ul>
          </div>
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
      <div className="absolute top-[-50px] left-[-50px] w-64 h-64 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

      {/* Title block */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 border-b border-white/5 pb-4">
        <div className="space-y-1">
          <h2 className="text-lg font-bold text-white tracking-wide">
            Company Selection Probability
          </h2>
          <p className="text-xs text-white/50 leading-relaxed font-medium">
            Projected placement matches based on your ongoing progress.
          </p>
        </div>

        <div className="text-[10px] text-white/50 font-extrabold uppercase bg-white/5 border border-white/5 px-2.5 py-1.5 rounded-lg flex items-center gap-1 shadow select-none">
          <ShieldCheck className="w-3.5 h-3.5 text-secondary animate-pulse" /> 3 of 4 Eligible
        </div>
      </div>

      {/* Horizontal Recharts BarChart */}
      <div className="h-60 w-full mt-4 select-none">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            layout="vertical"
            margin={{ top: 10, right: 30, left: 30, bottom: 5 }}
          >
            <XAxis
              type="number"
              domain={[0, 100]}
              tickLine={false}
              axisLine={false}
              tick={{ fill: "rgba(255, 255, 255, 0.35)", fontSize: 10, fontWeight: "bold" }}
            />

            <YAxis
              type="category"
              dataKey="name"
              tickLine={false}
              axisLine={false}
              tick={{ fill: "white", fontSize: 10, fontWeight: "bold" }}
            />

            <Tooltip content={<CustomTooltip />} />

            <Bar
              dataKey="Probability"
              radius={[0, 4, 4, 0]}
              barSize={12}
              isAnimationActive={true}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Legends & Disclaimer */}
      <div className="flex items-center justify-between gap-4 mt-4 border-t border-white/5 pt-4">
        {/* Colors key */}
        <div className="flex gap-4 text-[9px] font-black uppercase text-white/50 select-none">
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded bg-[#00D4AA]" />
            <span>&gt;70%</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded bg-orange-500" />
            <span>40-70%</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded bg-[#FF6B6B]" />
            <span>&lt;40%</span>
          </div>
        </div>

        <p className="text-[10px] text-white/30 italic font-medium leading-none text-right flex items-center gap-1 select-none">
          <HelpCircle className="w-3.5 h-3.5" /> Probability recalculated after each assessment.
        </p>
      </div>

    </motion.div>
  );
}

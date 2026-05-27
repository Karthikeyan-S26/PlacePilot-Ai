// src/components/dashboard/communication/CommInsights.tsx
"use client";

import { motion, Variants } from "framer-motion";
import { AreaChart, Area, ResponsiveContainer } from "recharts";
import {
  TrendingUp,
  AlertTriangle,
  Compass,
  ArrowRight,
  Sparkles,
  Zap,
} from "lucide-react";
import { toast } from "react-hot-toast";

export default function CommInsights() {
  // Sparkline data for Grammar Accuracy (card 2)
  const sparklineData = [
    { day: "D1", score: 62 },
    { day: "D2", score: 65 },
    { day: "D3", score: 72 },
    { day: "D4", score: 78 },
    { day: "D5", score: 85 },
    { day: "D6", score: 88 },
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut",
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 12 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
  };

  const handleCta = (message: string) => {
    toast.success(message);
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6 text-white"
    >
      <div className="flex flex-col gap-1.5">
        <h3 className="text-base font-bold text-white tracking-wide">
          💡 Personalized Insights
        </h3>
        <p className="text-xs text-white/50 font-semibold">
          AI generated recommendations based on your speaking history
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* CARD 1 — Your biggest weakness */}
        <motion.div
          variants={cardVariants}
          className="bg-[#12121A]/60 border border-white/5 p-6 rounded-2xl shadow-xl backdrop-blur-xl relative overflow-hidden flex flex-col justify-between group hover:border-[#FF6B6B]/20 transition-all duration-300"
        >
          {/* Subtle Accent Glow */}
          <div className="absolute top-[-50px] right-[-50px] w-40 h-40 bg-red-500/5 rounded-full blur-2xl pointer-events-none" />

          <div className="space-y-4">
            <div className="flex justify-between items-start">
              <span className="px-2.5 py-1 bg-red-500/10 border border-red-500/20 text-[#FF6B6B] text-[10px] font-extrabold rounded-lg tracking-wider uppercase flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" /> Biggest Weakness
              </span>
            </div>

            <div className="space-y-1">
              <h4 className="text-lg font-bold text-white tracking-wide group-hover:text-[#FF6B6B] transition-colors">
                Pace Control
              </h4>
              <p className="text-xs text-white/60 leading-relaxed font-semibold">
                You consistently speak too fast (avg <strong className="text-white">185 WPM</strong>). This can sound rushed and reduce authority. Practice reading aloud slowly for 10 mins daily.
              </p>
            </div>
          </div>

          <div className="mt-6 border-t border-white/5 pt-4">
            <button
              type="button"
              onClick={() => handleCta("Starting Pace Exercise... Speak slowly 🎙️")}
              className="flex items-center gap-1.5 text-xs font-black text-[#FF6B6B] group-hover:text-white uppercase tracking-wider transition-colors cursor-pointer"
            >
              Start Pace Exercise <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>

        {/* CARD 2 — Most improved */}
        <motion.div
          variants={cardVariants}
          className="bg-[#12121A]/60 border border-white/5 p-6 rounded-2xl shadow-xl backdrop-blur-xl relative overflow-hidden flex flex-col justify-between group hover:border-secondary/20 transition-all duration-300"
        >
          {/* Subtle Accent Glow */}
          <div className="absolute top-[-50px] right-[-50px] w-40 h-40 bg-secondary/5 rounded-full blur-2xl pointer-events-none" />

          <div className="space-y-4">
            <div className="flex justify-between items-start">
              <span className="px-2.5 py-1 bg-secondary/10 border border-secondary/20 text-secondary text-[10px] font-extrabold rounded-lg tracking-wider uppercase flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 animate-pulse" /> Most Improved
              </span>
            </div>

            <div className="space-y-1">
              <h4 className="text-lg font-bold text-white tracking-wide group-hover:text-secondary transition-colors">
                Grammar Accuracy
              </h4>
              <p className="text-xs text-white/60 leading-relaxed font-semibold">
                Your grammar score improved from <strong className="text-white">62 to 88</strong> over the last 2 weeks. Phenomenal progress in structuring compound arguments!
              </p>
            </div>

            {/* Sparkline visualization */}
            <div className="w-full h-12 select-none pointer-events-none">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={sparklineData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="grammarGlow" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#00D4AA" stopOpacity={0.2} />
                      <stop offset="100%" stopColor="#00D4AA" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <Area
                    type="monotone"
                    dataKey="score"
                    stroke="#00D4AA"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#grammarGlow)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="mt-4 border-t border-white/5 pt-4">
            <span className="text-[10px] font-extrabold text-white/40 uppercase tracking-widest flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-secondary" /> Dynamic Growth Trend
            </span>
          </div>
        </motion.div>

        {/* CARD 3 — Next focus */}
        <motion.div
          variants={cardVariants}
          className="bg-[#12121A]/60 border border-white/5 p-6 rounded-2xl shadow-xl backdrop-blur-xl relative overflow-hidden flex flex-col justify-between group hover:border-primary/20 transition-all duration-300"
        >
          {/* Subtle Accent Glow */}
          <div className="absolute top-[-50px] right-[-50px] w-40 h-40 bg-primary/5 rounded-full blur-2xl pointer-events-none" />

          <div className="space-y-4">
            <div className="flex justify-between items-start">
              <span className="px-2.5 py-1 bg-primary/10 border border-primary/20 text-[#9d97ff] text-[10px] font-extrabold rounded-lg tracking-wider uppercase flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5" /> Next Focus
              </span>
            </div>

            <div className="space-y-1">
              <h4 className="text-lg font-bold text-white tracking-wide group-hover:text-[#9d97ff] transition-colors">
                Reduce Filler Words
              </h4>
              <p className="text-xs text-white/60 leading-relaxed font-semibold">
                Focus on eliminating "umm" and "so". Try the **Pause Technique**: replace filler word impulses with silent, active 2-second breaths.
              </p>
            </div>
          </div>

          <div className="mt-6 border-t border-white/5 pt-4">
            <button
              type="button"
              onClick={() => handleCta("Opening Pause Technique guide... 📚")}
              className="flex items-center gap-1.5 text-xs font-black text-primary group-hover:text-white uppercase tracking-wider transition-colors cursor-pointer"
            >
              Learn the technique <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>

      </div>
    </motion.div>
  );
}

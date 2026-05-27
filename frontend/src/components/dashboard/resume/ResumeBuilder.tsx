// src/components/dashboard/resume/ResumeBuilder.tsx
"use client";

import { motion, Variants } from "framer-motion";
import { Sparkles, FileText, ChevronRight } from "lucide-react";
import { toast } from "react-hot-toast";

export default function ResumeBuilder() {
  const templates = [
    {
      name: "Modern Tech",
      score: "ATS: 94%",
      bg: "from-[#6C63FF]/20 via-transparent to-transparent",
      badgeColor: "bg-[#6C63FF]/15 text-[#9d97ff] border-[#6C63FF]/30",
    },
    {
      name: "Clean ATS",
      score: "ATS: 96%",
      bg: "from-[#00D4AA]/20 via-transparent to-transparent",
      badgeColor: "bg-[#00D4AA]/15 text-[#00D4AA] border-[#00D4AA]/30",
    },
    {
      name: "Minimal Pro",
      score: "ATS: 92%",
      bg: "from-amber-500/20 via-transparent to-transparent",
      badgeColor: "bg-amber-500/15 text-amber-400 border-amber-500/30",
    },
  ];

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  const handleUseTemplate = (name: string) => {
    toast(`Launching '${name}' Resume Editor... 🚀`, {
      icon: "✍️",
    });
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      className="w-full bg-[#12121A]/60 border border-white/5 p-6 rounded-2xl shadow-xl backdrop-blur-xl relative overflow-hidden select-none text-white mt-6"
    >
      {/* Background soft lighting */}
      <div className="absolute top-[-50px] left-[-50px] w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header Info */}
      <div className="space-y-1 mb-6 border-b border-white/5 pb-4">
        <h2 className="text-lg font-bold text-white tracking-wide">
          Need to rebuild your resume?
        </h2>
        <p className="text-xs text-white/50 leading-relaxed font-medium">
          Select from our pre‑optimized, ATS‑grade template layouts built to bypass initial screeners easily.
        </p>
      </div>

      {/* Template grids */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {templates.map((tpl, idx) => (
          <div
            key={idx}
            className={`group bg-gradient-to-br ${tpl.bg} bg-[#12121A] border border-white/5 hover:border-white/15 p-4 rounded-xl shadow transition-all duration-300 flex flex-col justify-between h-56 relative overflow-hidden`}
          >
            {/* CSS Template Mockup */}
            <div className="w-full h-24 bg-[#0A0A0F]/80 border border-white/5 rounded-lg p-2.5 space-y-1.5 opacity-60 group-hover:opacity-85 transition-opacity relative">
              {/* Header mockup line */}
              <div className="flex gap-1.5 items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
                <span className="h-1 bg-white/20 rounded w-16 block" />
              </div>
              {/* Body mockup lines */}
              <div className="h-1.5 bg-white/10 rounded w-3/4" />
              <div className="h-1.5 bg-white/5 rounded w-full" />
              <div className="h-1 bg-white/5 rounded w-5/6" />
              <div className="h-1 bg-white/5 rounded w-full" />
              <div className="h-1.5 bg-white/10 rounded w-1/2 pt-1" />
              <div className="h-1 bg-white/5 rounded w-3/4" />
            </div>

            {/* Template Info details */}
            <div className="flex justify-between items-center mt-3">
              <span className="text-xs font-black text-white">{tpl.name}</span>
              <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase border select-none ${tpl.badgeColor}`}>
                {tpl.score}
              </span>
            </div>

            <button
              type="button"
              onClick={() => handleUseTemplate(tpl.name)}
              className="mt-3 w-full py-2 bg-white/5 hover:bg-white/10 group-hover:bg-[#6C63FF] border border-white/5 text-white/80 group-hover:text-white text-[10px] font-black rounded-lg uppercase tracking-wide transition-all flex items-center justify-center gap-1 cursor-pointer"
            >
              Use Template <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>

      <div className="text-[10px] text-white/30 italic font-medium leading-none pt-4 border-t border-white/5 flex items-center gap-1 select-none mt-6">
        <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Templates are optimized specifically for screening bots used by TCS, Infosys, and Zoho.
      </div>

    </motion.div>
  );
}

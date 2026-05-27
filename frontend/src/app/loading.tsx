// src/app/loading.tsx
"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function Loading() {
  return (
    <div className="min-h-screen bg-[#0A0A0F] text-white flex flex-col items-center justify-center p-4 relative overflow-hidden select-none">
      {/* Decorative gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-primary/10 blur-[130px] pointer-events-none" />

      <div className="flex flex-col items-center gap-4 relative z-10">
        <motion.div
          animate={{ scale: [0.95, 1.05, 0.95] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-primary to-[#8A84FF] flex items-center justify-center shadow-[0_0_30px_rgba(108,99,255,0.35)]"
        >
          <Sparkles className="w-6.5 h-6.5 text-white" />
        </motion.div>

        <div className="text-center space-y-1">
          <h2 className="text-sm font-black uppercase tracking-widest bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">PlacePilot AI</h2>
          <p className="text-[10px] text-white/40 font-bold uppercase tracking-wider animate-pulse">Syncing environment...</p>
        </div>
      </div>
    </div>
  );
}

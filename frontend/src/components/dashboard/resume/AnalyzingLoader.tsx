// src/components/dashboard/resume/AnalyzingLoader.tsx
"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2 } from "lucide-react";

export default function AnalyzingLoader() {
  const statusMessages = [
    "Scanning document structure...",
    "Checking ATS layout compatibility...",
    "Analyzing keyword matches...",
    "Matching credentials with target profile...",
    "Identifying technical skill gaps...",
    "Compiling AI improvement tips...",
    "Almost done...",
  ];

  const [messageIndex, setMessageIndex] = useState(0);
  const [fakeProgress, setFakeProgress] = useState(0);

  // 1. Cycle messages every 1.5 seconds
  useEffect(() => {
    const msgTimer = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % statusMessages.length);
    }, 1500);

    return () => clearInterval(msgTimer);
  }, []);

  // 2. Animate fake progress bar to fill over 12 seconds
  useEffect(() => {
    const progressTimer = setInterval(() => {
      setFakeProgress((prev) => {
        if (prev >= 98) {
          clearInterval(progressTimer);
          return 98; // keep slightly below 100% until complete
        }
        return prev + 1;
      });
    }, 120);

    return () => clearInterval(progressTimer);
  }, []);

  return (
    <div className="w-full max-w-xl mx-auto bg-[#12121A]/60 border border-white/5 p-8 rounded-2xl shadow-2xl backdrop-blur-xl relative overflow-hidden flex flex-col items-center justify-center min-h-[380px] text-center select-none text-white">
      {/* Ambient background glow */}
      <div className="absolute top-[-50px] left-[-50px] w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

      {/* Pulsing AI brain visual overlay */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
        className="w-20 h-20 rounded-full bg-primary/10 border-2 border-dashed border-primary flex items-center justify-center text-primary mb-6 shadow-[0_0_20px_rgba(108,99,255,0.2)]"
      >
        <Loader2 className="w-10 h-10 animate-spin" />
      </motion.div>

      <div className="space-y-4 w-full">
        <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
          🤖 AI is Analyzing Your Resume...
        </h3>

        {/* Dynamic cycling messages */}
        <div className="h-6 overflow-hidden flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={messageIndex}
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -15, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="text-xs text-white/60 font-semibold"
            >
              {statusMessages[messageIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Progress Bar Container */}
        <div className="space-y-2 w-full max-w-sm mx-auto">
          <div className="h-2 bg-white/5 border border-white/5 rounded-full overflow-hidden w-full relative">
            <div
              className="h-full rounded-full bg-gradient-to-r from-primary to-secondary transition-all duration-300"
              style={{ width: `${fakeProgress}%` }}
            />
          </div>
          <div className="flex justify-between items-center text-[9px] font-black text-white/40 uppercase">
            <span>ATS Engine Initialized</span>
            <span>{fakeProgress}%</span>
          </div>
        </div>

        <p className="text-[10px] text-white/35 italic pt-2">
          This usually takes 10-15 seconds. Please do not close this window.
        </p>
      </div>
    </div>
  );
}

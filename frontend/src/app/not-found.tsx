// src/app/not-found.tsx
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { MoveLeft, HelpCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0A0A0F] text-white flex flex-col items-center justify-center p-4 relative overflow-hidden select-none">
      {/* Decorative Blur Backdrops */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-primary/10 blur-[130px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/3 w-64 h-64 rounded-full bg-[#FF6B6B]/5 blur-[100px] pointer-events-none" />

      <div className="text-center space-y-6 max-w-md relative z-10">
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="relative inline-block"
        >
          <h1 className="text-9xl font-black tracking-tight text-white/5 select-none leading-none">404</h1>
          <HelpCircle className="w-16 h-16 text-primary absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_0_15px_rgba(108,99,255,0.4)]" />
        </motion.div>

        <div className="space-y-2">
          <h2 className="text-xl font-black uppercase tracking-wider">Page Not Found</h2>
          <p className="text-xs text-white/50 leading-relaxed max-w-sm mx-auto">
            The coordinates you requested are out of bonds. Let's redirect you back to your learning roadmap.
          </p>
        </div>

        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 px-5 py-3.5 bg-gradient-to-r from-primary to-[#8A84FF] text-white text-xs font-black uppercase tracking-wider rounded-2xl hover:shadow-[0_0_20px_rgba(108,99,255,0.3)] transition-all cursor-pointer border-none"
        >
          <MoveLeft className="w-4 h-4" /> Return to Dashboard
        </Link>
      </div>
    </div>
  );
}

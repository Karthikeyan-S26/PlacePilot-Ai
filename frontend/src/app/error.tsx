// src/app/error.tsx
"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { AlertOctagon, RefreshCw, Home } from "lucide-react";
import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[PlacePilot Global Error Boundary]:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-white flex flex-col items-center justify-center p-4 relative overflow-hidden select-none">
      {/* Decorative gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-rose-500/5 blur-[120px] pointer-events-none" />

      <div className="text-center space-y-6 max-w-md relative z-10">
        <motion.div
          animate={{ scale: [1, 1.03, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="inline-flex p-4 rounded-3xl bg-rose-500/10 border border-rose-500/20 text-rose-400"
        >
          <AlertOctagon className="w-12 h-12" />
        </motion.div>

        <div className="space-y-2">
          <h2 className="text-xl font-black uppercase tracking-wider text-rose-400">Something went wrong</h2>
          <p className="text-xs text-white/50 leading-relaxed max-w-sm mx-auto">
            An unexpected error occurred during execution. Retrying or navigating back home may solve the issue.
          </p>
        </div>

        {process.env.NODE_ENV !== "production" && (
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 text-left max-w-sm mx-auto overflow-hidden">
            <p className="text-[9px] font-black text-rose-400 uppercase tracking-wider mb-1">Developer Error Log:</p>
            <p className="text-[10px] text-white/40 font-mono truncate">{error.message || "Unknown error"}</p>
          </div>
        )}

        <div className="flex items-center justify-center gap-3">
          <button
            onClick={() => reset()}
            className="inline-flex items-center gap-1.5 px-4 py-3 bg-[#FF6B6B]/15 hover:bg-[#FF6B6B]/20 border border-[#FF6B6B]/20 text-[#FF6B6B] text-xs font-black uppercase tracking-wider rounded-xl transition-all cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" /> Try Again
          </button>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 px-4 py-3 bg-white/5 border border-white/10 hover:bg-white/10 text-white text-xs font-black uppercase tracking-wider rounded-xl transition-all cursor-pointer"
          >
            <Home className="w-4 h-4" /> Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}

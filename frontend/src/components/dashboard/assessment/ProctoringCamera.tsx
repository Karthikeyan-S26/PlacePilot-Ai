// src/components/dashboard/assessment/ProctoringCamera.tsx
"use client";

import { Camera, CameraOff, Video } from "lucide-react";
import { motion } from "framer-motion";

interface ProctoringCameraProps {
  videoRef: React.RefObject<HTMLVideoElement>;
  isStreaming: boolean;
  size?: "sm" | "lg";
}

export default function ProctoringCamera({
  videoRef,
  isStreaming,
  size = "sm",
}: ProctoringCameraProps) {
  if (size === "sm") {
    return (
      <div className="relative group cursor-help">
        <div className="w-10 h-10 rounded-full border-2 border-emerald-500 bg-black overflow-hidden shadow-[0_0_10px_rgba(16,185,129,0.3)] relative flex items-center justify-center">
          {isStreaming ? (
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover scale-x-[-1]"
            />
          ) : (
            <CameraOff className="w-4 h-4 text-rose-500" />
          )}

          {/* Pulse dot inside camera frame */}
          <div className="absolute top-1 right-1 w-2 h-2 rounded-full bg-emerald-500 animate-pulse border border-black z-10" />
        </div>

        {/* Small popup tooltip on hover */}
        <div className="absolute right-0 top-12 hidden group-hover:block bg-black/90 border border-white/10 text-white text-[10px] font-semibold px-2 py-1 rounded whitespace-nowrap shadow-xl z-30">
          {isStreaming ? "🔒 Proctoring Active" : "⚠️ Camera Disconnected"}
        </div>
      </div>
    );
  }

  // Large Pre-Assessment frame
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="w-40 h-30 sm:w-48 sm:h-36 bg-[#0A0A0F] border border-white/10 rounded-2xl relative overflow-hidden flex items-center justify-center shadow-inner">
        {isStreaming ? (
          <>
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover scale-x-[-1]"
            />
            {/* Camera Overlay Indicators */}
            <div className="absolute top-2 left-2 bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-[9px] px-1.5 py-0.5 rounded font-black tracking-wide flex items-center gap-1 backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              LIVE FEED
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center gap-1.5 text-white/35">
            <CameraOff className="w-8 h-8" />
            <span className="text-[10px] font-bold uppercase tracking-wider">No feed</span>
          </div>
        )}
      </div>

      {/* Dynamic Status Badge */}
      {isStreaming ? (
        <motion.span
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-xs bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 font-bold px-3 py-1 rounded-full flex items-center gap-1"
        >
          Camera Active ✓
        </motion.span>
      ) : (
        <motion.span
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-xs bg-rose-500/10 border border-rose-500/25 text-rose-400 font-bold px-3 py-1 rounded-full flex items-center gap-1"
        >
          Camera Unavailable ⚠️
        </motion.span>
      )}
    </div>
  );
}

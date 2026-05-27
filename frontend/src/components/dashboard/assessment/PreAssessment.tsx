// src/components/dashboard/assessment/PreAssessment.tsx
"use client";

import { useState } from "react";
import { AssessmentData } from "../../../hooks/useAssessment";
import ProctoringCamera from "./ProctoringCamera";
import {
  Clock,
  HelpCircle,
  CheckCircle,
  ShieldAlert,
  ArrowLeft,
  ChevronRight,
  Shield,
  Camera,
  Loader2
} from "lucide-react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

interface PreAssessmentProps {
  assessment: AssessmentData;
  startCamera: () => Promise<boolean>;
  stopCamera: () => void;
  videoRef: React.RefObject<HTMLVideoElement>;
  cameraStream: MediaStream | null;
  onBegin: () => void;
}

export default function PreAssessment({
  assessment,
  startCamera,
  stopCamera,
  videoRef,
  cameraStream,
  onBegin,
}: PreAssessmentProps) {
  const router = useRouter();
  const [isVerifying, setIsVerifying] = useState(false);
  const [permissionState, setPermissionState] = useState<"IDLE" | "GRANTED" | "DENIED">("IDLE");

  const handleVerifyCamera = async () => {
    setIsVerifying(true);
    const success = await startCamera();
    setIsVerifying(false);
    if (success) {
      setPermissionState("GRANTED");
    } else {
      setPermissionState("DENIED");
    }
  };

  const handleCancel = () => {
    stopCamera();
    router.push("/dashboard/roadmap");
  };

  const isResolved = permissionState !== "IDLE";

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-white flex items-center justify-center p-4">
      {/* Background glowing decorations */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-xl bg-[#12121A] border border-white/10 rounded-2xl shadow-2xl p-6 relative overflow-hidden"
      >
        {/* Subtle top primary gradient header bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent" />

        {/* Header Title Section */}
        <div className="space-y-2 mb-6">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 bg-primary/20 border border-primary/35 text-white text-[10px] font-extrabold rounded-lg tracking-wider uppercase">
              {assessment.title.replace("Assessment: ", "")}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight">
            Ready for Assessment?
          </h1>
          <p className="text-sm text-white/50 leading-relaxed font-medium">
            Test your knowledge to achieve passing grading, earn prep XP, and unlock consecutive roadmap targets.
          </p>
        </div>

        {/* Info Grid (2x2) */}
        <div className="grid grid-cols-2 gap-3 mb-6 bg-white/5 p-4 rounded-xl border border-white/5">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#0A0A0F] border border-white/10 rounded-lg text-primary">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-white/45 uppercase block leading-none">Duration</span>
              <span className="text-sm font-bold text-white mt-1 block">20 Minutes</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#0A0A0F] border border-white/10 rounded-lg text-secondary">
              <HelpCircle className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-white/45 uppercase block leading-none">Questions</span>
              <span className="text-sm font-bold text-white mt-1 block">10 MCQs</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#0A0A0F] border border-white/10 rounded-lg text-emerald-400">
              <CheckCircle className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-white/45 uppercase block leading-none">Pass Mark</span>
              <span className="text-sm font-bold text-white mt-1 block">70% (7 / 10)</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#0A0A0F] border border-white/10 rounded-lg text-accent">
              <Shield className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-white/45 uppercase block leading-none">Proctored</span>
              <span className="text-sm font-bold text-white mt-1 block">Yes (AI-Driven)</span>
            </div>
          </div>
        </div>

        {/* Rules section (glassmorphism card) */}
        <div className="p-4 bg-white/5 border border-white/10 rounded-xl space-y-3 mb-6 relative">
          <h3 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-1.5 border-b border-white/10 pb-2">
            <ShieldAlert className="w-4 h-4 text-accent" /> Before you begin:
          </h3>
          <ul className="text-xs text-white/70 space-y-2 leading-relaxed">
            <li className="flex items-start gap-2">
              <span className="text-accent mt-0.5">•</span>
              <span>Camera active access is **strongly required** for AI proctoring logs.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent mt-0.5">•</span>
              <span>**Do not switch tabs** or navigate away. Tab swaps are immediately flagged.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent mt-0.5">•</span>
              <span>**Copy/paste inputs are locked**. Standard shortcuts are fully disabled.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent mt-0.5">•</span>
              <span>Each assessment grants **1 grading attempt per 24-hour cycle**.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent mt-0.5">•</span>
              <span>Anti-cheat violations will **severely impact your Profile Credibility score**.</span>
            </li>
          </ul>
        </div>

        {/* Verification and Camera Feed Display */}
        <div className="bg-[#0A0A0F]/50 border border-white/5 p-4 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
          <div className="flex flex-col gap-1 text-center sm:text-left">
            <h4 className="text-xs font-bold text-white uppercase">Camera Integrity Status</h4>
            <p className="text-[10px] text-white/50 max-w-[240px] leading-relaxed">
              Verify WebRTC connections and position your face in the center of the frame.
            </p>
            {permissionState === "DENIED" && (
              <span className="text-[10px] text-rose-400 font-extrabold uppercase mt-1">
                ⚠️ Credibility Score will suffer if camera is missing
              </span>
            )}
          </div>

          <div className="flex flex-col items-center">
            {permissionState === "IDLE" ? (
              <button
                type="button"
                disabled={isVerifying}
                onClick={handleVerifyCamera}
                className="px-4 py-2.5 bg-primary/20 border border-primary/35 hover:bg-primary/35 text-white text-xs font-bold rounded-xl transition-all duration-300 flex items-center gap-1.5 shadow"
              >
                {isVerifying ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    Requesting...
                  </>
                ) : (
                  <>
                    <Camera className="w-3.5 h-3.5" />
                    Authorize Camera
                  </>
                )}
              </button>
            ) : (
              <ProctoringCamera
                videoRef={videoRef}
                isStreaming={cameraStream !== null}
                size="lg"
              />
            )}
          </div>
        </div>

        {/* Action button rows */}
        <div className="flex gap-4">
          <button
            type="button"
            onClick={handleCancel}
            className="flex-1 py-3 border border-white/10 hover:bg-white/5 text-white font-bold rounded-xl text-xs uppercase transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={!isResolved}
            onClick={onBegin}
            className="flex-1 py-3 bg-gradient-to-r from-primary to-secondary disabled:from-gray-700 disabled:to-gray-800 disabled:text-white/30 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-1 shadow-lg shadow-primary/10 hover:shadow-primary/20 hover:scale-[1.01]"
          >
            Begin Assessment <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}

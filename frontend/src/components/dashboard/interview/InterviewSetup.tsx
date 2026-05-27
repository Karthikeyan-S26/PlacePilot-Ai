// src/components/dashboard/interview/InterviewSetup.tsx
"use client";

import { useState, useEffect } from "react";
import { motion, Variants } from "framer-motion";
import { Code, Users, Star, Mic, FileText, CheckCircle2, XCircle, AlertTriangle, ShieldCheck, Loader2 } from "lucide-react";
import { RoundType, InterviewMode } from "../../../hooks/useInterview";
import { toast } from "react-hot-toast";

interface InterviewSetupProps {
  company: string;
  setCompany: (c: string) => void;
  role: string;
  setRole: (r: string) => void;
  round: RoundType;
  setRound: (r: RoundType) => void;
  mode: InterviewMode;
  setMode: (m: InterviewMode) => void;
  onStart: () => Promise<void>;
  isLoading: boolean;
}

export default function InterviewSetup({
  company,
  setCompany,
  role,
  setRole,
  round,
  setRound,
  mode,
  setMode,
  onStart,
  isLoading,
}: InterviewSetupProps) {
  // Permission states
  const [hasMic, setHasMic] = useState<boolean | null>(null);
  const [hasCam, setHasCam] = useState<boolean | null>(null);
  const [quietCheck, setQuietCheck] = useState<boolean>(false);
  const [checkingPermissions, setCheckingPermissions] = useState<boolean>(false);

  const companiesList = ["TCS", "Infosys", "Wipro", "Zoho", "Capgemini", "Accenture", "Amazon", "Google"];
  const rolesList = ["Software Engineer", "Data Analyst", "QA Engineer", "Full Stack Developer", "Business Analyst", "System Engineer"];

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
  };

  // Automated tone test using HTML5 Web Audio API
  const playTestTone = () => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();

      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(440, audioCtx.currentTime); // Pitch A4
      gainNode.gain.setValueAtTime(0.04, audioCtx.currentTime); // low volume

      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.4); // 400ms duration
      toast.success("Test tone played successfully! 🔊");
    } catch (e) {
      console.error("Audio test failed:", e);
      toast.error("Audio synthesizers are unsupported or blocked in this browser.");
    }
  };

  // Interactive hardware permissions checker
  const requestMediaAccess = async () => {
    setCheckingPermissions(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: true });
      setHasMic(true);
      setHasCam(true);
      // Stop the requested capture tracks immediately
      stream.getTracks().forEach((track) => track.stop());
      toast.success("Audio and video permissions verified! 🎥");
    } catch (err) {
      console.warn("Hardware permission blocked:", err);
      setHasMic(false);
      setHasCam(false);
      toast.error("Camera or microphone permission was denied. Please adjust your browser settings.");
    } finally {
      setCheckingPermissions(false);
    }
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      className="bg-[#12121A]/60 border border-white/5 p-6 md:p-8 rounded-2xl shadow-xl backdrop-blur-xl relative overflow-hidden space-y-8 select-none text-white w-full"
    >
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div>
        <h2 className="text-xl font-bold text-white tracking-wide">
          Configure Your Interview
        </h2>
        <p className="text-xs text-white/50 font-semibold mt-1">
          Simulate a real-time corporate recruitment round with structured evaluations.
        </p>
      </div>

      {/* SECTION 1 — Company & Role Dropdowns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-b border-white/5 pb-6">
        <div className="space-y-2">
          <label htmlFor="company-select" className="text-xs font-black uppercase text-white/40 tracking-wider">
            Target Company
          </label>
          <select
            id="company-select"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="w-full bg-[#0A0A0F]/80 border border-white/5 hover:border-white/10 px-4 py-3 rounded-xl text-xs font-semibold text-white/80 focus:text-white focus:outline-none transition-all cursor-pointer"
          >
            {companiesList.map((c) => (
              <option key={c} value={c} className="bg-[#12121A]">
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="role-select" className="text-xs font-black uppercase text-white/40 tracking-wider">
            Target Role
          </label>
          <select
            id="role-select"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full bg-[#0A0A0F]/80 border border-white/5 hover:border-white/10 px-4 py-3 rounded-xl text-xs font-semibold text-white/80 focus:text-white focus:outline-none transition-all cursor-pointer"
          >
            {rolesList.map((r) => (
              <option key={r} value={r} className="bg-[#12121A]">
                {r}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* SECTION 2 — Interview Round Cards Selector */}
      <div className="space-y-3">
        <span className="text-xs font-black uppercase text-white/40 tracking-wider block">
          Select Interview Round
        </span>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* Card 1: Technical Round */}
          <button
            type="button"
            onClick={() => setRound("TECHNICAL")}
            className={`p-5 rounded-2xl border text-left flex flex-col justify-between h-40 transition-all cursor-pointer relative ${
              round === "TECHNICAL"
                ? "bg-[#6C63FF]/5 border-primary shadow-[0_0_15px_rgba(108,99,255,0.1)]"
                : "bg-white/[0.02] border-white/5 hover:border-white/10 hover:bg-white/[0.04]"
            }`}
          >
            <div className="p-2.5 rounded-xl bg-primary/10 border border-primary/20 w-fit text-primary">
              <Code className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-extrabold text-white">Technical Round</h4>
              <p className="text-[10px] text-white/50 leading-relaxed font-semibold">
                DSA, System Design, and CS Fundamentals.
              </p>
            </div>
            <div className="flex justify-between items-center text-[9px] font-bold text-white/40 uppercase tracking-wide w-full">
              <span>10 questions</span>
              <span className="text-[#FF6B6B]">30 mins</span>
            </div>
          </button>

          {/* Card 2: HR Round */}
          <button
            type="button"
            onClick={() => setRound("HR")}
            className={`p-5 rounded-2xl border text-left flex flex-col justify-between h-40 transition-all cursor-pointer relative ${
              round === "HR"
                ? "bg-[#00D4AA]/5 border-secondary shadow-[0_0_15px_rgba(0,212,170,0.1)]"
                : "bg-white/[0.02] border-white/5 hover:border-white/10 hover:bg-white/[0.04]"
            }`}
          >
            <div className="p-2.5 rounded-xl bg-secondary/10 border border-secondary/20 w-fit text-secondary">
              <Users className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-extrabold text-white">HR Round</h4>
              <p className="text-[10px] text-white/50 leading-relaxed font-semibold">
                Behavioral, Situational, and Culture Fit.
              </p>
            </div>
            <div className="flex justify-between items-center text-[9px] font-bold text-white/40 uppercase tracking-wide w-full">
              <span>8 questions</span>
              <span className="text-secondary">20 mins</span>
            </div>
          </button>

          {/* Card 3: Full Combined */}
          <button
            type="button"
            onClick={() => setRound("FULL")}
            className={`p-5 rounded-2xl border text-left flex flex-col justify-between h-40 transition-all cursor-pointer relative ${
              round === "FULL"
                ? "bg-amber-500/5 border-amber-500/40 shadow-[0_0_15px_rgba(245,158,11,0.15)]"
                : "bg-white/[0.02] border-white/5 hover:border-white/10 hover:bg-white/[0.04]"
            }`}
          >
            <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-wider bg-amber-500/10 border border-amber-500/20 text-amber-400">
              Most Realistic
            </span>
            <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 w-fit text-amber-500">
              <Star className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-extrabold text-white">Full Interview</h4>
              <p className="text-[10px] text-white/50 leading-relaxed font-semibold">
                Technical + HR combined mock round.
              </p>
            </div>
            <div className="flex justify-between items-center text-[9px] font-bold text-white/40 uppercase tracking-wide w-full">
              <span>15 questions</span>
              <span className="text-amber-500">45 mins</span>
            </div>
          </button>

        </div>
      </div>

      {/* SECTION 3 — Interview Mode Segmented Switch */}
      <div className="space-y-3 border-t border-white/5 pt-6">
        <span className="text-xs font-black uppercase text-white/40 tracking-wider block">
          Choose Interview Mode
        </span>

        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => setMode("TEXT")}
            className={`flex-1 p-4 rounded-xl border flex items-center justify-center gap-3 transition-all cursor-pointer ${
              mode === "TEXT"
                ? "bg-[#6C63FF]/5 border-primary"
                : "bg-[#0A0A0F]/60 border-white/5 text-white/60 hover:text-white"
            }`}
          >
            <FileText className="w-4 h-4 text-primary" />
            <div className="text-left select-none">
              <span className="text-xs font-black uppercase tracking-wide block">Text Mode</span>
              <span className="text-[9px] text-white/40 block leading-tight font-semibold mt-0.5">Type answers. No camera needed.</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setMode("VOICE")}
            className={`flex-1 p-4 rounded-xl border flex items-center justify-center gap-3 transition-all cursor-pointer ${
              mode === "VOICE"
                ? "bg-[#00D4AA]/5 border-secondary"
                : "bg-[#0A0A0F]/60 border-white/5 text-white/60 hover:text-white"
            }`}
          >
            <Mic className="w-4 h-4 text-secondary" />
            <div className="text-left select-none">
              <span className="text-xs font-black uppercase tracking-wide block">Voice Mode</span>
              <span className="text-[9px] text-white/40 block leading-tight font-semibold mt-0.5">Speak answers. Mic + camera required.</span>
            </div>
          </button>
        </div>
      </div>

      {/* SECTION 4 — Voice checklist (When Voice mode selected) */}
      {mode === "VOICE" && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="p-5 bg-white/[0.02] border border-white/5 rounded-2xl space-y-4"
        >
          <span className="text-xs font-black uppercase text-white/40 tracking-wider flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-secondary" /> Pre-Interview Checklist
          </span>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-semibold">
            {/* Checklist elements */}
            <div className="space-y-2">
              <div className="flex items-center justify-between p-2.5 bg-black/40 border border-white/5 rounded-xl">
                <span className="text-white/60">Camera Permission</span>
                {hasCam === true ? (
                  <span className="flex items-center gap-1 text-secondary text-[10px] font-black uppercase">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                  </span>
                ) : hasCam === false ? (
                  <span className="flex items-center gap-1 text-red-400 text-[10px] font-black uppercase">
                    <XCircle className="w-3.5 h-3.5" /> Blocked
                  </span>
                ) : (
                  <span className="text-[10px] text-white/40 font-bold uppercase">Pending</span>
                )}
              </div>

              <div className="flex items-center justify-between p-2.5 bg-black/40 border border-white/5 rounded-xl">
                <span className="text-white/60">Microphone Permission</span>
                {hasMic === true ? (
                  <span className="flex items-center gap-1 text-secondary text-[10px] font-black uppercase">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                  </span>
                ) : hasMic === false ? (
                  <span className="flex items-center gap-1 text-red-400 text-[10px] font-black uppercase">
                    <XCircle className="w-3.5 h-3.5" /> Blocked
                  </span>
                ) : (
                  <span className="text-[10px] text-white/40 font-bold uppercase">Pending</span>
                )}
              </div>
            </div>

            {/* Checkboxes + Test audio */}
            <div className="flex flex-col justify-between gap-3">
              <label className="flex items-start gap-2.5 p-2 bg-black/20 rounded-xl cursor-pointer">
                <input
                  type="checkbox"
                  checked={quietCheck}
                  onChange={(e) => setQuietCheck(e.target.checked)}
                  className="w-4 h-4 accent-secondary rounded border-white/10 mt-0.5 cursor-pointer"
                />
                <span className="text-[10px] text-white/60 leading-normal font-semibold">
                  I am sitting in a quiet, private environment and will not navigate away from the tab.
                </span>
              </label>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={playTestTone}
                  className="flex-1 py-2 bg-white/5 hover:bg-white/10 border border-white/5 text-[10px] font-black uppercase rounded-lg text-white/80 transition-all cursor-pointer"
                >
                  🔊 Test audio
                </button>
                <button
                  type="button"
                  disabled={checkingPermissions}
                  onClick={requestMediaAccess}
                  className="flex-1 py-2 bg-secondary/15 hover:bg-secondary/20 border border-secondary/35 text-[10px] font-black uppercase rounded-lg text-secondary flex items-center justify-center gap-1 transition-all cursor-pointer"
                >
                  {checkingPermissions ? (
                    <Loader2 className="w-3 h-3 animate-spin text-secondary" />
                  ) : (
                    "🎥 Check media"
                  )}
                </button>
              </div>
            </div>

          </div>
        </motion.div>
      )}

      {/* Start button CTA */}
      <button
        type="button"
        disabled={isLoading || (mode === "VOICE" && (!hasCam || !hasMic || !quietCheck))}
        onClick={onStart}
        className="w-full py-4 bg-gradient-to-r from-primary to-secondary text-white text-xs font-black rounded-xl uppercase tracking-wider transition-all hover:scale-[1.01] shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-40 disabled:scale-100 disabled:cursor-not-allowed select-none"
      >
        {isLoading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin text-white" />
            🤖 Preparing your interview...
          </>
        ) : (
          "Start Interview →"
        )}
      </button>

    </motion.div>
  );
}

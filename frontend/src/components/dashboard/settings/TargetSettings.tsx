// src/components/dashboard/settings/TargetSettings.tsx
"use client";

import { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { AlertTriangle, CheckCircle2, ChevronRight, X, Loader2, Sparkles } from "lucide-react";
import { toast } from "react-hot-toast";

interface TargetSettingsProps {
  companies: string[];
  setCompanies: (c: string[]) => void;
  role: string;
  setRole: (r: string) => void;
  onSave: () => Promise<void>;
  isLoading: boolean;
  showModal: boolean;
  setShowModal: (show: boolean) => void;
}

export default function TargetSettings({
  companies,
  setCompanies,
  role,
  setRole,
  onSave,
  isLoading,
  showModal,
  setShowModal,
}: TargetSettingsProps) {
  
  const companiesList = ["TCS", "Infosys", "Wipro", "Zoho", "Capgemini", "Accenture", "Amazon", "Google"];
  const rolesList = ["Software Engineer", "Data Analyst", "QA Engineer", "Full Stack Developer", "Business Analyst", "System Engineer"];

  const handleCompanyToggle = (c: string) => {
    // For PlacePilot roadmap generator MVP, we manage a single active target company.
    // However, we allow users to click different cards, updating the active array.
    setCompanies([c]);
  };

  const handleUpdateClick = () => {
    if (companies.length === 0 || !role) {
      toast.error("Please select at least one company and a role.");
      return;
    }
    setShowModal(true);
  };

  const modalOverlayVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.2 } },
    exit: { opacity: 0, transition: { duration: 0.2, delay: 0.1 } },
  };

  const modalContentVariants: Variants = {
    hidden: { scale: 0.95, opacity: 0 },
    visible: { scale: 1, opacity: 1, transition: { type: "spring", damping: 25, stiffness: 220 } },
    exit: { scale: 0.95, opacity: 0, transition: { duration: 0.15 } },
  };

  return (
    <div className="space-y-6 flex-1 flex flex-col justify-between text-white select-none">
      
      {/* 1. TOP TITLES */}
      <div className="space-y-1">
        <h3 className="text-base font-bold text-white tracking-wide">
          Placement Targets
        </h3>
        <p className="text-xs text-white/50 font-semibold">
          Adjust your target recruitment brands and engineering pipeline roles
        </p>
      </div>

      <div className="h-[1px] bg-white/5 w-full" />

      {/* 2. WARNING ALERT BOX */}
      <div className="p-4 bg-orange-500/10 border border-orange-500/25 rounded-2xl flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5 animate-pulse" />
        <div className="space-y-0.5 select-none leading-relaxed">
          <h4 className="text-xs font-black text-orange-400 uppercase tracking-wide">Placement Target Warning</h4>
          <p className="text-[10px] text-white/60 font-semibold">
            Changing targets will regenerate your personalized AI learning roadmap. Current milestone progress will be preserved but dynamically reordered to align with the new company's hiring priorities.
          </p>
        </div>
      </div>

      {/* 3. COMPANIES GRID LIST */}
      <div className="space-y-3 pt-2">
        <span className="text-[10px] font-black uppercase text-white/40 tracking-wider block">Target Placement Brand</span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {companiesList.map((c) => {
            const isSelected = companies.includes(c);
            return (
              <button
                key={c}
                type="button"
                onClick={() => handleCompanyToggle(c)}
                className={`py-4 px-3 rounded-xl border text-center font-bold text-xs flex flex-col items-center justify-center gap-2 transition-all cursor-pointer relative select-none ${
                  isSelected
                    ? "bg-[#6C63FF]/5 border-primary shadow-[0_0_12px_rgba(108,99,255,0.08)] text-white"
                    : "bg-white/[0.01] border-white/5 text-white/60 hover:border-white/10 hover:text-white"
                }`}
              >
                {isSelected && (
                  <CheckCircle2 className="w-4 h-4 text-primary absolute top-2 right-2 fill-black" />
                )}
                <span className="text-xs uppercase font-black tracking-wide">{c}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. ROLES PILLS LIST */}
      <div className="space-y-3 pt-2">
        <span className="text-[10px] font-black uppercase text-white/40 tracking-wider block">Target Professional Role</span>
        <div className="flex flex-wrap gap-2.5">
          {rolesList.map((r) => {
            const isSelected = role === r;
            return (
              <button
                key={r}
                type="button"
                onClick={() => setRole(r)}
                className={`px-4 py-2.5 rounded-full border text-xs font-extrabold transition-all cursor-pointer select-none ${
                  isSelected
                    ? "bg-[#00D4AA]/5 border-secondary text-white shadow-[0_0_12px_rgba(0,212,170,0.08)]"
                    : "bg-[#0A0A0F]/60 border-white/5 text-white/60 hover:border-white/10 hover:text-white"
                }`}
              >
                {r}
              </button>
            );
          })}
        </div>
      </div>

      {/* 5. STICKY UPDATE CTA BUTTON */}
      <div className="mt-8 border-t border-white/5 pt-5 select-none flex">
        <button
          type="button"
          disabled={isLoading}
          onClick={handleUpdateClick}
          className="py-3 px-6 bg-gradient-to-r from-primary to-secondary text-white text-xs font-black rounded-xl uppercase tracking-wider transition-all hover:scale-[1.01] shadow flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:scale-100 disabled:cursor-not-allowed"
        >
          Update Targets
        </button>
      </div>

      {/* 6. WARNING CONFIRMATION MODAL OVERLAY */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            variants={modalOverlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm text-white select-none px-4"
          >
            <motion.div
              variants={modalContentVariants}
              className="w-full max-w-md bg-[#12121A] border border-white/10 p-6 rounded-2xl shadow-2xl space-y-6 relative overflow-hidden text-center"
            >
              {/* Glow */}
              <div className="absolute top-[-50px] right-[-50px] w-32 h-32 bg-primary/10 rounded-full blur-2xl pointer-events-none" />

              {/* Close x */}
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 text-white/50 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex flex-col items-center gap-3 pt-2">
                <div className="w-12 h-12 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 flex items-center justify-center animate-bounce">
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-black text-white">Regenerate Roadmap?</h3>
                  <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Action requires approval</p>
                </div>
              </div>

              <p className="text-xs text-white/60 leading-relaxed font-semibold">
                Changing your targets to <strong className="text-white">{companies[0]} — {role}</strong> will permanently regenerate your syllabus structure. Progress will be preserved but reordered.
              </p>

              {/* CTAs */}
              <div className="flex gap-3 pt-2 select-none">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-3 border border-white/10 hover:bg-white/5 text-white text-xs font-black rounded-xl uppercase tracking-wider transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={isLoading}
                  onClick={onSave}
                  className="flex-1 py-3 bg-gradient-to-r from-primary to-secondary text-white text-xs font-black rounded-xl uppercase tracking-wider shadow flex items-center justify-center gap-1.5 hover:scale-[1.01] transition-all cursor-pointer disabled:opacity-40 disabled:scale-100 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-white" /> Regenerating...
                    </>
                  ) : (
                    <>
                      Yes, Regenerate <Sparkles className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

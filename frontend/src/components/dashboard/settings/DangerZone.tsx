// src/components/dashboard/settings/DangerZone.tsx
"use client";

import { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { AlertTriangle, Trash2, ShieldAlert, X, Loader2 } from "lucide-react";

interface DangerZoneProps {
  onClearProgress: () => Promise<void>;
  onDeleteAccount: () => Promise<void>;
  isLoading: boolean;
}

export default function DangerZone({
  onClearProgress,
  onDeleteAccount,
  isLoading,
}: DangerZoneProps) {
  
  // Modal states
  const [showReset, setShowReset] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  
  // Match inputs states
  const [resetInput, setResetInput] = useState("");
  const [deleteInput, setDeleteInput] = useState("");

  const handleResetOpen = () => {
    setResetInput("");
    setShowReset(true);
  };

  const handleDeleteOpen = () => {
    setDeleteInput("");
    setShowDelete(true);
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
          Danger Zone
        </h3>
        <p className="text-xs text-white/50 font-semibold">
          Irreversible profile resets and permanent account deletions
        </p>
      </div>

      <div className="h-[1px] bg-white/5 w-full" />

      {/* 2. DANGER ROW CARDS CONTAINER */}
      <div className="space-y-6">
        
        {/* ACTION 1: RESET ALL PROGRESS */}
        <div className="p-6 bg-red-500/[0.02] border border-red-500/10 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:border-red-500/20 transition-all">
          <div className="space-y-1.5 flex-1 pr-4">
            <h4 className="text-xs font-black uppercase tracking-wider text-white">Reset All Prep Progress</h4>
            <p className="text-[10px] text-white/50 leading-relaxed font-semibold">
              Clears all personalized roadmap nodes progress, completed assessment scores, mock interview grades, and XP. Your account credentials and core profile fields remain fully intact.
            </p>
          </div>
          
          <button
            type="button"
            onClick={handleResetOpen}
            className="px-4 py-2.5 border border-red-500/30 hover:bg-red-500/10 text-[10px] font-black uppercase text-red-400 rounded-xl transition-all cursor-pointer flex-shrink-0 self-start md:self-center"
          >
            Reset Progress
          </button>
        </div>

        {/* ACTION 2: DELETE ACCOUNT PERMANENTLY */}
        <div className="p-6 bg-red-500/[0.04] border border-red-500/15 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:border-red-500/30 transition-all">
          <div className="space-y-1.5 flex-1 pr-4">
            <h4 className="text-xs font-black uppercase tracking-wider text-[#FF6B6B]">Delete Account Permanently</h4>
            <p className="text-[10px] text-white/50 leading-relaxed font-semibold">
              Permanently and irreversibly deletes your PlacePilot account credentials, profile details, and all placement preparation data history logs. This action cannot be undone.
            </p>
          </div>
          
          <button
            type="button"
            onClick={handleDeleteOpen}
            className="px-4 py-2.5 bg-red-500 hover:bg-red-600 text-[10px] font-black uppercase text-white rounded-xl transition-all shadow hover:scale-[1.01] cursor-pointer flex-shrink-0 self-start md:self-center"
          >
            Delete Account
          </button>
        </div>

      </div>

      {/* 3. RESET PROGRESS CONFIRMATION MODAL OVERLAY */}
      <AnimatePresence>
        {showReset && (
          <motion.div
            variants={modalOverlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm text-white select-none px-4"
          >
            <motion.div
              variants={modalContentVariants}
              className="w-full max-w-md bg-[#12121A] border border-red-500/15 p-6 rounded-2xl shadow-2xl space-y-6 relative overflow-hidden text-center"
            >
              {/* Close button x */}
              <button
                type="button"
                onClick={() => setShowReset(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 text-white/50 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex flex-col items-center gap-3 pt-2">
                <div className="w-12 h-12 rounded-full bg-red-500/10 border border-red-500/20 text-[#FF6B6B] flex items-center justify-center animate-bounce">
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-black text-white">Clear Prep Progress?</h3>
                  <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Irreversible reset action</p>
                </div>
              </div>

              <p className="text-xs text-white/60 leading-relaxed font-semibold">
                This clears all roadmap timelines, streaks, assessments, and XP. To approve this deletion, please type <strong className="text-white">"RESET"</strong> in the validation box below.
              </p>

              {/* Type confirmation input */}
              <div className="space-y-1 text-left">
                <input
                  type="text"
                  placeholder="Type RESET"
                  value={resetInput}
                  onChange={(e) => setResetInput(e.target.value)}
                  className="w-full bg-[#0A0A0F]/80 border border-white/5 focus:border-red-500 px-4 py-2.5 rounded-xl text-xs font-semibold text-white/80 focus:text-white focus:outline-none transition-all placeholder:text-white/20 select-text"
                />
              </div>

              {/* CTAs */}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowReset(false)}
                  className="flex-1 py-3 border border-white/10 hover:bg-white/5 text-white text-xs font-black rounded-xl uppercase tracking-wider transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={isLoading || resetInput !== "RESET"}
                  onClick={onClearProgress}
                  className="flex-1 py-3 bg-red-500 hover:bg-red-600 disabled:opacity-40 disabled:scale-100 disabled:cursor-not-allowed text-white text-xs font-black rounded-xl uppercase tracking-wider shadow hover:scale-[1.01] transition-all cursor-pointer"
                >
                  {isLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin mx-auto" />
                  ) : (
                    "Reset Progress"
                  )}
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. DELETE ACCOUNT CONFIRMATION MODAL OVERLAY */}
      <AnimatePresence>
        {showDelete && (
          <motion.div
            variants={modalOverlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm text-white select-none px-4"
          >
            <motion.div
              variants={modalContentVariants}
              className="w-full max-w-md bg-[#12121A] border border-red-500/25 p-6 rounded-2xl shadow-2xl space-y-6 relative overflow-hidden text-center"
            >
              {/* Close button x */}
              <button
                type="button"
                onClick={() => setShowDelete(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 text-white/50 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex flex-col items-center gap-3 pt-2">
                <div className="w-12 h-12 rounded-full bg-red-500/10 border border-red-500/30 text-red-500 flex items-center justify-center animate-pulse">
                  <Trash2 className="w-6 h-6 animate-pulse" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-black text-white">Delete Profile?</h3>
                  <p className="text-[10px] text-white/45 uppercase tracking-widest font-bold">Destructive Irreversible action</p>
                </div>
              </div>

              <p className="text-xs text-white/60 leading-relaxed font-semibold">
                You will permanently lose all platform access and data logs. To approve, please type <strong className="text-white">"DELETE MY ACCOUNT"</strong> in the validation box below.
              </p>

              {/* Type confirmation input */}
              <div className="space-y-1 text-left">
                <input
                  type="text"
                  placeholder="Type DELETE MY ACCOUNT"
                  value={deleteInput}
                  onChange={(e) => setDeleteInput(e.target.value)}
                  className="w-full bg-[#0A0A0F]/80 border border-white/5 focus:border-red-500 px-4 py-2.5 rounded-xl text-xs font-semibold text-white/80 focus:text-white focus:outline-none transition-all placeholder:text-white/20 select-text"
                />
              </div>

              {/* CTAs */}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowDelete(false)}
                  className="flex-1 py-3 border border-white/10 hover:bg-white/5 text-white text-xs font-black rounded-xl uppercase tracking-wider transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={isLoading || deleteInput !== "DELETE MY ACCOUNT"}
                  onClick={onDeleteAccount}
                  className="flex-1 py-3 bg-red-600 hover:bg-red-700 disabled:opacity-40 disabled:scale-100 disabled:cursor-not-allowed text-white text-xs font-black rounded-xl uppercase tracking-wider shadow hover:scale-[1.01] transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  {isLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      Delete Account
                    </>
                  )}
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="h-6" />
    </div>
  );
}

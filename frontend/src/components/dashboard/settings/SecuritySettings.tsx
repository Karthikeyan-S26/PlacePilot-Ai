// src/components/dashboard/settings/SecuritySettings.tsx
"use client";

import { useState } from "react";
import { Key, Eye, EyeOff, Monitor, Smartphone, XCircle, ShieldAlert, ShieldCheck, Loader2 } from "lucide-react";
import { toast } from "react-hot-toast";
import { motion } from "framer-motion";

interface SecuritySettingsProps {
  currPass: string;
  setCurrPass: (v: string) => void;
  newPass: string;
  setNewPass: (v: string) => void;
  confPass: string;
  setConfPass: (v: string) => void;
  onSavePassword: () => Promise<void>;
  isLoading: boolean;
  twoFactor: boolean;
  setTwoFactor: (v: boolean) => void;
  activeSessions: { id: string; device: string; browser: string; location: string; activeNow: boolean; date?: string }[];
  onRevokeSession: (id: string) => void;
}

export default function SecuritySettings({
  currPass,
  setCurrPass,
  newPass,
  setNewPass,
  confPass,
  setConfPass,
  onSavePassword,
  isLoading,
  twoFactor,
  setTwoFactor,
  activeSessions,
  onRevokeSession,
}: SecuritySettingsProps) {
  // Show/Hide password states
  const [showCurr, setShowCurr] = useState(false);
  const [showNew, setShowNew] = useState(false);

  // Compute password strength metrics
  const getPasswordStrength = (pw: string) => {
    if (!pw) return { percent: 0, label: "", color: "bg-white/10" };
    let score = 0;
    if (pw.length >= 8) score++;
    if (/[A-Z]/.test(pw)) score++;
    if (/[0-9]/.test(pw)) score++;
    if (/[^A-Za-z0-9]/.test(pw)) score++;

    if (score === 1) return { percent: 25, label: "Weak ⚠️", color: "bg-rose-500" };
    if (score === 2) return { percent: 50, label: "Fair 📈", color: "bg-orange-500" };
    if (score === 3) return { percent: 75, label: "Good ✅", color: "bg-blue-400" };
    return { percent: 100, label: "Strong 💪", color: "bg-[#00D4AA]" };
  };

  const strength = getPasswordStrength(newPass);

  return (
    <div className="space-y-6 flex-1 flex flex-col justify-between text-white select-none">
      
      {/* 1. TOP TITLES */}
      <div className="space-y-1">
        <h3 className="text-base font-bold text-white tracking-wide">
          Security Settings
        </h3>
        <p className="text-xs text-white/50 font-semibold">
          Manage your password, monitor active account sessions, and configure two-factor authentication gates
        </p>
      </div>

      <div className="h-[1px] bg-white/5 w-full" />

      {/* 2. CHANGE PASSWORD SECTION */}
      <div className="space-y-4">
        <span className="text-[10px] font-black uppercase text-white/40 tracking-wider flex items-center gap-1.5 border-b border-white/5 pb-2">
          <Key className="w-4 h-4 text-primary" /> Change Password
        </span>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white/[0.01] border border-white/5 p-6 rounded-2xl">
          
          {/* Current Password */}
          <div className="space-y-1.5 relative">
            <label htmlFor="sec-curr" className="text-[10px] font-black uppercase text-white/40 tracking-wider">Current Password</label>
            <div className="relative">
              <input
                id="sec-curr"
                type={showCurr ? "text" : "password"}
                value={currPass}
                onChange={(e) => setCurrPass(e.target.value)}
                className="w-full bg-[#0A0A0F]/60 border border-white/5 focus:border-primary hover:border-white/10 px-4 py-3 rounded-xl text-xs font-semibold text-white/80 focus:text-white focus:outline-none transition-all placeholder:text-white/25 pr-10"
              />
              <button
                type="button"
                onClick={() => setShowCurr(!showCurr)}
                className="absolute right-3 top-3.5 text-white/40 hover:text-white cursor-pointer"
              >
                {showCurr ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="hidden md:block" />

          {/* New Password */}
          <div className="space-y-1.5 relative">
            <label htmlFor="sec-new" className="text-[10px] font-black uppercase text-white/40 tracking-wider">New Password</label>
            <div className="relative">
              <input
                id="sec-new"
                type={showNew ? "text" : "password"}
                value={newPass}
                onChange={(e) => setNewPass(e.target.value)}
                className="w-full bg-[#0A0A0F]/60 border border-white/5 focus:border-primary hover:border-white/10 px-4 py-3 rounded-xl text-xs font-semibold text-white/80 focus:text-white focus:outline-none transition-all placeholder:text-white/25 pr-10"
              />
              <button
                type="button"
                onClick={() => setShowNew(!showNew)}
                className="absolute right-3 top-3.5 text-white/40 hover:text-white cursor-pointer"
              >
                {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            
            {/* Strength Bar */}
            {newPass && (
              <div className="space-y-1 pt-1.5 select-none">
                <div className="flex justify-between items-center text-[9px] font-extrabold uppercase text-white/40">
                  <span>Strength</span>
                  <span className={strength.color.replace("bg-", "text-")}>{strength.label}</span>
                </div>
                <div className="h-1 bg-white/5 rounded-full overflow-hidden w-full relative">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${strength.percent}%` }}
                    className={`h-full rounded-full ${strength.color}`}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Confirm Password */}
          <div className="space-y-1.5">
            <label htmlFor="sec-conf" className="text-[10px] font-black uppercase text-white/40 tracking-wider">Confirm New Password</label>
            <input
              id="sec-conf"
              type="password"
              value={confPass}
              onChange={(e) => setConfPass(e.target.value)}
              className="w-full bg-[#0A0A0F]/60 border border-white/5 focus:border-primary hover:border-white/10 px-4 py-3 rounded-xl text-xs font-semibold text-white/80 focus:text-white focus:outline-none transition-all placeholder:text-white/25"
            />
          </div>

          {/* Action Update */}
          <div className="md:col-span-2 pt-2 select-none flex">
            <button
              type="button"
              disabled={isLoading || !currPass || !newPass || !confPass}
              onClick={onSavePassword}
              className="py-3 px-6 bg-gradient-to-r from-primary to-secondary text-white text-xs font-black rounded-xl uppercase tracking-wider transition-all hover:scale-[1.01] shadow flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:scale-100 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" /> Updating...
                </>
              ) : (
                "Update Password"
              )}
            </button>
          </div>

        </div>
      </div>

      {/* 3. ACTIVE SESSIONS LIST SECTION */}
      <div className="space-y-4 pt-4">
        <span className="text-[10px] font-black uppercase text-white/40 tracking-wider flex items-center gap-1.5 border-b border-white/5 pb-2">
          <Monitor className="w-4 h-4 text-secondary" /> Active Sessions
        </span>

        <div className="bg-white/[0.01] border border-white/5 rounded-2xl overflow-hidden divide-y divide-white/5">
          {activeSessions.map((session) => (
            <div
              key={session.id}
              className="p-4 flex items-center justify-between gap-4 text-xs font-semibold"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/5 border border-white/5 text-white/60 rounded-xl">
                  {session.device === "Monitor" ? <Monitor className="w-4 h-4" /> : <Smartphone className="w-4 h-4" />}
                </div>
                
                <div className="space-y-0.5">
                  <span className="text-white block font-bold leading-none">{session.browser}</span>
                  <span className="text-[10px] text-white/40 block leading-none font-semibold mt-1">
                    {session.location} • {session.activeNow ? (
                      <strong className="text-[#00D4AA]">Active now</strong>
                    ) : (
                      session.date
                    )}
                  </span>
                </div>
              </div>

              {!session.activeNow && (
                <button
                  type="button"
                  onClick={() => onRevokeSession(session.id)}
                  className="text-[9px] font-black uppercase text-red-400 hover:text-white bg-red-500/5 hover:bg-red-500/10 border border-red-500/20 hover:border-red-500/40 px-2.5 py-1.5 rounded-lg transition-all cursor-pointer"
                >
                  Revoke
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 4. TWO-FACTOR AUTH SECTION */}
      <div className="space-y-4 pt-4 select-none">
        <span className="text-[10px] font-black uppercase text-white/40 tracking-wider flex items-center gap-1.5 border-b border-white/5 pb-2">
          <ShieldCheck className="w-4 h-4 text-[#9d97ff]" /> Two-Factor Authentication
        </span>

        <div className="bg-white/[0.01] border border-white/5 p-4 rounded-2xl flex items-center justify-between gap-4">
          <div className="space-y-1 pr-4">
            <div className="flex items-center gap-2">
              <h4 className="text-xs font-bold text-white">Secure Verification</h4>
              <span className="px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-wider bg-orange-500/10 border border-orange-500/20 text-orange-400">
                Not Enabled
              </span>
            </div>
            <p className="text-[10px] text-white/45 font-semibold leading-normal">
              Secure your account credentials by requiring a code from your mobile authenticator app when signing in.
            </p>
          </div>
          
          <button
            type="button"
            onClick={() => setTwoFactor(true)}
            className="text-[10px] font-black uppercase text-white/60 hover:text-white bg-white/5 border border-white/10 px-3.5 py-2 rounded-xl transition-all cursor-pointer flex-shrink-0"
          >
            Enable 2FA
          </button>
        </div>
      </div>

      <div className="h-6" />
    </div>
  );
}

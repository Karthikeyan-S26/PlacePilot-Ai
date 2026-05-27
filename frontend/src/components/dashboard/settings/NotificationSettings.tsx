// src/components/dashboard/settings/NotificationSettings.tsx
"use client";

import { BellRing, ShieldAlert, Sparkles, Clock, Layers } from "lucide-react";
import { motion } from "framer-motion";

interface NotificationSettingsProps {
  streakReminder: boolean;
  setStreakReminder: (v: boolean) => void;
  streakTime: string;
  setStreakTime: (v: string) => void;
  assessmentReminder: boolean;
  setAssessmentReminder: (v: boolean) => void;
  weeklyReport: boolean;
  setWeeklyReport: (v: boolean) => void;
  featureUpdates: boolean;
  setFeatureUpdates: (v: boolean) => void;
  patternUpdates: boolean;
  setPatternUpdates: (v: boolean) => void;
}

export default function NotificationSettings({
  streakReminder,
  setStreakReminder,
  streakTime,
  setStreakTime,
  assessmentReminder,
  setAssessmentReminder,
  weeklyReport,
  setWeeklyReport,
  featureUpdates,
  setFeatureUpdates,
  patternUpdates,
  setPatternUpdates,
}: NotificationSettingsProps) {
  
  // Custom Premium HTML5 Toggle Switch
  const Toggle = ({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) => (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`w-10 h-6 flex items-center rounded-full p-1 cursor-pointer transition-all duration-300 flex-shrink-0 ${
        checked ? "bg-primary shadow-[0_0_10px_rgba(108,99,255,0.25)]" : "bg-white/10"
      }`}
    >
      <motion.div
        layout
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className="bg-white w-4 h-4 rounded-full shadow-md"
        style={{
          transform: checked ? "translateX(16px)" : "translateX(0px)",
        }}
      />
    </button>
  );

  const timeOptions = [
    "06:00 PM", "07:00 PM", "08:00 PM", "09:00 PM", "10:00 PM", "11:00 PM"
  ];

  return (
    <div className="space-y-6 flex-1 flex flex-col justify-between text-white select-none">
      
      {/* 1. TOP TITLES */}
      <div className="space-y-1">
        <h3 className="text-base font-bold text-white tracking-wide">
          Notifications
        </h3>
        <p className="text-xs text-white/50 font-semibold">
          Configure learning reminders, daily streak alerts, and corporate pattern updates
        </p>
      </div>

      <div className="h-[1px] bg-white/5 w-full" />

      {/* 2. LEARNING REMINDERS SECTION */}
      <div className="space-y-4">
        <span className="text-[10px] font-black uppercase text-white/40 tracking-wider flex items-center gap-1.5 border-b border-white/5 pb-2">
          <BellRing className="w-4 h-4 text-primary" /> Learning Reminders
        </span>

        {/* Row 1: Streak */}
        <div className="bg-white/[0.01] border border-white/5 p-4 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1 pr-4">
            <h4 className="text-xs font-bold text-white">Daily Streak Reminder</h4>
            <p className="text-[10px] text-white/45 font-semibold leading-normal">
              Keep your placement streak active! Send an alert if you haven't checked in by your target hour.
            </p>
          </div>
          
          <div className="flex items-center gap-3 select-none flex-shrink-0 self-end sm:self-center">
            {streakReminder && (
              <select
                value={streakTime}
                onChange={(e) => setStreakTime(e.target.value)}
                className="bg-[#0A0A0F]/80 border border-white/5 px-2.5 py-1.5 rounded-lg text-[10px] font-bold text-white/80 focus:outline-none transition-all cursor-pointer"
              >
                {timeOptions.map((t) => (
                  <option key={t} value={t} className="bg-[#12121A]">
                    {t}
                  </option>
                ))}
              </select>
            )}
            <Toggle checked={streakReminder} onChange={setStreakReminder} />
          </div>
        </div>

        {/* Row 2: Assessment */}
        <div className="bg-white/[0.01] border border-white/5 p-4 rounded-2xl flex items-center justify-between gap-4">
          <div className="space-y-1 pr-4">
            <h4 className="text-xs font-bold text-white">Pending Assessment Alerts</h4>
            <p className="text-[10px] text-white/45 font-semibold leading-normal">
              Receive updates when new node assessments unlock or are close to due dates.
            </p>
          </div>
          <Toggle checked={assessmentReminder} onChange={setAssessmentReminder} />
        </div>

        {/* Row 3: Weekly summary */}
        <div className="bg-white/[0.01] border border-white/5 p-4 rounded-2xl flex items-center justify-between gap-4">
          <div className="space-y-1 pr-4">
            <h4 className="text-xs font-bold text-white">Weekly Performance Summary</h4>
            <p className="text-[10px] text-white/45 font-semibold leading-normal">
              A comprehensive email summary detailing XP gained, skills mastered, and rank velocity.
            </p>
          </div>
          <Toggle checked={weeklyReport} onChange={setWeeklyReport} />
        </div>

      </div>

      {/* 3. PLATFORM UPDATES SECTION */}
      <div className="space-y-4 pt-4">
        <span className="text-[10px] font-black uppercase text-white/40 tracking-wider flex items-center gap-1.5 border-b border-white/5 pb-2">
          <Sparkles className="w-4 h-4 text-secondary" /> Platform Updates
        </span>

        {/* Row 1: Feature release */}
        <div className="bg-white/[0.01] border border-white/5 p-4 rounded-2xl flex items-center justify-between gap-4">
          <div className="space-y-1 pr-4">
            <h4 className="text-xs font-bold text-white">New Feature Announcements</h4>
            <p className="text-[10px] text-white/45 font-semibold leading-normal">
              Get notified when new proctoring utilities, interview models, or assessment engines go live.
            </p>
          </div>
          <Toggle checked={featureUpdates} onChange={setFeatureUpdates} />
        </div>

        {/* Row 2: Company updates */}
        <div className="bg-white/[0.01] border border-white/5 p-4 rounded-2xl flex items-center justify-between gap-4">
          <div className="space-y-1 pr-4">
            <h4 className="text-xs font-bold text-white">Company Pattern Updates</h4>
            <p className="text-[10px] text-white/45 font-semibold leading-normal">
              Critical updates when TCS, Zoho, Infosys, or target MNCs change their assessment patterns.
            </p>
          </div>
          <Toggle checked={patternUpdates} onChange={setPatternUpdates} />
        </div>

      </div>

      <div className="h-6" />
    </div>
  );
}

// src/components/dashboard/settings/AppearanceSettings.tsx
"use client";

import { Palette, Eye, Layout, Type } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";

interface AppearanceSettingsProps {
  showStreakTopbar: boolean;
  setShowStreakTopbar: (v: boolean) => void;
  showXpTopbar: boolean;
  setShowXpTopbar: (v: boolean) => void;
  compactSidebar: boolean;
  setCompactSidebar: (v: boolean) => void;
  showTasksReminder: boolean;
  setShowTasksReminder: (v: boolean) => void;
  fontSize: "small" | "medium" | "large";
  setFontSize: (v: "small" | "medium" | "large") => void;
}

export default function AppearanceSettings({
  showStreakTopbar,
  setShowStreakTopbar,
  showXpTopbar,
  setShowXpTopbar,
  compactSidebar,
  setCompactSidebar,
  showTasksReminder,
  setShowTasksReminder,
  fontSize,
  setFontSize,
}: AppearanceSettingsProps) {
  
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

  return (
    <div className="space-y-6 flex-1 flex flex-col justify-between text-white select-none">
      
      {/* 1. TOP TITLES */}
      <div className="space-y-1">
        <h3 className="text-base font-bold text-white tracking-wide">
          Appearance Settings
        </h3>
        <p className="text-xs text-white/50 font-semibold">
          Customize your PlacePilot dashboard interfaces, adjust text metrics, and toggle topbar stats displays
        </p>
      </div>

      <div className="h-[1px] bg-white/5 w-full" />

      {/* 2. THEME CHOOSER */}
      <div className="space-y-3.5">
        <span className="text-[10px] font-black uppercase text-white/40 tracking-wider flex items-center gap-1.5 border-b border-white/5 pb-2">
          <Palette className="w-4 h-4 text-primary" /> Select Platform Theme
        </span>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Card 1: Dark (Selected) */}
          <button
            type="button"
            className="p-4 rounded-xl border border-primary bg-[#6C63FF]/5 text-left space-y-3 relative cursor-pointer shadow-[0_0_12px_rgba(108,99,255,0.08)] flex flex-col justify-between"
          >
            <div className="flex justify-between items-center w-full">
              <span className="text-xs font-black uppercase tracking-wide">Dark Mode</span>
              <span className="w-2 h-2 rounded-full bg-[#00D4AA]" />
            </div>
            {/* CSS mockup preview */}
            <div className="bg-[#0A0A0F] border border-white/5 rounded-lg p-2.5 space-y-1.5 w-full select-none pointer-events-none">
              <div className="h-2.5 w-2/3 bg-white/10 rounded" />
              <div className="h-1.5 w-full bg-white/5 rounded" />
              <div className="h-1.5 w-1/2 bg-white/5 rounded" />
            </div>
            <span className="text-[8px] text-white/35 font-bold block mt-1 uppercase">Recommended for long sessions</span>
          </button>

          {/* Card 2: Light (Coming soon) */}
          <button
            type="button"
            onClick={() => toast.error("Light theme coming soon! 💡")}
            className="p-4 rounded-xl border border-white/5 bg-white/[0.01] hover:border-white/10 text-left space-y-3 relative cursor-pointer flex flex-col justify-between opacity-50"
          >
            <div className="flex justify-between items-center w-full">
              <span className="text-xs font-black uppercase tracking-wide text-white/60">Light Mode</span>
              <span className="px-1.5 py-0.5 rounded bg-white/5 text-[7px] text-white/40 font-bold">SOON</span>
            </div>
            <div className="bg-white border border-black/10 rounded-lg p-2.5 space-y-1.5 w-full select-none pointer-events-none">
              <div className="h-2.5 w-2/3 bg-black/10 rounded" />
              <div className="h-1.5 w-full bg-black/5 rounded" />
              <div className="h-1.5 w-1/2 bg-black/5 rounded" />
            </div>
            <span className="text-[8px] text-white/30 font-bold block mt-1 uppercase">Coming soon</span>
          </button>

          {/* Card 3: System (Coming soon) */}
          <button
            type="button"
            onClick={() => toast.error("System theme sync coming soon! ⚙️")}
            className="p-4 rounded-xl border border-white/5 bg-white/[0.01] hover:border-white/10 text-left space-y-3 relative cursor-pointer flex flex-col justify-between opacity-50"
          >
            <div className="flex justify-between items-center w-full">
              <span className="text-xs font-black uppercase tracking-wide text-white/60">System Sync</span>
              <span className="px-1.5 py-0.5 rounded bg-white/5 text-[7px] text-white/40 font-bold">SOON</span>
            </div>
            <div className="bg-[#12121A] border border-white/5 rounded-lg p-2.5 flex gap-1 w-full select-none pointer-events-none">
              <div className="w-1/2 bg-white/[0.03] rounded p-1 space-y-1">
                <div className="h-1 bg-white/20 rounded w-2/3" />
                <div className="h-1 bg-white/10 rounded w-full" />
              </div>
              <div className="w-1/2 bg-white rounded p-1 space-y-1">
                <div className="h-1 bg-black/20 rounded w-2/3" />
                <div className="h-1 bg-black/10 rounded w-full" />
              </div>
            </div>
            <span className="text-[8px] text-white/30 font-bold block mt-1 uppercase">Coming soon</span>
          </button>
        </div>
      </div>

      {/* 3. LAYOUT PREFS */}
      <div className="space-y-4 pt-4">
        <span className="text-[10px] font-black uppercase text-white/40 tracking-wider flex items-center gap-1.5 border-b border-white/5 pb-2">
          <Layout className="w-4 h-4 text-secondary" /> Dashboard Layout
        </span>

        {/* streak */}
        <div className="bg-white/[0.01] border border-white/5 p-4 rounded-2xl flex items-center justify-between gap-4">
          <div className="space-y-1 pr-4">
            <h4 className="text-xs font-bold text-white">Show Streak stats on Topbar</h4>
            <p className="text-[10px] text-white/45 font-semibold leading-normal">
              Display active streak fire counters in the dashboard navigation top bar.
            </p>
          </div>
          <Toggle checked={showStreakTopbar} onChange={setShowStreakTopbar} />
        </div>

        {/* xp */}
        <div className="bg-white/[0.01] border border-white/5 p-4 rounded-2xl flex items-center justify-between gap-4">
          <div className="space-y-1 pr-4">
            <h4 className="text-xs font-bold text-white">Show XP points on Topbar</h4>
            <p className="text-[10px] text-white/45 font-semibold leading-normal">
              Display total experience points badges on the dashboard navigation top bar.
            </p>
          </div>
          <Toggle checked={showXpTopbar} onChange={setShowXpTopbar} />
        </div>

        {/* compact */}
        <div className="bg-white/[0.01] border border-white/5 p-4 rounded-2xl flex items-center justify-between gap-4">
          <div className="space-y-1 pr-4">
            <h4 className="text-xs font-bold text-white">Compact Sidebar Layout</h4>
            <p className="text-[10px] text-white/45 font-semibold leading-normal">
              Minimize sidebar widths, rendering only navigation icon tags by default.
            </p>
          </div>
          <Toggle checked={compactSidebar} onChange={setCompactSidebar} />
        </div>

        {/* task */}
        <div className="bg-white/[0.01] border border-white/5 p-4 rounded-2xl flex items-center justify-between gap-4">
          <div className="space-y-1 pr-4">
            <h4 className="text-xs font-bold text-white">Show Daily Tasks Reminder</h4>
            <p className="text-[10px] text-white/45 font-semibold leading-normal">
              Show dynamic checklist panel reminders highlighting pending tasks of the day.
            </p>
          </div>
          <Toggle checked={showTasksReminder} onChange={setShowTasksReminder} />
        </div>
      </div>

      {/* 4. FONT SIZE GAUGE */}
      <div className="space-y-4 pt-4 select-none">
        <span className="text-[10px] font-black uppercase text-white/40 tracking-wider flex items-center gap-1.5 border-b border-white/5 pb-2">
          <Type className="w-4 h-4 text-[#9d97ff]" /> Scaled Text Sizes
        </span>

        <div className="bg-white/[0.01] border border-white/5 p-4 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1 pr-4">
            <h4 className="text-xs font-bold text-white">Platform Sizing Scale</h4>
            <p className="text-[10px] text-white/45 font-semibold leading-normal">
              Adjust typography metrics for enhanced readability and content density.
            </p>
          </div>

          <div className="flex gap-1.5 bg-[#0A0A0F] border border-white/5 p-1 rounded-xl self-end sm:self-center">
            {["small", "medium", "large"].map((s) => {
              const isActive = fontSize === s;
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => setFontSize(s as any)}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase transition-all cursor-pointer ${
                    isActive ? "bg-primary text-white" : "text-white/40 hover:text-white/70"
                  }`}
                >
                  {s}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="h-6" />
    </div>
  );
}

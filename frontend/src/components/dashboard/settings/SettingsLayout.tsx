// src/components/dashboard/settings/SettingsLayout.tsx
"use client";

import React from "react";
import { motion } from "framer-motion";
import { User, Compass, Bell, Shield, Palette, AlertTriangle, ShieldAlert } from "lucide-react";
import { SettingsTabType } from "../../../hooks/useSettings";

interface SettingsLayoutProps {
  activeTab: SettingsTabType;
  setActiveTab: (tab: SettingsTabType) => void;
  children: React.ReactNode;
}

export default function SettingsLayout({
  activeTab,
  setActiveTab,
  children,
}: SettingsLayoutProps) {
  
  const tabsList = [
    { id: "profile" as const, label: "Profile", icon: User, hoverColor: "group-hover:text-primary" },
    { id: "targets" as const, label: "Targets", icon: Compass, hoverColor: "group-hover:text-secondary" },
    { id: "notifications" as const, label: "Notifications", icon: Bell, hoverColor: "group-hover:text-orange-400" },
    { id: "security" as const, label: "Security", icon: Shield, hoverColor: "group-hover:text-blue-400" },
    { id: "appearance" as const, label: "Appearance", icon: Palette, hoverColor: "group-hover:text-amber-400" },
    { id: "danger" as const, label: "Danger Zone", icon: AlertTriangle, hoverColor: "group-hover:text-[#FF6B6B]" },
  ];

  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-4 gap-6 text-white min-h-[550px] items-start select-none">
      
      {/* 1. LEFT SIDEBAR TABS NAV (1 Column) */}
      <div className="md:col-span-1 bg-[#12121A]/60 border border-white/5 p-3.5 rounded-2xl flex flex-row md:flex-col gap-1 overflow-x-auto md:overflow-x-visible sticky top-24 backdrop-blur-xl">
        
        {tabsList.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`relative w-full px-4 py-3 rounded-xl text-left text-xs font-extrabold flex items-center gap-3 transition-colors cursor-pointer group whitespace-nowrap md:whitespace-normal select-none ${
                isActive
                  ? tab.id === "danger"
                    ? "text-[#FF6B6B] bg-red-500/5 border-l-2 border-red-500 rounded-l-none"
                    : "text-white bg-primary/10 border-l-2 border-primary rounded-l-none"
                  : "text-white/60 hover:text-white hover:bg-white/[0.02]"
              }`}
            >
              <Icon
                className={`w-4 h-4 transition-colors ${
                  isActive
                    ? tab.id === "danger"
                      ? "text-[#FF6B6B]"
                      : "text-primary"
                    : "text-white/45 " + tab.hoverColor
                }`}
              />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* 2. RIGHT WORKSPACE CONTENT CONTAINER (3 Columns) */}
      <div className="md:col-span-3 bg-[#12121A]/60 border border-white/5 p-6 md:p-8 rounded-2xl min-h-[550px] shadow-xl backdrop-blur-xl relative overflow-hidden flex flex-col justify-between">
        <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="w-full flex-1 flex flex-col justify-between">
          {children}
        </div>
      </div>

    </div>
  );
}

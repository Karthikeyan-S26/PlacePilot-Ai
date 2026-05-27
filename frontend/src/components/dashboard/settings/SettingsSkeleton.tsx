// src/components/dashboard/settings/SettingsSkeleton.tsx
"use client";

import { motion } from "framer-motion";

export default function SettingsSkeleton() {
  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-4 gap-6 text-white min-h-[500px]">
      
      {/* Sidebar Skeleton (1 Column) */}
      <div className="md:col-span-1 bg-[#12121A]/40 border border-white/5 p-4 rounded-2xl h-fit space-y-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="h-10 bg-white/5 rounded-xl animate-pulse"
          />
        ))}
      </div>

      {/* Content Area Skeleton (3 Columns) */}
      <div className="md:col-span-3 bg-[#12121A]/40 border border-white/5 p-6 md:p-8 rounded-2xl h-full space-y-6">
        
        {/* Title skeleton */}
        <div className="space-y-2">
          <div className="h-6 bg-white/5 rounded-lg w-1/3 animate-pulse" />
          <div className="h-4 bg-white/5 rounded-lg w-2/3 animate-pulse" />
        </div>

        {/* Divider */}
        <div className="h-[1px] bg-white/5 w-full" />

        {/* Inputs skeleton rows */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="space-y-2">
              <div className="h-4 bg-white/5 rounded-md w-1/4 animate-pulse" />
              <div className="h-12 bg-white/5 rounded-xl w-full animate-pulse" />
            </div>
          ))}
        </div>

        {/* Button skeleton */}
        <div className="h-12 bg-white/5 rounded-xl w-32 animate-pulse pt-4 self-start" />

      </div>

    </div>
  );
}

// src/components/dashboard/analytics/AnalyticsSkeleton.tsx
"use client";

import { motion } from "framer-motion";

export default function AnalyticsSkeleton() {
  return (
    <div className="space-y-6 w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 animate-pulse text-white/50">
      
      {/* 1. Header Skeleton */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/5 pb-6">
        <div className="space-y-2">
          <div className="h-8 w-48 bg-white/10 rounded-xl" />
          <div className="h-4 w-72 bg-white/5 rounded-lg" />
        </div>
        <div className="flex gap-2">
          <div className="h-10 w-32 bg-white/10 rounded-xl" />
          <div className="h-10 w-28 bg-white/5 rounded-xl" />
        </div>
      </div>

      {/* 2. Hero Score Card Skeleton */}
      <div className="w-full h-72 sm:h-64 bg-[#12121A]/60 border border-white/5 rounded-2xl flex flex-col sm:flex-row gap-6 p-6 items-center justify-between">
        <div className="flex-1 w-full space-y-4">
          <div className="h-4 w-40 bg-white/10 rounded-lg" />
          <div className="h-12 w-28 bg-white/10 rounded-xl" />
          <div className="space-y-2.5">
            <div className="h-3 w-full bg-white/5 rounded-lg" />
            <div className="h-3 w-3/4 bg-white/5 rounded-lg" />
            <div className="h-3 w-5/6 bg-white/5 rounded-lg" />
          </div>
        </div>
        <div className="w-36 h-36 bg-white/10 rounded-full flex items-center justify-center relative flex-shrink-0">
          <div className="w-24 h-24 bg-[#0A0A0F] rounded-full" />
        </div>
      </div>

      {/* 3. Mid Grid charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column Skeletons */}
        <div className="lg:col-span-2 space-y-6">
          {/* Performance chart */}
          <div className="bg-[#12121A]/60 border border-white/5 p-6 rounded-2xl h-80 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="h-5 w-44 bg-white/10 rounded-lg" />
              <div className="h-3.5 w-60 bg-white/5 rounded-lg" />
            </div>
            <div className="flex-1 w-full bg-white/5 rounded-xl mt-6 relative overflow-hidden" />
          </div>

          {/* XP Progress chart */}
          <div className="bg-[#12121A]/60 border border-white/5 p-6 rounded-2xl h-80 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="h-5 w-32 bg-white/10 rounded-lg" />
              <div className="h-3.5 w-48 bg-white/5 rounded-lg" />
            </div>
            <div className="flex-1 w-full bg-white/5 rounded-xl mt-6 relative overflow-hidden" />
          </div>
        </div>

        {/* Right Column Skeletons */}
        <div className="lg:col-span-1 space-y-6">
          {/* Weak area analysis */}
          <div className="bg-[#12121A]/60 border border-white/5 p-6 rounded-2xl h-[330px] flex flex-col justify-between">
            <div className="h-5 w-36 bg-white/10 rounded-lg" />
            <div className="w-32 h-32 bg-white/10 rounded-full mx-auto my-4" />
            <div className="space-y-2">
              <div className="h-3 w-full bg-white/5 rounded-lg" />
              <div className="h-3 w-full bg-white/5 rounded-lg" />
            </div>
          </div>

          {/* Company Readiness */}
          <div className="bg-[#12121A]/60 border border-white/5 p-6 rounded-2xl h-[330px] flex flex-col justify-between">
            <div className="h-5 w-40 bg-white/10 rounded-lg" />
            <div className="space-y-4 my-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex justify-between items-center gap-4">
                  <div className="h-3.5 w-20 bg-white/5 rounded-lg" />
                  <div className="h-3 flex-1 bg-white/10 rounded-full" />
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* 4. Calendar Skeleton */}
      <div className="bg-[#12121A]/60 border border-white/5 p-6 rounded-2xl h-60 flex flex-col justify-between">
        <div className="space-y-2">
          <div className="h-5 w-40 bg-white/10 rounded-lg" />
          <div className="h-3.5 w-52 bg-white/5 rounded-lg" />
        </div>
        <div className="flex gap-1.5 overflow-hidden py-4">
          {Array.from({ length: 40 }).map((_, i) => (
            <div key={i} className="flex flex-col gap-1.5 flex-shrink-0">
              {Array.from({ length: 7 }).map((_, j) => (
                <div key={j} className="w-3 h-3 bg-white/5 rounded-sm" />
              ))}
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

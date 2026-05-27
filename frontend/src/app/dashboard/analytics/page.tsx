// src/app/dashboard/analytics/page.tsx
"use client";

import { useAnalytics } from "../../../hooks/useAnalytics";
import AnalyticsHeader from "../../../components/dashboard/analytics/AnalyticsHeader";
import ReadinessScoreCard from "../../../components/dashboard/analytics/ReadinessScoreCard";
import PerformanceChart from "../../../components/dashboard/analytics/PerformanceChart";
import WeakAreaAnalysis from "../../../components/dashboard/analytics/WeakAreaAnalysis";
import CompanyReadiness from "../../../components/dashboard/analytics/CompanyReadiness";
import XPProgressChart from "../../../components/dashboard/analytics/XPProgressChart";
import StreakCalendar from "../../../components/dashboard/analytics/StreakCalendar";
import AnalyticsSkeleton from "../../../components/dashboard/analytics/AnalyticsSkeleton";
import { motion } from "framer-motion";
import { AlertCircle } from "lucide-react";

export default function AnalyticsPage() {
  const { data, isLoading, error, timeRange, setTimeRange, refetch } = useAnalytics();

  if (isLoading) {
    return <AnalyticsSkeleton />;
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-center p-6 bg-red-500/5 border border-red-500/10 rounded-2xl max-w-md mx-auto mt-12 text-white">
        <AlertCircle className="w-12 h-12 text-rose-500 mb-3 animate-pulse" />
        <h3 className="text-lg font-bold">Failed to Load Analytics</h3>
        <p className="text-sm text-white/60 mt-1">{error}</p>
        <button
          onClick={() => refetch()}
          className="mt-6 px-5 py-2.5 bg-gradient-to-r from-primary to-secondary text-white text-xs font-bold rounded-xl shadow hover:scale-[1.01]"
        >
          Retry Load
        </button>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-center p-6 text-white">
        <AlertCircle className="w-12 h-12 text-rose-500 mb-3" />
        <h3 className="text-lg font-bold">No Analytics Data Available</h3>
        <p className="text-sm text-white/50 mt-1">
          Complete assessments to start collecting preparation analytics data.
        </p>
      </div>
    );
  }

  // Framer Motion staggered list animation configuration
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  return (
    <main className="min-h-screen bg-[#0A0A0F] text-white p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-6 w-full"
      >
        {/* 1. Header controls */}
        <AnalyticsHeader timeRange={timeRange} setTimeRange={setTimeRange} />

        {/* 2. Full Width Readiness score gauge */}
        <ReadinessScoreCard
          score={data.placementReadinessScore}
          roadmapDone={data.assessmentHistory.length} // using assessment count completed as proxy
          roadmapTotal={24} // constant Total
          averageAssessmentScore={82} // mock avg score
          credibilityScore={95} // mock integrity
          streakDays={data.currentStreak}
        />

        {/* 3. Two column grids layout (desktop split) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          
          {/* Left Column: Line Flow Charts & Level Milestones (65% width equivalent inside grid) */}
          <div className="lg:col-span-2 space-y-6 w-full">
            {/* Completed assessments line over time */}
            <PerformanceChart history={data.assessmentHistory} />
            
            {/* Cumulative XP level tracks */}
            <XPProgressChart
              timeline={data.xpTimeline}
              xpTotal={data.xpTotal}
              currentLevel={data.currentLevel}
              levelTitle={data.levelTitle}
              xpToNextLevel={data.xpToNextLevel}
              xpNextLevelPercent={data.xpNextLevelPercent}
            />
          </div>

          {/* Right Column: Weak areas radar & Company selection stats (35% width equivalent inside grid) */}
          <div className="lg:col-span-1 space-y-6 w-full">
            {/* Radar polygons */}
            <WeakAreaAnalysis weakAreas={data.weakAreaHeatmap} />
            
            {/* Horizontal eligibility bar indices */}
            <CompanyReadiness predictions={data.companiesReady} />
          </div>

        </div>

        {/* 4. Full Width GitHub-styleConsistency calendar block */}
        <StreakCalendar
          calendarData={data.calendarData}
          currentStreak={data.currentStreak}
          longestStreak={data.longestStreak}
          totalActiveDays={data.totalActiveDays}
          thisMonthActiveCount={data.thisMonthActiveCount}
          thisMonthTotalCount={data.thisMonthTotalCount}
        />

      </motion.div>
    </main>
  );
}

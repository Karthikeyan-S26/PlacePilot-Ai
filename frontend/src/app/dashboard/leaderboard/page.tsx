// src/app/dashboard/leaderboard/page.tsx
"use client";

import { useLeaderboard } from "../../../hooks/useLeaderboard";
import LeaderboardHeader from "../../../components/dashboard/leaderboard/LeaderboardHeader";
import MyRankCard from "../../../components/dashboard/leaderboard/MyRankCard";
import TopThreePodium from "../../../components/dashboard/leaderboard/TopThreePodium";
import LeaderboardTable from "../../../components/dashboard/leaderboard/LeaderboardTable";
import LeaderboardInsights from "../../../components/dashboard/leaderboard/LeaderboardInsights";
import { motion, AnimatePresence } from "framer-motion";
import { AlertCircle, Loader2 } from "lucide-react";

export default function LeaderboardPage() {
  const {
    rankList,
    currentUserRank,
    scope,
    setScope,
    metric,
    setMetric,
    timeRange,
    setTimeRange,
    isLoading,
    error,
    loadMore,
    hasMore,
    totalStudentsCount,
    visibleCount,
  } = useLeaderboard();

  // Scope labels display
  const getScopeLabel = (s: string) => {
    switch (s) {
      case "COLLEGE":
        return "VIT Vellore rankings";
      case "NATIONAL":
        return "All India standings";
      case "COMPANY":
        return "Primary target companies list";
      default:
        return s;
    }
  };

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
    <main className="min-h-screen bg-[#0A0A0F] text-white p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
      
      {/* 1. HEADER SECTION CONTROLS */}
      <LeaderboardHeader
        scope={scope}
        setScope={setScope}
        metric={metric}
        setMetric={setMetric}
        timeRange={timeRange}
        setTimeRange={setTimeRange}
      />

      <AnimatePresence mode="wait">
        {error ? (
          <motion.div
            key="error"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center min-h-[40vh] text-center p-6 bg-red-500/5 border border-red-500/10 rounded-2xl max-w-md mx-auto"
          >
            <AlertCircle className="w-12 h-12 text-rose-500 mb-3 animate-pulse" />
            <h3 className="text-lg font-bold">Error Seeding Leaderboard</h3>
            <p className="text-sm text-white/60 mt-1">{error}</p>
          </motion.div>
        ) : isLoading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center min-h-[45vh] text-center gap-4 py-12"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              className="text-[#00D4AA]"
            >
              <Loader2 className="w-10 h-10 animate-spin" />
            </motion.div>
            <div>
              <p className="text-xs font-bold text-white tracking-widest uppercase animate-pulse">
                Rebuilding competitive rosters...
              </p>
              <p className="text-[10px] text-white/40 mt-1 font-medium">
                Slicing active scopes and ranking cumulative progress charts.
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="content"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6 w-full"
          >
            {/* 2. STICKY DYNAMIC CURRENT STUDENT RANK DISPLAY CARD */}
            <MyRankCard
              currentUserRank={currentUserRank}
              metric={metric}
              scopeLabel={getScopeLabel(scope)}
            />

            {/* 3. VISUAL 3D PODIUM FOR TOP 3 */}
            <TopThreePodium topThree={rankList.slice(0, 3)} metric={metric} />

            {/* 4. MAIN RANKINGS GRID TABLE (RANKS 4+) */}
            <LeaderboardTable
              rankList={rankList}
              currentUserRank={currentUserRank}
              metric={metric}
              visibleCount={visibleCount}
              totalCount={totalStudentsCount}
              loadMore={loadMore}
              hasMore={hasMore}
              isLoading={isLoading}
            />

            {/* 5. SIDE-BY-SIDE ANALYTICS INSIGHTS CARDS */}
            <LeaderboardInsights />
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}

// src/components/dashboard/leaderboard/LeaderboardTable.tsx
"use client";

import { motion } from "framer-motion";
import { Flame, Zap, Award, ArrowUp, ArrowDown, Minus, Loader2 } from "lucide-react";
import { LeaderboardUserItem, LeaderboardMetric } from "../../../hooks/useLeaderboard";

interface LeaderboardTableProps {
  rankList: LeaderboardUserItem[];
  currentUserRank: LeaderboardUserItem | null;
  metric: LeaderboardMetric;
  visibleCount: number;
  totalCount: number;
  loadMore: () => void;
  hasMore: boolean;
  isLoading: boolean;
}

export default function LeaderboardTable({
  rankList,
  currentUserRank,
  metric,
  visibleCount,
  totalCount,
  loadMore,
  hasMore,
  isLoading,
}: LeaderboardTableProps) {
  
  const getMetricValueText = (m: LeaderboardMetric, val: number) => {
    switch (m) {
      case "XP":
        return (
          <span className="flex items-center gap-1 text-[#6C63FF] font-black justify-end">
            <Zap className="w-3.5 h-3.5 fill-primary" /> {val.toLocaleString()}
          </span>
        );
      case "STREAK":
        return (
          <span className="flex items-center gap-1 text-orange-400 font-black justify-end">
            <Flame className="w-3.5 h-3.5 fill-orange-400" /> 🔥 {val}
          </span>
        );
      case "READINESS":
        return (
          <span className="flex items-center gap-1 text-[#00D4AA] font-black justify-end">
            <Award className="w-3.5 h-3.5" /> {val}%
          </span>
        );
    }
  };

  const renderRankChange = (change: number) => {
    if (change > 0) {
      return (
        <span className="text-emerald-400 text-[10px] font-extrabold flex items-center gap-0.5 justify-center leading-none">
          <ArrowUp className="w-3 h-3" /> {change}
        </span>
      );
    }
    if (change < 0) {
      return (
        <span className="text-rose-400 text-[10px] font-extrabold flex items-center gap-0.5 justify-center leading-none">
          <ArrowDown className="w-3 h-3" /> {Math.abs(change)}
        </span>
      );
    }
    return (
      <span className="text-white/20 text-[10px] font-extrabold flex items-center justify-center leading-none">
        <Minus className="w-3 h-3" />
      </span>
    );
  };

  // Filter rankList to show only ranks >= 4 (top 3 are on podium)
  const remainingRanks = rankList.filter((item) => item.rank >= 4);

  return (
    <div className="w-full bg-[#12121A]/60 border border-white/5 rounded-2xl shadow-xl backdrop-blur-xl relative overflow-hidden p-6 select-none">
      
      {/* 1. TABLE CORE */}
      <div className="overflow-x-auto w-full scrollbar-none">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/5 text-[10px] font-black text-white/40 uppercase tracking-wider pb-3">
              <th className="py-3 pl-2 text-center w-12">Rank</th>
              <th className="py-3 pl-4">Student</th>
              <th className="py-3 hidden md:table-cell">College</th>
              <th className="py-3 text-right pr-6 w-28">Score</th>
              <th className="py-3 text-center w-14 pr-2">Change</th>
            </tr>
          </thead>
          
          <tbody className="divide-y divide-white/[0.03] text-xs font-semibold">
            {remainingRanks.map((student) => {
              const isYou = student.isCurrentUser;
              
              return (
                <tr
                  key={student.id}
                  className={`hover:bg-white/[0.02] transition-colors ${
                    isYou
                      ? "bg-[#6C63FF]/5 border-y border-[#6C63FF]/20 text-white font-extrabold"
                      : "text-white/70"
                  }`}
                >
                  {/* Rank */}
                  <td className={`py-4 text-center pl-2 font-black ${student.rank <= 10 ? "text-white" : "text-white/40"}`}>
                    #{student.rank}
                  </td>

                  {/* Student Identity */}
                  <td className="py-4 pl-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-[10px] text-white flex-shrink-0 bg-white/5 border border-white/10 ${
                        isYou ? "bg-gradient-to-r from-primary to-secondary" : ""
                      }`}>
                        {student.avatarInitials}
                      </div>
                      <div className="truncate max-w-[150px] sm:max-w-[200px]">
                        <p className="font-extrabold text-white flex items-center gap-1.5 leading-tight truncate">
                          {student.name}
                          {isYou && (
                            <span className="px-1.5 py-0.5 rounded bg-primary/20 border border-primary/30 text-white text-[8px] font-black uppercase">
                              You
                            </span>
                          )}
                        </p>
                        <p className="text-[9px] text-white/45 font-bold mt-0.5 leading-none">
                          Target: {student.targetCompany}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* College */}
                  <td className="py-4 text-white/50 hidden md:table-cell max-w-[180px] truncate pr-4">
                    {student.collegeName}
                  </td>

                  {/* Score metrics */}
                  <td className="py-4 text-right pr-6 w-28">
                    {getMetricValueText(metric, student.scoreValue)}
                  </td>

                  {/* Change metrics */}
                  <td className="py-4 text-center w-14 pr-2">
                    {renderRankChange(student.rankChange)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* 2. DYNAMIC ELLIPSIS ROW STICKY USER ROW OVERLAY */}
      {/* If current user rank is outside the visible rankings list, show a floating indicator */}
      {currentUserRank && currentUserRank.rank > visibleCount && (
        <div className="border-t-2 border-dashed border-white/5 mt-4 pt-4">
          <table className="w-full text-left border-collapse select-none">
            <tbody className="text-xs font-semibold">
              {/* Ellipsis separator */}
              <tr className="text-center text-white/30 text-xs">
                <td colSpan={5} className="py-2.5 font-bold tracking-widest leading-none">
                  •••
                </td>
              </tr>
              {/* Sticky row */}
              <tr className="bg-[#6C63FF]/10 border-2 border-primary/20 rounded-xl text-white font-extrabold shadow-md">
                <td className="py-4 text-center pl-2 w-12 font-black text-primary-light">
                  #{currentUserRank.rank}
                </td>
                <td className="py-4 pl-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center font-black text-[10px] bg-gradient-to-r from-primary to-secondary text-white flex-shrink-0">
                      ME
                    </div>
                    <div>
                      <p className="font-extrabold text-white flex items-center gap-1.5 leading-tight">
                        You
                        <span className="px-1.5 py-0.5 rounded bg-primary/20 border border-primary/30 text-white text-[8px] font-black uppercase">
                          Sticky
                        </span>
                      </p>
                      <p className="text-[9px] text-white/45 font-bold mt-0.5 leading-none">
                        Target: {currentUserRank.targetCompany}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="py-4 text-white/50 hidden md:table-cell max-w-[180px] truncate pr-4">
                  {currentUserRank.collegeName}
                </td>
                <td className="py-4 text-right pr-6 w-28">
                  {getMetricValueText(metric, currentUserRank.scoreValue)}
                </td>
                <td className="py-4 text-center w-14 pr-2">
                  {renderRankChange(currentUserRank.rankChange)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {/* 3. PAGINATION TRIGGERS */}
      {hasMore && (
        <div className="flex flex-col items-center gap-2.5 mt-6 border-t border-white/5 pt-6 w-full text-center">
          <button
            type="button"
            disabled={isLoading}
            onClick={loadMore}
            className="px-6 py-2.5 border border-white/10 hover:bg-white/5 disabled:hover:bg-transparent text-white/80 hover:text-white text-xs font-black rounded-xl uppercase tracking-wider transition-colors flex items-center gap-2 select-none cursor-pointer"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin text-primary" />
                Refetching Ranks...
              </>
            ) : (
              "Load More Candidates"
            )}
          </button>
          <span className="text-[10px] text-white/40 font-bold uppercase tracking-wide">
            Showing {Math.min(visibleCount, totalCount)} of {totalCount.toLocaleString()} candidates
          </span>
        </div>
      )}

    </div>
  );
}

// src/hooks/useLeaderboard.ts
"use client";

import { useState, useEffect, useMemo } from "react";
import { useAppStore, AppState } from "../lib/store";

export type LeaderboardScope = "COLLEGE" | "NATIONAL" | "COMPANY";
export type LeaderboardMetric = "XP" | "STREAK" | "READINESS";
export type LeaderboardTime = "WEEK" | "MONTH" | "ALL";

export interface LeaderboardUserItem {
  rank: number;
  id: string;
  name: string;
  avatarInitials: string;
  collegeName: string;
  targetCompany: string;
  scoreValue: number; // dynamically maps to XP / Streak / Readiness
  rankChange: number; // relative change e.g. +3, -1, 0
  isCurrentUser?: boolean;
}

interface UseLeaderboardReturn {
  rankList: LeaderboardUserItem[];
  currentUserRank: LeaderboardUserItem | null;
  scope: LeaderboardScope;
  setScope: (s: LeaderboardScope) => void;
  metric: LeaderboardMetric;
  setMetric: (m: LeaderboardMetric) => void;
  timeRange: LeaderboardTime;
  setTimeRange: (t: LeaderboardTime) => void;
  isLoading: boolean;
  error: string | null;
  loadMore: () => void;
  hasMore: boolean;
  totalStudentsCount: number;
  visibleCount: number;
}

export function useLeaderboard(): UseLeaderboardReturn {
  const user = useAppStore((s: AppState) => s.user);
  const studentId = user?.id;

  const [scope, setScope] = useState<LeaderboardScope>("NATIONAL");
  const [metric, setMetric] = useState<LeaderboardMetric>("XP");
  const [timeRange, setTimeRange] = useState<LeaderboardTime>("WEEK");
  
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState<number>(20);

  // Trigger state filters reload
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 400);
    return () => clearTimeout(timer);
  }, [scope, metric, timeRange]);

  // Generates and formats leaderboard mock datasets based on active configurations
  const fullLeaderboardList = useMemo(() => {
    // TODO: replace with dynamic endpoint retrieval: GET /api/leaderboard?scope=${scope}&metric=${metric}&range=${timeRange}
    const dataset = generateLeaderboardMock(metric, scope, studentId || "current-user-id");
    return dataset;
  }, [metric, scope, studentId]);

  // Active paginated viewport list
  const rankList = useMemo(() => {
    return fullLeaderboardList.slice(0, visibleCount);
  }, [fullLeaderboardList, visibleCount]);

  // Dynamic user rank finder
  const currentUserRank = useMemo(() => {
    const found = fullLeaderboardList.find((item) => item.isCurrentUser);
    return found || null;
  }, [fullLeaderboardList]);

  const loadMore = () => {
    if (visibleCount < fullLeaderboardList.length) {
      setVisibleCount((prev) => Math.min(prev + 20, fullLeaderboardList.length));
    }
  };

  const hasMore = visibleCount < fullLeaderboardList.length;

  return {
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
    totalStudentsCount: fullLeaderboardList.length,
    visibleCount,
  };
}

// Generate Bloomberg‑style realistic competitive student seed rankings
function generateLeaderboardMock(
  metric: LeaderboardMetric,
  scope: LeaderboardScope,
  currentUserId: string
): LeaderboardUserItem[] {
  const colleges = ["VIT Vellore", "IIT Madras", "BITS Pilani", "NIT Trichy", "PSG Tech", "RV College"];
  const companies = ["TCS Digital", "Zoho Product", "Infosys Systems", "Capgemini", "Amazon"];
  const firstNames = ["Karthik", "Rohan", "Sneha", "Aditya", "Vikram", "Anjali", "Priya", "Rahul", "Siddharth", "Meera"];
  const lastNames = ["Kumar", "Sharma", "Nair", "Patel", "Iyer", "Reddy", "Sen", "Gupta", "Joshi", "Rao"];

  const seedSize = scope === "COLLEGE" ? 80 : scope === "COMPANY" ? 220 : 1247;
  const list: LeaderboardUserItem[] = [];

  // Generate mock entries
  for (let i = 1; i <= seedSize; i++) {
    // Determine random names
    const fIdx = Math.floor(Math.random() * firstNames.length);
    const lIdx = Math.floor(Math.random() * lastNames.length);
    const name = `${firstNames[fIdx]} ${lastNames[lIdx]}`;
    
    const initials = `${name.split(" ")[0]?.[0] || ""}${name.split(" ")[1]?.[0] || ""}`;
    const college = colleges[Math.floor(Math.random() * colleges.length)]!;
    const targetComp = companies[Math.floor(Math.random() * companies.length)]!;

    // Scores based on metrics
    let scoreValue = 0;
    if (metric === "XP") {
      scoreValue = Math.floor(3800 - i * 2.8 - Math.random() * 20);
    } else if (metric === "STREAK") {
      scoreValue = Math.max(Math.floor(30 - i * 0.05 - Math.random() * 2), 0);
    } else {
      scoreValue = Math.max(Math.floor(98 - i * 0.08 - Math.random() * 4), 10);
    }

    // Rank change indicator
    const rand = Math.random();
    const rankChange = rand > 0.7 ? Math.floor(rand * 5) - 2 : 0; // Random rank change between -2 and 2

    list.push({
      rank: i,
      id: `user-${i}`,
      name,
      avatarInitials: initials,
      collegeName: college,
      targetCompany: targetComp,
      scoreValue,
      rankChange,
    });
  }

  // Inject current user stand‑in standing at a specific position
  const currentUserRankPos = scope === "COLLEGE" ? 8 : scope === "COMPANY" ? 14 : 47;
  
  // Format standin metrics matching user store
  let currentUserScore = 0;
  if (metric === "XP") currentUserScore = 2450;
  else if (metric === "STREAK") currentUserScore = 14;
  else currentUserScore = 78;

  const userIndex = currentUserRankPos - 1;
  if (list[userIndex]) {
    list[userIndex] = {
      rank: currentUserRankPos,
      id: currentUserId,
      name: "You",
      avatarInitials: "ME",
      collegeName: "VIT Vellore",
      targetCompany: "TCS Digital",
      scoreValue: currentUserScore,
      rankChange: 3, // Climbed 3 spots this week
      isCurrentUser: true,
    };
  }

  // Ensure sorted rank alignments
  return list.sort((a, b) => b.scoreValue - a.scoreValue).map((item, idx) => ({
    ...item,
    rank: idx + 1, // Re-apply rank alignment indices after sort
  }));
}

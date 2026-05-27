// src/hooks/useAnalytics.ts
"use client";

import { useEffect, useState, useMemo } from "react";
import { api, extractErrorMessage } from "../lib/api";
import { useAppStore, AppState } from "../lib/store";
import { HeatmapData, CompanyEligibilityPrediction, RecentActivityFeedItem } from "../types/index";

export type TimeRange = "7D" | "30D" | "ALL";

export interface AssessmentAttemptItem {
  id: string;
  title: string;
  score: number;
  credibilityScore: number;
  date: string;
}

export interface XPTimelineItem {
  date: string;
  amount: number;
  milestone?: string;
}

export interface CalendarDayItem {
  date: string; // YYYY-MM-DD
  count: number;
  isFrozen?: boolean;
}

export interface AnalyticsData {
  placementReadinessScore: number;
  xpTotal: number;
  currentLevel: number;
  levelTitle: string;
  xpToNextLevel: number;
  xpNextLevelPercent: number;
  weakAreaHeatmap: HeatmapData[];
  companiesReady: CompanyEligibilityPrediction[];
  recentActivity: RecentActivityFeedItem[];
  assessmentHistory: AssessmentAttemptItem[];
  xpTimeline: XPTimelineItem[];
  calendarData: CalendarDayItem[];
  currentStreak: number;
  longestStreak: number;
  totalActiveDays: number;
  thisMonthActiveCount: number;
  thisMonthTotalCount: number;
}

interface UseAnalyticsReturn {
  data: AnalyticsData | null;
  isLoading: boolean;
  error: string | null;
  timeRange: TimeRange;
  setTimeRange: (range: TimeRange) => void;
  refetch: () => Promise<void>;
}

export function useAnalytics(): UseAnalyticsReturn {
  const user = useAppStore((s: AppState) => s.user);
  const studentId = user?.id;
  const [timeRange, setTimeRange] = useState<TimeRange>("30D");
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAnalytics = async () => {
    if (!studentId) return;
    setIsLoading(true);
    setError(null);
    try {
      // TODO: replace with real API call: const response = await api.get(`/analytics/${studentId}?range=${timeRange}`);
      // For now, fetch or merge from backend if present, otherwise populate realistic mock analytics
      const mockData = getMockAnalyticsData();
      setData(mockData);
    } catch (err: unknown) {
      const msg = extractErrorMessage(err);
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, [studentId, timeRange]);

  const memoizedData = useMemo(() => {
    if (!data) return null;
    // Filter assessment history and timelines based on selected timeRange
    const now = new Date();
    const cutoffDate = new Date();
    if (timeRange === "7D") {
      cutoffDate.setDate(now.getDate() - 7);
    } else if (timeRange === "30D") {
      cutoffDate.setDate(now.getDate() - 30);
    } else {
      cutoffDate.setFullYear(now.getFullYear() - 5);
    }

    const filteredHistory = data.assessmentHistory.filter(
      (item) => new Date(item.date) >= cutoffDate
    );

    const filteredTimeline = data.xpTimeline.filter(
      (item) => new Date(item.date) >= cutoffDate
    );

    return {
      ...data,
      assessmentHistory: filteredHistory,
      xpTimeline: filteredTimeline,
    };
  }, [data, timeRange]);

  return {
    data: memoizedData,
    isLoading,
    error,
    timeRange,
    setTimeRange,
    refetch: fetchAnalytics,
  };
}

// Generate Bloomberg-grade realistic mock data reflecting professional progression
function getMockAnalyticsData(): AnalyticsData {
  // Build a calendar for the last 52 weeks (364 days)
  const calendarData: CalendarDayItem[] = [];
  const now = new Date();
  for (let i = 364; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    const dateStr = d.toISOString().split("T")[0]!;
    
    // Seed randomized counts with clustering representing consistent study days
    const dayOfWeek = d.getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    let count = 0;
    
    // Consistent pattern: weekdays have higher activity, weekends lower
    const rand = Math.random();
    if (isWeekend) {
      count = rand > 0.8 ? Math.floor(rand * 5) : 0;
    } else {
      count = rand > 0.3 ? Math.floor(rand * 8) : 0;
    }
    
    // Randomly flag frozen days
    const isFrozen = rand > 0.96 && count === 0;

    calendarData.push({
      date: dateStr,
      count,
      isFrozen,
    });
  }

  // Completed assessments timeline
  const assessmentHistory: AssessmentAttemptItem[] = [
    { id: "1", title: "Arrays & Strings", score: 85, credibilityScore: 98, date: "2026-05-02T10:00:00Z" },
    { id: "2", title: "Linked Lists", score: 72, credibilityScore: 95, date: "2026-05-06T14:30:00Z" },
    { id: "3", title: "Stacks & Queues", score: 90, credibilityScore: 100, date: "2026-05-10T11:15:00Z" },
    { id: "4", title: "DBMS Joins & Subqueries", score: 68, credibilityScore: 90, date: "2026-05-14T16:00:00Z" },
    { id: "5", title: "DBMS Transaction Isolation", score: 82, credibilityScore: 97, date: "2026-05-18T09:45:00Z" },
    { id: "6", title: "OS Threads & Processes", score: 55, credibilityScore: 92, date: "2026-05-20T15:20:00Z" },
    { id: "7", title: "OS Memory Management", score: 78, credibilityScore: 94, date: "2026-05-23T12:00:00Z" },
    { id: "8", title: "Quantitative Aptitude", score: 92, credibilityScore: 96, date: "2026-05-26T14:10:00Z" },
  ];

  // XP timeline
  const xpTimeline: XPTimelineItem[] = [
    { date: "2026-05-02", amount: 150 },
    { date: "2026-05-06", amount: 280 },
    { date: "2026-05-10", amount: 480, milestone: "Level Up! Level 6" },
    { date: "2026-05-14", amount: 620 },
    { date: "2026-05-18", amount: 800 },
    { date: "2026-05-20", amount: 950 },
    { date: "2026-05-23", amount: 1200, milestone: "Level Up! Level 7" },
    { date: "2026-05-26", amount: 2450, milestone: "Level Up! Level 8" },
  ];

  const weakAreaHeatmap: HeatmapData[] = [
    { category: "DSA", averageScore: 82, status: "STRONG" },
    { category: "DBMS", averageScore: 75, status: "AVERAGE" },
    { category: "OS", averageScore: 66, status: "WEAK" },
    { category: "QUANT", averageScore: 92, status: "STRONG" },
    { category: "LOGICAL", averageScore: 80, status: "STRONG" },
    { category: "VERBAL", averageScore: 58, status: "WEAK" },
  ];

  const companiesReady: CompanyEligibilityPrediction[] = [
    { company: "TCS Digital", role: "Software Engineer", completionPercentage: 80, selectionProbability: 72, isEligible: true },
    { company: "Capgemini", role: "Analyst Programmer", completionPercentage: 85, selectionProbability: 78, isEligible: true },
    { company: "Infosys Systems", role: "Systems Engineer", completionPercentage: 70, selectionProbability: 68, isEligible: true },
    { company: "Zoho Product", role: "Software Developer", completionPercentage: 45, selectionProbability: 45, isEligible: false },
  ];

  const recentActivity: RecentActivityFeedItem[] = [
    { type: "ASSESSMENT", title: "Passed Quantitative Aptitude with 92%", score: 92, passed: true, timestamp: "2026-05-26T14:10:00Z" },
    { type: "XP_GAIN", title: "Completed Arrays & Strings mock", amount: 100, timestamp: "2026-05-25T11:00:00Z" },
    { type: "ASSESSMENT", title: "Passed OS Memory Management with 78%", score: 78, passed: true, timestamp: "2026-05-23T12:00:00Z" },
    { type: "XP_GAIN", title: "7-day consistency streak bonus!", amount: 250, timestamp: "2026-05-21T00:00:00Z" },
  ];

  return {
    placementReadinessScore: 78,
    xpTotal: 2450,
    currentLevel: 8,
    levelTitle: "Senior Aspirant",
    xpToNextLevel: 550,
    xpNextLevelPercent: 82,
    weakAreaHeatmap,
    companiesReady,
    recentActivity,
    assessmentHistory,
    xpTimeline,
    calendarData,
    currentStreak: 14,
    longestStreak: 21,
    totalActiveDays: 45,
    thisMonthActiveCount: 18,
    thisMonthTotalCount: 26,
  };
}

'use client';

import React, { useState, useEffect } from 'react';
import { Download, FileText, Calendar, TrendingUp, RefreshCw, BarChart2, CheckCircle2 } from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  RadialBarChart,
  RadialBar
} from 'recharts';

export default function AdminAnalyticsDashboard() {
  const [mounted, setMounted] = useState(false);
  const [dateRange, setDateRange] = useState<'7d' | '30d' | '3m' | 'all'>('30d');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handlePrintReport = () => {
    window.print();
  };

  // Mock comprehensive data for high fidelity B2B presentation
  const dailyActiveUsers = [
    { date: 'May 1', users: 120, sessions: 180 },
    { date: 'May 5', users: 135, sessions: 210 },
    { date: 'May 10', users: 154, sessions: 234 },
    { date: 'May 15', users: 183, sessions: 290 },
    { date: 'May 20', users: 198, sessions: 310 },
    { date: 'May 25', users: 247, sessions: 420 },
  ];

  const averageDuration = [
    { date: 'May 1', duration: 18 },
    { date: 'May 5', duration: 22 },
    { date: 'May 10', duration: 25 },
    { date: 'May 15', duration: 32 },
    { date: 'May 20', duration: 28 },
    { date: 'May 25', duration: 35 },
  ];

  const performanceTrends = [
    { date: 'May 1', avgScore: 61, passRate: 64 },
    { date: 'May 5', avgScore: 64, passRate: 68 },
    { date: 'May 10', avgScore: 65, passRate: 70 },
    { date: 'May 15', avgScore: 68, passRate: 74 },
    { date: 'May 20', avgScore: 70, passRate: 78 },
    { date: 'May 25', avgScore: 72, passRate: 82 },
  ];

  const companyInsights = [
    { name: 'TCS', targeted: 89, passRate: 85 },
    { name: 'Infosys', targeted: 67, passRate: 78 },
    { name: 'Zoho', targeted: 45, passRate: 70 },
    { name: 'Amazon', targeted: 32, passRate: 48 },
    { name: 'Google', targeted: 14, passRate: 35 },
  ];

  // Radial Bar Data (Readiness Tiers)
  const readinessData = [
    { name: 'Not Ready (<50)', count: 24, fill: '#FF6B6B' },
    { name: 'Developing (50-70)', count: 68, fill: '#F59E0B' },
    { name: 'Ready (70-85)', count: 98, fill: '#6C63FF' },
    { name: 'Interview Ready (85+)', count: 57, fill: '#00D4AA' },
  ];

  const COLORS = ['#00D4AA', '#6C63FF', '#FF6B6B', '#F59E0B', '#10B981'];

  return (
    <div className="space-y-8 print:bg-white print:text-black">
      {/* CSS injection for clean printing */}
      <style jsx global>{`
        @media print {
          body {
            background-color: white !important;
            color: black !important;
          }
          aside, header, button, select {
            display: none !important;
          }
          main {
            padding: 0 !important;
            margin: 0 !important;
          }
          .print-full {
            width: 100% !important;
            grid-template-cols: 1fr !important;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>

      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">Placement Intelligence</h1>
          <p className="text-gray-400 text-sm mt-1">Advanced cohort metrics & placement preparation analytics</p>
        </div>
        
        <div className="flex gap-3 self-start">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value as any)}
            className="bg-[#12121A] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-gray-400 focus:outline-none focus:border-[#00D4AA]"
          >
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="3m">Last 3 Months</option>
            <option value="all">All-Time</option>
          </select>

          <button
            onClick={handlePrintReport}
            className="px-4.5 py-2.5 rounded-xl bg-[#00D4AA] text-[#0A0A0F] font-bold flex items-center gap-2 hover:opacity-90 active:scale-[0.98] transition-all duration-200"
          >
            <FileText className="w-4 h-4" />
            Print PDF Report
          </button>
        </div>
      </div>

      {/* Printable Report Header */}
      <div className="hidden print:block border-b border-black/10 pb-6 mb-8 text-black">
        <h1 className="text-4xl font-extrabold tracking-tight">PlacePilot AI — Placement Report</h1>
        <p className="text-gray-600 text-sm mt-2">Generated on {new Date().toLocaleDateString()} | Confident Institutional Analysis</p>
      </div>

      {/* ROW 1: Engagement & Durations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 print-full">
        {/* Daily Active Users */}
        <div className="bg-[#12121A] border border-white/10 rounded-2xl p-6 print:bg-white print:border-black/10 print:text-black">
          <div className="mb-4">
            <h3 className="text-base font-bold text-white print:text-black">Daily Active Candidates</h3>
            <p className="text-xs text-gray-400 print:text-gray-600">Daily cohort engagement trends and volume logs</p>
          </div>
          <div className="h-64 w-full">
            {mounted && (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={dailyActiveUsers} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="date" stroke="#52525B" tick={{ fontSize: 11 }} />
                  <YAxis stroke="#52525B" tick={{ fontSize: 11 }} />
                  <Tooltip contentStyle={{ background: '#12121A', border: '1px solid rgba(255,255,255,0.1)' }} />
                  <Legend />
                  <Line type="monotone" dataKey="users" name="Active Users" stroke="#00D4AA" strokeWidth={2.5} />
                  <Line type="monotone" dataKey="sessions" name="Sessions" stroke="#6C63FF" strokeWidth={1.5} strokeDasharray="3 3" />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Avg Session Duration */}
        <div className="bg-[#12121A] border border-white/10 rounded-2xl p-6 print:bg-white print:border-black/10 print:text-black">
          <div className="mb-4">
            <h3 className="text-base font-bold text-white print:text-black">Daily Focus Duration</h3>
            <p className="text-xs text-gray-400 print:text-gray-600">Average candidate study sessions (in minutes)</p>
          </div>
          <div className="h-64 w-full">
            {mounted && (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={averageDuration} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <defs>
                    <linearGradient id="durationColor" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6C63FF" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#6C63FF" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="date" stroke="#52525B" tick={{ fontSize: 11 }} />
                  <YAxis stroke="#52525B" tick={{ fontSize: 11 }} />
                  <Tooltip contentStyle={{ background: '#12121A', border: '1px solid rgba(255,255,255,0.1)' }} />
                  <Area type="monotone" dataKey="duration" name="Minutes" stroke="#6C63FF" strokeWidth={2} fillOpacity={1} fill="url(#durationColor)" />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>

      {/* ROW 2: Performance & Improvements */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 print-full">
        {/* Score Improvement */}
        <div className="bg-[#12121A] border border-white/10 rounded-2xl p-6 print:bg-white print:border-black/10 print:text-black">
          <div className="mb-4">
            <h3 className="text-base font-bold text-white print:text-black">Prep Quality & Pass Rates</h3>
            <p className="text-xs text-gray-400 print:text-gray-600">Average assessment scores and pass percentages over time</p>
          </div>
          <div className="h-64 w-full">
            {mounted && (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={performanceTrends} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="date" stroke="#52525B" tick={{ fontSize: 11 }} />
                  <YAxis stroke="#52525B" tick={{ fontSize: 11 }} />
                  <Tooltip contentStyle={{ background: '#12121A', border: '1px solid rgba(255,255,255,0.1)' }} />
                  <Legend />
                  <Line type="monotone" dataKey="avgScore" name="Avg Score (%)" stroke="#00D4AA" strokeWidth={3} />
                  <Line type="monotone" dataKey="passRate" name="Pass Rate (%)" stroke="#FF6B6B" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Company Insights BarChart */}
        <div className="bg-[#12121A] border border-white/10 rounded-2xl p-6 print:bg-white print:border-black/10 print:text-black">
          <div className="mb-4">
            <h3 className="text-base font-bold text-white print:text-black">Corporate Recruitment Ready</h3>
            <p className="text-xs text-gray-400 print:text-gray-600">Candidates pass rate averages targeting main corporate entities</p>
          </div>
          <div className="h-64 w-full">
            {mounted && (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={companyInsights} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="name" stroke="#52525B" tick={{ fontSize: 11 }} />
                  <YAxis stroke="#52525B" tick={{ fontSize: 11 }} />
                  <Tooltip contentStyle={{ background: '#12121A', border: '1px solid rgba(255,255,255,0.1)' }} />
                  <Legend />
                  <Bar dataKey="passRate" name="Pass Rate %" fill="#00D4AA" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="targeted" name="Students Interested" fill="#6C63FF" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>

      {/* ROW 3: Radial Readiness Ranks */}
      <div className="bg-[#12121A] border border-white/10 rounded-2xl p-6 print:bg-white print:border-black/10 print:text-black">
        <div className="mb-6">
          <h3 className="text-base font-bold text-white print:text-black">Cohort Placement Readiness Ranks</h3>
          <p className="text-xs text-gray-400 print:text-gray-600">Breakdown of students grouped by readiness and preparation benchmarks</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="h-72 w-full">
            {mounted && (
              <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart cx="50%" cy="50%" innerRadius="10%" outerRadius="80%" barSize={10} data={readinessData}>
                  <RadialBar
                    label={{ position: 'insideStart', fill: '#fff', fontSize: 10 }}
                    background
                    dataKey="count"
                  />
                  <Tooltip />
                </RadialBarChart>
              </ResponsiveContainer>
            )}
          </div>

          <div className="space-y-4">
            {readinessData.map((data, idx) => (
              <div key={idx} className="flex justify-between items-center bg-[#08080C] px-5 py-4 rounded-xl border border-white/5 print:bg-gray-50 print:border-black/10 print:text-black">
                <div className="flex items-center gap-2.5">
                  <div className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: data.fill }} />
                  <span className="text-xs font-semibold text-gray-300 print:text-gray-800">{data.name}</span>
                </div>
                <span className="text-sm font-black text-white print:text-black">{data.count} Candidates</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

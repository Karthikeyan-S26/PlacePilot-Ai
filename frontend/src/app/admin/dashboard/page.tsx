'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, Activity, CheckCircle, TrendingUp, AlertTriangle, Send, Loader2, RefreshCw } from 'lucide-react';
import { api, extractErrorMessage } from '@/lib/api';
import toast, { Toaster } from 'react-hot-toast';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  CartesianGrid,
} from 'recharts';

export default function AdminDashboard() {
  const [mounted, setMounted] = useState(false);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [nudgeLoading, setNudgeLoading] = useState(false);
  
  // Nudge Modal States
  const [selectedStudent, setSelectedStudent] = useState<any>(null);
  const [nudgeTitle, setNudgeTitle] = useState('⚠️ Placement Notice: Roadmap Progress');
  const [nudgeMessage, setNudgeMessage] = useState('Your placement officer has flagged your inactivity. Please complete your upcoming topic assessments.');

  useEffect(() => {
    setMounted(true);
    fetchStats();
  }, []);

  const fetchStats = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/dashboard/stats');
      setStats(res.data.data);
    } catch (err: any) {
      toast.error('Failed to load dashboard statistics: ' + extractErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleSendNudge = async () => {
    if (!selectedStudent) return;
    setNudgeLoading(true);
    try {
      await api.post(`/admin/students/${selectedStudent.id}/nudge`, {
        title: nudgeTitle,
        message: nudgeMessage,
      });
      toast.success(`Nudge successfully delivered to ${selectedStudent.name}!`);
      setSelectedStudent(null);
    } catch (err: any) {
      toast.error('Failed to send nudge: ' + extractErrorMessage(err));
    } finally {
      setNudgeLoading(false);
    }
  };

  if (loading || !stats) {
    return (
      <div className="space-y-6">
        {/* Skeleton Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-32 bg-[#12121A] border border-white/10 rounded-2xl animate-pulse" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 h-96 bg-[#12121A] border border-white/10 rounded-2xl animate-pulse" />
          <div className="h-96 bg-[#12121A] border border-white/10 rounded-2xl animate-pulse" />
        </div>
      </div>
    );
  }

  const statCards = [
    { title: 'Total Registered Students', value: stats.stats.totalStudents + ' Students', change: stats.stats.totalStudentsGrowth, icon: Users, color: 'text-[#00D4AA] bg-[#00D4AA]/10 border-[#00D4AA]/20' },
    { title: 'Active Students This Week', value: stats.stats.activeStudents + ' Active', change: `${stats.stats.engagementRate} Engagement`, icon: Activity, color: 'text-[#6C63FF] bg-[#6C63FF]/10 border-[#6C63FF]/20' },
    { title: 'Interview Ready Tier', value: stats.stats.interviewReady + ' Students', change: 'Avg Mock Score > 75%', icon: CheckCircle, color: 'text-[#00D4AA] bg-[#00D4AA]/10 border-[#00D4AA]/20' },
    { title: 'Average Preparation Score', value: stats.stats.avgPlatformScore, change: '↑ 4 points this month', icon: TrendingUp, color: 'text-[#00D4AA] bg-[#00D4AA]/10 border-[#00D4AA]/20' },
  ];

  return (
    <div className="space-y-8">
      <Toaster position="top-right" toastOptions={{ style: { background: '#12121A', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' } }} />
      
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">Placement Console</h1>
          <p className="text-gray-400 text-sm mt-1">Real-time supervision of candidate preparation & metrics</p>
        </div>
        <button
          onClick={fetchStats}
          className="self-start px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-sm font-semibold flex items-center gap-2 hover:text-[#00D4AA] active:scale-[0.98] transition-all duration-200"
        >
          <RefreshCw className="w-4 h-4" />
          Refresh Stats
        </button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05, duration: 0.3 }}
              className="bg-[#12121A] border border-white/10 rounded-2xl p-6 relative overflow-hidden"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">{card.title}</span>
                <div className={`p-2.5 rounded-xl border ${card.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-4">
                <h3 className="text-2xl font-black text-white">{card.value}</h3>
                <p className="text-xs text-[#00D4AA] font-semibold mt-1 flex items-center gap-1">
                  {card.change}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Visual Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Area Chart */}
        <div className="lg:col-span-2 bg-[#12121A] border border-white/10 rounded-2xl p-6 flex flex-col justify-between">
          <div className="mb-4">
            <h3 className="text-lg font-bold text-white">Score Distribution Density</h3>
            <p className="text-xs text-gray-400">Aggregated scores of placement cohort benchmarks</p>
          </div>
          <div className="h-80 w-full">
            {mounted && (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={stats.scoreDistribution} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="scoreColor" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00D4AA" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#00D4AA" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="range" stroke="#52525B" tick={{ fontSize: 11 }} />
                  <YAxis stroke="#52525B" tick={{ fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{ background: '#12121A', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px' }}
                    labelStyle={{ color: '#aaa', fontWeight: 'bold' }}
                  />
                  <Area type="monotone" dataKey="count" name="Candidates" stroke="#00D4AA" strokeWidth={2} fillOpacity={1} fill="url(#scoreColor)" />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Right Bar Chart */}
        <div className="bg-[#12121A] border border-white/10 rounded-2xl p-6 flex flex-col justify-between">
          <div className="mb-4">
            <h3 className="text-lg font-bold text-white">Top Target Corporations</h3>
            <p className="text-xs text-gray-400">Total student focus metrics per enterprise</p>
          </div>
          <div className="h-80 w-full">
            {mounted && (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.topCompanies} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="name" stroke="#52525B" tick={{ fontSize: 11 }} />
                  <YAxis stroke="#52525B" tick={{ fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{ background: '#12121A', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px' }}
                  />
                  <Bar dataKey="students" name="Students" fill="#00D4AA" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>

      {/* Lists Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Activity Log */}
        <div className="lg:col-span-2 bg-[#12121A] border border-white/10 rounded-2xl p-6 flex flex-col h-[500px]">
          <div className="mb-4 shrink-0">
            <h3 className="text-lg font-bold text-white">Placement Activity Stream</h3>
            <p className="text-xs text-gray-400">Real-time candidate submissions and progress alerts</p>
          </div>
          <div className="flex-1 overflow-y-auto pr-2 space-y-4">
            {stats.activities.map((act: any, idx: number) => (
              <div key={idx} className="flex gap-4 p-4 rounded-xl bg-[#08080C] border border-white/5 hover:border-[#00D4AA]/20 transition-all duration-200">
                <div className="w-10 h-10 rounded-xl bg-[#00D4AA]/10 text-[#00D4AA] flex items-center justify-center font-bold shrink-0">
                  {act.studentName.charAt(0)}
                </div>
                <div className="flex-1 overflow-hidden">
                  <div className="flex justify-between items-start gap-2">
                    <h4 className="text-sm font-semibold truncate text-white">{act.studentName}</h4>
                    <span className="text-[10px] text-gray-500 shrink-0">
                      {new Date(act.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">{act.activity}</p>
                  <p className="text-[11px] text-[#00D4AA] font-semibold mt-1">{act.details}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Needs Attention */}
        <div className="bg-[#12121A] border border-white/10 rounded-2xl p-6 flex flex-col h-[500px]">
          <div className="mb-4 shrink-0 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-[#FF6B6B]" />
            <div>
              <h3 className="text-lg font-bold text-white">⚠️ Counseling Flags</h3>
              <p className="text-xs text-gray-400">Candidates with negative prep metrics</p>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto pr-2 space-y-4">
            {stats.atRisk.map((student: any) => (
              <div key={student.id} className="p-4 rounded-xl bg-[#08080C] border border-[#FF6B6B]/25 hover:border-[#FF6B6B]/40 transition-all duration-200 flex flex-col justify-between gap-3">
                <div>
                  <h4 className="text-sm font-bold text-white">{student.name}</h4>
                  <p className="text-[11px] text-gray-500 truncate mt-0.5">{student.email}</p>
                  <span className="inline-block mt-2 text-[10px] font-bold text-[#FF6B6B] uppercase bg-[#FF6B6B]/15 px-2 py-0.5 rounded border border-[#FF6B6B]/20">
                    {student.issue}
                  </span>
                </div>
                <div className="flex justify-between items-center mt-1 border-t border-white/5 pt-3">
                  <span className="text-xs text-gray-500">Streak: {student.streak} days</span>
                  <button
                    onClick={() => setSelectedStudent(student)}
                    className="px-3 py-1.5 rounded-lg bg-[#00D4AA]/15 border border-[#00D4AA] text-[#00D4AA] text-xs font-bold hover:bg-[#00D4AA] hover:text-[#0A0A0F] flex items-center gap-1.5 transition-all duration-200"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Send Nudge
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Nudge Notification Dialog */}
      {selectedStudent && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md bg-[#12121A] border border-[#00D4AA]/30 rounded-2xl p-6 shadow-2xl space-y-4"
          >
            <div>
              <h3 className="text-lg font-bold text-white">Nudge Alert: {selectedStudent.name}</h3>
              <p className="text-xs text-gray-400 mt-1">
                This nudge will be delivered directly to the candidate's dashboard notification bell.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                  Notification Title
                </label>
                <input
                  type="text"
                  value={nudgeTitle}
                  onChange={(e) => setNudgeTitle(e.target.value)}
                  className="w-full bg-[#08080C] border border-white/10 rounded-xl py-2.5 px-4 text-sm text-white focus:outline-none focus:border-[#00D4AA]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                  Detailed Message
                </label>
                <textarea
                  rows={4}
                  value={nudgeMessage}
                  onChange={(e) => setNudgeMessage(e.target.value)}
                  className="w-full bg-[#08080C] border border-white/10 rounded-xl py-2.5 px-4 text-sm text-white focus:outline-none focus:border-[#00D4AA]"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => setSelectedStudent(null)}
                className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-xs font-bold text-gray-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={handleSendNudge}
                disabled={nudgeLoading}
                className="px-4 py-2 rounded-xl bg-[#00D4AA] text-[#0A0A0F] text-xs font-bold hover:bg-[#00D4AA]/80 flex items-center gap-1.5 disabled:opacity-50"
              >
                {nudgeLoading ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Send className="w-3.5 h-3.5" />
                )}
                Deliver Nudge
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

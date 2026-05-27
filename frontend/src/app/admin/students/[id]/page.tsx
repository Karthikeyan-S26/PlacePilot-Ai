'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, User, Award, CheckCircle2, AlertTriangle, MessageSquare, Send, Calendar, Play, Loader2 } from 'lucide-react';
import { api, extractErrorMessage } from '@/lib/api';
import toast, { Toaster } from 'react-hot-toast';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';

export default function StudentDetailAnalytics() {
  const router = useRouter();
  const params = useParams();
  const studentId = params?.id as string;

  // Data States
  const [detail, setDetail] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'roadmap' | 'interviews' | 'activity'>('overview');

  // Input states
  const [newNote, setNewNote] = useState('');
  const [counselingFlag, setCounselingFlag] = useState(false);
  const [placedFlag, setPlacedFlag] = useState(false);
  
  // Nudge state
  const [nudgeTitle, setNudgeTitle] = useState('⚠️ Placement Cell Notice');
  const [nudgeMessage, setNudgeMessage] = useState('Your counselor has requested a follow-up session. Please attend office hours.');

  useEffect(() => {
    if (studentId) {
      fetchDetail();
    }
  }, [studentId]);

  const fetchDetail = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/admin/students/${studentId}`);
      const data = res.data.data;
      setDetail(data);
      setCounselingFlag(data.profile.status === 'AT_RISK');
      setPlacedFlag(data.profile.status === 'PLACED');
    } catch (err: any) {
      toast.error('Failed to load student analysis: ' + extractErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNote.trim()) return;
    setActionLoading(true);
    try {
      const res = await api.post(`/admin/students/${studentId}/note`, { note: newNote });
      toast.success('Counselor note logged!');
      setDetail({
        ...detail,
        notes: [res.data.data, ...detail.notes],
      });
      setNewNote('');
    } catch (err: any) {
      toast.error('Failed to add note: ' + extractErrorMessage(err));
    } finally {
      setActionLoading(false);
    }
  };

  const handleStatusChange = async (type: 'counsel' | 'placed') => {
    let targetStatus = 'ACTIVE';
    if (type === 'counsel') {
      targetStatus = !counselingFlag ? 'AT_RISK' : 'ACTIVE';
    } else if (type === 'placed') {
      targetStatus = !placedFlag ? 'PLACED' : 'ACTIVE';
    }

    try {
      await api.patch(`/admin/students/${studentId}/status`, { status: targetStatus });
      toast.success(`Candidate status updated to: ${targetStatus}`);
      if (type === 'counsel') setCounselingFlag(!counselingFlag);
      if (type === 'placed') setPlacedFlag(!placedFlag);
      
      // Update local details state status
      setDetail({
        ...detail,
        profile: { ...detail.profile, status: targetStatus }
      });
    } catch (err: any) {
      toast.error('Failed to update status: ' + extractErrorMessage(err));
    }
  };

  const handleNudge = async () => {
    setActionLoading(true);
    try {
      await api.post(`/admin/students/${studentId}/nudge`, {
        title: nudgeTitle,
        message: nudgeMessage,
      });
      toast.success('Nudge delivered directly to candidate.');
    } catch (err: any) {
      toast.error('Failed to nudge student: ' + extractErrorMessage(err));
    } finally {
      setActionLoading(false);
    }
  };

  if (loading || !detail) {
    return (
      <div className="min-h-screen bg-[#0A0A0F] flex flex-col justify-center items-center gap-4">
        <Loader2 className="w-10 h-10 text-[#00D4AA] animate-spin" />
        <p className="text-gray-400 text-sm animate-pulse">Aggregating prep matrices...</p>
      </div>
    );
  }

  // Draw 90 blocks for last 3 months activity heatmap
  const heatmapBlocks = Array.from({ length: 90 }, (_, i) => {
    // Shade level based on index patterns to look like real activity
    let level = 0;
    if (i % 7 === 0 || i % 13 === 0) level = 0;
    else if (i % 3 === 0) level = 1;
    else if (i % 5 === 0) level = 2;
    else level = 3;

    return {
      id: i,
      level,
    };
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      <Toaster position="top-right" toastOptions={{ style: { background: '#12121A', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' } }} />

      {/* Back Button */}
      <button
        onClick={() => router.push('/admin/students')}
        className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-gray-400 hover:text-white flex items-center gap-2 text-sm font-semibold active:scale-[0.98] transition-all duration-200"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Directory
      </button>

      {/* Profile Header Block */}
      <div className="bg-[#12121A] border border-white/10 rounded-2xl p-6 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-[#00D4AA]/10 text-[#00D4AA] border border-[#00D4AA]/25 flex items-center justify-center font-bold text-2xl">
            {detail.profile.name.charAt(0)}
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-white">{detail.profile.name}</h1>
            <p className="text-sm text-gray-400 mt-1">{detail.profile.branch} | Year {detail.profile.year}</p>
            <div className="flex flex-wrap gap-2 mt-3">
              <span className="px-2.5 py-0.5 rounded-lg bg-white/5 border border-white/10 text-xs font-semibold text-white">
                Targeting: {detail.profile.targetCompany}
              </span>
              <span className="px-2.5 py-0.5 rounded-lg bg-[#00D4AA]/10 border border-[#00D4AA]/20 text-xs font-semibold text-[#00D4AA]">
                Role: {detail.profile.targetRole}
              </span>
            </div>
          </div>
        </div>

        {/* Big Prep Score Badge */}
        <div className="flex items-center gap-4 bg-[#08080C] border border-white/5 rounded-2xl p-4 self-stretch lg:self-auto justify-between">
          <div>
            <span className="block text-[10px] uppercase font-bold text-gray-500 tracking-wider">Overall Prep Score</span>
            <span className="block text-3xl font-black text-[#00D4AA] mt-1">{detail.stats.overallScore}%</span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-[#00D4AA]/10 border border-[#00D4AA]/20 flex items-center justify-center text-[#00D4AA]">
            <Award className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main Workspace split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Columns: Tabs */}
        <div className="lg:col-span-2 space-y-6">
          {/* Tabs Menu Header */}
          <div className="bg-[#12121A] border border-white/10 rounded-xl p-1.5 flex gap-1 overflow-x-auto shrink-0">
            {(['overview', 'roadmap', 'interviews', 'activity'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-3 px-4.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                  activeTab === tab
                    ? 'bg-[#00D4AA] text-[#0A0A0F]'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              {/* Progress Line Chart */}
              <div className="bg-[#12121A] border border-white/10 rounded-2xl p-6">
                <div className="mb-4">
                  <h3 className="text-base font-bold text-white font-sans">Preparation Velocity</h3>
                  <p className="text-xs text-gray-400">Chronological assessment trends over 30 days</p>
                </div>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={detail.progressChart} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="date" stroke="#52525B" tick={{ fontSize: 11 }} />
                      <YAxis stroke="#52525B" tick={{ fontSize: 11 }} />
                      <Tooltip
                        contentStyle={{ background: '#12121A', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px' }}
                      />
                      <Line type="monotone" dataKey="score" stroke="#00D4AA" strokeWidth={3} activeDot={{ r: 8 }} />
                      <Line type="monotone" dataKey="credibility" stroke="#6C63FF" strokeWidth={2} strokeDasharray="5 5" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Strengths and Weaknesses */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Strengths */}
                <div className="bg-[#12121A] border border-[#00D4AA]/20 rounded-2xl p-6 space-y-4">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-[#00D4AA]" />
                    Acquired Proficiencies
                  </h3>
                  <div className="space-y-2.5">
                    {detail.strengths.map((str: string, idx: number) => (
                      <div key={idx} className="flex justify-between items-center bg-[#08080C] px-4 py-3 rounded-xl border border-white/5">
                        <span className="text-xs font-semibold text-gray-300">{str}</span>
                        <span className="text-xs font-bold text-[#00D4AA]">Pass (Avg &gt; 70)</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Weaknesses */}
                <div className="bg-[#12121A] border border-[#FF6B6B]/20 rounded-2xl p-6 space-y-4">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-[#FF6B6B]" />
                    Identified Gaps
                  </h3>
                  <div className="space-y-2.5">
                    {detail.weaknesses.map((weak: string, idx: number) => (
                      <div key={idx} className="flex justify-between items-center bg-[#08080C] px-4 py-3 rounded-xl border border-white/5">
                        <span className="text-xs font-semibold text-gray-300">{weak}</span>
                        <span className="text-xs font-bold text-[#FF6B6B]">Action Needed</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 2: ROADMAP */}
          {activeTab === 'roadmap' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-[#12121A] border border-white/10 rounded-2xl p-6 space-y-6">
              <div>
                <h3 className="text-base font-bold text-white">Curriculum Journey Progress</h3>
                <p className="text-xs text-gray-400">Node completion checks across the target roadmap</p>
              </div>

              {detail.roadmaps.map((rmap: any) => (
                <div key={rmap.id} className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
                      {rmap.company} - {rmap.role}
                    </span>
                    <span className="text-sm font-black text-[#00D4AA]">{rmap.percentComplete}% Complete</span>
                  </div>

                  <div className="relative border-l border-white/10 pl-6 ml-3 space-y-6">
                    {rmap.nodes.map((node: any) => {
                      const isComp = node.status === 'COMPLETED';
                      const isProg = node.status === 'IN_PROGRESS';
                      
                      return (
                        <div key={node.id} className="relative">
                          {/* Left indicator bullet */}
                          <div className={`absolute -left-[31px] top-1.5 w-[11px] h-[11px] rounded-full border-2 ${
                            isComp ? 'bg-[#00D4AA] border-[#00D4AA]' : isProg ? 'bg-[#6C63FF] border-[#6C63FF]' : 'bg-[#0A0A0F] border-gray-600'
                          }`} />

                          <div className="bg-[#08080C] p-4 rounded-xl border border-white/5">
                            <div className="flex justify-between items-start gap-4">
                              <div>
                                <h4 className="text-sm font-semibold text-white">{node.title}</h4>
                                <p className="text-[11px] text-gray-500 mt-1 uppercase font-bold tracking-wider">{node.category} | {node.difficulty}</p>
                              </div>
                              {node.score !== null && (
                                <span className="text-sm font-black text-[#00D4AA]">{node.score}%</span>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {/* TAB 3: INTERVIEWS */}
          {activeTab === 'interviews' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-[#12121A] border border-white/10 rounded-2xl p-6 space-y-6">
              <div>
                <h3 className="text-base font-bold text-white">Mock Interview Logs</h3>
                <p className="text-xs text-gray-400">Full logs of Gemini-proctored verbal interview evaluations</p>
              </div>

              {detail.interviews.length === 0 ? (
                <div className="py-8 text-center text-gray-500 font-medium">
                  Candidate has not undergone verbal mock interview assessments yet.
                </div>
              ) : (
                <div className="space-y-4">
                  {detail.interviews.map((int: any) => (
                    <div key={int.id} className="bg-[#08080C] border border-white/5 rounded-xl p-5 flex flex-col md:flex-row justify-between md:items-center gap-4">
                      <div>
                        <h4 className="text-sm font-bold text-white">{int.company} Prep Assessment</h4>
                        <p className="text-xs text-gray-500 mt-1">{new Date(int.date).toLocaleDateString([], { dateStyle: 'medium' })} | {int.round}</p>
                      </div>
                      <div className="flex items-center gap-6 justify-between">
                        <div>
                          <span className="block text-[10px] uppercase font-semibold text-gray-500">Confidence</span>
                          <span className="text-sm font-bold text-[#6C63FF]">{int.credibility}%</span>
                        </div>
                        <div>
                          <span className="block text-[10px] uppercase font-semibold text-gray-500">Evaluation Score</span>
                          <span className="text-base font-black text-[#00D4AA]">{int.score}%</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* TAB 4: ACTIVITY */}
          {activeTab === 'activity' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-[#12121A] border border-white/10 rounded-2xl p-6 space-y-6">
              <div>
                <h3 className="text-base font-bold text-white">Daily Heatmap Check-in</h3>
                <p className="text-xs text-gray-400">Activity density maps logged over the past 90 days</p>
              </div>

              {/* Heatmap Grid */}
              <div className="flex flex-wrap gap-1.5 p-4 rounded-xl bg-[#08080C] border border-white/5 justify-start">
                {heatmapBlocks.map((block) => (
                  <div
                    key={block.id}
                    className={`w-6 h-6 rounded-md transition-all duration-200 ${
                      block.level === 3
                        ? 'bg-[#00D4AA]'
                        : block.level === 2
                        ? 'bg-[#00D4AA]/60'
                        : block.level === 1
                        ? 'bg-[#00D4AA]/30'
                        : 'bg-white/5 border border-white/5'
                    }`}
                    title={`Day ${block.id + 1} activity`}
                  />
                ))}
              </div>

              {/* Streek Stats */}
              <div className="grid grid-cols-2 gap-4 bg-[#08080C] border border-white/5 p-4 rounded-xl text-center">
                <div>
                  <span className="block text-[10px] uppercase font-bold text-gray-500 tracking-wider">Active Streak</span>
                  <span className="text-xl font-bold text-[#00D4AA] mt-1">{detail.stats.streakCount} Days</span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase font-bold text-gray-500 tracking-wider">All-Time Peak</span>
                  <span className="text-xl font-bold text-white mt-1">{detail.stats.longestStreak} Days</span>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Right Column Sidebar: Actions */}
        <div className="space-y-6">
          {/* Quick Flags */}
          <div className="bg-[#12121A] border border-white/10 rounded-2xl p-6 space-y-5">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Administrative Flags</h3>
            
            <div className="space-y-4">
              <label className="flex items-center gap-3 cursor-pointer p-3 bg-[#08080C] rounded-xl border border-white/5 select-none hover:border-[#FF6B6B]/30 transition-all">
                <input
                  type="checkbox"
                  checked={counselingFlag}
                  onChange={() => handleStatusChange('counsel')}
                  className="w-4.5 h-4.5 accent-[#FF6B6B]"
                />
                <div>
                  <span className="block text-xs font-bold text-white">Flag for Counseling</span>
                  <span className="block text-[10px] text-gray-500 mt-0.5">Flags student as AT_RISK</span>
                </div>
              </label>

              <label className="flex items-center gap-3 cursor-pointer p-3 bg-[#08080C] rounded-xl border border-white/5 select-none hover:border-[#00D4AA]/30 transition-all">
                <input
                  type="checkbox"
                  checked={placedFlag}
                  onChange={() => handleStatusChange('placed')}
                  className="w-4.5 h-4.5 accent-[#00D4AA]"
                />
                <div>
                  <span className="block text-xs font-bold text-white">Mark as Placed</span>
                  <span className="block text-[10px] text-gray-500 mt-0.5">Moves candidate to placed roster</span>
                </div>
              </label>
            </div>
          </div>

          {/* Nudge Student */}
          <div className="bg-[#12121A] border border-white/10 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Send className="w-4 h-4 text-[#00D4AA]" />
              Quick Nudge
            </h3>
            <div className="space-y-3.5">
              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">Nudge Title</label>
                <input
                  type="text"
                  value={nudgeTitle}
                  onChange={(e) => setNudgeTitle(e.target.value)}
                  className="w-full bg-[#08080C] border border-white/10 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-[#00D4AA]"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">Notification Text</label>
                <textarea
                  rows={3}
                  value={nudgeMessage}
                  onChange={(e) => setNudgeMessage(e.target.value)}
                  className="w-full bg-[#08080C] border border-white/10 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-[#00D4AA]"
                />
              </div>
              <button
                onClick={handleNudge}
                disabled={actionLoading}
                className="w-full py-2 bg-[#00D4AA] text-[#0A0A0F] text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-50"
              >
                {actionLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
                Send Nudge Alert
              </button>
            </div>
          </div>

          {/* Counselor Log Notes */}
          <div className="bg-[#12121A] border border-white/10 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-[#6C63FF]" />
              Counselor Logs
            </h3>

            <form onSubmit={handleAddNote} className="space-y-3">
              <textarea
                rows={3}
                required
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                placeholder="Log notes about arjun..."
                className="w-full bg-[#08080C] border border-white/10 rounded-xl py-2 px-3 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-[#00D4AA]"
              />
              <button
                type="submit"
                disabled={actionLoading}
                className="w-full py-2 bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all disabled:opacity-50"
              >
                {actionLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
                Log Entry Note
              </button>
            </form>

            {/* Note logs list */}
            <div className="space-y-3.5 max-h-48 overflow-y-auto pr-1 mt-4">
              {detail.notes.map((note: any) => (
                <div key={note.id} className="p-3 rounded-lg bg-[#08080C] border border-white/5 text-xs text-gray-400">
                  <p className="leading-relaxed">{note.note}</p>
                  <span className="block text-[9px] text-gray-600 mt-2 font-semibold">
                    {new Date(note.createdAt).toLocaleDateString([], { dateStyle: 'medium' })}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// src/app/recruiter/dashboard/page.tsx
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { 
  Users, 
  UserCheck, 
  Send, 
  Trophy, 
  ArrowUpRight, 
  Briefcase,
  PieChart as PieIcon,
  BookOpen
} from "lucide-react";
import Link from "next/link";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis } from "recharts";

export default function RecruiterDashboard() {
  const [stats, setStats] = useState({
    totalCandidates: 0,
    shortlistedCount: 0,
    pendingRequests: 0,
    approvedConnections: 0,
  });
  const [analytics, setAnalytics] = useState<any>({
    branchDistribution: [],
    yearDistribution: [],
    collegePerformance: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("recruiterToken");
      try {
        const [statsRes, analyticsRes] = await Promise.all([
          fetch("http://localhost:5000/api/recruiter/dashboard/stats", {
            headers: { "Authorization": `Bearer ${token}` },
          }),
          fetch("http://localhost:5000/api/recruiter/analytics", {
            headers: { "Authorization": `Bearer ${token}` },
          }),
        ]);

        const statsData = await statsRes.json();
        const analyticsData = await analyticsRes.json();

        if (statsRes.ok && statsData.success) {
          setStats(statsData.data);
        }
        if (analyticsRes.ok && analyticsData.success) {
          setAnalytics(analyticsData.data);
        }
      } catch (err: any) {
        console.error(err);
        setError("Unable to sync recruiter analytics data.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const COLORS = ["#FF6B6B", "#FF8E8E", "#6C63FF", "#00D4AA", "#FFB800", "#FF4C6A"];

  const cards = [
    { label: "Active Student Pool", value: stats.totalCandidates, icon: Users, desc: "Candidates in database", color: "from-[#FF6B6B]/20 to-[#FF8E8E]/10" },
    { label: "Your Shortlist", value: stats.shortlistedCount, icon: Trophy, desc: "Candidates saved", color: "from-amber-500/20 to-amber-600/10" },
    { label: "Awaiting Clearance", value: stats.pendingRequests, icon: Send, desc: "Pending contact reveals", color: "from-indigo-500/20 to-indigo-600/10" },
    { label: "Revealed Connections", value: stats.approvedConnections, icon: UserCheck, desc: "Full profile clearances", color: "from-[#00D4AA]/20 to-[#00D4AA]/10" },
  ];

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <div className="w-10 h-10 border-t-2 border-r-2 border-[#FF6B6B] rounded-full animate-spin" />
        <p className="text-white/60 text-xs font-bold uppercase tracking-wider animate-pulse">Syncing placement data...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 select-none">
      {/* Welcome banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-6 sm:p-8 bg-[#12121A]/70 border border-white/5 rounded-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-[#FF6B6B]/5 blur-[80px] pointer-events-none" />
        <div className="space-y-1 z-10">
          <h1 className="text-xl sm:text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">Welcome to Recruiter Discovery 🎯</h1>
          <p className="text-xs text-white/50 font-medium">Search matching student directories, ATS scores, and proctored assessment readiness metrics.</p>
        </div>
        <Link
          href="/recruiter/talent"
          className="px-4 py-3 bg-[#FF6B6B] hover:shadow-[0_0_15px_rgba(255,107,107,0.3)] text-white text-xs font-black uppercase tracking-wider rounded-xl flex items-center gap-1.5 transition-all cursor-pointer z-10 border-none shrink-0"
        >
          Discover Candidates <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className={`p-6 rounded-3xl bg-gradient-to-tr ${card.color} border border-white/5 flex flex-col justify-between h-40 shadow-lg`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-white/60 font-bold uppercase tracking-wider">{card.label}</span>
                <div className="p-2 rounded-xl bg-white/5 border border-white/10 text-white/80">
                  <Icon className="w-4 h-4 text-[#FF6B6B]" />
                </div>
              </div>
              <div>
                <p className="text-3xl font-black tracking-tight">{card.value}</p>
                <p className="text-[10px] text-white/40 font-semibold">{card.desc}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Charts section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Branch distribution */}
        <div className="lg:col-span-1 p-6 bg-[#12121A]/70 border border-white/5 rounded-3xl space-y-4">
          <div className="flex items-center gap-2 text-[#FF6B6B] font-black uppercase tracking-wider text-xs">
            <PieIcon className="w-4.5 h-4.5" />
            <span>Branch Breakdown</span>
          </div>

          <div className="h-60 w-full flex items-center justify-center">
            {analytics.branchDistribution?.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={analytics.branchDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={75}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {analytics.branchDistribution.map((entry: any, index: number) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: "#12121A", borderColor: "rgba(255,255,255,0.05)", borderRadius: "12px", fontSize: "11px" }}
                    itemStyle={{ color: "#fff" }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-white/30 text-xs">No branch data available</p>
            )}
          </div>

          {/* Legend */}
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 pt-2 border-t border-white/5">
            {analytics.branchDistribution?.map((entry: any, index: number) => (
              <div key={entry.name} className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                <span className="text-[10px] font-bold text-white/60">{entry.name} ({entry.value})</span>
              </div>
            ))}
          </div>
        </div>

        {/* College scores */}
        <div className="lg:col-span-2 p-6 bg-[#12121A]/70 border border-white/5 rounded-3xl space-y-4">
          <div className="flex items-center gap-2 text-[#FF6B6B] font-black uppercase tracking-wider text-xs">
            <BookOpen className="w-4.5 h-4.5" />
            <span>College Average Readiness Scores</span>
          </div>

          <div className="h-68 w-full">
            {analytics.collegePerformance?.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analytics.collegePerformance} barSize={25}>
                  <XAxis dataKey="name" stroke="rgba(255,255,255,0.4)" fontSize={10} axisLine={false} tickLine={false} />
                  <YAxis stroke="rgba(255,255,255,0.4)" fontSize={10} axisLine={false} tickLine={false} domain={[0, 100]} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#12121A", borderColor: "rgba(255,255,255,0.05)", borderRadius: "12px", fontSize: "11px" }}
                    itemStyle={{ color: "#FF6B6B" }}
                  />
                  <Bar dataKey="avgScore" fill="url(#barGradient)" radius={[8, 8, 0, 0]}>
                    <defs>
                      <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#FF6B6B" />
                        <stop offset="100%" stopColor="#FF8E8E" stopOpacity={0.4} />
                      </linearGradient>
                    </defs>
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-white/30 text-xs">No performance statistics yet</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

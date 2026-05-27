// src/app/recruiter/talent/page.tsx
"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, 
  SlidersHorizontal, 
  Sparkles, 
  Mail, 
  Phone, 
  UserCheck, 
  Star, 
  Briefcase,
  X,
  Plus
} from "lucide-react";
import Link from "next/link";

export default function RecruiterTalentDiscovery() {
  const [candidates, setCandidates] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [minReadiness, setMinReadiness] = useState(0);
  const [selectedBranches, setSelectedBranches] = useState<string[]>([]);
  const [selectedYears, setSelectedYears] = useState<number[]>([]);
  const [submittingContact, setSubmittingContact] = useState<string | null>(null);

  const branches = ["Computer Science", "Information Technology", "Electronics", "Electrical", "Mechanical"];
  const years = [3, 4];

  const fetchCandidates = async () => {
    setLoading(true);
    const token = localStorage.getItem("recruiterToken");
    
    // Build query params
    const params = new URLSearchParams();
    if (search) params.append("search", search);
    if (minReadiness > 0) params.append("minReadinessScore", minReadiness.toString());
    selectedBranches.forEach((b) => params.append("branch", b));
    selectedYears.forEach((y) => params.append("year", y.toString()));

    try {
      const response = await fetch(`http://localhost:5000/api/recruiter/candidates?${params.toString()}`, {
        headers: { "Authorization": `Bearer ${token}` },
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setCandidates(data.data);
      }
    } catch (err) {
      console.error("Error syncing candidate pipeline:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCandidates();
  }, [search, minReadiness, selectedBranches, selectedYears]);

  const handleContactRequest = async (studentId: string) => {
    setSubmittingContact(studentId);
    const token = localStorage.getItem("recruiterToken");
    try {
      const response = await fetch(`http://localhost:5000/api/recruiter/contact/${studentId}`, {
        method: "POST",
        headers: { "Authorization": `Bearer ${token}` },
      });
      const data = await response.json();
      if (response.ok && data.success) {
        // Toggle state locally
        setCandidates(prev => 
          prev.map(c => c.id === studentId ? { ...c, contactStatus: "PENDING" } : c)
        );
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmittingContact(null);
    }
  };

  const handleShortlistToggle = async (studentId: string, isCurrentlyShortlisted: boolean) => {
    const token = localStorage.getItem("recruiterToken");
    const method = isCurrentlyShortlisted ? "DELETE" : "POST";
    try {
      const response = await fetch(`http://localhost:5000/api/recruiter/shortlist/${studentId}`, {
        method,
        headers: { "Authorization": `Bearer ${token}` },
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setCandidates(prev => 
          prev.map(c => c.id === studentId ? { ...c, isShortlisted: !isCurrentlyShortlisted } : c)
        );
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleBranchChange = (branch: string) => {
    setSelectedBranches(prev => 
      prev.includes(branch) ? prev.filter(b => b !== branch) : [...prev, branch]
    );
  };

  const handleYearChange = (year: number) => {
    setSelectedYears(prev => 
      prev.includes(year) ? prev.filter(y => y !== year) : [...prev, year]
    );
  };

  return (
    <div className="space-y-6 select-none">
      <div className="flex items-center justify-between border-b border-white/5 pb-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">Candidate Discovery Hub 🔍</h1>
          <p className="text-xs text-white/50">Search for students and rank matching talent with calculated Placement Match scores.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        {/* Filters Sidebar */}
        <div className="lg:col-span-1 p-6 bg-[#12121A]/70 border border-white/5 rounded-3xl space-y-6">
          <div className="flex items-center gap-2 border-b border-white/5 pb-3">
            <SlidersHorizontal className="w-4 h-4 text-[#FF6B6B]" />
            <span className="text-xs font-black uppercase tracking-wider text-white/80">Refine Search</span>
          </div>

          {/* Search text */}
          <div className="space-y-2">
            <label className="text-[10px] text-white/40 font-bold uppercase tracking-wider block">Candidate Name or Skills</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Python, React, Arjun..."
                className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[#0A0A0F]/60 border border-white/5 focus:border-[#FF6B6B]/40 text-xs text-white placeholder-white/20 focus:outline-none transition-all"
              />
            </div>
          </div>

          {/* Readiness slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-[10px] uppercase font-bold tracking-wider">
              <span className="text-white/40">Min Prep Score</span>
              <span className="text-[#FF6B6B]">{minReadiness}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={minReadiness}
              onChange={(e) => setMinReadiness(Number(e.target.value))}
              className="w-full accent-[#FF6B6B]"
            />
          </div>

          {/* Year Checkboxes */}
          <div className="space-y-2.5">
            <label className="text-[10px] text-white/40 font-bold uppercase tracking-wider block">Graduation Year</label>
            <div className="space-y-1.5">
              {years.map((y) => (
                <label key={y} className="flex items-center gap-2 text-xs text-white/60 font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedYears.includes(y)}
                    onChange={() => handleYearChange(y)}
                    className="rounded border-white/10 bg-[#0A0A0F]/60 text-[#FF6B6B] focus:ring-0 w-4 h-4"
                  />
                  Year {y}
                </label>
              ))}
            </div>
          </div>

          {/* Branch Checkboxes */}
          <div className="space-y-2.5">
            <label className="text-[10px] text-white/40 font-bold uppercase tracking-wider block">Branch Division</label>
            <div className="space-y-1.5">
              {branches.map((b) => (
                <label key={b} className="flex items-center gap-2 text-xs text-white/60 font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedBranches.includes(b)}
                    onChange={() => handleBranchChange(b)}
                    className="rounded border-white/10 bg-[#0A0A0F]/60 text-[#FF6B6B] focus:ring-0 w-4 h-4"
                  />
                  {b}
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Discovery Results */}
        <div className="lg:col-span-3 space-y-4">
          {loading ? (
            <div className="flex flex-col items-center justify-center min-h-[40vh] gap-3">
              <div className="w-8 h-8 border-t-2 border-r-2 border-[#FF6B6B] rounded-full animate-spin" />
              <p className="text-white/60 text-xs font-semibold animate-pulse uppercase tracking-wider">Loading Discovery list...</p>
            </div>
          ) : candidates.length === 0 ? (
            <div className="p-12 text-center bg-[#12121A]/40 border border-white/5 rounded-3xl space-y-2">
              <p className="text-white/40 text-xs font-bold uppercase">No matching candidates found</p>
              <p className="text-[10px] text-white/20">Try expanding your filter parameters or search queries.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <AnimatePresence>
                {candidates.map((c) => (
                  <motion.div
                    key={c.id}
                    layout
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    className="p-5 bg-[#12121A]/70 border border-white/5 rounded-3xl flex flex-col justify-between hover:border-white/10 transition-all shadow-lg space-y-4 relative"
                  >
                    {/* Shortlist bookmark star */}
                    <button
                      onClick={() => handleShortlistToggle(c.id, c.isShortlisted)}
                      className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-white/5 transition-all text-white/60 hover:text-amber-400 cursor-pointer"
                    >
                      <Star className={`w-4 h-4 ${c.isShortlisted ? "fill-amber-400 text-amber-400" : ""}`} />
                    </button>

                    {/* Candidate Identity */}
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#FF6B6B]/10 border border-[#FF6B6B]/20 flex items-center justify-center text-[#FF6B6B] font-bold text-sm">
                          {c.name.charAt(0)}
                        </div>
                        <div>
                          <Link href={`/recruiter/talent/${c.id}`} className="font-bold text-sm text-white hover:text-[#FF6B6B] transition-all">
                            {c.name}
                          </Link>
                          <p className="text-[10px] text-white/40 font-semibold">{c.collegeName}</p>
                          <p className="text-[10px] text-white/30 font-semibold mt-0.5">{c.branch} • Year {c.year}</p>
                        </div>
                      </div>

                      {/* Badges Row */}
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1 bg-[#FF6B6B]/10 border border-[#FF6B6B]/15 px-2 py-0.5 rounded-md text-[#FF6B6B] text-[10px] font-bold uppercase leading-none">
                          <Sparkles className="w-3 h-3" />
                          {c.matchScore}% Match
                        </div>
                        <div className="bg-white/5 border border-white/10 px-2 py-0.5 rounded-md text-white/80 text-[10px] font-bold uppercase leading-none">
                          Readiness: {c.readinessScore}%
                        </div>
                      </div>

                      {/* Top Skills Pills */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {c.skills?.slice(0, 4).map((sk: string) => (
                          <span key={sk} className="text-[9px] font-bold text-white/50 bg-white/[0.03] px-2 py-0.5 rounded-md border border-white/5">
                            {sk}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Masked details / action */}
                    <div className="border-t border-white/5 pt-3.5 flex flex-col gap-2">
                      <div className="flex flex-col gap-1 text-[10px] font-bold text-white/40">
                        <div className="flex items-center gap-2">
                          <Mail className="w-3.5 h-3.5 text-white/20" />
                          <span>{c.email}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="w-3.5 h-3.5 text-white/20" />
                          <span>{c.phone}</span>
                        </div>
                      </div>

                      {c.contactStatus === "APPROVED" ? (
                        <div className="w-full py-2.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-black uppercase tracking-wider rounded-xl flex items-center justify-center gap-1.5 leading-none">
                          <UserCheck className="w-3.5 h-3.5" /> Connections Reveal Clearance Approved
                        </div>
                      ) : (
                        <button
                          disabled={c.contactStatus === "PENDING" || submittingContact === c.id}
                          onClick={() => handleContactRequest(c.id)}
                          className={`w-full py-2.5 text-xs font-black uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-1.5 leading-none cursor-pointer border-none ${
                            c.contactStatus === "PENDING"
                              ? "bg-indigo-500/10 border border-indigo-500/20 text-indigo-400"
                              : "bg-[#FF6B6B] hover:shadow-[0_0_15px_rgba(255,107,107,0.3)] text-white"
                          }`}
                        >
                          {c.contactStatus === "PENDING" ? "Clearance Pending Approval ✓" : "Request Reveal Details"}
                        </button>
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

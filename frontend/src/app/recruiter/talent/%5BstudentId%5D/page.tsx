// src/app/recruiter/talent/[studentId]/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { 
  ArrowLeft, 
  Sparkles, 
  Mail, 
  Phone, 
  UserCheck, 
  Send,
  Star, 
  Briefcase, 
  GraduationCap, 
  Award,
  Plus
} from "lucide-react";
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";

export default function RecruiterCandidateDetail() {
  const params = useParams();
  const router = useRouter();
  const studentId = params.studentId as string;

  const [candidate, setCandidate] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [note, setNote] = useState("");
  const [submittingNote, setSubmittingNote] = useState(false);
  const [submittingContact, setSubmittingContact] = useState(false);

  const fetchDetail = async () => {
    const token = localStorage.getItem("recruiterToken");
    try {
      const response = await fetch(`http://localhost:5000/api/recruiter/candidates/${studentId}`, {
        headers: { "Authorization": `Bearer ${token}` },
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setCandidate(data.data);
      }
    } catch (err) {
      console.error("Error retrieving candidate report:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDetail();
  }, [studentId]);

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!note.trim()) return;

    setSubmittingNote(true);
    const token = localStorage.getItem("recruiterToken");
    try {
      const response = await fetch(`http://localhost:5000/api/recruiter/shortlist/${studentId}/note`, {
        method: "POST",
        headers: { 
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ note }),
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setNote("");
        fetchDetail(); // reload detail to see new note
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmittingNote(false);
    }
  };

  const handleContactRequest = async () => {
    setSubmittingContact(true);
    const token = localStorage.getItem("recruiterToken");
    try {
      const response = await fetch(`http://localhost:5000/api/recruiter/contact/${studentId}`, {
        method: "POST",
        headers: { "Authorization": `Bearer ${token}` },
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setCandidate((prev: any) => ({ ...prev, contactStatus: "PENDING" }));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmittingContact(false);
    }
  };

  const handleShortlistToggle = async () => {
    const token = localStorage.getItem("recruiterToken");
    const method = candidate.isShortlisted ? "DELETE" : "POST";
    try {
      const response = await fetch(`http://localhost:5000/api/recruiter/shortlist/${studentId}`, {
        method,
        headers: { "Authorization": `Bearer ${token}` },
      });
      if (response.ok) {
        setCandidate((prev: any) => ({ ...prev, isShortlisted: !prev.isShortlisted }));
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <div className="w-10 h-10 border-t-2 border-r-2 border-[#FF6B6B] rounded-full animate-spin" />
        <p className="text-white/60 text-xs font-bold uppercase tracking-wider animate-pulse">Retrieving candidate profile...</p>
      </div>
    );
  }

  if (!candidate) {
    return (
      <div className="p-12 text-center bg-[#12121A]/40 border border-white/5 rounded-3xl space-y-4 max-w-xl mx-auto">
        <p className="text-white/40 text-xs font-bold uppercase">Candidate profile not found</p>
        <button
          onClick={() => router.push("/recruiter/talent")}
          className="px-4 py-2.5 bg-[#FF6B6B] text-white text-xs font-bold uppercase rounded-xl transition-all cursor-pointer border-none"
        >
          Return to Talent Discover
        </button>
      </div>
    );
  }

  // Format Recharts radar data from weakAreaHeatmap
  const radarData = candidate.weakAreaHeatmap?.map((item: any) => ({
    subject: item.category,
    Score: item.averageScore || 50,
  })) || [];

  return (
    <div className="space-y-6 select-none">
      {/* Header Back Button */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => router.push("/recruiter/talent")}
          className="px-4 py-2 border border-white/5 bg-[#12121A]/50 hover:bg-[#12121A] text-xs font-bold text-white/80 hover:text-white rounded-xl flex items-center gap-1.5 transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Discover Talent
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={handleShortlistToggle}
            className={`p-2.5 rounded-xl border border-white/5 bg-[#12121A]/50 hover:bg-[#12121A] transition-all cursor-pointer flex items-center justify-center ${
              candidate.isShortlisted ? "text-amber-400 bg-amber-400/10" : "text-white/60 hover:text-amber-400"
            }`}
            title="Shortlist Candidate"
          >
            <Star className={`w-4.5 h-4.5 ${candidate.isShortlisted ? "fill-amber-400" : ""}`} />
          </button>
        </div>
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card & Contact Reveal */}
        <div className="lg:col-span-1 space-y-6">
          <div className="p-6 bg-[#12121A]/70 border border-white/5 rounded-3xl space-y-6 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-[#FF6B6B]/5 blur-[60px] pointer-events-none" />
            
            <div className="flex flex-col items-center text-center space-y-3 z-10 relative">
              <div className="w-16 h-16 rounded-full bg-[#FF6B6B]/10 border border-[#FF6B6B]/20 flex items-center justify-center text-[#FF6B6B] font-bold text-xl shadow-lg">
                {candidate.name.charAt(0)}
              </div>
              <div>
                <h2 className="text-lg font-black">{candidate.name}</h2>
                <p className="text-xs text-white/50 font-semibold">{candidate.collegeName}</p>
                <p className="text-[10px] text-white/40 font-semibold">{candidate.branch} • Year {candidate.year}</p>
              </div>
            </div>

            {/* Badges details */}
            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/5">
              <div className="p-3 bg-white/[0.02] border border-white/5 rounded-2xl text-center">
                <p className="text-[10px] text-white/40 font-bold uppercase">Placement Match</p>
                <p className="text-xl font-black text-[#FF6B6B] mt-1">{candidate.matchScore}%</p>
              </div>
              <div className="p-3 bg-white/[0.02] border border-white/5 rounded-2xl text-center">
                <p className="text-[10px] text-white/40 font-bold uppercase">Readiness Score</p>
                <p className="text-xl font-black text-white mt-1">{candidate.readinessScore}%</p>
              </div>
            </div>

            {/* Candidate GPA Target */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between text-xs text-white/60 font-semibold">
                <span className="flex items-center gap-1.5"><GraduationCap className="w-4 h-4 text-white/30" /> CGPA / GPA:</span>
                <span className="text-white font-bold">{candidate.gpa || "8.5"}/10</span>
              </div>
              <div className="flex items-center justify-between text-xs text-white/60 font-semibold">
                <span className="flex items-center gap-1.5"><Briefcase className="w-4 h-4 text-white/30" /> Target Role:</span>
                <span className="text-[#FF6B6B] font-bold">{candidate.targetRole || "Software Engineer"}</span>
              </div>
            </div>

            {/* Contact clearance box */}
            <div className="border-t border-white/5 pt-4 space-y-3.5">
              <div className="flex flex-col gap-2.5 text-xs font-bold text-white/50">
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-white/20" />
                  <span>{candidate.email}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-white/20" />
                  <span>{candidate.phone}</span>
                </div>
              </div>

              {candidate.contactStatus === "APPROVED" ? (
                <div className="w-full py-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-black uppercase tracking-wider rounded-2xl flex items-center justify-center gap-1.5 leading-none">
                  <UserCheck className="w-4.5 h-4.5" /> Approved Connection
                </div>
              ) : (
                <button
                  disabled={candidate.contactStatus === "PENDING" || submittingContact}
                  onClick={handleContactRequest}
                  className={`w-full py-3.5 text-xs font-black uppercase tracking-wider rounded-2xl transition-all flex items-center justify-center gap-1.5 leading-none cursor-pointer border-none ${
                    candidate.contactStatus === "PENDING"
                      ? "bg-indigo-500/10 border border-indigo-500/20 text-indigo-400"
                      : "bg-[#FF6B6B] hover:shadow-[0_0_15px_rgba(255,107,107,0.3)] text-white"
                  }`}
                >
                  {candidate.contactStatus === "PENDING" ? "Clearance Pending Approval ✓" : "Request Reveal Details"}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Talent Strengths & Target Roadmaps */}
        <div className="lg:col-span-2 space-y-6">
          {/* Strength Analysis Radar & Details */}
          <div className="p-6 bg-[#12121A]/70 border border-white/5 rounded-3xl space-y-4">
            <div className="flex items-center gap-2 text-[#FF6B6B] font-black uppercase tracking-wider text-xs border-b border-white/5 pb-3">
              <Award className="w-4.5 h-4.5" />
              <span>Placement Strength Radar</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
              {/* Radar Chart */}
              <div className="h-56 w-full flex items-center justify-center">
                {radarData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                      <PolarGrid stroke="rgba(255,255,255,0.05)" />
                      <PolarAngleAxis dataKey="subject" stroke="rgba(255,255,255,0.4)" fontSize={9} />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="rgba(255,255,255,0.1)" />
                      <Radar name="Candidate" dataKey="Score" stroke="#FF6B6B" fill="#FF6B6B" fillOpacity={0.2} />
                    </RadarChart>
                  </ResponsiveContainer>
                ) : (
                  <p className="text-white/30 text-xs">No assessment stats logged</p>
                )}
              </div>

              {/* Skills and Strong Topics List */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <p className="text-[10px] text-white/40 font-bold uppercase tracking-wider">Candidate Skills Catalog</p>
                  <div className="flex flex-wrap gap-1.5">
                    {candidate.skills?.map((sk: string) => (
                      <span key={sk} className="text-[10px] font-bold text-white/70 bg-white/5 px-2.5 py-1 rounded-xl border border-white/5">
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-[10px] text-white/40 font-bold uppercase tracking-wider">Target Prep Roadmaps</p>
                  <div className="space-y-2">
                    {candidate.roadmaps?.map((rm: any) => (
                      <div key={rm.company} className="p-3 bg-white/[0.02] border border-white/5 rounded-2xl flex items-center justify-between">
                        <div>
                          <p className="text-xs font-bold">{rm.company}</p>
                          <p className="text-[10px] text-white/40 font-semibold">{rm.role}</p>
                        </div>
                        <span className="text-xs text-[#FF6B6B] font-black">{rm.progress}% Done</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Private Recruiter Note Management */}
          <div className="p-6 bg-[#12121A]/70 border border-white/5 rounded-3xl space-y-4">
            <div className="flex items-center gap-2 text-[#FF6B6B] font-black uppercase tracking-wider text-xs border-b border-white/5 pb-3">
              <Plus className="w-4.5 h-4.5" />
              <span>Private Hiring Candidate Evaluation Notes</span>
            </div>

            {/* Note submission form */}
            <form onSubmit={handleAddNote} className="space-y-3">
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Log notes about performance, interview highlights, or recruitment pipeline status..."
                rows={3}
                className="w-full p-4 rounded-2xl bg-[#0A0A0F]/60 border border-white/5 focus:border-[#FF6B6B]/40 text-xs text-white placeholder-white/20 focus:outline-none transition-all resize-none"
              />
              <button
                type="submit"
                disabled={submittingNote || !note.trim()}
                className="px-4 py-2.5 bg-[#FF6B6B] hover:shadow-[0_0_15px_rgba(255,107,107,0.3)] disabled:bg-[#FF6B6B]/50 disabled:shadow-none text-white text-xs font-bold uppercase rounded-xl transition-all cursor-pointer border-none ml-auto block"
              >
                {submittingNote ? "Logging note..." : "Log Note"}
              </button>
            </form>

            {/* List notes */}
            <div className="space-y-3 pt-2">
              <p className="text-[10px] text-white/40 font-bold uppercase tracking-wider">Evaluation History</p>
              {candidate.privateNotes?.length === 0 ? (
                <p className="text-white/30 text-[10px] font-bold">No evaluation notes logged yet.</p>
              ) : (
                <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
                  {candidate.privateNotes?.map((n: any) => (
                    <div key={n.id} className="p-3 bg-white/[0.02] border border-white/5 rounded-2xl space-y-1">
                      <p className="text-xs text-white/80 font-medium leading-relaxed">{n.note}</p>
                      <p className="text-[9px] text-white/30 font-bold">
                        {new Date(n.createdAt).toLocaleDateString()} at {new Date(n.createdAt).toLocaleTimeString()}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

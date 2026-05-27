// src/app/recruiter/requests/page.tsx
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Send, Clock, UserCheck, ShieldAlert, Mail, Phone, ExternalLink } from "lucide-react";
import Link from "next/link";

export default function RecruiterRevealRequests() {
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchRequests = async () => {
    const token = localStorage.getItem("recruiterToken");
    try {
      const response = await fetch("http://localhost:5000/api/recruiter/requests", {
        headers: { "Authorization": `Bearer ${token}` },
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setRequests(data.data);
      }
    } catch (err) {
      console.error("Error retrieving requests:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <div className="w-10 h-10 border-t-2 border-r-2 border-[#FF6B6B] rounded-full animate-spin" />
        <p className="text-white/60 text-xs font-bold uppercase tracking-wider animate-pulse">Syncing reveal pipeline...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 select-none animate-fadeIn">
      <div>
        <h1 className="text-xl sm:text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">Connections Reveal Pipeline 📩</h1>
        <p className="text-xs text-white/50">Track status of profile contact clearance requests sent to target candidates.</p>
      </div>

      {requests.length === 0 ? (
        <div className="p-12 text-center bg-[#12121A]/70 border border-white/5 rounded-3xl space-y-4 max-w-xl mx-auto">
          <Send className="w-12 h-12 text-white/20 mx-auto" />
          <div>
            <p className="text-white/60 text-xs font-bold uppercase tracking-wider">Reveal Pipeline is Empty</p>
            <p className="text-[10px] text-white/30 font-medium leading-relaxed mt-1">
              Start requesting contact reveal clearance on candidate discovery cards to initiate pipeline connections.
            </p>
          </div>
          <Link
            href="/recruiter/talent"
            className="inline-block px-4 py-2.5 bg-[#FF6B6B] hover:shadow-[0_0_15px_rgba(255,107,107,0.3)] text-white text-xs font-black uppercase tracking-wider rounded-xl transition-all cursor-pointer"
          >
            Discover Candidates
          </Link>
        </div>
      ) : (
        <div className="bg-[#12121A]/70 border border-white/5 rounded-3xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5 bg-white/[0.01]">
                  <th className="p-4 text-[10px] text-white/40 font-bold uppercase tracking-wider">Candidate / Student</th>
                  <th className="p-4 text-[10px] text-white/40 font-bold uppercase tracking-wider">Request Dispatched</th>
                  <th className="p-4 text-[10px] text-white/40 font-bold uppercase tracking-wider">Clearance Status</th>
                  <th className="p-4 text-[10px] text-white/40 font-bold uppercase tracking-wider">Revealed Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {requests.map((r) => {
                  const statusStyles = 
                    r.status === "APPROVED"
                      ? { label: "Approved Revealed", badge: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400", icon: UserCheck }
                      : r.status === "DECLINED"
                      ? { label: "Declined", badge: "bg-rose-500/10 border-rose-500/20 text-rose-400", icon: ShieldAlert }
                      : { label: "Awaiting Student Action", badge: "bg-amber-500/10 border-amber-500/20 text-amber-400", icon: Clock };
                  
                  const StatusIcon = statusStyles.icon;

                  return (
                    <tr key={r.id} className="hover:bg-white/[0.01] transition-all">
                      {/* Candidate */}
                      <td className="p-4">
                        <div>
                          <Link href={`/recruiter/talent/${r.studentId}`} className="font-bold text-xs hover:text-[#FF6B6B] transition-all flex items-center gap-1">
                            {r.studentName} <ExternalLink className="w-3.5 h-3.5 text-white/30" />
                          </Link>
                          <p className="text-[10px] text-white/40 font-semibold mt-0.5">{r.collegeName}</p>
                        </div>
                      </td>

                      {/* Dispatched Date */}
                      <td className="p-4">
                        <span className="text-[10px] text-white/60 font-bold">
                          {new Date(r.createdAt).toLocaleDateString()}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="p-4">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 border rounded-lg text-[10px] font-black uppercase ${statusStyles.badge}`}>
                          <StatusIcon className="w-3.5 h-3.5" />
                          {statusStyles.label}
                        </span>
                      </td>

                      {/* Details */}
                      <td className="p-4">
                        {r.status === "APPROVED" ? (
                          <div className="space-y-1 text-[10px] font-bold text-white/70">
                            <div className="flex items-center gap-1.5">
                              <Mail className="w-3.5 h-3.5 text-[#FF6B6B]" />
                              <span>{r.email}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <Phone className="w-3.5 h-3.5 text-[#FF6B6B]" />
                              <span>{r.phone}</span>
                            </div>
                          </div>
                        ) : (
                          <span className="text-[10px] text-white/30 font-bold uppercase italic">
                            Clearance Locks Active 🔒
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

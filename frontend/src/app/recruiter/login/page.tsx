// src/app/recruiter/login/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Briefcase, Mail, Lock, ShieldAlert, ArrowRight } from "lucide-react";

export default function RecruiterLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/recruiter/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Authentication failed");
      }

      localStorage.setItem("recruiterToken", data.data.token);
      localStorage.setItem("recruiterName", data.data.recruiter.name);
      localStorage.setItem("recruiterCompany", data.data.recruiter.company);

      router.push("/recruiter/dashboard");
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Invalid credentials or account unapproved");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0F] flex items-center justify-center p-4 relative overflow-hidden select-none">
      {/* Decorative backdrop gradients */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-[#FF6B6B]/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 rounded-full bg-primary/5 blur-[150px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-md bg-[#12121A]/70 border border-white/5 p-8 rounded-3xl backdrop-blur-xl relative z-10 space-y-6 shadow-2xl"
      >
        <div className="flex flex-col items-center text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#FF6B6B] to-[#FF8E8E] flex items-center justify-center shadow-[0_0_25px_rgba(255,107,107,0.3)]">
            <Briefcase className="w-5.5 h-5.5 text-white" />
          </div>
          <h2 className="text-xl font-black uppercase tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">PlacePilot</h2>
          <span className="text-xs text-[#FF6B6B] font-black uppercase tracking-widest leading-none bg-[#FF6B6B]/10 px-3 py-1 rounded-full">Recruiter Access</span>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-3.5 bg-rose-500/10 border border-rose-500/25 rounded-2xl flex items-start gap-3 text-rose-300 text-xs font-semibold"
          >
            <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
            <p className="leading-tight">{error}</p>
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-[10px] text-white/50 font-bold uppercase tracking-wider ml-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="recruiter@company.com"
                className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-[#0A0A0F]/60 border border-white/5 focus:border-[#FF6B6B]/50 text-xs text-white placeholder-white/20 focus:outline-none transition-all"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] text-white/50 font-bold uppercase tracking-wider ml-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-[#0A0A0F]/60 border border-white/5 focus:border-[#FF6B6B]/50 text-xs text-white placeholder-white/20 focus:outline-none transition-all"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-gradient-to-r from-[#FF6B6B] to-[#FF8E8E] hover:shadow-[0_0_20px_rgba(255,107,107,0.4)] text-white text-xs font-black uppercase tracking-wider rounded-2xl transition-all flex items-center justify-center gap-2 cursor-pointer border-none"
          >
            {loading ? "Verifying..." : "Access Dashboard"}
            {!loading && <ArrowRight className="w-4 h-4" />}
          </button>
        </form>

        <div className="border-t border-white/5 pt-4 text-center">
          <p className="text-white/40 text-[10px] font-bold">
            Don't have recruiter clearance?{" "}
            <Link href="/recruiter/register" className="text-[#FF6B6B] hover:text-[#FF8E8E] transition-all">
              Apply for Clearance Portal
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}

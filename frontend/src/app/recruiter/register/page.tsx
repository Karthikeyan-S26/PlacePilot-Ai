// src/app/recruiter/register/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, User, Mail, Lock, ShieldCheck, CheckCircle2, ArrowLeft } from "lucide-react";

export default function RecruiterRegister() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [company, setCompany] = useState("");
  const [designation, setDesignation] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("http://localhost:5000/api/recruiter/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, company, designation }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed");
      }

      setSuccess(true);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0F] flex items-center justify-center p-4 relative overflow-hidden select-none">
      {/* Backdrops */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-[#FF6B6B]/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 rounded-full bg-primary/5 blur-[150px] pointer-events-none" />

      <AnimatePresence mode="wait">
        {!success ? (
          <motion.div
            key="register-form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="w-full max-w-md bg-[#12121A]/70 border border-white/5 p-8 rounded-3xl backdrop-blur-xl relative z-10 space-y-6 shadow-2xl"
          >
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#FF6B6B] to-[#FF8E8E] flex items-center justify-center shadow-[0_0_25px_rgba(255,107,107,0.3)]">
                <Briefcase className="w-5.5 h-5.5 text-white" />
              </div>
              <h2 className="text-xl font-black uppercase tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">PlacePilot</h2>
              <span className="text-xs text-[#FF6B6B] font-black uppercase tracking-widest leading-none bg-[#FF6B6B]/10 px-3 py-1 rounded-full">Apply for Access</span>
            </div>

            {error && (
              <div className="p-3 bg-rose-500/10 border border-rose-500/25 rounded-2xl text-rose-300 text-xs font-semibold">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] text-white/50 font-bold uppercase tracking-wider ml-1">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jane Doe"
                    className="w-full pl-11 pr-4 py-3 rounded-2xl bg-[#0A0A0F]/60 border border-white/5 focus:border-[#FF6B6B]/50 text-xs text-white placeholder-white/20 focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] text-white/50 font-bold uppercase tracking-wider ml-1">Company</label>
                  <input
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="TCS / Google"
                    className="w-full px-4 py-3 rounded-2xl bg-[#0A0A0F]/60 border border-white/5 focus:border-[#FF6B6B]/50 text-xs text-white placeholder-white/20 focus:outline-none transition-all"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] text-white/50 font-bold uppercase tracking-wider ml-1">Designation</label>
                  <input
                    type="text"
                    required
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    placeholder="Hiring Manager"
                    className="w-full px-4 py-3 rounded-2xl bg-[#0A0A0F]/60 border border-white/5 focus:border-[#FF6B6B]/50 text-xs text-white placeholder-white/20 focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] text-white/50 font-bold uppercase tracking-wider ml-1">Work Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jane.doe@company.com"
                    className="w-full pl-11 pr-4 py-3 rounded-2xl bg-[#0A0A0F]/60 border border-white/5 focus:border-[#FF6B6B]/50 text-xs text-white placeholder-white/20 focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] text-white/50 font-bold uppercase tracking-wider ml-1">Choose Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-11 pr-4 py-3 rounded-2xl bg-[#0A0A0F]/60 border border-white/5 focus:border-[#FF6B6B]/50 text-xs text-white placeholder-white/20 focus:outline-none transition-all"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-gradient-to-r from-[#FF6B6B] to-[#FF8E8E] hover:shadow-[0_0_20px_rgba(255,107,107,0.4)] text-white text-xs font-black uppercase tracking-wider rounded-2xl transition-all flex items-center justify-center gap-2 cursor-pointer border-none"
              >
                {loading ? "Submitting Application..." : "Submit Access Application"}
              </button>
            </form>

            <div className="border-t border-white/5 pt-4 text-center">
              <Link href="/recruiter/login" className="text-white/40 hover:text-white text-[10px] font-bold inline-flex items-center gap-1.5 transition-all">
                <ArrowLeft className="w-3 h-3" /> Back to Recruiter Login
              </Link>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="success-screen"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md bg-[#12121A]/70 border border-white/5 p-8 rounded-3xl backdrop-blur-xl text-center space-y-6 shadow-2xl relative z-10"
          >
            <div className="flex flex-col items-center space-y-3">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-black uppercase tracking-wider text-emerald-400">Application Lodged!</h3>
              <p className="text-white/60 text-xs leading-relaxed max-w-sm">
                Your recruiter clearance request has been successfully registered. PlacePilot College Placement Officers will verify your professional credentials and approve access shortly.
              </p>
            </div>

            <div className="p-4 bg-white/[0.02] border border-white/5 rounded-2xl text-[10px] font-bold text-white/50 flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-[#FF6B6B] shrink-0" />
              <p className="text-left leading-tight">
                Once approved, you'll receive notification access to search college talent, candidate readymap metrics, and shortlist students.
              </p>
            </div>

            <Link
              href="/recruiter/login"
              className="block w-full py-4 bg-gradient-to-r from-[#FF6B6B] to-[#FF8E8E] text-white text-xs font-black uppercase tracking-wider rounded-2xl transition-all hover:shadow-[0_0_20px_rgba(255,107,107,0.3)] cursor-pointer"
            >
              Continue to Login Screen
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

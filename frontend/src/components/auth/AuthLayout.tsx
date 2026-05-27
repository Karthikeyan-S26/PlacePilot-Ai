'use client';

import { CheckCircle2, Star } from 'lucide-react';
import { motion } from 'framer-motion';

interface AuthLayoutProps {
  children: React.ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-background text-white flex flex-col lg:flex-row relative overflow-hidden">
      {/* 1. Large Ambient Blurs */}
      <div className="absolute top-[-10%] left-[-10%] w-[35rem] h-[35rem] bg-primary/10 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[30rem] h-[30rem] bg-secondary/5 rounded-full blur-[100px] pointer-events-none z-0" />

      {/* 2. Left Branding Panel (Desktop Only, 40%) */}
      <div className="hidden lg:flex lg:w-[40%] bg-card/25 border-r border-white/5 p-12 flex-col justify-between relative z-10">
        {/* Brand Header */}
        <div className="flex flex-col items-start">
          <a
            href="/"
            className="flex items-center gap-2 font-display text-2xl font-bold tracking-tight select-none focus:outline-none mb-2"
          >
            <span>🚀</span>
            <span className="gradient-text-primary">PlacePilot AI</span>
          </a>
          <p className="text-xs font-semibold text-muted tracking-wide uppercase">
            Your AI Placement Co-Pilot
          </p>
        </div>

        {/* Feature Checkmarks Box */}
        <div className="my-10 flex flex-col gap-6">
          <div className="flex flex-col gap-1.5">
            <h2 className="font-display text-xl font-bold text-white leading-snug">
              Prepare smarter, not harder.
            </h2>
            <p className="text-xs text-muted max-w-sm leading-relaxed">
              Ditch the generic advice. PlacePilot constructs personalized assessment paths tuned to exact company parameters.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {[
              'Company-specific AI learning roadmaps',
              'Real-time cumulative placement readiness score',
              'TensorFlow-powered AI integrity validation',
            ].map((bullet, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                <span className="text-xs font-medium text-white/90 leading-relaxed">
                  {bullet}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Mockup Stats / Social Proof Summary */}
        <div className="flex flex-col gap-6">
          {/* Glassmorphic Mock Stats */}
          <div className="glassmorphism p-4 rounded-xl border-white/5 flex items-center justify-between gap-4 select-none">
            <div className="flex flex-col gap-1">
              <p className="text-[10px] text-muted font-bold">PLACEMENT READINESS INDEX</p>
              <p className="text-lg font-bold text-white">Top 3% Candidate Pool</p>
              <div className="flex gap-0.5 mt-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                ))}
              </div>
            </div>
            {/* SVG Circle */}
            <div className="relative w-12 h-12 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="24" cy="24" r="20" stroke="rgba(255,255,255,0.05)" strokeWidth="4" fill="transparent" />
                <circle cx="24" cy="24" r="20" stroke="var(--secondary)" strokeWidth="4" fill="transparent" strokeDasharray="125" strokeDashoffset="18" strokeLinecap="round" />
              </svg>
              <span className="absolute text-[10px] font-bold text-white">85%</span>
            </div>
          </div>

          {/* Social Proof */}
          <div className="border-t border-white/5 pt-4">
            <p className="text-[11px] font-semibold text-white/70">
              Join <span className="text-secondary-light font-bold">12,000+ candidates</span> already placed at India&apos;s leading tech ecosystems.
            </p>
          </div>
        </div>
      </div>

      {/* 3. Right Form Panel (60% or Full Screen on Mobile) */}
      <div className="w-full lg:w-[60%] flex flex-col justify-center items-center p-6 sm:p-12 relative z-10 overflow-y-auto">
        <div className="w-full max-w-xl flex flex-col gap-8">
          {children}
        </div>
      </div>
    </div>
  );
}

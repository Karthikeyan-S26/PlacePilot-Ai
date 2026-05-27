'use client';

import { Play, ArrowRight, Flame, Target, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as any,
        stiffness: 100,
        damping: 15,
      },
    },
  };

  const floatAnimation = {
    animate: {
      y: [0, -12, 0],
      rotate: [-1, 1, -1],
      transition: {
        duration: 5,
        repeat: Infinity,
        ease: 'easeInOut' as any,
      },
    },
  };

  return (
    <section className="relative min-h-screen pt-28 pb-20 flex items-center justify-center overflow-hidden bg-background">
      {/* 1. Grid Background Overlay */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      {/* 2. Large Backdrop Glowing Orbs */}
      <div className="absolute top-[10%] left-[5%] w-[35rem] h-[35rem] bg-primary/10 rounded-full blur-[120px] pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-[10%] right-[5%] w-[30rem] h-[30rem] bg-secondary/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-6 items-center">
        {/* Left Hand: Content */}
        <motion.div
          className="lg:col-span-7 flex flex-col items-start text-left"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glassmorphism text-xs font-semibold tracking-wider text-secondary border-secondary/15 mb-6"
          >
            <span>🚀</span> AI-Powered Placement Prep
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-[1.1]"
          >
            <span className="block text-white">Stop Preparing</span>
            <span className="block gradient-text-primary">Blindly.</span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-muted max-w-xl mb-8 leading-relaxed"
          >
            PlacePilot AI builds your exact, company-specific preparation roadmap for TCS, Zoho, Infosys, and Amazon — and adapts it every single day based on your real assessment scores.
          </motion.p>

          {/* Action Row */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-10"
          >
            <a
              href="/register"
              className="group flex items-center justify-center gap-2 px-7 py-4 rounded-xl text-base font-semibold bg-gradient-to-r from-primary to-secondary hover:from-primary/95 hover:to-secondary/95 text-white shadow-xl shadow-primary/25 hover:shadow-primary/35 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              Start For Free
              <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
            </a>
            <a
              href="#how-it-works"
              className="flex items-center justify-center gap-2 px-7 py-4 rounded-xl text-base font-semibold border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 text-white transition-all duration-200"
            >
              <Play className="w-4 h-4 fill-white text-white" />
              Watch Demo
            </a>
          </motion.div>

          {/* Social Proof */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-4 py-4 border-t border-white/5 w-full sm:w-auto"
          >
            <div className="flex -space-x-3">
              {[
                { name: 'AM', bg: 'from-pink-500 to-rose-500' },
                { name: 'DK', bg: 'from-purple-500 to-indigo-500' },
                { name: 'RS', bg: 'from-cyan-500 to-blue-500' },
                { name: 'VJ', bg: 'from-emerald-500 to-teal-500' },
                { name: 'SM', bg: 'from-amber-500 to-orange-500' },
              ].map((avatar, i) => (
                <div
                  key={i}
                  className={`w-9 h-9 rounded-full ring-2 ring-background bg-gradient-to-tr ${avatar.bg} flex items-center justify-center text-[10px] font-bold text-white select-none`}
                >
                  {avatar.name}
                </div>
              ))}
            </div>
            <div>
              <p className="text-xs font-semibold text-white/95">Join 12,000+ students</p>
              <p className="text-[10px] text-muted">Cleared placement drives successfully</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Hand: Floating Dashboard Mockup */}
        <div className="lg:col-span-5 relative flex items-center justify-center">
          {/* Mockup Backdrop Glowing Orbs */}
          <div className="absolute top-[20%] left-[20%] w-[18rem] h-[18rem] bg-primary/20 rounded-full blur-[80px] pointer-events-none" />
          <div className="absolute bottom-[20%] right-[10%] w-[15rem] h-[15rem] bg-secondary/15 rounded-full blur-[70px] pointer-events-none" />

          {/* Mockup Card Container */}
          <motion.div
            variants={floatAnimation}
            animate="animate"
            className="w-full max-w-[420px] rounded-2xl glassmorphism-glow p-6 border-white/10 shadow-2xl relative select-none"
          >
            {/* Window control circles */}
            <div className="flex gap-1.5 mb-6">
              <div className="w-2.5 h-2.5 rounded-full bg-accent/40" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-400/40" />
              <div className="w-2.5 h-2.5 rounded-full bg-secondary/40" />
            </div>

            {/* Dashboard Mockup Content */}
            <div className="flex flex-col gap-5">
              {/* Profile Card Header */}
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center font-bold text-sm text-white">
                    KA
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-white/90">Karthik S</h3>
                    <p className="text-[10px] text-muted">VIT University</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-[10px] text-primary-light font-bold">
                  <Target className="w-3 h-3" />
                  TCS Digital SDE
                </div>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-2 gap-4">
                <div className="glassmorphism p-3.5 rounded-xl border-white/5 flex items-center gap-2">
                  <Flame className="w-5 h-5 text-accent animate-pulse" />
                  <div>
                    <p className="text-[10px] text-muted">Current Streak</p>
                    <p className="text-sm font-bold text-white">14 Days</p>
                  </div>
                </div>
                <div className="glassmorphism p-3.5 rounded-xl border-white/5 flex items-center gap-2">
                  <div className="w-5 h-5 rounded bg-secondary/15 flex items-center justify-center font-bold text-[10px] text-secondary">
                    ⚡
                  </div>
                  <div>
                    <p className="text-[10px] text-muted">XP points</p>
                    <p className="text-sm font-bold text-white">1,480 XP</p>
                  </div>
                </div>
              </div>

              {/* Progress Radial Circular Simulation */}
              <div className="glassmorphism p-4 rounded-xl border-white/5 flex items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <p className="text-[10px] text-muted">Placement Readiness Score</p>
                  <p className="text-xl font-bold text-secondary">78%</p>
                  <p className="text-[9px] text-white/50">Top 5% of candidate pool</p>
                </div>
                {/* SVG Gauge */}
                <div className="relative w-16 h-16 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="32"
                      cy="32"
                      r="26"
                      stroke="rgba(255,255,255,0.05)"
                      strokeWidth="5"
                      fill="transparent"
                    />
                    <circle
                      cx="32"
                      cy="32"
                      r="26"
                      stroke="var(--secondary)"
                      strokeWidth="5"
                      fill="transparent"
                      strokeDasharray="163"
                      strokeDashoffset="36"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="absolute text-xs font-bold font-display text-white">78%</span>
                </div>
              </div>

              {/* Active Node Detail */}
              <div className="glassmorphism p-4 rounded-xl border-white/5">
                <div className="flex justify-between items-center mb-2">
                  <p className="text-[10px] text-muted">Current Focus Node</p>
                  <span className="text-[9px] text-secondary font-bold">Node 2 of 5</span>
                </div>
                <h4 className="text-xs font-bold text-white/90 mb-3 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-secondary" />
                  Arrays & Strings Algorithms
                </h4>
                <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-primary to-secondary h-full rounded-full" style={{ width: '40%' }} />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

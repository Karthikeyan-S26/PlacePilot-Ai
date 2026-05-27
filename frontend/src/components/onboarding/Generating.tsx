'use client';

import { motion, Variants } from 'framer-motion';
import { useAppStore } from '../../lib/store';
import StageProgress from './StageProgress';

export default function Generating({ isLoading = false }: { isLoading?: boolean } = {}) {
  const roadmap = useAppStore((s) => s.activeRoadmap);

  // Fallback nodes if roadmap not yet loaded
  const nodes = roadmap?.nodes?.map((n) => n.title) ?? [
    'Arrays & Strings',
    'DBMS Fundamentals',
    'OS Concepts',
    'Aptitude Basics',
    'TCS Mock Test',
  ];

  const container = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.3 } },
  };

  const nodeVariant: Variants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: (i: number) => ({
      scale: 1,
      opacity: 1,
      transition: { type: 'spring' as const, stiffness: 200, delay: i * 0.2 },
    }),
  };

  // Color map based on category keywords
  const categoryColor = (title: string) => {
    if (/DSA|Arrays|Strings/i.test(title)) return 'bg-primary/15 border-primary';
    if (/DBMS|SQL/i.test(title)) return 'bg-secondary/15 border-secondary';
    if (/OS|Operating/i.test(title)) return 'bg-pink-500/15 border-pink-500';
    if (/Aptitude/i.test(title)) return 'bg-orange-500/15 border-orange-500';
    if (/Mock/i.test(title)) return 'bg-yellow-500/15 border-yellow-500';
    return 'bg-white/5 border-white/10';
  };

  return (
    <section className="flex flex-col items-center justify-center min-h-screen bg-[#0A0A0F] relative overflow-hidden p-4">
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-purple-500/20 rounded-full animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-24 h-24 bg-teal-500/20 rounded-full animate-pulse delay-2000" />
        <div className="absolute top-1/2 left-1/2 w-40 h-40 bg-coral-500/20 rounded-full animate-pulse delay-4000" />
      </div>

      <motion.div variants={container} initial="hidden" animate="visible" className="w-full max-w-xl space-y-6">
        <motion.h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary text-center">
          ✨ Building your personalized roadmap
        </motion.h2>
        <motion.p className="text-sm text-muted text-center max-w-md mx-auto">
          Powered by Gemini AI – we are stitching together the perfect learning path for your target role.
        </motion.p>
        <div className="flex flex-col gap-3">
          {nodes.map((title, idx) => (
            <motion.div
              key={idx}
              custom={idx}
              variants={nodeVariant}
              initial="hidden"
              animate="visible"
              className={`flex items-center gap-3 p-3 rounded-xl glassmorphism border ${categoryColor(title)}`}
            >
              <div className="w-4 h-4 rounded-full bg-current" />
              <span className="text-sm font-medium text-white">{title}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Bottom progress bar */}
      <div className="absolute bottom-8 w-3/4">
        <StageProgress duration={5000} />
      </div>
    </section>
  );
}

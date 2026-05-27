'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Confetti from 'react-confetti';
import { useAppStore } from '../../lib/store';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';

export default function Ready() {
  const router = useRouter();
  const user = useAppStore((s) => s.user);
  const roadmap = useAppStore((s) => s.activeRoadmap);

  // Ensure confetti dimensions responsive
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  useEffect(() => {
    setDimensions({ width: window.innerWidth, height: window.innerHeight });
    const handleResize = () => setDimensions({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleProceed = () => {
    // Mark onboarding complete
    if (typeof window !== 'undefined') {
      localStorage.setItem('onboarding_complete', 'true');
    }
    toast.success('Your personalized roadmap is ready! 🎉');
    router.push('/dashboard');
  };

  const firstTopic = roadmap?.nodes?.[0]?.title ?? 'Your first topic';
  const totalTopics = roadmap?.nodes?.length ?? 24;
  const company = (user as any)?.targetCompany ?? 'Your target company';
  const role = (user as any)?.targetRole ?? 'your role';

  return (
    <section className="flex flex-col items-center justify-center min-h-screen bg-[#0A0A0F] relative overflow-hidden p-6">
      {/* Confetti */}
      <Confetti width={dimensions.width} height={dimensions.height} numberOfPieces={200} recycle={false} gravity={0.2} colors={['#6C63FF', '#00D4AA']} />

      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-purple-500/20 rounded-full animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-24 h-24 bg-teal-500/20 rounded-full animate-pulse delay-2000" />
        <div className="absolute top-1/2 left-1/2 w-40 h-40 bg-coral-500/20 rounded-full animate-pulse delay-4000" />
      </div>

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1, transition: { duration: 0.8, ease: 'easeOut' as const } }}
        className="text-center space-y-4 z-10"
      >
        {/* Success checkmark */}
        <motion.div
          className="mx-auto w-20 h-20 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center"
          animate={{ rotate: 360, transition: { duration: 1, repeat: Infinity, ease: 'linear' } }}
        >
          <svg className="w-12 h-12 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </motion.div>
        <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
          Your roadmap is ready! 🎉
        </h1>
        <p className="text-sm text-muted max-w-md mx-auto">
          We've created a {totalTopics}-topic personalized roadmap for {company} — {role}. Your journey to placement starts now.
        </p>
        {/* Preview card */}
        <div className="glassmorphism p-4 rounded-xl border border-white/5 max-w-sm mx-auto">
          <p className="font-semibold text-white">Preview:</p>
          <ul className="list-disc list-inside text-sm text-white/70 mt-2">
            <li>{firstTopic}</li>
            <li className="text-white/40">...and {totalTopics - 1} more topics</li>
          </ul>
        </div>
        {/* Stats row */}
        <div className="flex flex-wrap justify-center gap-4 mt-4 text-sm text-white/80">
          <span>📅 Est. completion: 6 weeks</span>
          <span>🎯 Target: {company}</span>
          <span>⚙️ Role: {role}</span>
        </div>
        {/* CTA */}
        <button
          onClick={handleProceed}
          className="mt-6 px-8 py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold shadow-lg hover:scale-[1.02] transition-transform"
        >
          Let’s Begin My Preparation →
        </button>
        <p className="text-xs text-muted mt-2">
          You can change your target company anytime from settings.
        </p>
      </motion.div>
    </section>
  );
}

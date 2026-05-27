import { motion } from 'framer-motion';
import { useAppStore } from '../../lib/store';
import StageProgress from './StageProgress';

export default function Welcome() {
  const user = useAppStore((s) => s.user);
  const firstName = user?.profile?.name?.split(' ')[0] ?? '';

  const container = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.3 } },
  };

  const fadeScale = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: 'easeOut' as const } },
  };

  return (
    <section className="flex flex-col items-center justify-center min-h-screen bg-[#0A0A0F] relative overflow-hidden">
      {/* Floating gradient orbs – simple placeholder */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-purple-500/20 rounded-full animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-24 h-24 bg-teal-500/20 rounded-full animate-pulse delay-2000" />
        <div className="absolute top-1/2 left-1/2 w-40 h-40 bg-coral-500/20 rounded-full animate-pulse delay-4000" />
      </div>

      <motion.div variants={container} initial="hidden" animate="visible" className="text-center space-y-4">
        <motion.h1 variants={fadeScale} className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
          Welcome to PlacePilot AI
        </motion.h1>
        <motion.p variants={fadeScale} className="text-lg text-white/70">
          Hello, {firstName} 👋
        </motion.p>
        <motion.p variants={fadeScale} className="text-sm text-muted max-w-md mx-auto">
          We're setting up your personalized placement preparation system. This will only take a moment.
        </motion.p>
      </motion.div>

      {/* Progress bar for stage 1 */}
      <div className="absolute bottom-8 w-3/4">
        <StageProgress duration={3000} />
      </div>
    </section>
  );
}

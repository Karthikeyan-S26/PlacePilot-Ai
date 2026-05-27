import { motion, Variants } from 'framer-motion';
import { useAppStore } from '../../lib/store';
import StageProgress from './StageProgress';

export default function Analyzing() {
  const user = useAppStore((s) => s.user);
  const profile = user?.profile;

  const cards = [
    {
      title: 'Profile scanned',
      subtitle: `${profile?.name || ''} — ${profile?.branch || ''}, ${profile?.year || ''} Year, CGPA: ${profile?.gpa || ''}`,
    },
    { title: 'Target companies identified', subtitle: 'TCS Digital, Zoho, Infosys Systems' },
    { title: 'Role requirements loaded', subtitle: 'Software Engineer — Full Stack Track' },
    { title: 'Skill gap analysis complete', subtitle: 'Focus areas: DSA, DBMS, Aptitude' },
    { title: 'Generating AI roadmap', subtitle: '' },
  ];

  const container = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.4 } },
  };

  const cardVariant: Variants = {
    hidden: { x: -50, opacity: 0 },
    visible: { x: 0, opacity: 1, transition: { type: 'spring' as const, stiffness: 200 } },
  };

  return (
    <section className="flex flex-col items-center justify-center min-h-screen bg-[#0A0A0F] relative overflow-hidden p-4">
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-purple-500/20 rounded-full animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-24 h-24 bg-teal-500/20 rounded-full animate-pulse delay-2000" />
        <div className="absolute top-1/2 left-1/2 w-40 h-40 bg-coral-500/20 rounded-full animate-pulse delay-4000" />
      </div>

      <motion.div variants={container} initial="hidden" animate="visible" className="w-full max-w-xl space-y-4">
        <motion.h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary text-center">
          🤖 AI is analyzing your profile...
        </motion.h2>
        {cards.map((c, i) => (
          <motion.div key={i} variants={cardVariant} className="glassmorphism p-4 rounded-xl flex items-start space-x-3">
            <div className="flex-shrink-0 mt-1">
              {i < 4 ? (
                <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414L9 14.414l-3.707-3.707a1 1 0 00-1.414 1.414l4.414 4.414a1 1 0 001.414 0l8.414-8.414a1 1 0 00-1.414-1.414z" clipRule="evenodd"/></svg>
              ) : (
                <svg className="w-5 h-5 text-purple-400 animate-pulse" fill="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="none" /></svg>
              )}
            </div>
            <div>
              <p className="font-semibold text-white">{c.title}</p>
              {c.subtitle && <p className="text-sm text-muted">{c.subtitle}</p>}
            </div>
          </motion.div>
        ))}
      </motion.div>

      <div className="absolute bottom-8 w-3/4">
        <StageProgress duration={4000} />
      </div>
    </section>
  );
}

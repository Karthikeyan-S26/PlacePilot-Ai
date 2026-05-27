'use client';

import { Map, Brain, Shield, Flame, Mic, BarChart3 } from 'lucide-react';
import { motion } from 'framer-motion';

const FEATURES = [
  {
    icon: Map,
    iconColor: 'text-primary',
    bgColor: 'bg-primary/10 border-primary/20',
    hoverBorder: 'hover:border-primary/40 hover:shadow-primary/5',
    title: 'AI Roadmap Generator',
    description: "Select your target company and role. Our AI instantly generates a structured, topic-by-topic preparation roadmap tailored exactly for that company's hiring pattern.",
    tag: 'Powered by Gemini 1.5 Pro',
  },
  {
    icon: Brain,
    iconColor: 'text-secondary',
    bgColor: 'bg-secondary/10 border-secondary/20',
    hoverBorder: 'hover:border-secondary/40 hover:shadow-secondary/5',
    title: 'Adaptive Assessments',
    description: 'Daily assessments adapt to your level. Master a topic before unlocking the next. No superficial learning — only verified mastery counts.',
    tag: 'Dynamic Sizing',
  },
  {
    icon: Shield,
    iconColor: 'text-accent',
    bgColor: 'bg-accent/10 border-accent/20',
    hoverBorder: 'hover:border-accent/40 hover:shadow-accent/5',
    title: 'AI Proctoring & Integrity',
    description: 'Camera monitoring, tab-switch detection, multi-face detection, and copy-paste blocking safeguard results credibility for recruiters.',
    tag: 'TensorFlow.js Edge AI',
  },
  {
    icon: Flame,
    iconColor: 'text-orange-400',
    bgColor: 'bg-orange-500/10 border-orange-500/20',
    hoverBorder: 'hover:border-orange-500/40 hover:shadow-orange-500/5',
    title: 'Consistency Streak Engine',
    description: 'Daily learning streaks keep you engaged. Leverage a streak freeze protection card on demanding days to safeguard your consistency score.',
    tag: 'Gamified Mechanics',
  },
  {
    icon: Mic,
    iconColor: 'text-blue-400',
    bgColor: 'bg-blue-500/10 border-blue-500/20',
    hoverBorder: 'hover:border-blue-500/40 hover:shadow-blue-500/5',
    title: 'AI Communication Lab',
    description: 'Speak your answers. The AI analyzer evaluates your fluency, filler words, grammar, and pacing, delivering real-time actionable feedback.',
    tag: 'Speech-to-Text Analytics',
  },
  {
    icon: BarChart3,
    iconColor: 'text-green-400',
    bgColor: 'bg-green-500/10 border-green-500/20',
    hoverBorder: 'hover:border-green-500/40 hover:shadow-green-500/5',
    title: 'Placement Readiness Analytics',
    description: 'Track a combined readiness index, weak area category heatmaps, and target selection probability predictions updated live.',
    tag: 'Neon SQL Analytics',
  },
];

export default function Features() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut' as any,
      },
    },
  };

  return (
    <section id="features" className="py-24 bg-background relative z-10">
      {/* Decorative Orbs */}
      <div className="absolute top-[20%] right-[-10%] w-[25rem] h-[25rem] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] w-[25rem] h-[25rem] bg-secondary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glassmorphism text-xs font-semibold text-primary border-primary/20 mb-4 uppercase tracking-wider">
            Features Core
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6">
            Everything you need to <span className="gradient-text-primary">get placed.</span>
          </h2>
          <p className="text-base sm:text-lg text-muted">
            One platform. Complete preparation. Zero guesswork. We bundle the world&apos;s most advanced placement algorithms into a unified student cockpit.
          </p>
        </div>

        {/* Feature Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {FEATURES.map((feat, index) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className={`glassmorphism glassmorphism-card-hover p-6 rounded-2xl flex flex-col items-start text-left relative overflow-hidden group border-white/5 shadow-lg ${feat.hoverBorder}`}
              >
                {/* Icon box */}
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center border mb-6 ${feat.bgColor}`}>
                  <Icon className={`w-6 h-6 ${feat.iconColor}`} />
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-white mb-3 group-hover:text-white transition-colors duration-150">
                  {feat.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed mb-6 flex-grow">
                  {feat.description}
                </p>

                {/* Bottom Tag */}
                <div className="text-[10px] font-bold tracking-wider uppercase text-white/40 bg-white/5 border border-white/10 px-2.5 py-1 rounded-md">
                  {feat.tag}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

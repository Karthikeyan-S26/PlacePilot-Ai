'use client';

import { Target, Map, BookOpen, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

const STEPS = [
  {
    icon: Target,
    number: '01',
    title: 'Choose Your Target',
    description: 'Select your dream company and role (e.g. TCS SDE or Zoho Developer) and indicate your current capability levels.',
  },
  {
    icon: Map,
    number: '02',
    title: 'Get Your AI Roadmap',
    description: 'Our proprietary Gemini AI Engine generates a personalized, highly structured learning roadmap tailored for you in seconds.',
  },
  {
    icon: BookOpen,
    number: '03',
    title: 'Learn & Get Assessed',
    description: 'Work through curriculum nodes step-by-step. Clear daily dynamic assessments to prove mastery and unlock advanced levels.',
  },
  {
    icon: TrendingUp,
    number: '04',
    title: 'Track & Get Placed',
    description: 'Monitor your cumulative readiness index and company predictive margins daily. Walk into placement drives with confidence.',
  },
];

export default function HowItWorks() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const stepVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut' as any,
      },
    },
  };

  return (
    <section id="how-it-works" className="py-24 bg-background relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glassmorphism text-xs font-semibold text-secondary border-secondary/20 mb-4 uppercase tracking-wider">
            Flow Blueprint
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6">
            From zero to offer letter in <span className="gradient-text-primary">4 steps.</span>
          </h2>
          <p className="text-sm sm:text-base text-muted">
            We simplify the preparation journey. Follow this automated loop to ensure maximum eligibility for campus recruitment drives.
          </p>
        </div>

        {/* Steps Container */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Connecting gradient line (Desktop only) */}
          <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-primary via-primary/50 to-secondary pointer-events-none z-0" />

          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={idx}
                variants={stepVariants}
                className="flex flex-col items-center text-center relative z-10 group"
              >
                {/* Step badge & Icon wrapper */}
                <div className="relative mb-6">
                  {/* Step number */}
                  <span className="absolute -top-3.5 -right-3.5 w-6 h-6 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-display font-bold text-[10px] flex items-center justify-center border border-background shadow-lg">
                    {step.number}
                  </span>
                  
                  {/* Glassmorphic icon card */}
                  <div className="w-20 h-20 rounded-2xl glassmorphism flex items-center justify-center border-white/10 group-hover:border-primary/40 group-hover:shadow-lg group-hover:shadow-primary/5 transition-all duration-300">
                    <Icon className="w-8 h-8 text-white/90 group-hover:text-secondary group-hover:scale-110 transition-all duration-300" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-white mb-3 tracking-wide">
                  {step.title}
                </h3>
                <p className="text-xs text-muted leading-relaxed max-w-[240px]">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

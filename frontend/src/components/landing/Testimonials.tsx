'use client';

import { Star } from 'lucide-react';
import { motion } from 'framer-motion';

const TESTIMONIALS = [
  {
    rating: 5,
    quote: '"PlacePilot\'s roadmap was exactly what Zoho tests. I cleared all 3 interview rounds on my first attempt. The streak system and daily dashboard kept me motivated and consistent for 45 days straight."',
    avatarInitials: 'PS',
    avatarBg: 'from-pink-500 to-rose-500',
    name: 'Priya Sharma',
    college: 'SRM Institute of Technology',
    company: 'Zoho',
    role: 'System Engineer',
  },
  {
    rating: 5,
    quote: '"I failed 6 placement drives before finding PlacePilot. The AI proctored assessments felt exactly like the real recruiting rounds. My Placement Readiness Score went from 34 to 89 in just 6 weeks, predicting my TCS selection perfectly."',
    avatarInitials: 'AM',
    avatarBg: 'from-purple-500 to-indigo-500',
    name: 'Arjun Mehta',
    college: 'VIT Vellore',
    company: 'TCS Digital',
    role: 'SDE',
  },
  {
    rating: 5,
    quote: '"The communication analyzer was a game changer for me. I never realized I used filler words like \'umm\' so frequently during technical pitches. After 2 weeks of practice on the platform, I spoke with complete clarity and got placed."',
    avatarInitials: 'KR',
    avatarBg: 'from-emerald-500 to-teal-500',
    name: 'Kavitha Rajan',
    college: 'PSG College of Technology',
    company: 'Infosys',
    role: 'Systems Engineer',
  },
];

export default function Testimonials() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 35 },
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
    <section id="testimonials" className="py-24 bg-background relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glassmorphism text-xs font-semibold text-primary border-primary/20 mb-4 uppercase tracking-wider">
            Alumni Success
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6">
            Students who <span className="gradient-text-primary">made it.</span>
          </h2>
          <p className="text-sm sm:text-base text-muted">
            Read inspiring stories from student cohorts at Tier-2 and Tier-3 institutions who unlocked target job offers using our AI prep tracks.
          </p>
        </div>

        {/* Testimonials List */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {TESTIMONIALS.map((test, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="glassmorphism glassmorphism-card-hover p-8 rounded-2xl flex flex-col justify-between border-white/5 shadow-xl relative"
            >
              {/* Star Rating & Quote */}
              <div className="mb-8">
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: test.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                
                {/* Quote */}
                <p className="text-sm italic text-white/95 leading-relaxed">
                  {test.quote}
                </p>
              </div>

              {/* Student Bio Profile */}
              <div className="flex items-center gap-4 pt-6 border-t border-white/5">
                {/* Avatar */}
                <div className={`w-11 h-11 rounded-full bg-gradient-to-tr ${test.avatarBg} flex items-center justify-center font-bold text-xs text-white shadow-md`}>
                  {test.avatarInitials}
                </div>

                <div className="flex-grow">
                  <h4 className="text-sm font-bold text-white/90">
                    {test.name}
                  </h4>
                  <p className="text-[10px] text-muted mb-1">
                    {test.college}
                  </p>
                  
                  {/* Placement Badge */}
                  <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-secondary/10 border border-secondary/15 text-[9px] font-bold text-secondary">
                    Placed: {test.company} • {test.role}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

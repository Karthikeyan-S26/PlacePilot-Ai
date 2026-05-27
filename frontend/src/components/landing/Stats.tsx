'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const STATS = [
  { value: 40, suffix: 'M+', label: 'Students Targeted' },
  { value: 15000, suffix: '+', label: 'Engineering Colleges' },
  { value: 200, suffix: '+', label: 'Company Partners' },
  { value: 94, suffix: '%', label: 'Placed Success Rate' },
];

function CountUpItem({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 2000; // 2 seconds
    const end = value;
    
    // Choose step duration based on complexity
    const stepTime = Math.max(Math.floor(duration / end), 12);
    
    const timer = setInterval(() => {
      start += Math.ceil(end / (duration / stepTime));
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, value]);

  // Format large numbers with commas
  const formatNumber = (num: number) => {
    return num.toLocaleString('en-IN');
  };

  return (
    <div ref={ref} className="flex flex-col items-center justify-center text-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.5 }}
        className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight gradient-text-primary mb-3 select-none"
      >
        {formatNumber(count)}
        {suffix}
      </motion.div>
      <p className="text-xs sm:text-sm font-semibold tracking-wide text-white/80 uppercase">
        {label}
      </p>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="py-16 bg-background relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Statistics Card Wrapper */}
        <div className="relative rounded-3xl p-8 sm:p-12 overflow-hidden glassmorphism border border-white/10 shadow-2xl">
          {/* Inner ambient gradients */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
          <div className="absolute top-[-50%] left-[-20%] w-[25rem] h-[25rem] bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-[-50%] right-[-20%] w-[20rem] h-[20rem] bg-secondary/10 rounded-full blur-[90px] pointer-events-none" />

          {/* Grid list */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 divide-y sm:divide-y-0 lg:divide-x divide-white/5">
            {STATS.map((stat, index) => (
              <CountUpItem
                key={index}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

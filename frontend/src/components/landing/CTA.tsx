'use client';

import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CTA() {
  return (
    <section className="py-20 bg-background relative z-10 overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-[50%] left-[50%] -translate-x-[50%] -translate-y-[50%] w-[35rem] h-[30rem] bg-primary/10 rounded-full blur-[120px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Main CTA Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl p-8 sm:p-16 text-center glassmorphism border border-white/10 shadow-2xl overflow-hidden"
        >
          {/* Inner overlay gradients */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 pointer-events-none" />

          {/* Glowing dot grid mask */}
          <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] pointer-events-none" />

          {/* Content */}
          <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6 leading-tight">
              Your placement preparation <br />
              <span className="gradient-text-primary">starts today.</span>
            </h2>
            <p className="text-sm sm:text-base text-muted mb-10 max-w-lg leading-relaxed">
              Join thousands of engineering students from leading colleges building customized, high-converting career pathways with adaptive AI roadmap guidance.
            </p>

            {/* Button */}
            <a
              href="/register"
              className="group flex items-center gap-2 px-8 py-4 rounded-xl text-base font-semibold bg-gradient-to-r from-primary to-secondary hover:from-primary/95 hover:to-secondary/95 text-white shadow-xl shadow-primary/20 hover:shadow-primary/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 mb-4"
            >
              Get Started Free
              <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
            </a>

            {/* Bottom Disclaimer */}
            <p className="text-[11px] font-medium tracking-wide text-white/50 uppercase">
              No credit card required • Free tier forever for students
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

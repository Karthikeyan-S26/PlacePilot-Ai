// src/app/dashboard/roadmap/page.tsx
"use client";

import { useEffect } from 'react';
import { useAppStore } from '../../../lib/store';
import { useDashboard } from '../../../hooks/useDashboard';
import RoadmapHeader from '../../../components/dashboard/roadmap/RoadmapHeader';
import RoadmapTree from '../../../components/dashboard/roadmap/RoadmapTree';
import NodeDetailPanel from '../../../components/dashboard/roadmap/NodeDetailPanel';
import RoadmapStats from '../../../components/dashboard/roadmap/RoadmapStats';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, AlertCircle, Loader2 } from 'lucide-react';

export default function RoadmapPage() {
  const { isLoading, error } = useDashboard();
  const selectedNode = useAppStore((s) => s.selectedNode);
  const setSelectedNode = useAppStore((s) => s.setSelectedNode);
  const loadUserFromStorage = useAppStore((s) => s.loadUserFromStorage);

  // Auto load user details from local storage on mount if state is empty
  useEffect(() => {
    loadUserFromStorage();
  }, [loadUserFromStorage]);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] text-center gap-4">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
          className="text-primary"
        >
          <Loader2 className="w-10 h-10 animate-spin" />
        </motion.div>
        <p className="text-sm font-bold text-white/70 uppercase tracking-widest animate-pulse">
          Parsing preparation targets...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-center p-6 bg-red-500/5 border border-red-500/10 rounded-2xl max-w-md mx-auto mt-12">
        <AlertCircle className="w-12 h-12 text-rose-500 mb-3 animate-pulse" />
        <h3 className="text-lg font-bold text-white">Initialization Error</h3>
        <p className="text-sm text-white/60 mt-1">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="mt-4 px-4 py-2 bg-white/5 hover:bg-white/10 text-white text-xs font-semibold rounded-xl border border-white/10 transition-colors"
        >
          Retry Load
        </button>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#0A0A0F] text-white p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Top Header */}
      <RoadmapHeader />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start mt-6">
        {/* Left Side: 65% Roadmap Visualization + Stats */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-[#12121A]/60 border border-white/5 p-6 rounded-2xl shadow-xl backdrop-blur-xl">
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="w-4 h-4 text-primary" />
              <h2 className="text-lg font-bold text-white">Your Learning Journey</h2>
            </div>
            <RoadmapTree />
          </div>

          <RoadmapStats />
        </div>

        {/* Right Side: 35% Node Detail Panel (Desktop Sticky Panel) */}
        <div className="hidden lg:block lg:col-span-1 lg:sticky lg:top-24 h-[calc(100vh-140px)]">
          <NodeDetailPanel />
        </div>
      </div>

      {/* MOBILE SHEET/DRAWER OVERLAY (Slide-up modal) */}
      <AnimatePresence>
        {selectedNode && (
          <div className="fixed inset-0 z-40 lg:hidden flex items-end justify-center">
            {/* Click-away backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedNode(null)}
              className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            />

            {/* Slide up panel container */}
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="relative w-full max-h-[85vh] bg-[#12121A] border-t border-white/10 rounded-t-2xl shadow-2xl z-10 flex flex-col pt-3"
            >
              {/* Drag Handle Indicator */}
              <div className="w-12 h-1 bg-white/20 rounded-full mx-auto mb-4" />

              {/* Close Button */}
              <button
                onClick={() => setSelectedNode(null)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 text-white/50 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Panel Content Wrapper */}
              <div className="overflow-y-auto flex-1 px-4 pb-8">
                <NodeDetailPanel />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}

// src/components/dashboard/roadmap/RoadmapHeader.tsx
"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../../../lib/store';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import { X, Sparkles, Building2, Briefcase, ChevronRight, Loader2 } from 'lucide-react';
import { toast } from 'react-hot-toast';
import NotificationBell from '../NotificationBell';

interface Tab {
  label: string;
  value: string;
}

const tabs: Tab[] = [
  { label: 'All', value: 'ALL' },
  { label: 'DSA', value: 'DSA' },
  { label: 'DBMS', value: 'DBMS' },
  { label: 'OS', value: 'OS' },
  { label: 'Aptitude', value: 'APTITUDE' },
  { label: 'Verbal', value: 'VERBAL' },
  { label: 'Logical', value: 'LOGICAL' },
  { label: 'Communication', value: 'COMM' },
];

export default function RoadmapHeader() {
  const roadmap = useAppStore((s) => s.activeRoadmap);
  const user = useAppStore((s) => s.user);
  const activeCategory = useAppStore((s) => s.activeCategory);
  const setActiveCategory = useAppStore((s) => s.setActiveCategory);
  const generateRoadmap = useAppStore((s) => s.generateRoadmap);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [targetCompany, setTargetCompany] = useState(roadmap?.company || 'TCS Digital');
  const [targetRole, setTargetRole] = useState(roadmap?.role || 'Software Engineer');
  const [isGenerating, setIsGenerating] = useState(false);

  const completed = roadmap?.nodes?.filter((n) => n.progress?.[0]?.status === 'COMPLETED').length ?? 0;
  const total = roadmap?.nodes?.length ?? 0;
  const progress = total ? Math.round((completed / total) * 100) : 0;

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetCompany.trim() || !targetRole.trim()) {
      toast.error('Please enter both company and role.');
      return;
    }

    setIsGenerating(true);
    try {
      await generateRoadmap(targetCompany, targetRole);
      toast.success(`Successfully updated roadmap for ${targetCompany}!`);
      setIsModalOpen(false);
    } catch (err: any) {
      toast.error(err?.message || 'Failed to update target');
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <>
      <section className="bg-card/40 border border-white/10 backdrop-blur-xl rounded-2xl p-6 mb-6 shadow-xl relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          {/* Left panel - text details */}
          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-secondary flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> AI Prep Journey
            </span>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">
              Your Roadmap
            </h1>
            <p className="text-base text-white/80 font-medium">
              {roadmap?.company || 'TCS Digital'} — <span className="text-white/60">{roadmap?.role || 'Software Engineer'}</span>
            </p>
            <div className="flex items-center gap-3 mt-1">
              <span className="text-xs bg-white/5 border border-white/10 text-white/70 px-2.5 py-1 rounded-full font-semibold">
                {completed} of {total} topics completed
              </span>
            </div>
          </div>

          {/* Right panel - progress radial and target modifier */}
          <div className="flex items-center gap-6 self-start md:self-center">
            <div className="w-20 h-20 relative font-bold">
              <CircularProgressbar
                value={progress}
                text={`${progress}%`}
                styles={buildStyles({
                  textColor: '#FFFFFF',
                  pathColor: '#6C63FF', // Primary purple gradient start
                  trailColor: 'rgba(255, 255, 255, 0.05)',
                  textSize: '22px',
                  strokeLinecap: 'round',
                })}
              />
              <div className="absolute inset-0 rounded-full border border-primary/20 pointer-events-none scale-110" />
            </div>

            <button
              onClick={() => setIsModalOpen(true)}
              className="px-4 py-2 border border-white/10 hover:border-primary/50 bg-white/5 hover:bg-primary/10 text-white/90 hover:text-white rounded-xl text-xs font-semibold tracking-wide transition-all duration-300 flex items-center gap-1.5 shadow-md shadow-black/20 hover:scale-[1.02]"
            >
              <Briefcase className="w-3.5 h-3.5" />
              Change Target
            </button>
            <NotificationBell />
          </div>
        </div>

        {/* Categories Tabs row with horizontal scrolling */}
        <div className="mt-8 border-t border-white/10 pt-4">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-white/10">
            {tabs.map((tab) => {
              const isActive = activeCategory === tab.value;
              return (
                <button
                  key={tab.value}
                  onClick={() => setActiveCategory(tab.value)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 relative whitespace-nowrap flex-shrink-0 ${
                    isActive
                      ? 'text-white'
                      : 'text-white/60 hover:text-white/95 hover:bg-white/5'
                  }`}
                >
                  <span className="relative z-10">{tab.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeTabUnderline"
                      className="absolute inset-0 bg-primary/20 border border-primary/40 rounded-xl"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Target Change Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => !isGenerating && setIsModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-md bg-[#12121A] border border-white/10 p-6 rounded-2xl shadow-2xl z-10"
            >
              <button
                disabled={isGenerating}
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
                  <Sparkles className="w-4 h-4" />
                </div>
                <h2 className="text-xl font-bold text-white">Modify Target Career</h2>
              </div>

              <p className="text-sm text-white/60 mb-6 leading-relaxed">
                Updating your target will generate a highly specific AI-tailored readiness path based on the company's recruitment standards.
              </p>

              <form onSubmit={handleGenerate} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-white/70 uppercase tracking-wide mb-1.5">
                    Target Company
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-white/40">
                      <Building2 className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      disabled={isGenerating}
                      value={targetCompany}
                      onChange={(e) => setTargetCompany(e.target.value)}
                      placeholder="e.g. TCS Digital, Google, Amazon"
                      className="w-full bg-[#0A0A0F] border border-white/10 focus:border-primary/50 text-white pl-10 pr-4 py-2.5 rounded-xl text-sm outline-none transition-all duration-300"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-white/70 uppercase tracking-wide mb-1.5">
                    Target Role
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-white/40">
                      <Briefcase className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      disabled={isGenerating}
                      value={targetRole}
                      onChange={(e) => setTargetRole(e.target.value)}
                      placeholder="e.g. Software Engineer, React Developer"
                      className="w-full bg-[#0A0A0F] border border-white/10 focus:border-primary/50 text-white pl-10 pr-4 py-2.5 rounded-xl text-sm outline-none transition-all duration-300"
                      required
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isGenerating}
                    className="w-full py-3 bg-gradient-to-r from-primary to-secondary disabled:from-gray-700 disabled:to-gray-800 text-white font-semibold rounded-xl text-sm transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:shadow-primary/30"
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Generating Roadmap...
                      </>
                    ) : (
                      <>
                        Update & Generate Roadmap
                        <ChevronRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

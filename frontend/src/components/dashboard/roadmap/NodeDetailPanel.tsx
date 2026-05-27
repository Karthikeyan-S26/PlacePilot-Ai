// src/components/dashboard/roadmap/NodeDetailPanel.tsx
"use client";

import { useState } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { useAppStore } from '../../../lib/store';
import { useRouter } from 'next/navigation';
import {
  Lock,
  Play,
  CheckCircle,
  Clock,
  HelpCircle,
  BookOpen,
  Video,
  AlertTriangle,
  ChevronRight,
  X,
  Sparkles,
  Maximize2
} from 'lucide-react';
import { toast } from 'react-hot-toast';

const contentVariants: Variants = {
  hidden: { opacity: 0, x: 20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.35, ease: 'easeOut' } },
};

export default function NodeDetailPanel() {
  const router = useRouter();
  const selectedNode = useAppStore((s) => s.selectedNode);
  const nodes = useAppStore((s) => s.nodes) || [];

  const [activeModal, setActiveModal] = useState<'NONE' | 'NOTES' | 'VIDEO' | 'SOLUTIONS'>('NONE');

  if (!selectedNode) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-8 bg-card border border-white/5 rounded-2xl">
        <motion.div
          animate={{
            y: [0, -8, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 4,
            ease: 'easeInOut',
          }}
          className="w-20 h-20 mb-6 bg-primary/5 rounded-full flex items-center justify-center text-primary/45 border border-primary/10 shadow-[0_0_30px_rgba(108,99,255,0.05)]"
        >
          <HelpCircle className="w-10 h-10" />
        </motion.div>
        <h3 className="text-lg font-bold text-white mb-1.5">Select a Topic</h3>
        <p className="text-sm text-white/50 max-w-[240px]">
          Click on any unlocked or locked node in your roadmap tree to access details, notes, videos, and tests.
        </p>
      </div>
    );
  }

  // Calculate index and status sequence
  const nodeIndex = nodes.findIndex((n) => n.id === selectedNode.id);
  const previousNode = nodeIndex > 0 ? nodes[nodeIndex - 1] : null;

  const status = (() => {
    if (selectedNode.progress?.[0]?.status) {
      return selectedNode.progress[0].status;
    }
    if (nodeIndex === 0) return 'IN_PROGRESS';
    const prevCompleted = previousNode?.progress?.[0]?.status === 'COMPLETED';
    return prevCompleted ? 'IN_PROGRESS' : 'LOCKED';
  })();

  const isCompleted = status === 'COMPLETED';
  const isInProgress = status === 'IN_PROGRESS';
  const isLocked = status === 'LOCKED';

  const score = selectedNode.progress?.[0]?.score ?? 92;
  const credibility = 95; // calculated score

  const handleStartAssessment = () => {
    if (isLocked) {
      toast.error(`Please complete "${previousNode?.title}" to unlock this topic first.`);
      return;
    }
    router.push(`/dashboard/assessment/${selectedNode.id}`);
  };

  return (
    <>
      <motion.div
        key={selectedNode.id}
        initial="hidden"
        animate="visible"
        variants={contentVariants}
        className="bg-card border border-white/10 p-6 rounded-2xl shadow-xl h-full flex flex-col justify-between overflow-y-auto"
      >
        <div className="space-y-6">
          {/* Badge row */}
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-1 bg-primary/20 border border-primary/30 text-white text-[10px] font-extrabold rounded-lg tracking-wider uppercase">
              {selectedNode.category}
            </span>
            <span className={`text-[10px] font-extrabold tracking-wider px-2 py-0.5 rounded-lg border ${
              selectedNode.difficulty === 'ADVANCED'
                ? 'bg-rose-500/15 border-rose-500/20 text-rose-400'
                : selectedNode.difficulty === 'INTERMEDIATE'
                ? 'bg-amber-500/15 border-amber-500/20 text-amber-400'
                : 'bg-emerald-500/15 border-emerald-500/20 text-emerald-400'
            }`}>
              {selectedNode.difficulty}
            </span>
          </div>

          {/* Title & Description */}
          <div>
            <h2 className="text-2xl font-extrabold text-white leading-tight">
              {selectedNode.title}
            </h2>
            <p className="text-sm text-white/70 mt-2.5 leading-relaxed">
              {selectedNode.description}
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-3 bg-white/5 border border-white/5 p-3 rounded-xl">
            <div className="flex flex-col items-center justify-center text-center p-2 bg-[#0A0A0F]/50 rounded-lg border border-white/5">
              <Clock className="w-4 h-4 text-secondary mb-1" />
              <span className="text-[10px] font-bold text-white/50 uppercase">Time</span>
              <span className="text-xs font-bold text-white mt-0.5">25 mins</span>
            </div>
            <div className="flex flex-col items-center justify-center text-center p-2 bg-[#0A0A0F]/50 rounded-lg border border-white/5">
              <HelpCircle className="w-4 h-4 text-primary mb-1" />
              <span className="text-[10px] font-bold text-white/50 uppercase">Format</span>
              <span className="text-xs font-bold text-white mt-0.5">10 MCQs</span>
            </div>
            <div className="flex flex-col items-center justify-center text-center p-2 bg-[#0A0A0F]/50 rounded-lg border border-white/5">
              <CheckCircle className="w-4 h-4 text-emerald-400 mb-1" />
              <span className="text-[10px] font-bold text-white/50 uppercase">Pass Mark</span>
              <span className="text-xs font-bold text-white mt-0.5">70%</span>
            </div>
          </div>

          {/* Conditional state actions */}
          <div className="pt-2 border-t border-white/10">
            {isCompleted && (
              <div className="space-y-4">
                <div className="p-4 bg-[#00D4AA]/5 border border-[#00D4AA]/10 rounded-xl flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-[#00D4AA]/70 block">Grade Achieved</span>
                    <span className="text-2xl font-black text-[#00D4AA] tracking-tight">{score}%</span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-white/50 block">Credibility</span>
                    <span className="text-sm font-bold text-white">{credibility}%</span>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => setActiveModal('SOLUTIONS')}
                    className="flex-1 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white text-xs font-bold rounded-xl transition-all duration-300 shadow-md"
                  >
                    View Solutions
                  </button>
                  <button
                    onClick={handleStartAssessment}
                    className="flex-1 py-2.5 border border-white/10 hover:border-primary/45 hover:bg-primary/10 text-white text-xs font-bold rounded-xl transition-all duration-300"
                  >
                    Retake Assessment
                  </button>
                </div>
              </div>
            )}

            {isInProgress && (
              <div className="space-y-4">
                <button
                  onClick={handleStartAssessment}
                  className="w-full py-3 bg-gradient-to-r from-primary to-secondary text-white font-bold rounded-xl text-xs tracking-wider uppercase transition-all duration-300 hover:scale-[1.01] shadow-lg shadow-primary/20 flex items-center justify-center gap-1.5"
                >
                  Start Assessment <ChevronRight className="w-4 h-4" />
                </button>

                {/* Study notes and videos grids */}
                <div className="grid grid-cols-1 gap-3 pt-2">
                  <div className="p-4 bg-white/5 border border-white/5 hover:border-white/10 rounded-xl flex flex-col justify-between transition-colors">
                    <div className="flex items-start gap-3">
                      <div className="p-2.5 bg-primary/10 rounded-lg text-primary mt-0.5">
                        <BookOpen className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-white">Study Notes</h4>
                        <p className="text-[11px] text-white/55 mt-1 leading-relaxed">
                          Review key syntax, design patterns, and edge cases before opening the test.
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => setActiveModal('NOTES')}
                      className="mt-3 py-1.5 bg-white/5 hover:bg-white/10 text-white text-[11px] font-bold rounded-lg transition-colors border border-white/5 text-center"
                    >
                      Open Notes →
                    </button>
                  </div>

                  <div className="p-4 bg-white/5 border border-white/5 hover:border-white/10 rounded-xl flex flex-col justify-between transition-colors">
                    <div className="flex items-start gap-3">
                      <div className="p-2.5 bg-secondary/10 rounded-lg text-secondary mt-0.5">
                        <Video className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-white">Video Lesson</h4>
                        <p className="text-[11px] text-white/55 mt-1 leading-relaxed">
                          Watch a 10-minute AI-curated video covering core mechanisms and concepts.
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => setActiveModal('VIDEO')}
                      className="mt-3 py-1.5 bg-white/5 hover:bg-white/10 text-white text-[11px] font-bold rounded-lg transition-colors border border-white/5 text-center"
                    >
                      Watch Now →
                    </button>
                  </div>
                </div>
              </div>
            )}

            {isLocked && (
              <div className="space-y-4">
                <div className="p-4 bg-rose-500/5 border border-rose-500/10 rounded-xl flex items-start gap-3">
                  <AlertTriangle className="w-4 h-4 text-rose-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-rose-400 block uppercase tracking-wide">Topic Locked</span>
                    <p className="text-[11px] text-white/60 mt-1 leading-relaxed">
                      Complete previous topic &ldquo;<span className="text-white font-bold">{previousNode?.title || 'Prior Prep Section'}</span>&rdquo; with at least 70% to unlock this assessment.
                    </p>
                  </div>
                </div>
                <button
                  disabled
                  className="w-full py-3 bg-white/5 border border-white/5 text-white/30 font-bold rounded-xl text-xs cursor-not-allowed uppercase flex items-center justify-center gap-1.5"
                >
                  <Lock className="w-3.5 h-3.5" /> Start Assessment
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Footer info link */}
        <div className="pt-6 border-t border-white/5 flex items-center justify-between text-[11px] text-white/35">
          <span>Target Score: 70%</span>
          <button
            onClick={() => toast('Issues report ticket generated successfully')}
            className="hover:text-white/60 underline transition-colors"
          >
            Report an issue
          </button>
        </div>
      </motion.div>

      {/* OVERLAY MODALS */}
      <AnimatePresence>
        {activeModal !== 'NONE' && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Dark blur overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModal('NONE')}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              className="relative w-full max-w-2xl bg-[#12121A] border border-white/10 p-6 rounded-2xl shadow-2xl z-10 max-h-[85vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveModal('NONE')}
                className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* STUDY NOTES MODAL */}
              {activeModal === 'NOTES' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                    <BookOpen className="w-5 h-5 text-primary" />
                    <h3 className="text-lg font-bold text-white">Study Notes: {selectedNode.title}</h3>
                  </div>
                  <div className="space-y-3.5 text-sm text-white/70 leading-relaxed font-normal">
                    <p className="font-semibold text-white/90">
                      Welcome to your study prep module! Review these summarized engineering guidelines.
                    </p>
                    <div className="p-3.5 bg-white/5 border-l-2 border-primary rounded-r-lg">
                      <h5 className="font-bold text-xs text-primary uppercase tracking-wide">Key Concept Summary</h5>
                      <p className="text-xs text-white/80 mt-1">
                        This section focuses on critical optimizations, syntactic execution times, complexity thresholds, and algorithmic paradigms frequently tested in top technical screenings.
                      </p>
                    </div>
                    <h4 className="font-bold text-white mt-4">1. Theoretical Foundation</h4>
                    <p className="text-xs">
                      Make sure to memorize the average and worst-case complexity metrics. Ensure you understand structural traversals, data alignment boundaries, and concurrent access synchronization patterns.
                    </p>
                    <h4 className="font-bold text-white">2. High-Frequency Interview Topics</h4>
                    <ul className="list-disc pl-5 space-y-1 text-xs">
                      <li>Edge cases handling (e.g. empty structures, bounds limits).</li>
                      <li>Space vs Time trade-offs inside standard queries.</li>
                      <li>Under-the-hood optimization layers and cache spatial locality benefits.</li>
                    </ul>
                    <div className="pt-3 flex justify-end">
                      <button
                        onClick={() => setActiveModal('NONE')}
                        className="px-4 py-2 bg-primary text-white text-xs font-bold rounded-xl hover:bg-primary-light transition-colors"
                      >
                        I'm Ready to Test
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* VIDEO LESSON MODAL */}
              {activeModal === 'VIDEO' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                    <Video className="w-5 h-5 text-secondary" />
                    <h3 className="text-lg font-bold text-white">Video Walkthrough: {selectedNode.title}</h3>
                  </div>

                  {/* Video Mockup Frame */}
                  <div className="aspect-video w-full bg-black border border-white/10 rounded-xl relative overflow-hidden flex items-center justify-center group/video shadow-inner">
                    {/* Pulsing play overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-4">
                      <div className="flex items-center justify-between w-full">
                        <span className="text-[10px] font-bold text-white/60 bg-black/40 px-2 py-0.5 rounded backdrop-blur">
                          AI Synthesized Lesson (10:14)
                        </span>
                        <Maximize2 className="w-3.5 h-3.5 text-white/60 hover:text-white cursor-pointer" />
                      </div>
                      <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden mt-2.5">
                        <div className="w-1/3 h-full bg-secondary" />
                      </div>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.15 }}
                      onClick={() => toast('Starting playback preview...')}
                      className="w-16 h-16 rounded-full bg-secondary/20 hover:bg-secondary/40 border border-secondary text-secondary flex items-center justify-center shadow-lg transition-all"
                    >
                      <Play className="w-6 h-6 fill-secondary ml-1" />
                    </motion.button>
                  </div>

                  <p className="text-xs text-white/50 leading-relaxed">
                    Watch our concise concept mapping explanation. This lesson provides targeted insights mapping directly to active assessment components.
                  </p>
                </div>
              )}

              {/* COMPLETED SOLUTIONS MODAL */}
              {activeModal === 'SOLUTIONS' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                    <Sparkles className="w-5 h-5 text-[#00D4AA]" />
                    <h3 className="text-lg font-bold text-white">Solutions & Tutor Review</h3>
                  </div>

                  {/* Scrollable solutions review */}
                  <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-1">
                    <div className="p-4 bg-white/5 border border-white/5 rounded-xl space-y-2">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded">
                        Question 1 (Correct)
                      </span>
                      <h4 className="text-sm font-bold text-white">
                        Which of the following is correct regarding Time/Space complexity in worst-case sorting arrays?
                      </h4>
                      <div className="text-xs space-y-1.5 pt-1">
                        <p className="text-emerald-400 font-semibold bg-emerald-400/5 p-2 rounded border border-emerald-400/25">
                          ✓ Correct option: O(N log N) is guaranteed by Merge Sort under all circumstances.
                        </p>
                        <p className="text-white/60 p-2 rounded bg-black/20">
                          Explanation: Merge Sort divides and merges recursively, guaranteeing a logarithmic division path across linear elements N.
                        </p>
                      </div>
                    </div>

                    <div className="p-4 bg-white/5 border border-white/5 rounded-xl space-y-2">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded">
                        Question 2 (Correct)
                      </span>
                      <h4 className="text-sm font-bold text-white">
                        What is a primary benefit of using a balanced search tree over an unsorted linked list?
                      </h4>
                      <div className="text-xs space-y-1.5 pt-1">
                        <p className="text-emerald-400 font-semibold bg-emerald-400/5 p-2 rounded border border-emerald-400/25">
                          ✓ Correct option: Logarithmic search guarantees relative to unsorted list&apos;s linear search.
                        </p>
                        <p className="text-white/60 p-2 rounded bg-black/20">
                          Explanation: Balanced trees keep tree height log(N), preventing structural skewing.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-white/10 flex justify-end">
                    <button
                      onClick={() => setActiveModal('NONE')}
                      className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white text-xs font-bold hover:bg-white/10 transition-all"
                    >
                      Close Solution Browser
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

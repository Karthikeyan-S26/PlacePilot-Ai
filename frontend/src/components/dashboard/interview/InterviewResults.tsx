// src/components/dashboard/interview/InterviewResults.tsx
"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { Award, BookOpen, Clock, Calendar, CheckCircle2, AlertCircle, Sparkles, ChevronDown, ChevronUp, RefreshCw, Layers, ArrowRight } from "lucide-react";
import { InterviewResultsData, QAPair } from "../../../hooks/useInterview";
import { useRouter } from "next/navigation";

interface InterviewResultsProps {
  results: InterviewResultsData;
  onRetake: () => void;
  onReset: () => void;
}

export default function InterviewResults({ results, onRetake, onReset }: InterviewResultsProps) {
  const router = useRouter();
  const [animatedScore, setAnimatedScore] = useState(0);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0); // first open by default
  const [hintOpen, setHintOpen] = useState<{ [key: number]: boolean }>({});

  // Score Count-Up on mount (1.5 seconds)
  useEffect(() => {
    let start = 0;
    const duration = 1500;
    const increment = Math.ceil(results.overallScore / (duration / 16));
    const timer = setInterval(() => {
      start += increment;
      if (start >= results.overallScore) {
        setAnimatedScore(results.overallScore);
        clearInterval(timer);
      } else {
        setAnimatedScore(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [results.overallScore]);

  const getScoreBadgeClass = (score: number) => {
    if (score >= 85) return { text: "Outstanding 🏆", style: "text-amber-400 bg-amber-500/10 border-amber-500/20" };
    if (score >= 70) return { text: "Good Performance ✅", style: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" };
    if (score >= 50) return { text: "Needs Improvement 📈", style: "text-orange-400 bg-orange-500/10 border-orange-500/20" };
    return { text: "Keep Practicing 🎯", style: "text-red-400 bg-red-500/10 border-red-500/20" };
  };

  const badge = getScoreBadgeClass(results.overallScore);

  const toggleAccordion = (idx: number) => {
    setExpandedIndex(expandedIndex === idx ? null : idx);
  };

  const toggleHint = (idx: number, e: React.MouseEvent) => {
    e.stopPropagation(); // prevent accordion toggling
    setHintOpen((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut", staggerChildren: 0.1 } },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  };

  const categories = [
    { title: "Technical Knowledge", score: results.techScore, desc: "Understanding of core CS concepts, algorithms, and logical depth.", bg: "bg-blue-500/10 border-blue-500/15 text-blue-400" },
    { title: "Communication", score: results.commScore, desc: "Clarity of delivery, structural flow, vocabulary, and vocabulary pace.", bg: "bg-emerald-500/10 border-emerald-500/15 text-emerald-400" },
    { title: "Problem Solving", score: results.problemSolvingScore, desc: "Analytical approach, trade-off explanations, and edge cases safety.", bg: "bg-[#6C63FF]/10 border-[#6C63FF]/15 text-[#9d97ff]" },
    { title: "Cultural Fit / HR", score: results.culturalFitScore, desc: "Company values alignment, situation handling, and energy levels.", bg: "bg-amber-500/10 border-amber-500/15 text-amber-400" },
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6 w-full text-white select-none pb-12"
    >
      
      {/* 1. COMPLETED HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 pb-5 select-none">
        <div className="space-y-1">
          <h2 className="text-xl font-bold tracking-wide flex items-center gap-2">
            Interview Complete! 🎉
          </h2>
          <div className="flex flex-wrap items-center gap-3 text-xs text-white/50 font-semibold mt-1">
            <span className="flex items-center gap-1.5 px-2.5 py-1 bg-white/5 border border-white/5 rounded-lg">
              <Layers className="w-3.5 h-3.5 text-primary" /> {results.company} — {results.round}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-secondary" /> Duration: {results.durationText}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-orange-400" /> {new Date(results.analyzedAt).toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>

      {/* 2. OVERALL SCORE HERO CARD */}
      <motion.div
        variants={itemVariants}
        className="w-full bg-[#12121A]/60 border border-white/5 p-6 rounded-2xl shadow-xl backdrop-blur-xl relative overflow-hidden flex flex-col md:flex-row gap-6 items-center justify-between"
      >
        <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-tr from-primary/10 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="space-y-4 flex-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 bg-primary/20 border border-primary/35 text-white text-[10px] font-extrabold rounded-lg tracking-wider uppercase">
              AI Evaluation Report
            </span>
            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black border uppercase select-none ${badge.style}`}>
              {badge.text}
            </span>
          </div>

          <div className="space-y-1">
            <h3 className="text-lg font-bold text-white tracking-wide">Cumulative Performance</h3>
            <span className="text-xs text-white/50 font-semibold leading-relaxed block max-w-lg">
              {results.overallScore >= 70
                ? `Excellent capability shown! Your responses align well with hiring guidelines at ${results.company}. Address key missing points below to maximize selection ratios.`
                : `A respectable attempt. However, target companies like ${results.company} maintain higher criteria thresholds. Go through the improvement roadmap to solidy weak nodes.`}
            </span>
          </div>

          {/* Hire probability card pill */}
          <div className="px-3.5 py-2 bg-[#6C63FF]/15 border border-[#6C63FF]/25 w-fit rounded-xl text-xs font-black text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary animate-pulse" />
            <span>Hire Probability: <strong className="text-secondary">{results.hireProbability}%</strong></span>
          </div>
        </div>

        {/* Big circular score gauge */}
        <div className="w-40 h-40 rounded-full border-4 border-[#6C63FF]/30 flex flex-col items-center justify-center text-center relative flex-shrink-0 z-10 select-none">
          <span className="text-5xl font-black text-white bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
            {animatedScore}
          </span>
          <span className="text-[10px] text-white/40 font-bold uppercase tracking-wider mt-1">/ 100</span>
        </div>
      </motion.div>

      {/* 3. FOUR METRIC GRIDS */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {categories.map((cat, idx) => (
          <div
            key={idx}
            className="p-5 rounded-2xl border bg-[#12121A]/60 border-white/5 flex items-start gap-4 shadow-sm"
          >
            <div className={`p-2.5 rounded-xl border flex-shrink-0 ${cat.bg.split(" ")[0]} ${cat.bg.split(" ")[1]}`}>
              <BookOpen className="w-5 h-5" />
            </div>
            
            <div className="space-y-1.5 flex-1">
              <div className="flex justify-between items-center select-none">
                <h4 className="text-xs font-black uppercase text-white tracking-wider">{cat.title}</h4>
                <span className="text-xs font-black text-white bg-black/40 border border-white/5 px-2.5 py-0.5 rounded-lg">
                  {cat.score}/100
                </span>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed font-semibold">
                {cat.desc}
              </p>
            </div>
          </div>
        ))}
      </motion.div>

      {/* 4. ACCORDION Q&A TIMELINES */}
      <motion.div variants={itemVariants} className="bg-[#12121A]/60 border border-white/5 rounded-2xl shadow-xl backdrop-blur-xl overflow-hidden">
        <div className="p-6 border-b border-white/5 select-none">
          <h3 className="text-base font-bold text-white tracking-wide">
            Question-by-Question Breakdown
          </h3>
          <p className="text-xs text-white/50 font-semibold mt-1">
            Review detailed transcripts and specific evaluative scoring charts
          </p>
        </div>

        <div className="divide-y divide-white/5">
          {results.qaBreakdown.map((item, idx) => {
            const isOpen = expandedIndex === idx;
            const isSkipped = item.answer.includes("Skipped");
            return (
              <div key={idx} className="w-full">
                {/* Accordion header click trigger */}
                <button
                  type="button"
                  onClick={() => toggleAccordion(idx)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-white/[0.01] transition-colors cursor-pointer select-none"
                >
                  <div className="space-y-1.5 flex-1 pr-4">
                    <div className="flex gap-2 text-[8px] font-black uppercase">
                      <span className="px-2 py-0.5 rounded bg-primary/10 border border-primary/20 text-primary-light">
                        Question {idx + 1}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-white/5 border border-white/5 text-white/50">
                        {item.category}
                      </span>
                      {isSkipped && (
                        <span className="px-2 py-0.5 rounded bg-red-500/10 border border-red-500/20 text-red-400">
                          Skipped
                        </span>
                      )}
                    </div>
                    <h4 className="text-xs font-bold text-white leading-normal line-clamp-1">
                      "{item.question}"
                    </h4>
                  </div>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-white/40" /> : <ChevronDown className="w-4 h-4 text-white/40" />}
                </button>

                {/* Accordion Content Workspace */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden border-t border-white/5 bg-[#0A0A0F]/30"
                    >
                      <div className="p-6 space-y-6">
                        {/* A. User Answer */}
                        <div className="space-y-2">
                          <span className="text-[9px] font-black uppercase text-white/40 tracking-wider">Your Answer</span>
                          <div className="p-4 bg-[#0A0A0F]/60 border border-white/5 rounded-xl text-xs font-medium text-white/80 leading-relaxed select-text max-h-32 overflow-y-auto">
                            {item.answer}
                          </div>
                        </div>

                        {/* B. Scores row */}
                        {!isSkipped && (
                          <div className="grid grid-cols-3 gap-3 bg-[#12121A]/80 border border-white/5 p-3.5 rounded-xl text-center">
                            <div>
                              <span className="text-[8px] font-black uppercase text-white/40 tracking-wider block">Relevance</span>
                              <strong className="text-xs text-secondary mt-0.5 block">{item.evaluation.relevanceScore}%</strong>
                            </div>
                            <div className="border-x border-white/5">
                              <span className="text-[8px] font-black uppercase text-white/40 tracking-wider block">Clarity</span>
                              <strong className="text-xs text-primary-light mt-0.5 block">{item.evaluation.clarityScore}%</strong>
                            </div>
                            <div>
                              <span className="text-[8px] font-black uppercase text-white/40 tracking-wider block">Accuracy</span>
                              <strong className="text-xs text-orange-400 mt-0.5 block">{item.evaluation.accuracyScore}%</strong>
                            </div>
                          </div>
                        )}

                        {/* C. Bullet points */}
                        {!isSkipped && (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-semibold select-none leading-relaxed">
                            <div className="space-y-2">
                              <span className="text-[9px] font-black uppercase text-emerald-400 tracking-wider block">What You Did Well</span>
                              <ul className="space-y-1.5 text-white/80">
                                {item.evaluation.whatYouDidWell.map((well, i) => (
                                  <li key={i} className="flex gap-2">
                                    <span className="text-emerald-400 mt-0.5 flex-shrink-0">✓</span>
                                    <span>{well}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="space-y-2">
                              <span className="text-[9px] font-black uppercase text-orange-400 tracking-wider block">Areas to Improve</span>
                              <ul className="space-y-1.5 text-white/80">
                                {item.evaluation.whatToImprove.map((improve, i) => (
                                  <li key={i} className="flex gap-2">
                                    <span className="text-orange-400 mt-0.5 flex-shrink-0">•</span>
                                    <span>{improve}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        )}

                        {/* D. Collapsible Model Answer */}
                        <div className="border border-white/5 bg-white/[0.01] rounded-xl overflow-hidden">
                          <button
                            type="button"
                            onClick={(e) => toggleHint(idx, e)}
                            className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-white/[0.01] cursor-pointer"
                          >
                            <span className="text-[9px] font-black uppercase text-primary-light tracking-widest flex items-center gap-1.5">
                              <Sparkles className="w-3.5 h-3.5" /> Model Answer Blueprint
                            </span>
                            {hintOpen[idx] ? <ChevronUp className="w-4 h-4 text-white/40" /> : <ChevronDown className="w-4 h-4 text-white/40" />}
                          </button>

                          <AnimatePresence>
                            {hintOpen[idx] && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                className="px-4 pb-4 border-t border-white/5 pt-3 bg-[#0A0A0F]/20"
                              >
                                <p className="text-[11px] font-semibold text-white/60 leading-relaxed select-text">
                                  {item.evaluation.modelAnswerHint}
                                </p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>

                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* 5. RECOMMENDATIONS ROADMAP NODES */}
      <motion.div
        variants={itemVariants}
        className="bg-[#12121A]/60 border border-white/5 p-6 rounded-2xl shadow-xl backdrop-blur-xl relative overflow-hidden"
      >
        <div className="absolute top-[-50px] right-[-50px] w-48 h-48 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2">
            <span className="text-[10px] text-primary-light font-black uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-primary animate-pulse" /> AI Improvement Roadmap Suggestions
            </span>
            <h3 className="text-base font-bold text-white tracking-wide">Focus Areas For Future Prep</h3>
            <ul className="space-y-2 text-xs font-semibold leading-relaxed text-white/70 mt-3">
              {results.improvements.map((tip, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-primary mt-0.5 font-bold">{i + 1}.</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={() => router.push("/dashboard/roadmap")}
            className="py-3 px-6 bg-gradient-to-r from-primary to-secondary text-white text-xs font-black rounded-xl uppercase tracking-wider flex items-center gap-1.5 transition-all hover:scale-[1.01] shadow flex-shrink-0 cursor-pointer self-start md:self-center"
          >
            Start Preparing <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>

      {/* 6. SHARE / RESET ROW */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
        <button
          type="button"
          onClick={onRetake}
          className="py-3 border border-white/10 hover:bg-white/5 text-white text-xs font-black rounded-xl uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer select-none"
        >
          <RefreshCw className="w-4 h-4" /> Retake This Interview
        </button>

        <button
          type="button"
          onClick={onReset}
          className="py-3 border border-white/10 hover:bg-white/5 text-white text-xs font-black rounded-xl uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer select-none"
        >
          Try Different Company
        </button>

        <button
          type="button"
          onClick={onReset}
          className="py-3 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 text-white text-xs font-black rounded-xl uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow cursor-pointer select-none"
        >
          Back to Dashboard
        </button>
      </motion.div>

    </motion.div>
  );
}

// src/components/dashboard/communication/SpeechAnalysis.tsx
"use client";

import { useEffect, useState } from "react";
import { motion, Variants } from "framer-motion";
import {
  MessageSquare as MsgIcon,
  BookOpen as BookIcon,
  TrendingUp as TrendIcon,
  Clock as ClockIcon,
  Award,
  HelpCircle,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { CommSpeechResults } from "../../../hooks/useCommunication";

interface SpeechAnalysisProps {
  results: CommSpeechResults;
  onDone: () => void;
}

export default function SpeechAnalysis({ results, onDone }: SpeechAnalysisProps) {
  const [animatedScore, setAnimatedScore] = useState(0);

  // Animated count-up (1.5s)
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

  // Overall grade mappings
  const getGradeText = (score: number) => {
    if (score >= 85) return { label: "Excellent Communication 🏆", color: "text-[#00D4AA]" };
    if (score >= 70) return { label: "Good Communication ✅", color: "text-emerald-400" };
    if (score >= 50) return { label: "Moderate Fluency 📈", color: "text-orange-400" };
    return { label: "Practice Required 🎯", color: "text-[#FF6B6B]" };
  };

  const grade = getGradeText(results.overallScore);

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  const metrics = [
    {
      title: "Fluency Score",
      score: results.fluencyScore,
      icon: <MsgIcon className="w-5 h-5 text-blue-400" />,
      bg: "bg-blue-500/10 border-blue-500/15",
      desc: "Speech flowed naturally with minimal hesitations.",
      tip: "Avoid starting sentences with 'So' and 'Like'.",
    },
    {
      title: "Grammar Score",
      score: results.grammarScore,
      icon: <BookIcon className="w-5 h-5 text-emerald-400" />,
      bg: "bg-emerald-500/10 border-emerald-500/15",
      desc: "Excellent sentence structure and vocabulary choices.",
      tip: "Watch subject-verb agreements in complex compound loops.",
    },
    {
      title: "Confidence Score",
      score: results.confidenceScore,
      icon: <TrendIcon className="w-5 h-5 text-[#9d97ff]" />,
      bg: "bg-[#6C63FF]/15 border-[#6C63FF]/20",
      desc: "Moderate confidence and authoritative vocal keys detected.",
      tip: "Speak slightly louder and enforce key word emphasis.",
    },
    {
      title: "Pace Score",
      score: results.paceScore,
      icon: <ClockIcon className="w-5 h-5 text-orange-400" />,
      bg: "bg-orange-500/10 border-orange-500/15",
      desc: "Speaking too fast during core technical topics.",
      tip: `Aim for 130-150 words per minute. You spoke at ${results.wpm} WPM.`,
    },
  ];

  // Helper for filler words colors
  const getFillerPillClass = (count: number) => {
    if (count >= 10) return "bg-red-500/15 border-red-500/30 text-[#FF6B6B]";
    if (count >= 5) return "bg-orange-500/15 border-orange-500/30 text-orange-400";
    return "bg-amber-500/15 border-amber-500/20 text-amber-400";
  };

  // Highlighting specific phrases inside transcripts for high fidelity display
  const renderHighlightedTranscript = () => {
    let html = results.transcript;

    // Red underlines on fillers
    results.fillerWords.forEach((item) => {
      const regex = new RegExp(`\\b(${item.word})\\b`, "gi");
      html = html.replace(
        regex,
        `<span class="underline decoration-red-500 decoration-wavy font-bold text-red-400">$1</span>`
      );
    });

    // Green highlights on strong phrases
    results.strongPhrases.forEach((phrase) => {
      html = html.replace(
        phrase,
        `<span class="bg-emerald-500/15 border border-emerald-500/20 px-1.5 py-0.5 rounded text-emerald-400 font-bold">${phrase}</span>`
      );
    });

    // Orange highlights on weak phrases
    results.weakPhrases.forEach((phrase) => {
      html = html.replace(
        phrase,
        `<span class="bg-orange-500/15 border border-orange-500/20 px-1.5 py-0.5 rounded text-orange-400 font-bold">${phrase}</span>`
      );
    });

    // Wavy red highlights on grammar issues
    results.grammarErrors.forEach((phrase) => {
      html = html.replace(
        phrase,
        `<span class="underline decoration-red-500 decoration-2 font-bold text-red-400">${phrase}</span>`
      );
    });

    return <div dangerouslySetInnerHTML={{ __html: html }} />;
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      className="w-full space-y-6 text-white select-none"
    >
      
      {/* 1. HERO SPEECH SUMMARY CARD */}
      <div className="w-full bg-[#12121A]/60 border border-white/5 p-6 rounded-2xl shadow-xl backdrop-blur-xl relative overflow-hidden flex flex-col md:flex-row gap-6 items-center justify-between">
        <div className="absolute top-[-50px] left-[-50px] w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

        <div className="space-y-4 flex-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 bg-primary/20 border border-primary/35 text-white text-[10px] font-extrabold rounded-lg tracking-wider uppercase">
              Speech Analytics Result
            </span>
          </div>
          
          <div className="space-y-1">
            <h3 className="text-xl font-bold">Session Graded Score</h3>
            <span className={`text-sm font-black ${grade.color}`}>{grade.label}</span>
          </div>

          <p className="text-xs text-white/50 leading-relaxed font-semibold max-w-md">
            Excellent structural delivery. You successfully outlined core database and web concepts clearly. Focus on reducing pacing velocity to achieve maximum confidence markers.
          </p>
        </div>

        {/* Giant score badge circle */}
        <div className="w-40 h-40 rounded-full border-4 border-[#6C63FF]/30 flex flex-col items-center justify-center text-center relative flex-shrink-0 z-10">
          <span className="text-4xl font-black text-white">{animatedScore}</span>
          <span className="text-[10px] text-white/40 font-bold uppercase tracking-wider mt-1">/ 100</span>
        </div>
      </div>

      {/* 2. FOUR METRIC CARDS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {metrics.map((m, idx) => (
          <div
            key={idx}
            className={`p-5 rounded-2xl border flex items-start gap-4 shadow-sm bg-[#12121A]/60 ${m.bg}`}
          >
            <div className="p-2.5 rounded-xl bg-black/40 border border-white/5 flex-shrink-0">
              {m.icon}
            </div>
            
            <div className="space-y-1.5 flex-1">
              <div className="flex justify-between items-center">
                <h4 className="text-xs font-black text-white uppercase tracking-wider">{m.title}</h4>
                <span className="text-xs font-black text-white bg-black/40 px-2 py-0.5 rounded-lg">
                  {m.score}/100
                </span>
              </div>
              <p className="text-xs text-white/80 leading-normal font-semibold">
                {m.desc}
              </p>
              <div className="text-[10px] text-white/50 italic leading-normal border-t border-white/5 pt-1.5 mt-2">
                💡 **AI Tip**: {m.tip}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 3. FILLER WORDS ANALYSIS VISUALIZER */}
      <div className="bg-[#12121A]/60 border border-white/5 p-6 rounded-2xl shadow-xl backdrop-blur-xl relative overflow-hidden flex flex-col justify-between">
        <div className="space-y-4">
          <h3 className="text-xs font-black uppercase tracking-wider flex items-center gap-1.5 border-b border-white/5 pb-2 text-orange-400">
            <ClockIcon className="w-4 h-4" /> Filler Words Detected
          </h3>

          <div className="flex flex-wrap gap-2.5">
            {results.fillerWords.map((item, idx) => (
              <div
                key={idx}
                className={`px-3 py-1.5 rounded-xl border text-xs font-extrabold uppercase select-none ${getFillerPillClass(
                  item.count
                )}`}
              >
                "{item.word}" <span className="text-white/40 font-bold ml-1">×{item.count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Total & Benchmarks comparisons */}
        <div className="mt-6 p-4 bg-white/5 border border-white/5 rounded-xl space-y-4 text-xs font-semibold leading-relaxed">
          <div className="flex justify-between items-center text-xs">
            <span>Total: <strong className="text-[#FF6B6B]">{results.fillerWordsTotal} filler words</strong> in 90 seconds</span>
            <span className="text-white/40 font-bold uppercase">{results.fillerRate}</span>
          </div>

          {/* Progress bar gap indicators */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-[9px] font-extrabold uppercase text-white/40">
              <span>Benchmark target: &lt;5 fillers/min</span>
              <span>Your Rate: 28 fillers/min</span>
            </div>
            
            <div className="h-2 bg-white/5 rounded-full overflow-hidden w-full relative">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${results.fillerWpmGapPercent}%` }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="h-full rounded-full bg-red-400"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 4. TRANSCRIPT HIGHLIGHTS REVIEW SHEET */}
      <div className="bg-[#12121A]/60 border border-white/5 p-6 rounded-2xl shadow-xl backdrop-blur-xl relative overflow-hidden">
        <h3 className="text-xs font-black uppercase tracking-wider flex items-center gap-1.5 border-b border-white/5 pb-2 mb-4 text-[#00D4AA]">
          <MsgIcon className="w-4 h-4" /> Transcript Analysis
        </h3>

        {/* Scrollable highlights grid */}
        <div className="p-4 bg-[#0A0A0F]/80 border border-white/5 rounded-xl h-44 overflow-y-auto font-medium text-xs leading-loose text-white/80 select-text">
          {renderHighlightedTranscript()}
        </div>

        {/* Color key */}
        <div className="flex flex-wrap items-center gap-4 mt-3 text-[9px] font-black uppercase text-white/45">
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-[1px] border-t-2 border-dashed border-red-400" />
            <span>Filler Word</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="px-1 bg-emerald-500/15 border border-emerald-500/20 text-emerald-400 rounded">Strong Phrase</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="px-1 bg-orange-500/15 border border-orange-500/20 text-orange-400 rounded">Weak Phrase</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-[1px] border-t-2 border-red-500" />
            <span>Grammar Issue</span>
          </div>
        </div>
      </div>

      {/* 5. ORDERED IMPROVEMENT SUGGESTIONS CARDS */}
      <div className="bg-[#12121A]/60 border border-white/5 p-6 rounded-2xl shadow-xl backdrop-blur-xl relative overflow-hidden space-y-4">
        <h3 className="text-xs font-black uppercase tracking-wider flex items-center gap-1.5 border-b border-white/5 pb-2 text-primary">
          <Sparkles className="w-4 h-4 text-primary" /> Key Actionable Improvements
        </h3>

        <div className="space-y-3">
          {results.improvements.map((tip, idx) => (
            <div key={idx} className="p-4 bg-white/5 border border-white/5 rounded-xl flex items-start gap-4">
              <span className="w-6 h-6 rounded-lg bg-primary/15 border border-primary/20 text-primary font-black text-xs flex items-center justify-center flex-shrink-0 select-none">
                {idx + 1}
              </span>
              <p className="text-xs font-semibold text-white/80 leading-normal">
                {tip}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Button bottom */}
      <button
        type="button"
        onClick={onDone}
        className="w-full py-3.5 bg-gradient-to-r from-primary to-secondary text-white text-xs font-black rounded-xl uppercase tracking-wider transition-transform hover:scale-[1.01] shadow-lg cursor-pointer"
      >
        Complete Session & Back to Browser
      </button>

    </motion.div>
  );
}

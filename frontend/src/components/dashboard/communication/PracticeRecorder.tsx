// src/components/dashboard/communication/PracticeRecorder.tsx
"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, Square, RotateCcw, Sparkles, Volume2, ShieldAlert, ArrowLeft, ArrowRight, Play } from "lucide-react";
import { CommQuestion } from "../../../hooks/useCommunication";
import { useSpeechRecognition } from "../../../hooks/useSpeechRecognition";
import { toast } from "react-hot-toast";

interface PracticeRecorderProps {
  question: CommQuestion;
  onSubmitAnswer: (transcript: string, durationSec: number) => void;
  onCancel: () => void;
  isLoadingAnalysis: boolean;
}

type RecordingState = "IDLE" | "PREP" | "RECORDING" | "REVIEW";

export default function PracticeRecorder({
  question,
  onSubmitAnswer,
  onCancel,
  isLoadingAnalysis,
}: PracticeRecorderProps) {
  
  const [recordState, setRecordState] = useState<RecordingState>("IDLE");
  const [prepTimeLeft, setPrepTimeLeft] = useState(30);
  const [recordDuration, setRecordDuration] = useState(0);

  // Web Speech API hook
  const {
    isSupported,
    isListening,
    transcript,
    interimTranscript,
    startListening,
    stopListening,
    resetTranscript,
  } = useSpeechRecognition();

  // Timers references
  const prepTimerRef = useRef<NodeJS.Timeout | null>(null);
  const recordTimerRef = useRef<NodeJS.Timeout | null>(null);

  // 1. Manage Prep Countdown Timer
  useEffect(() => {
    if (recordState === "PREP") {
      prepTimerRef.current = setInterval(() => {
        setPrepTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(prepTimerRef.current!);
            handleStartRecord();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (prepTimerRef.current) clearInterval(prepTimerRef.current);
    };
  }, [recordState]);

  // 2. Manage Live Recording Timer
  useEffect(() => {
    if (recordState === "RECORDING") {
      setRecordDuration(0);
      recordTimerRef.current = setInterval(() => {
        setRecordDuration((prev) => prev + 1);
      }, 1000);
    } else {
      if (recordTimerRef.current) {
        clearInterval(recordTimerRef.current);
      }
    }
    return () => {
      if (recordTimerRef.current) clearInterval(recordTimerRef.current);
    };
  }, [recordState]);

  const handleStartPrep = () => {
    setPrepTimeLeft(30);
    setRecordState("PREP");
  };

  const handleStartRecord = () => {
    if (prepTimerRef.current) clearInterval(prepTimerRef.current);
    resetTranscript();
    setRecordState("RECORDING");
    startListening();
  };

  const handleStopRecord = () => {
    stopListening();
    setRecordState("REVIEW");
  };

  const handleRetake = () => {
    resetTranscript();
    setRecordState("IDLE");
    setRecordDuration(0);
    setPrepTimeLeft(30);
  };

  const formatDurationText = (sec: number): string => {
    const mins = Math.floor(sec / 60);
    const remainingSecs = sec % 60;
    return `${mins}:${remainingSecs < 10 ? "0" : ""}${remainingSecs}`;
  };

  const formatReviewDuration = (sec: number): string => {
    const mins = Math.floor(sec / 60);
    const remainingSecs = sec % 60;
    if (mins === 0) return `${remainingSecs} seconds`;
    return `${mins} min ${remainingSecs} sec`;
  };

  const wordCount = transcript.trim().split(/\s+/).filter(Boolean).length;

  return (
    <div className="w-full max-w-xl mx-auto space-y-6 text-white select-none relative">
      
      {/* Back button */}
      <button
        type="button"
        onClick={onCancel}
        className="absolute top-[-44px] left-0 flex items-center gap-1 text-[10px] font-black uppercase text-white/50 hover:text-white cursor-pointer select-none"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back
      </button>

      {/* 1. TOP QUESTION CARD */}
      <div className="bg-[#12121A]/60 border border-white/5 p-6 rounded-2xl shadow-xl backdrop-blur-xl relative overflow-hidden text-center space-y-4">
        <div className="flex gap-2 text-[9px] font-black uppercase justify-center select-none">
          <span className="px-2 py-0.5 rounded bg-primary/20 border border-primary/35 text-white">
            {question.category} Round
          </span>
          <span className="px-2 py-0.5 rounded bg-white/5 border border-white/5 text-white/50">
            {question.difficulty} Category
          </span>
        </div>

        <h2 className="text-xl font-black text-white leading-relaxed px-4">
          "{question.question}"
        </h2>

        <div className="text-[10px] text-white/40 font-extrabold uppercase tracking-wide">
          Ideal duration: 90 - 120 seconds
        </div>
      </div>

      {/* 2. RECORDING INTERACTIVE WORKFLOW DISPLAY */}
      <div className="bg-[#12121A]/60 border border-white/5 p-8 rounded-2xl shadow-xl backdrop-blur-xl relative overflow-hidden flex flex-col items-center justify-center min-h-[300px] text-center w-full">
        
        {!isSupported && recordState === "IDLE" && (
          <div className="absolute top-2 left-2 right-2 p-2 bg-amber-500/10 border border-amber-500/25 rounded-xl flex items-center gap-2 text-[10px] text-amber-400 font-extrabold uppercase text-left z-10 leading-normal select-none">
            <ShieldAlert className="w-4 h-4 flex-shrink-0 animate-pulse" /> Non-supported browser detected. Speech recognition will run in simulation mode.
          </div>
        )}

        <AnimatePresence mode="wait">
          
          {/* STATE 1: IDLE */}
          {recordState === "IDLE" && (
            <motion.div
              key="idle"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-6 flex flex-col items-center w-full"
            >
              <button
                type="button"
                onClick={handleStartRecord}
                className="w-28 h-28 rounded-full bg-primary/10 border-2 border-primary/20 hover:border-primary/50 text-primary hover:text-white flex items-center justify-center transition-all duration-300 shadow-[0_0_20px_rgba(108,99,255,0.15)] hover:shadow-[0_0_30px_rgba(108,99,255,0.3)] hover:scale-[1.02] cursor-pointer"
              >
                <Mic className="w-10 h-10" />
              </button>

              <div className="space-y-1">
                <p className="text-sm font-extrabold text-white">Click mic to start recording</p>
                <p className="text-xs text-white/50 font-bold">or choose prep timer options below</p>
              </div>

              {/* Prep option button */}
              <button
                type="button"
                onClick={handleStartPrep}
                className="px-4 py-2 border border-white/5 hover:border-white/10 hover:bg-white/5 text-white/80 hover:text-white text-xs font-black rounded-xl uppercase tracking-wider transition-colors cursor-pointer select-none"
              >
                Give me 30s to prepare
              </button>
            </motion.div>
          )}

          {/* STATE 2: PREP */}
          {recordState === "PREP" && (
            <motion.div
              key="prep"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-6 flex flex-col items-center w-full"
            >
              {/* Countdown circle display */}
              <div className="w-28 h-28 rounded-full border-4 border-dashed border-secondary flex items-center justify-center text-4xl font-black text-secondary select-none animate-pulse">
                {prepTimeLeft}s
              </div>

              <div className="space-y-1">
                <p className="text-sm font-extrabold text-white">Formulate your talking points...</p>
                <p className="text-xs text-white/50 font-bold">Preparation phase active</p>
              </div>

              {/* Skip prep triggers */}
              <button
                type="button"
                onClick={handleStartRecord}
                className="flex items-center gap-1 text-xs font-black uppercase text-secondary hover:underline cursor-pointer select-none"
              >
                Skip prep & start speaking <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          )}

          {/* STATE 3: RECORDING */}
          {recordState === "RECORDING" && (
            <motion.div
              key="recording"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-6 flex flex-col items-center w-full"
            >
              {/* Red pulsing icon */}
              <button
                type="button"
                onClick={handleStopRecord}
                className="w-28 h-28 rounded-full bg-red-500/10 border-2 border-red-500/50 text-red-500 flex items-center justify-center shadow-[0_0_20px_rgba(239,68,68,0.25)] animate-pulse cursor-pointer relative"
              >
                <div className="absolute inset-2 bg-red-500/25 rounded-full animate-ping pointer-events-none" />
                <Square className="w-8 h-8 fill-current" />
              </button>

              <div className="space-y-2">
                <div className="text-xs text-red-500 font-black uppercase tracking-wider animate-pulse flex items-center gap-1.5 justify-center">
                  <span className="w-2 h-2 rounded-full bg-red-500 block" /> Recording Active
                </div>
                <span className="text-3xl font-black text-white leading-none block select-none">
                  {formatDurationText(recordDuration)}
                </span>
              </div>

              {/* Waveform visualizer simulation */}
              <div className="flex gap-1 items-center justify-center h-8 my-1 select-none">
                {[1.6, 2.8, 1.2, 3.4, 2.0].map((h, i) => (
                  <motion.span
                    key={i}
                    animate={{ scaleY: [1, h, 1] }}
                    transition={{
                      repeat: Infinity,
                      duration: 0.8,
                      delay: i * 0.12,
                      ease: "easeInOut",
                    }}
                    className="w-1 bg-[#FF6B6B] rounded-full origin-center inline-block h-6"
                  />
                ))}
              </div>

              {/* Speech transcript live display block */}
              <div className="w-full max-w-sm p-4 bg-black/40 border border-white/5 rounded-xl h-24 overflow-y-auto text-left font-medium select-text space-y-1">
                {transcript && <span className="text-xs text-white leading-normal">{transcript}</span>}
                {interimTranscript && (
                  <span className="text-xs text-white/55 italic leading-normal">{interimTranscript}</span>
                )}
                {!transcript && !interimTranscript && (
                  <span className="text-xs text-white/20 italic font-semibold leading-normal block select-none text-center pt-5">
                    Start speaking... browser transcript will display here.
                  </span>
                )}
              </div>
            </motion.div>
          )}

          {/* STATE 4: REVIEW */}
          {recordState === "REVIEW" && (
            <motion.div
              key="review"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-6 flex flex-col items-center w-full"
            >
              <div className="w-16 h-16 rounded-full bg-[#00D4AA]/10 border border-[#00D4AA]/25 text-[#00D4AA] flex items-center justify-center">
                <Volume2 className="w-7 h-7" />
              </div>

              <div className="space-y-1 w-full text-center">
                <p className="text-sm font-extrabold text-white">Review your speech answer</p>
                <div className="flex gap-4 justify-center text-[10px] font-extrabold uppercase text-white/45 select-none mt-1">
                  <span>Duration: {formatReviewDuration(recordDuration)}</span>
                  <span>•</span>
                  <span>Word Count: {wordCount} Words</span>
                </div>
              </div>

              {/* Scrollable full transcript review */}
              <div className="w-full max-w-md p-4 bg-[#0A0A0F]/60 border border-white/5 rounded-xl h-28 overflow-y-auto text-left font-medium select-text text-white/80 text-xs leading-normal">
                {transcript || (
                  <span className="text-white/25 italic font-semibold select-none text-center block pt-8">
                    No transcript was extracted. Press retake to record again.
                  </span>
                )}
              </div>

              {/* Action buttons row */}
              <div className="flex gap-3 w-full max-w-md pt-2">
                <button
                  type="button"
                  onClick={handleRetake}
                  className="flex-1 py-2.5 border border-white/10 hover:bg-white/5 text-white text-xs font-black rounded-xl uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer select-none"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Record Again
                </button>
                
                <button
                  type="button"
                  disabled={wordCount === 0 || isLoadingAnalysis}
                  onClick={() => onSubmitAnswer(transcript, recordDuration)}
                  className="flex-1 py-2.5 bg-gradient-to-r from-primary to-secondary text-white text-xs font-black rounded-xl uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow hover:scale-[1.01] cursor-pointer disabled:opacity-40 disabled:scale-100 disabled:cursor-not-allowed"
                >
                  {isLoadingAnalysis ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-white" />
                      Grading Speech...
                    </>
                  ) : (
                    <>
                      Get AI Feedback <Sparkles className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

    </div>
  );
}

// Dummy loader to prevent compile errors
function Loader2({ className }: { className?: string }) {
  return (
    <svg className={`animate-spin ${className}`} fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
    </svg>
  );
}

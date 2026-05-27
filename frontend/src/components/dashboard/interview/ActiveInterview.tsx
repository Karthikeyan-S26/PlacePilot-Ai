// src/components/dashboard/interview/ActiveInterview.tsx
"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { Mic, Square, SquarePlay, ArrowRight, Loader2, Sparkles, User, Video, ShieldAlert, ArrowLeft } from "lucide-react";
import { RoundType, InterviewMode } from "../../../hooks/useInterview";
import { useSpeechRecognition } from "../../../hooks/useSpeechRecognition";
import { useAppStore, AppState } from "../../../lib/store";
import EvaluationFlash from "./EvaluationFlash";
import { toast } from "react-hot-toast";

interface ActiveInterviewProps {
  company: string;
  role: string;
  round: RoundType;
  mode: InterviewMode;
  currentQuestionIndex: number;
  currentQuestion: string;
  currentQuestionCategory: string;
  totalQuestionsCount: number;
  timeLeft: number;
  isLoadingAnswer: boolean;
  onSubmit: (ans: string) => Promise<boolean>;
  onSkip: () => Promise<boolean>;
  onEnd: () => void;
  qaBreakdownLength: number;
  lastQaPairEvaluation: any;
}

export default function ActiveInterview({
  company,
  role,
  round,
  mode,
  currentQuestionIndex,
  currentQuestion,
  currentQuestionCategory,
  totalQuestionsCount,
  timeLeft,
  isLoadingAnswer,
  onSubmit,
  onSkip,
  onEnd,
  qaBreakdownLength,
  lastQaPairEvaluation,
}: ActiveInterviewProps) {
  
  const user = useAppStore((s: AppState) => s.user);

  // States
  const [typedAnswer, setTypedAnswer] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [showFlash, setShowFlash] = useState(false);
  const [prevEvaluation, setPrevEvaluation] = useState<any>(null);

  // Speech Recognition hook
  const {
    isSupported,
    isListening,
    transcript,
    interimTranscript,
    startListening,
    stopListening,
    resetTranscript,
  } = useSpeechRecognition();

  // Watch for question changes to reset input fields
  useEffect(() => {
    setTypedAnswer("");
    resetTranscript();
    setIsRecording(false);
  }, [currentQuestionIndex]);

  // Handle mid-interview Evaluation Flash trigger
  useEffect(() => {
    if (qaBreakdownLength > 0 && lastQaPairEvaluation) {
      setPrevEvaluation(lastQaPairEvaluation);
      setShowFlash(true);
    }
  }, [qaBreakdownLength]);

  const handleMicToggle = () => {
    if (isRecording) {
      stopListening();
      setIsRecording(false);
    } else {
      resetTranscript();
      startListening();
      setIsRecording(true);
    }
  };

  const handleRetake = () => {
    resetTranscript();
    setIsRecording(false);
    toast.success("Voice recording cleared. Speak again!");
  };

  const handleAnswerSubmit = async () => {
    const finalAnswerText = mode === "VOICE" ? transcript : typedAnswer;
    if (!finalAnswerText || finalAnswerText.trim().length < 5) {
      toast.error("Answer is too short. Please provide a substantial response!");
      return;
    }

    if (isRecording) {
      stopListening();
      setIsRecording(false);
    }

    const wasCompleted = await onSubmit(finalAnswerText);
    if (!wasCompleted) {
      // EvaluationFlash will auto-close and proceed
      setTypedAnswer("");
      resetTranscript();
    }
  };

  const formatTimer = (sec: number): string => {
    const mins = Math.floor(sec / 60);
    const remainingSecs = sec % 60;
    return `${mins}:${remainingSecs < 10 ? "0" : ""}${remainingSecs}`;
  };

  // Pre-compiled contextual tips based on categories
  const getContextTip = (category: string) => {
    switch (category) {
      case "DSA":
        return "Think aloud: state your brute-force logic first, then focus on time/space optimizations.";
      case "DBMS":
        return "Detail schema relationships: discuss PK/FK constraints and indexing performance indexes.";
      case "CN":
        return "Map data packages flows: state connection handshakes, stateless endpoints, or caching keys.";
      case "OOP":
        return "Enforce robust abstractions: give real-world implementations of Polymorphism or Encapsulation.";
      default:
        return "Structure your behavioral answer using the STAR method: Situation, Task, Action, Result.";
    }
  };

  const progressPercent = Math.round(((currentQuestionIndex + 1) / totalQuestionsCount) * 100);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.35, ease: "easeOut" } },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="fixed inset-0 z-40 bg-[#0A0A0F] text-white flex flex-col justify-between overflow-y-auto select-none"
    >
      <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[40rem] h-[40rem] bg-secondary/5 rounded-full blur-[120px] pointer-events-none" />

      {/* 1. IMMERSIVE TOP BAR */}
      <div className="w-full bg-[#12121A]/85 border-b border-white/5 px-6 py-4 flex items-center justify-between backdrop-blur-xl z-20 sticky top-0">
        {/* Left labels */}
        <div className="flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
          <span className="text-xs font-black uppercase tracking-widest text-white/80">
            {company} — <strong className="text-primary">{round}</strong>
          </span>
        </div>

        {/* Center Progress */}
        <div className="flex flex-col items-center gap-1.5 w-1/3 max-w-xs">
          <div className="flex justify-between items-center text-[10px] font-black uppercase text-white/40 tracking-wider w-full">
            <span>Question {currentQuestionIndex + 1} of {totalQuestionsCount}</span>
            <span>{progressPercent}% Complete</span>
          </div>
          <div className="h-1.5 bg-white/5 w-full rounded-full overflow-hidden">
            <motion.div
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.4 }}
              className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
            />
          </div>
        </div>

        {/* Right clock + exit */}
        <div className="flex items-center gap-4">
          <span
            className={`text-sm font-black px-3 py-1.5 bg-black/40 border border-white/5 rounded-xl flex items-center gap-1.5 select-none ${
              timeLeft < 300 ? "text-[#FF6B6B] border-red-500/30 animate-pulse" : "text-secondary"
            }`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${timeLeft < 300 ? "bg-red-500" : "bg-secondary"} animate-ping`} />
            {formatTimer(timeLeft)} remaining
          </span>

          <button
            type="button"
            onClick={onEnd}
            className="text-[10px] font-black uppercase text-white/50 hover:text-[#FF6B6B] border border-white/5 hover:border-red-500/20 bg-white/5 px-3 py-1.5 rounded-xl transition-all cursor-pointer"
          >
            End Interview
          </button>
        </div>
      </div>

      {/* 2. MAIN SPLIT: INTERVIEWER (TOP) & ANSWER (BOTTOM) */}
      <div className="flex-1 w-full max-w-4xl mx-auto px-4 py-8 flex flex-col gap-6 items-center justify-center z-10">
        
        {/* INTERVIEWER PANEL (40%) */}
        <div className="w-full bg-[#12121A]/60 border border-white/5 p-6 rounded-2xl flex flex-col md:flex-row items-center gap-6 relative overflow-hidden backdrop-blur-xl">
          {/* Avatar frame */}
          <div className="relative flex-shrink-0 select-none">
            <div className="w-20 h-20 rounded-full border-2 border-primary/30 flex items-center justify-center relative overflow-hidden bg-primary/10">
              {isListening ? (
                <motion.div
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                  className="absolute inset-1 rounded-full bg-primary/20"
                />
              ) : (
                <div className="absolute inset-1 rounded-full bg-black/20" />
              )}
              <User className="w-10 h-10 text-primary-light" />
            </div>
            <span className="absolute bottom-[-4px] left-1/2 -translate-x-1/2 bg-primary px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-wider">
              AI Bot
            </span>
          </div>

          {/* Question details */}
          <div className="space-y-3 flex-1 text-center md:text-left">
            <div className="flex gap-2 text-[9px] font-black uppercase justify-center md:justify-start">
              <span className="px-2 py-0.5 rounded border border-primary/20 bg-[#6C63FF]/10 text-primary-light">
                Question {currentQuestionIndex + 1}
              </span>
              <span className="px-2 py-0.5 rounded border border-white/5 bg-white/5 text-white/50">
                {currentQuestionCategory}
              </span>
            </div>

            <h3 className="text-lg font-bold text-white leading-relaxed">
              "{currentQuestion}"
            </h3>

            <p className="text-[10px] text-white/40 leading-normal font-semibold italic flex items-center gap-1 justify-center md:justify-start">
              💡 <strong>AI Tip</strong>: {getContextTip(currentQuestionCategory)}
            </p>
          </div>
        </div>

        {/* ANSWER PANEL (60%) */}
        <div className="w-full bg-[#12121A]/60 border border-white/5 p-6 rounded-2xl relative overflow-hidden flex flex-col justify-between min-h-[300px] backdrop-blur-xl">
          
          {/* A. TEXT INPUT MODE */}
          {mode === "TEXT" && (
            <div className="space-y-4 flex flex-col justify-between flex-1">
              <div className="relative w-full flex-1">
                <textarea
                  value={typedAnswer}
                  onChange={(e) => setTypedAnswer(e.target.value)}
                  placeholder="Type your answer here... Explain your points structured and clearly. Take your time, think before you write."
                  className="w-full h-44 bg-[#0A0A0F]/60 border border-white/5 focus:border-primary px-4 py-4 rounded-xl text-xs font-semibold text-white/80 focus:text-white focus:outline-none transition-all placeholder:text-white/20 select-text leading-relaxed resize-none"
                />
                <span className="absolute bottom-3 right-3 text-[9px] font-bold text-white/30 uppercase">
                  {typedAnswer.length} Characters
                </span>
              </div>

              {/* Action triggers */}
              <div className="flex gap-3 pt-2 justify-between items-center select-none">
                <button
                  type="button"
                  onClick={onSkip}
                  className="text-[10px] font-black uppercase text-white/40 hover:text-white hover:bg-white/5 border border-white/5 hover:border-white/10 px-4 py-2.5 rounded-xl transition-all cursor-pointer"
                >
                  Skip Question
                </button>
                
                <button
                  type="button"
                  disabled={isLoadingAnswer || typedAnswer.trim().length < 5}
                  onClick={handleAnswerSubmit}
                  className="py-2.5 px-6 bg-gradient-to-r from-primary to-secondary text-white text-xs font-black rounded-xl uppercase tracking-wider flex items-center gap-1.5 transition-all hover:scale-[1.01] shadow disabled:opacity-40 disabled:scale-100 disabled:cursor-not-allowed cursor-pointer"
                >
                  {isLoadingAnswer ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" /> Evaluating...
                    </>
                  ) : (
                    <>
                      Submit Answer <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* B. VOICE CAPTURE MODE */}
          {mode === "VOICE" && (
            <div className="flex flex-col items-center justify-between flex-1 space-y-6">
              
              {!isSupported && (
                <div className="w-full p-2 bg-amber-500/10 border border-amber-500/25 rounded-xl flex items-center gap-2 text-[9px] text-amber-400 font-extrabold uppercase text-left leading-normal">
                  <ShieldAlert className="w-4 h-4 flex-shrink-0 animate-pulse" /> HEADLESS ENVIRONMENT DETECTED. VOICE RECORDING RUNNING IN BACKGROUND SIMULATION STREAM.
                </div>
              )}

              {/* Central Mic control */}
              <div className="flex flex-col items-center gap-3 select-none">
                <button
                  type="button"
                  disabled={isLoadingAnswer}
                  onClick={handleMicToggle}
                  className={`w-28 h-28 rounded-full flex items-center justify-center transition-all duration-300 relative cursor-pointer border-2 ${
                    isListening
                      ? "bg-red-500/10 border-red-500/50 text-red-500 shadow-[0_0_20px_rgba(239,68,68,0.2)] animate-pulse"
                      : "bg-[#0A0A0F]/60 border-white/5 hover:border-white/20 text-white/50 hover:text-white"
                  }`}
                >
                  {isListening && (
                    <div className="absolute inset-2 bg-red-500/25 rounded-full animate-ping pointer-events-none" />
                  )}
                  {isLoadingAnswer ? (
                    <Loader2 className="w-10 h-10 animate-spin text-primary" />
                  ) : isListening ? (
                    <Square className="w-8 h-8 fill-current" />
                  ) : (
                    <Mic className="w-10 h-10" />
                  )}
                </button>
                <span className="text-[10px] font-black uppercase tracking-wider text-white/40 block mt-1">
                  {isListening ? "Listening... click to pause" : "Click mic to speak answer"}
                </span>
              </div>

              {/* Waveform graphic simulator */}
              {isListening && (
                <div className="flex gap-1 items-center justify-center h-6 select-none pointer-events-none">
                  {[1.4, 2.5, 1.1, 3.0, 1.8].map((h, idx) => (
                    <motion.span
                      key={idx}
                      animate={{ scaleY: [1, h, 1] }}
                      transition={{
                        repeat: Infinity,
                        duration: 0.85,
                        delay: idx * 0.1,
                      }}
                      className="w-1 bg-[#00D4AA] rounded-full inline-block origin-center h-4"
                    />
                  ))}
                </div>
              )}

              {/* Real-time Web Speech transcription log */}
              <div className="w-full max-w-lg p-4 bg-black/40 border border-white/5 rounded-xl h-24 overflow-y-auto text-left font-medium select-text space-y-1">
                {transcript && <span className="text-xs text-white leading-normal">{transcript}</span>}
                {interimTranscript && (
                  <span className="text-xs text-white/55 italic leading-normal">{interimTranscript}</span>
                )}
                {!transcript && !interimTranscript && (
                  <span className="text-xs text-white/25 italic font-semibold select-none text-center block pt-6">
                    Speak clearly... transcript will live stream here.
                  </span>
                )}
              </div>

              {/* Bottom control row */}
              <div className="flex gap-3 w-full max-w-lg pt-2 select-none">
                <button
                  type="button"
                  disabled={!transcript && !isListening}
                  onClick={handleRetake}
                  className="flex-1 py-2.5 border border-white/10 hover:bg-white/5 text-white text-[10px] font-black uppercase tracking-wider rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Re-record
                </button>
                <button
                  type="button"
                  disabled={isLoadingAnswer || transcript.trim().length < 5}
                  onClick={handleAnswerSubmit}
                  className="flex-1 py-2.5 bg-gradient-to-r from-primary to-secondary text-white text-xs font-black rounded-xl uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all hover:scale-[1.01] shadow disabled:opacity-40 disabled:scale-100 disabled:cursor-not-allowed cursor-pointer"
                >
                  {isLoadingAnswer ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" /> Evaluating...
                    </>
                  ) : (
                    <>
                      Submit Answer <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>

              {/* Simulated camera feed badge in Voice Mode (60px) */}
              <div className="absolute bottom-4 right-4 w-16 h-20 rounded-xl border border-white/10 bg-black/60 shadow-2xl overflow-hidden flex items-center justify-center group select-none pointer-events-none">
                <div className="absolute top-1.5 right-1.5 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 absolute" />
                </div>
                <div className="text-center space-y-0.5">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-secondary text-white font-black text-[9px] flex items-center justify-center mx-auto shadow border border-white/15">
                    {user?.profile?.name ? user.profile.name.split(" ").map((n: string) => n[0]).join("").toUpperCase() : "ME"}
                  </div>
                  <span className="text-[5px] text-white/50 font-black uppercase tracking-widest block">CAM ON</span>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* 3. DYNAMIC INTERIM SCORING OVERLAY FLASH */}
      <AnimatePresence>
        {showFlash && prevEvaluation && (
          <EvaluationFlash
            relevanceScore={prevEvaluation.relevanceScore}
            clarityScore={prevEvaluation.clarityScore}
            accuracyScore={prevEvaluation.accuracyScore}
            onComplete={() => {
              setShowFlash(false);
              setPrevEvaluation(null);
            }}
          />
        )}
      </AnimatePresence>

      {/* Empty buffer for visual centering */}
      <div className="h-6" />
    </motion.div>
  );
}

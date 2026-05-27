// src/app/dashboard/interview/page.tsx
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PlayCircle, History, Sparkles } from "lucide-react";
import { useInterview } from "../../../hooks/useInterview";
import InterviewHeader from "../../../components/dashboard/interview/InterviewHeader";
import InterviewSetup from "../../../components/dashboard/interview/InterviewSetup";
import InterviewTips from "../../../components/dashboard/interview/InterviewTips";
import ActiveInterview from "../../../components/dashboard/interview/ActiveInterview";
import InterviewResults from "../../../components/dashboard/interview/InterviewResults";
import InterviewHistory from "../../../components/dashboard/interview/InterviewHistory";

type TabType = "practice" | "history";

export default function InterviewPage() {
  const {
    interviewState,
    company,
    setCompany,
    role,
    setRole,
    round,
    setRound,
    mode,
    setMode,
    currentQuestionIndex,
    currentQuestion,
    currentQuestionCategory,
    timeLeft,
    isLoading,
    results,
    history,
    startInterview,
    submitAnswer,
    skipQuestion,
    endInterviewPrematurely,
    resetInterview,
    loadHistoryResult,
    mockDirectResults,
  } = useInterview();

  const [activeTab, setActiveTab] = useState<TabType>("practice");

  // Calculate dynamic average score
  const averageScore =
    history.length > 0
      ? Math.round(history.reduce((acc, h) => acc + h.overallScore, 0) / history.length)
      : 0;

  const isInterviewActive = interviewState === "ACTIVE";

  const tabs = [
    { id: "practice" as const, label: "Practice", icon: PlayCircle },
    { id: "history" as const, label: "History", icon: History },
  ];

  return (
    <div className={`min-h-screen bg-[#0A0A0F] text-white ${!isInterviewActive ? "p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6" : ""}`}>
      
      {/* 1. Header (hidden in Active Interview) */}
      <InterviewHeader
        sessionsCount={history.length}
        averageScore={averageScore}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        hideHeader={isInterviewActive}
      />

      {/* 2. Local Segmented Tabs (hidden in Active Interview & Results) */}
      {!isInterviewActive && interviewState !== "RESULTS" && (
        <div className="flex bg-[#12121A]/60 border border-white/5 p-1 rounded-xl w-fit relative select-none">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  if (tab.id !== "practice") {
                    resetInterview();
                  }
                }}
                className={`relative px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer z-10 ${
                  isActive ? "text-white" : "text-white/60 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeInterviewTabGlow"
                    className="absolute inset-0 bg-primary/20 border border-primary/30 rounded-lg shadow-[0_0_15px_rgba(108,99,255,0.15)] -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>
      )}

      {/* 3. Dev Backdoor Pill (hidden in Active Interview) */}
      {!isInterviewActive && process.env.NODE_ENV !== "production" && (
        <div className="flex select-none">
          <button
            type="button"
            onClick={mockDirectResults}
            className="text-[9px] font-black uppercase text-primary hover:text-white bg-primary/5 hover:bg-primary/10 border border-primary/20 hover:border-primary/35 px-2.5 py-1 rounded-lg transition-all cursor-pointer"
          >
            🧪 AI Results Sandbox Preview
          </button>
        </div>
      )}

      {/* 4. Active Workflow Switcher */}
      <div className="w-full">
        <AnimatePresence mode="wait">
          
          {/* Active Interview Panel: Occupies full screen */}
          {isInterviewActive && (
            <ActiveInterview
              key="active-interview"
              company={company}
              role={role}
              round={round}
              mode={mode}
              currentQuestionIndex={currentQuestionIndex}
              currentQuestion={currentQuestion}
              currentQuestionCategory={currentQuestionCategory}
              totalQuestionsCount={round === "TECHNICAL" ? 8 : round === "HR" ? 6 : 8}
              timeLeft={timeLeft}
              isLoadingAnswer={isLoading}
              onSubmit={submitAnswer}
              onSkip={skipQuestion}
              onEnd={endInterviewPrematurely}
              qaBreakdownLength={results?.qaBreakdown.length || 0}
              lastQaPairEvaluation={results?.qaBreakdown[results.qaBreakdown.length - 1]?.evaluation || null}
            />
          )}

          {/* Results Display */}
          {activeTab === "practice" && interviewState === "RESULTS" && results && (
            <motion.div
              key="interview-results"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
            >
              <InterviewResults
                results={results}
                onRetake={startInterview}
                onReset={resetInterview}
              />
            </motion.div>
          )}

          {/* Setup Panels */}
          {activeTab === "practice" && interviewState === "SETUP" && (
            <motion.div
              key="interview-setup-grid"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start"
            >
              <div className="lg:col-span-2 w-full">
                <InterviewSetup
                  company={company}
                  setCompany={setCompany}
                  role={role}
                  setRole={setRole}
                  round={round}
                  setRound={setRound}
                  mode={mode}
                  setMode={setMode}
                  onStart={startInterview}
                  isLoading={isLoading}
                />
              </div>
              
              <div className="lg:col-span-1 w-full">
                <InterviewTips selectedCompany={company} />
              </div>
            </motion.div>
          )}

          {/* History Lists */}
          {activeTab === "history" && (
            <motion.div
              key="interview-history-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
            >
              <InterviewHistory
                history={history}
                onViewReport={(item) => {
                  loadHistoryResult(item);
                  setActiveTab("practice");
                }}
              />
            </motion.div>
          )}

        </AnimatePresence>
      </div>

    </div>
  );
}

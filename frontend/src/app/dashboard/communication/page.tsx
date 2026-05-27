// src/app/dashboard/communication/page.tsx
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, History, Lightbulb } from "lucide-react";
import { useCommunication } from "../../../hooks/useCommunication";
import CommHeader from "../../../components/dashboard/communication/CommHeader";
import QuestionSelector from "../../../components/dashboard/communication/QuestionSelector";
import PracticeRecorder from "../../../components/dashboard/communication/PracticeRecorder";
import SpeechAnalysis from "../../../components/dashboard/communication/SpeechAnalysis";
import CommHistory from "../../../components/dashboard/communication/CommHistory";
import CommInsights from "../../../components/dashboard/communication/CommInsights";

type TabType = "practice" | "history" | "insights";

export default function CommunicationPage() {
  const {
    commState,
    questions,
    selectedQuestion,
    selectQuestion,
    results,
    history,
    isLoading,
    submitAnswer,
    resetSession,
    loadHistoryResult,
  } = useCommunication();

  const [activeTab, setActiveTab] = useState<TabType>("practice");

  // Dynamically compute the average score from practice history
  const averageScore =
    history.length > 0
      ? Math.round(history.reduce((acc, h) => acc + h.overallScore, 0) / history.length)
      : 0;

  const tabs = [
    { id: "practice" as const, label: "Practice", icon: Mic },
    { id: "history" as const, label: "History", icon: History },
    { id: "insights" as const, label: "Insights", icon: Lightbulb },
  ];

  return (
    <div className="space-y-6 w-full max-w-5xl mx-auto p-4 md:p-6 text-white min-h-screen">
      {/* 1. Header Block */}
      <CommHeader sessionsCount={history.length} averageScore={averageScore} />

      {/* 2. Glassmorphic Segmented Tabs */}
      <div className="flex bg-[#12121A]/60 border border-white/5 p-1 rounded-xl w-fit relative select-none">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                // If switching tab from insights/history to practice, reset states if not actively practicing
                if (tab.id !== "practice" && commState === "RESULTS") {
                  resetSession();
                }
              }}
              className={`relative px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer z-10 ${
                isActive ? "text-white" : "text-white/60 hover:text-white"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeCommTabGlow"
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

      {/* 3. Content Panel */}
      <div className="w-full min-h-[400px]">
        <AnimatePresence mode="wait">
          {activeTab === "practice" && (
            <motion.div
              key="practice-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
            >
              {commState === "RESULTS" && results ? (
                <SpeechAnalysis results={results} onDone={resetSession} />
              ) : selectedQuestion ? (
                <PracticeRecorder
                  question={selectedQuestion}
                  onSubmitAnswer={submitAnswer}
                  onCancel={() => selectQuestion(null)}
                  isLoadingAnalysis={isLoading}
                />
              ) : (
                <QuestionSelector questions={questions} onSelect={selectQuestion} />
              )}
            </motion.div>
          )}

          {activeTab === "history" && (
            <motion.div
              key="history-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
            >
              <CommHistory
                history={history}
                onViewReport={(item) => {
                  loadHistoryResult(item);
                  setActiveTab("practice");
                }}
              />
            </motion.div>
          )}

          {activeTab === "insights" && (
            <motion.div
              key="insights-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
            >
              <CommInsights />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

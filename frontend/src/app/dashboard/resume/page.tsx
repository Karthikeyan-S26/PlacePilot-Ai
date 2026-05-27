// src/app/dashboard/resume/page.tsx
"use client";

import { useResume } from "../../../hooks/useResume";
import ResumeHeader from "../../../components/dashboard/resume/ResumeHeader";
import ResumeUploader from "../../../components/dashboard/resume/ResumeUploader";
import AnalyzingLoader from "../../../components/dashboard/resume/AnalyzingLoader";
import ATSScoreCard from "../../../components/dashboard/resume/ATSScoreCard";
import KeywordAnalysis from "../../../components/dashboard/resume/KeywordAnalysis";
import ResumeImprovements from "../../../components/dashboard/resume/ResumeImprovements";
import ResumeBuilder from "../../../components/dashboard/resume/ResumeBuilder";
import { motion, AnimatePresence } from "framer-motion";
import { AlertCircle } from "lucide-react";

export default function ResumePage() {
  const {
    scanState,
    file,
    fileName,
    fileSizeText,
    results,
    error,
    targetCompany,
    setTargetCompany,
    targetRole,
    setTargetRole,
    handleFileChange,
    removeFile,
    analyzeResume,
    resetScanner,
  } = useResume();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  return (
    <main className="min-h-screen bg-[#0A0A0F] text-white p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
      
      {/* 1. HEADER SECTION (Always present) */}
      <ResumeHeader
        hasResults={scanState === "RESULTS" && results !== null}
        onReset={resetScanner}
        analyzedAt={results?.analyzedAt || null}
      />

      {/* 2. DYNAMIC WORKFLOW PRESENTATIONS */}
      <AnimatePresence mode="wait">
        {scanState === "IDLE" && (
          <motion.div
            key="idle-uploader"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="py-6"
          >
            <ResumeUploader
              file={file}
              fileName={fileName}
              fileSizeText={fileSizeText}
              handleFileChange={handleFileChange}
              removeFile={removeFile}
              targetCompany={targetCompany}
              setTargetCompany={setTargetCompany}
              targetRole={targetRole}
              setTargetRole={setTargetRole}
              onAnalyze={analyzeResume}
            />
          </motion.div>
        )}

        {scanState === "ANALYZING" && (
          <motion.div
            key="analyzing-status"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="py-12"
          >
            <AnalyzingLoader />
          </motion.div>
        )}

        {scanState === "RESULTS" && results && (
          <motion.div
            key="scan-results"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6 w-full"
          >
            {/* ATS Score card display */}
            <ATSScoreCard results={results} />

            {/* Keyword analysis vs improvements suggestion split */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
              <div className="space-y-6 w-full">
                <KeywordAnalysis
                  foundKeywords={results.keywordsFound}
                  missingKeywords={results.missingKeywords}
                  targetCompany={results.targetCompany}
                />
                
                {/* Resume Rebuilder CSS Mockups */}
                <ResumeBuilder />
              </div>

              <div className="w-full">
                <ResumeImprovements improvements={results.improvements} />
              </div>
            </div>
          </motion.div>
        )}

        {error && (
          <motion.div
            key="error-box"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center min-h-[40vh] text-center p-6 bg-red-500/5 border border-red-500/10 rounded-2xl max-w-md mx-auto text-white mt-6"
          >
            <AlertCircle className="w-12 h-12 text-rose-500 mb-3 animate-pulse" />
            <h3 className="text-lg font-bold">Scanning Execution Failed</h3>
            <p className="text-sm text-white/60 mt-1">{error}</p>
            <button
              onClick={resetScanner}
              className="mt-6 px-5 py-2.5 bg-[#FF6B6B] text-white text-xs font-bold rounded-xl shadow hover:scale-[1.01]"
            >
              Reset Scanner
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}

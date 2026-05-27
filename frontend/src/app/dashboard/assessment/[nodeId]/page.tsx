// src/app/dashboard/assessment/[nodeId]/page.tsx
"use client";

import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAssessment } from "../../../../hooks/useAssessment";
import { useProctoring } from "../../../../hooks/useProctoring";
import PreAssessment from "../../../../components/dashboard/assessment/PreAssessment";
import ActiveAssessment from "../../../../components/dashboard/assessment/ActiveAssessment";
import AssessmentResults from "../../../../components/dashboard/assessment/AssessmentResults";
import { motion } from "framer-motion";
import { Loader2, AlertCircle } from "lucide-react";
import { toast } from "react-hot-toast";

export default function AssessmentPage() {
  const params = useParams();
  const router = useRouter();
  const nodeId = params.nodeId as string;

  // hooks
  const {
    assessment,
    answers,
    timeLeft,
    isTimerLow,
    currentQuestionIndex,
    isLoading,
    error,
    activeStep,
    results,
    isSubmitting,
    fetchAssessment,
    selectOption,
    nextQuestion,
    prevQuestion,
    setQuestionIndex,
    startAssessment,
    submitAssessment,
    setStep,
  } = useAssessment();

  const {
    flags,
    cameraStream,
    videoRef,
    violationCount,
    activeViolation,
    startCamera,
    stopCamera,
    dismissViolation,
  } = useProctoring();

  // Fetch assessment questions on load
  useEffect(() => {
    if (nodeId) {
      fetchAssessment(nodeId);
    }
  }, [nodeId]);

  // Cleanup proctoring cameras when transitioning steps out of active test
  useEffect(() => {
    if (activeStep !== "ACTIVE") {
      stopCamera();
    }
  }, [activeStep]);

  const handleBegin = () => {
    startAssessment();
    toast.success("Assessment started. Focus lock active!");
  };

  const handleSubmit = async () => {
    try {
      // Pass gathered proctoring flags along with answers
      const res = await submitAssessment(flags);
      toast.success("Attempt scored and completed!");
    } catch (err) {
      console.error("Submission grading error:", err);
    }
  };

  const handleRetake = () => {
    // Reset steps back to pre-assessment authorization check
    setStep("PRE");
    router.refresh();
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 z-50 bg-[#0A0A0F] text-white flex flex-col items-center justify-center gap-4 text-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          className="text-primary"
        >
          <Loader2 className="w-10 h-10 animate-spin" />
        </motion.div>
        <div>
          <p className="text-sm font-bold text-white tracking-widest uppercase animate-pulse">
            Loading Exam Metadata...
          </p>
          <p className="text-xs text-white/40 mt-1">
            Analyzing readiness categories and shuffling questions.
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="fixed inset-0 z-50 bg-[#0A0A0F] text-white flex flex-col items-center justify-center p-6 text-center max-w-md mx-auto">
        <AlertCircle className="w-12 h-12 text-rose-500 mb-3 animate-pulse" />
        <h3 className="text-lg font-bold">Preparation Load Failed</h3>
        <p className="text-sm text-white/55 mt-1">{error}</p>
        <button
          onClick={() => router.push("/dashboard/roadmap")}
          className="mt-6 px-5 py-2.5 bg-gradient-to-r from-primary to-secondary text-white text-xs font-bold rounded-xl shadow hover:scale-[1.01]"
        >
          Back to Roadmap
        </button>
      </div>
    );
  }

  if (!assessment) {
    return (
      <div className="fixed inset-0 z-50 bg-[#0A0A0F] text-white flex flex-col items-center justify-center p-6 text-center">
        <AlertCircle className="w-12 h-12 text-rose-500 mb-3" />
        <h3 className="text-lg font-bold">Assessment Not Found</h3>
        <p className="text-sm text-white/55 mt-1">
          This topic doesn't seem to contain active assessment sheets.
        </p>
        <button
          onClick={() => router.push("/dashboard/roadmap")}
          className="mt-6 px-5 py-2.5 bg-white/5 border border-white/10 text-white text-xs font-bold rounded-xl hover:bg-white/10"
        >
          Back to Roadmap
        </button>
      </div>
    );
  }

  // 100% Full-screen, chrome-free distraction overlay wrapper
  return (
    <div className="fixed inset-0 z-40 bg-[#0A0A0F] overflow-y-auto text-white">
      {activeStep === "PRE" && (
        <PreAssessment
          assessment={assessment}
          startCamera={startCamera}
          stopCamera={stopCamera}
          videoRef={videoRef}
          cameraStream={cameraStream}
          onBegin={handleBegin}
        />
      )}

      {activeStep === "ACTIVE" && (
        <ActiveAssessment
          assessment={assessment}
          answers={answers}
          timeLeft={timeLeft}
          isTimerLow={isTimerLow}
          currentQuestionIndex={currentQuestionIndex}
          onSelectOption={selectOption}
          nextQuestion={nextQuestion}
          prevQuestion={prevQuestion}
          setQuestionIndex={setQuestionIndex}
          onSubmit={handleSubmit}
          isSubmitting={isSubmitting}
          flags={flags}
          violationCount={violationCount}
          activeViolation={activeViolation}
          dismissViolation={dismissViolation}
          cameraStream={cameraStream}
          videoRef={videoRef}
        />
      )}

      {activeStep === "RESULTS" && results && (
        <div className="py-12">
          <AssessmentResults results={results} onRetake={handleRetake} />
        </div>
      )}
    </div>
  );
}

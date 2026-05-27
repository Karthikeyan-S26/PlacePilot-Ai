// src/hooks/useProctoring.ts
"use client";

import { useEffect, useState, useRef } from "react";
import { toast } from "react-hot-toast";

export type ProctorFlagType =
  | "TAB_SWITCH"
  | "COPY_PASTE"
  | "NO_FACE"
  | "MULTI_FACE";

export interface ProctoringFlagInput {
  type: ProctorFlagType;
  timestamp: string;
}

interface UseProctoringReturn {
  flags: ProctoringFlagInput[];
  cameraStream: MediaStream | null;
  videoRef: React.RefObject<HTMLVideoElement>;
  violationCount: number;
  activeViolation: ProctorFlagType | null;
  startCamera: () => Promise<boolean>;
  stopCamera: () => void;
  dismissViolation: () => void;
  addManualFlag: (type: ProctorFlagType) => void;
}

export function useProctoring(): UseProctoringReturn {
  const [flags, setFlags] = useState<ProctoringFlagInput[]>([]);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [activeViolation, setActiveViolation] = useState<ProctorFlagType | null>(null);

  const videoRef = useRef<HTMLVideoElement>(null);
  const modelRef = useRef<any>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const hasTFRef = useRef<boolean>(false);
  const isUnmountedRef = useRef<boolean>(false);

  // Accumulate total unique incidents for violation count
  const [violationCount, setViolationCount] = useState<number>(0);

  // Helper to add a proctor flag and trigger modal state
  const addFlag = (type: ProctorFlagType) => {
    if (isUnmountedRef.current) return;

    const newFlag: ProctoringFlagInput = {
      type,
      timestamp: new Date().toISOString(),
    };

    setFlags((prev) => [...prev, newFlag]);
    setViolationCount((c) => c + 1);
    setActiveViolation(type);
    toast.error(`Proctoring alert: ${type.replace('_', ' ')} detected!`);
  };

  const addManualFlag = (type: ProctorFlagType) => {
    addFlag(type);
  };

  const dismissViolation = () => {
    setActiveViolation(null);
  };

  // Visibility change listener (tab switcher)
  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden) {
        addFlag("TAB_SWITCH");
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  // Copy / paste blocker
  useEffect(() => {
    const blockCopyPaste = (e: ClipboardEvent) => {
      e.preventDefault();
      addFlag("COPY_PASTE");
    };
    document.addEventListener("copy", blockCopyPaste as any);
    document.addEventListener("paste", blockCopyPaste as any);
    return () => {
      document.removeEventListener("copy", blockCopyPaste as any);
      document.removeEventListener("paste", blockCopyPaste as any);
    };
  }, []);

  // Camera handling and lazy loading TensorFlow face detector
  const startCamera = async (): Promise<boolean> => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 320, height: 240, facingMode: "user" },
        audio: false,
      });

      setCameraStream(stream);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      // Try lazy loading TensorFlow & Face Landmarks Detection dynamically
      try {
        const tf = await import("@tensorflow/tfjs");
        const facemesh = (await import("@tensorflow-models/face-landmarks-detection")) as any;

        await tf.ready();
        const model = await facemesh.load(
          facemesh.SupportedPackages.mediapipeFacemesh,
          { maxFaces: 2 }
        );
        modelRef.current = model;
        hasTFRef.current = true;
      } catch (tfErr) {
        console.warn(
          "[Proctoring Hook] TensorFlow dynamic load skipped, using camera track diagnostic backup.",
          tfErr
        );
        hasTFRef.current = false;
      }

      // Start the recursive tracking assessment loop
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      detectionLoop();

      return true;
    } catch (err) {
      console.error("Camera proctoring startup error:", err);
      toast.error("Proctoring requires active camera access! Please authorize in browser.");
      return false;
    }
  };

  const stopCamera = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    if (cameraStream) {
      cameraStream.getTracks().forEach((track) => {
        track.stop();
      });
      setCameraStream(null);
    }
  };

  // Main recurring face checks every 3 seconds
  const detectionLoop = async () => {
    if (isUnmountedRef.current) return;

    if (hasTFRef.current && modelRef.current && videoRef.current) {
      try {
        const predictions = await modelRef.current.estimateFaces({
          input: videoRef.current,
        });

        if (predictions.length === 0) {
          addFlag("NO_FACE");
        } else if (predictions.length > 1) {
          addFlag("MULTI_FACE");
        }
      } catch (err) {
        console.error("TF frame assessment error:", err);
      }
    } else {
      // Diagnostic mock check if streaming remains connected
      if (videoRef.current) {
        const stream = videoRef.current.srcObject as MediaStream | null;
        const track = stream?.getVideoTracks()[0];
        if (!track || !track.enabled || track.readyState === "ended") {
          addFlag("NO_FACE");
        }
      }
    }

    timeoutRef.current = setTimeout(detectionLoop, 3000);
  };

  // Complete cleanup on component destruction
  useEffect(() => {
    isUnmountedRef.current = false;
    return () => {
      isUnmountedRef.current = true;
      stopCamera();
    };
  }, []);

  return {
    flags,
    cameraStream,
    videoRef,
    violationCount,
    activeViolation,
    startCamera,
    stopCamera,
    dismissViolation,
    addManualFlag,
  };
}

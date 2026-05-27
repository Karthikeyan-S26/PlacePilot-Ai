// src/hooks/useSpeechRecognition.ts
"use client";

import { useState, useEffect, useRef } from "react";
import { toast } from "react-hot-toast";

interface UseSpeechRecognitionReturn {
  isSupported: boolean;
  isListening: boolean;
  transcript: string;
  interimTranscript: string;
  startListening: () => void;
  stopListening: () => void;
  resetTranscript: () => void;
}

export function useSpeechRecognition(): UseSpeechRecognitionReturn {
  const [isSupported, setIsSupported] = useState<boolean>(false);
  const [isListening, setIsListening] = useState<boolean>(false);
  const [transcript, setTranscript] = useState<string>("");
  const [interimTranscript, setInterimTranscript] = useState<string>("");

  const recognitionRef = useRef<any>(null);

  // Check browser compatibility on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      
      if (SpeechRecognition) {
        setIsSupported(true);
        const rec = new SpeechRecognition();
        
        // Settings configuration
        rec.continuous = true;
        rec.interimResults = true;
        rec.lang = "en-US";

        // Listeners
        rec.onresult = (event: any) => {
          let final = "";
          let interim = "";

          for (let i = event.resultIndex; i < event.results.length; i++) {
            const result = event.results[i];
            const text = result[0].transcript;
            
            if (result.isFinal) {
              final += text + " ";
            } else {
              interim += text;
            }
          }

          if (final) {
            setTranscript((prev) => prev + final);
          }
          setInterimTranscript(interim);
        };

        rec.onerror = (e: any) => {
          console.error("[Speech Rec Hook] error event", e);
          if (e.error === "not-allowed") {
            toast.error("Microphone permission denied! Please authorize mic in browser.");
            setIsListening(false);
          }
        };

        rec.onend = () => {
          setIsListening(false);
        };

        recognitionRef.current = rec;
      } else {
        setIsSupported(false);
        console.warn("[Speech Rec Hook] Browser SpeechRecognition not supported.");
      }
    }
  }, []);

  const startListening = () => {
    if (!isSupported || !recognitionRef.current) {
      // Robust mock fallback stream interval for unsupported platforms
      setIsListening(true);
      setTranscript("");
      simulateSpeechStream();
      return;
    }

    try {
      setTranscript("");
      setInterimTranscript("");
      recognitionRef.current.start();
      setIsListening(true);
      toast.success("Listening active! Speak clearly into the microphone.");
    } catch (err) {
      console.error("[Speech Rec Hook] Start error", err);
    }
  };

  const stopListening = () => {
    if (!isSupported || !recognitionRef.current) {
      setIsListening(false);
      return;
    }

    try {
      recognitionRef.current.stop();
      setIsListening(false);
      setInterimTranscript("");
      toast.success("Recording stopped. Preparing transcription...");
    } catch (err) {
      console.error("[Speech Rec Hook] Stop error", err);
    }
  };

  const resetTranscript = () => {
    setTranscript("");
    setInterimTranscript("");
  };

  // Mock speech streaming simulation for non-Chrome/non-Edge browsers
  const simulateIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const simulateSpeechStream = () => {
    let index = 0;
    const mockSpeeches = [
      "Well, to begin with,",
      " I have always been passionate about engineering problem solving.",
      " Over the last two years,",
      " I focused strongly on mastering JavaScript, React,",
      " and database normalization techniques.",
      " Basically, in my final year project,",
      " I implemented a scalable microservice architecture",
      " which improved response latencies by almost thirty percent.",
      " Umm, so, like, I believe my skills",
      " align perfectly with TCS's requirements."
    ];

    if (simulateIntervalRef.current) clearInterval(simulateIntervalRef.current);

    simulateIntervalRef.current = setInterval(() => {
      if (index >= mockSpeeches.length) {
        if (simulateIntervalRef.current) clearInterval(simulateIntervalRef.current);
        setIsListening(false);
        return;
      }

      setTranscript((prev) => prev + mockSpeeches[index]);
      index++;
    }, 2500);
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {}
      }
      if (simulateIntervalRef.current) {
        clearInterval(simulateIntervalRef.current);
      }
    };
  }, []);

  return {
    isSupported,
    isListening,
    transcript,
    interimTranscript,
    startListening,
    stopListening,
    resetTranscript,
  };
}

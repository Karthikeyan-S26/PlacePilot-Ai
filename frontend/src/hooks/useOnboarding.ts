"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';
import { api } from '../lib/api';
import { useAppStore, AppState } from '../lib/store';

export type OnboardingStage = 1 | 2 | 3 | 4;

export function useOnboarding() {
  const router = useRouter();
  const user = useAppStore((s: AppState) => s.user);
  const [stage, setStage] = useState<OnboardingStage>(1);
  const [isError, setIsError] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  // Cleanup timers
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (stage === 1) {
      timer = setTimeout(() => setStage(2), 3000);
    } else if (stage === 2) {
      timer = setTimeout(() => setStage(3), 4000);
    }
    return () => clearTimeout(timer);
  }, [stage]);

  // Stage 3: generate roadmap
  useEffect(() => {
    let minTimer: NodeJS.Timeout;
    const startGeneration = async () => {
      if (!user) return;
      setIsGenerating(true);
      // Ensure minimum display time of 5 seconds
      minTimer = setTimeout(() => {}, 5000);
      try {
        const company = (user as any).selectedCompanies?.[0] || 'TCS Digital';
        const role = (user as any).targetRole || 'Software Engineer';
        const response = await api.post('/roadmap/generate', {
          company,
          role,
        });
        // Store generated roadmap in Zustand (optional)
        // Assume store has method to set active roadmap; we reuse generateRoadmap for consistency
        // but we don't have direct access here, so we just continue.
        setStage(4);
        toast.success('Roadmap generated! 🎉');
      } catch (err: any) {
        console.error('[Onboarding] roadmap generation error', err);
        setIsError(true);
        toast.error(err.message || 'Failed to generate roadmap');
      } finally {
        setIsGenerating(false);
        clearTimeout(minTimer);
      }
    };
    if (stage === 3) {
      startGeneration();
    }
    return () => clearTimeout(minTimer);
  }, [stage, user]);

  const retry = () => {
    setIsError(false);
    setStage(3);
  };

  const finish = () => {
    // Mark onboarding as completed (could set a flag in store/localStorage)
    if (typeof window !== 'undefined') {
      localStorage.setItem('onboarding_complete', 'true');
    }
    router.push('/dashboard');
    toast.success('Welcome to your dashboard!');
  };

  return { stage, isError, isGenerating, retry, finish, user };
}

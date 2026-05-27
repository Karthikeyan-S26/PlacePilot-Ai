'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '../../lib/store';
import { useOnboarding } from '../../hooks/useOnboarding';
import Welcome from '../../components/onboarding/Welcome';
import Analyzing from '../../components/onboarding/Analyzing';
import Generating from '../../components/onboarding/Generating';
import Ready from '../../components/onboarding/Ready';
import ProgressDots from '../../components/onboarding/ProgressDots';

export default function OnboardingPage() {
  const router = useRouter();
  const user = useAppStore((s) => s.user);
  const { stage, isError, retry, finish } = useOnboarding();

  // Redirect if not logged in
  useEffect(() => {
    if (!user) {
      router.replace('/login');
    }
  }, [user, router]);

  // If onboarding already completed, go to dashboard
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const completed = localStorage.getItem('onboarding_complete');
      if (completed === 'true') {
        router.replace('/dashboard');
      }
    }
  }, [router]);

  const handleSkip = () => {
    // Directly jump to final ready stage
    // Assuming stage state can be manipulated via hook; we expose setStage via hook? Not exported.
    // As a fallback, we reload page with stage 4 via query param (not required). Here we simply set stage locally.
    // Since hook's setStage is not exposed, we trigger finish to go to dashboard directly.
    finish();
  };

  return (
    <section className="relative min-h-screen bg-[#0A0A0F]">
      {/* Skip button */}
      {(stage === 1 || stage === 2) && (
        <button
          onClick={handleSkip}
          className="absolute top-4 right-4 text-sm text-white/70 hover:text-white transition-colors"
        >
          Skip intro →
        </button>
      )}

      {/* Render current stage */}
      {stage === 1 && <Welcome />}
      {stage === 2 && <Analyzing />}
      {stage === 3 && <Generating />}
      {stage === 4 && <Ready />}

      {/* Progress dots at bottom */}
      <div className="absolute bottom-6 left-0 right-0 flex justify-center">
        <ProgressDots active={stage} />
      </div>
    </section>
  );
}

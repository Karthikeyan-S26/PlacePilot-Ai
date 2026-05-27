import { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import { api } from '../lib/api';
import { useAppStore, AppState } from '../lib/store';

/**
 * useDashboard – fetches analytics, streak and roadmap data for the logged‑in student.
 * It is intended to be called once in the dashboard layout.
 */
export function useDashboard() {
  const user = useAppStore((s: AppState) => s.user);
  const studentId = user?.id;
  const fetchRoadmaps = useAppStore((s: AppState) => s.fetchRoadmaps);
  const fetchStreak = useAppStore((s: AppState) => s.fetchStreak);
  const setActiveRoadmap = useAppStore((s: AppState) => s.setActiveRoadmap);
  const setNodes = useAppStore((s: AppState) => s.setNodes);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!studentId) {
      setError('User not logged in');
      setIsLoading(false);
      return;
    }
    const load = async () => {
      setIsLoading(true);
      try {
        // Analytics data (placement readiness etc.)
        await api.get(`/analytics/${studentId}`); // data stored elsewhere via other hooks
        // Streak data
        await fetchStreak(studentId);
        // Roadmaps
        await fetchRoadmaps(studentId);
        // Set active roadmap in store (first one)
        const roadmaps = useAppStore.getState().activeRoadmaps;
        if (roadmaps && roadmaps.length) {
          setActiveRoadmap(roadmaps[0]);
          setNodes(roadmaps[0].nodes || []);
        }
        toast.success('Dashboard data loaded');
      } catch (err: any) {
        const msg = err?.message || 'Failed to load dashboard data';
        setError(msg);
        toast.error(msg);
        console.error('[useDashboard] error', err);
      } finally {
        setIsLoading(false);
      }
    };
    load();
    // Cleanup not needed as async tasks are short‑lived.
  }, [studentId, fetchRoadmaps, fetchStreak, setActiveRoadmap, setNodes]);

  return { isLoading, error, studentId };
}

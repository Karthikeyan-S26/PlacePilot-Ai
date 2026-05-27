import { create } from 'zustand';
import { User, Roadmap, RoadmapNode, Streak } from '../types/index';
import { api, extractErrorMessage } from './api';

interface AuthSlice {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  login: (credentials: { email: string; password?: string }) => Promise<void>;
  register: (profile: any) => Promise<void>;
  logout: () => void;
  loadUserFromStorage: () => void;
}

interface RoadmapSlice {
  activeRoadmaps: Roadmap[];
  activeRoadmap: Roadmap | null;
  nodes: RoadmapNode[];
  isLoadingRoadmap: boolean;
  selectedNode: RoadmapNode | null;
  activeCategory: string;
  setActiveRoadmap: (roadmap: Roadmap | null) => void;
  setNodes: (nodes: RoadmapNode[]) => void;
  setSelectedNode: (node: RoadmapNode | null) => void;
  setActiveCategory: (category: string) => void;
  fetchRoadmaps: (studentId: string) => Promise<void>;
  generateRoadmap: (company: string, role: string) => Promise<Roadmap>;
  updateNodeStatus: (nodeId: string, status: any, score: number | null) => void;
}

interface StreakSlice {
  streak: Streak | null;
  fetchStreak: (studentId: string) => Promise<void>;
  checkInStreak: () => Promise<void>;
  freezeStreak: () => Promise<void>;
}

interface UISlice {
  sidebarOpen: boolean;
  theme: 'dark' | 'light';
  setSidebarOpen: (open: boolean) => void;
  toggleTheme: () => void;
}

export type AppState = AuthSlice & RoadmapSlice & StreakSlice & UISlice;

export const useAppStore = create<AppState>((set, get) => ({
  // --- AUTH SLICE ---
  user: null,
  token: null,
  isLoading: false,
  error: null,

  loadUserFromStorage: () => {
    if (typeof window !== 'undefined') {
      const storedToken = localStorage.getItem('placepilot_token');
      const storedUser = localStorage.getItem('placepilot_user');
      if (storedToken && storedUser) {
        set({ token: storedToken, user: JSON.parse(storedUser) });
      }
    }
  },

  login: async (credentials) => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.post('/auth/login', credentials);
      const { accessToken, refreshToken, userId, role } = response.data.data;

      // Fetch active user details
      const userResponse = await api.get('/auth/me', {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      const userData = userResponse.data.data;

      if (typeof window !== 'undefined') {
        localStorage.setItem('placepilot_token', accessToken);
        localStorage.setItem('placepilot_refresh', refreshToken);
        localStorage.setItem('placepilot_user', JSON.stringify(userData));
        document.cookie = `placepilot_token=${accessToken}; path=/; max-age=${3600 * 24 * 7}; SameSite=Lax`;
      }

      set({ token: accessToken, user: userData, isLoading: false });
    } catch (err: any) {
      const errMsg = extractErrorMessage(err);
      set({ error: errMsg, isLoading: false });
      throw new Error(errMsg);
    }
  },

  register: async (profile) => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.post('/auth/register', profile);
      const { accessToken, refreshToken } = response.data.data;

      // Fetch active user details
      const userResponse = await api.get('/auth/me', {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      const userData = userResponse.data.data;

      if (typeof window !== 'undefined') {
        localStorage.setItem('placepilot_token', accessToken);
        localStorage.setItem('placepilot_refresh', refreshToken);
        localStorage.setItem('placepilot_user', JSON.stringify(userData));
        document.cookie = `placepilot_token=${accessToken}; path=/; max-age=${3600 * 24 * 7}; SameSite=Lax`;
      }

      set({ token: accessToken, user: userData, isLoading: false });
    } catch (err: any) {
      const errMsg = extractErrorMessage(err);
      set({ error: errMsg, isLoading: false });
      throw new Error(errMsg);
    }
  },

  logout: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('placepilot_token');
      localStorage.removeItem('placepilot_refresh');
      localStorage.removeItem('placepilot_user');
      document.cookie = 'placepilot_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    }
    set({ user: null, token: null, activeRoadmap: null, activeRoadmaps: [], nodes: [], streak: null });
  },

  // --- ROADMAP SLICE ---
  activeRoadmaps: [],
  activeRoadmap: null,
  nodes: [],
  isLoadingRoadmap: false,
  selectedNode: null,
  activeCategory: 'ALL',

  setSelectedNode: (node) => {
    set({ selectedNode: node });
  },

  setActiveCategory: (category) => {
    set({ activeCategory: category });
  },

  setActiveRoadmap: (roadmap) => {
    set({ activeRoadmap: roadmap, nodes: roadmap?.nodes || [] });
  },

  setNodes: (nodes) => {
    set({ nodes });
  },

  fetchRoadmaps: async (studentId) => {
    set({ isLoadingRoadmap: true });
    try {
      const response = await api.get(`/roadmap/${studentId}`);
      const roadmaps: Roadmap[] = response.data.data;
      set({ 
        activeRoadmaps: roadmaps, 
        activeRoadmap: roadmaps[0] || null, 
        nodes: roadmaps[0]?.nodes || [],
        isLoadingRoadmap: false 
      });
    } catch (err) {
      set({ isLoadingRoadmap: false });
      console.error('[Store] Failed to fetch roadmaps:', err);
    }
  },

  generateRoadmap: async (company, role) => {
    set({ isLoadingRoadmap: true });
    try {
      const response = await api.post('/roadmap/generate', { company, role });
      const newRoadmap: Roadmap = response.data.data;
      
      const currentRoadmaps = get().activeRoadmaps;
      set({
        activeRoadmaps: [newRoadmap, ...currentRoadmaps.filter(r => r.id !== newRoadmap.id)],
        activeRoadmap: newRoadmap,
        nodes: newRoadmap.nodes || [],
        isLoadingRoadmap: false,
      });
      return newRoadmap;
    } catch (err: any) {
      set({ isLoadingRoadmap: false });
      const errMsg = extractErrorMessage(err);
      throw new Error(errMsg);
    }
  },

  updateNodeStatus: (nodeId, status, score) => {
    const currentNodes = get().nodes;
    const updatedNodes = currentNodes.map((n) => {
      if (n.id === nodeId) {
        return {
          ...n,
          progress: n.progress ? [
            { ...n.progress[0], status, score, updatedAt: new Date().toISOString() }
          ] : []
        };
      }
      return n;
    });

    set({ nodes: updatedNodes });
    if (get().activeRoadmap) {
      set({
        activeRoadmap: {
          ...get().activeRoadmap!,
          nodes: updatedNodes
        }
      });
    }
  },

  // --- STREAK SLICE ---
  streak: null,

  fetchStreak: async (studentId) => {
    try {
      const response = await api.get(`/streak/${studentId}`);
      set({ streak: response.data.data });
    } catch (err) {
      console.error('[Store] Failed to fetch streak:', err);
    }
  },

  checkInStreak: async () => {
    try {
      const response = await api.post('/streak/checkin');
      set({ streak: response.data.data.streak });
    } catch (err: any) {
      const errMsg = extractErrorMessage(err);
      throw new Error(errMsg);
    }
  },

  freezeStreak: async () => {
    try {
      const response = await api.post('/streak/freeze');
      set({ streak: response.data.data.streak });
    } catch (err: any) {
      const errMsg = extractErrorMessage(err);
      throw new Error(errMsg);
    }
  },

  // --- UI SLICE ---
  sidebarOpen: true,
  theme: 'dark',

  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  toggleTheme: () => set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),
}));

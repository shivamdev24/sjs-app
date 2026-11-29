import { create } from "zustand";

export interface DashboardStats {
  orders: number;
  services: number;
  kundali: number;
}

interface DashboardState {
  stats: DashboardStats;
  initialized: boolean;

  setStats: (stats: DashboardStats) => void;
  updateStats: (stats: Partial<DashboardStats>) => void;
  setInitialized: (value: boolean) => void;
  reset: () => void;
}

const initialStats: DashboardStats = {
  orders: 0,
  services: 0,
  kundali: 0,
};

export const useDashboardStore = create<DashboardState>((set) => ({
  stats: initialStats,
  initialized: false,

  setStats: (stats) =>
    set({
      stats,
      initialized: true,
    }),

  updateStats: (stats) =>
    set((state) => ({
      stats: { ...state.stats, ...stats },
    })),

  setInitialized: (initialized) => set({ initialized }),

  reset: () =>
    set({
      stats: initialStats,
      initialized: false,
    }),
}));

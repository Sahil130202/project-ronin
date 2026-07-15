import { create } from 'zustand';

interface AppState {
  isQuickViewMode: boolean;
  setQuickViewMode: (val: boolean) => void;
  scrollProgress: number;
  setScrollProgress: (val: number) => void;
  currentAct: number;
  setCurrentAct: (act: number) => void;
  hasWebGLSupport: boolean;
  setHasWebGLSupport: (val: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  isQuickViewMode: false,
  setQuickViewMode: (val) => set({ isQuickViewMode: val }),
  scrollProgress: 0,
  setScrollProgress: (val) => set({ scrollProgress: val }),
  currentAct: 1,
  setCurrentAct: (act) => set({ currentAct: act }),
  hasWebGLSupport: true,
  setHasWebGLSupport: (val) => set({ hasWebGLSupport: val }),
}));

import { create } from "zustand";
import type { Planet } from "@/lib/types";
type State = {
  selected: Planet | null; mode: "system" | "surface"; timeScale: number;
  compressed: boolean; setSelected: (p: Planet | null) => void;
  setMode: (m: "system" | "surface") => void; setTimeScale: (n: number) => void;
  toggleScale: () => void;
};
export const useCosmosStore = create<State>((set) => ({
  selected: null, mode: "system", timeScale: 1, compressed: true,
  setSelected: (selected) => set({ selected }),
  setMode: (mode) => set({ mode }),
  setTimeScale: (timeScale) => set({ timeScale }),
  toggleScale: () => set((s) => ({ compressed: !s.compressed }))
}));
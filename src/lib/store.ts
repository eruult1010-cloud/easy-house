"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Region } from "./calc";

type State = {
  selected: string[];
  region: Region;
  installOn: boolean;
  toggle: (id: string) => void;
  setRegion: (r: Region) => void;
  setInstall: (b: boolean) => void;
  reset: () => void;
};
export const useConfig = create<State>()(
  persist(
    (set) => ({
      selected: [], region: "ub", installOn: true,
      toggle: (id) => set((s) => ({ selected: s.selected.includes(id) ? s.selected.filter((x) => x !== id) : [...s.selected, id] })),
      setRegion: (region) => set({ region }),
      setInstall: (installOn) => set({ installOn }),
      reset: () => set({ selected: [], region: "ub", installOn: true }),
    }),
    { name: "easyhouse-config-v4", version: 4 },
  ),
);

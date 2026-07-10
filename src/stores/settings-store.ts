import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ToneOption } from "@/types/content";

interface SettingsState {
  xHandle: string;
  niche: string[];
  country: string;
  defaultTone: ToneOption;
  defaultVariations: number;
  defaultThreadLength: number;
  setXHandle: (handle: string) => void;
  setNiche: (niche: string[]) => void;
  setCountry: (country: string) => void;
  updateSettings: (settings: Partial<Omit<SettingsState, "setXHandle" | "setNiche" | "setCountry" | "updateSettings">>) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      xHandle: "",
      niche: ["technology"],
      country: "global",
      defaultTone: "professional",
      defaultVariations: 3,
      defaultThreadLength: 5,
      setXHandle: (handle) => set({ xHandle: handle }),
      setNiche: (niche) => set({ niche }),
      setCountry: (country) => set({ country }),
      updateSettings: (settings) => set(settings),
    }),
    { name: "xboozz-settings" }
  )
);

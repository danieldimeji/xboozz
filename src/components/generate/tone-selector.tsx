"use client";

import { cn } from "@/lib/utils";
import { TONE_OPTIONS } from "@/lib/constants";
import type { ToneOption } from "@/types/content";

interface ToneSelectorProps {
  value: ToneOption;
  onChange: (tone: ToneOption) => void;
}

export function ToneSelector({ value, onChange }: ToneSelectorProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {TONE_OPTIONS.map((tone) => (
        <button
          key={tone.value}
          type="button"
          onClick={() => onChange(tone.value)}
          className={cn(
            "flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition-colors",
            value === tone.value
              ? "border-primary bg-primary/10 text-primary"
              : "border-border hover:border-primary/50 hover:bg-accent/5"
          )}
        >
          <span>{tone.emoji}</span>
          <span>{tone.label}</span>
        </button>
      ))}
    </div>
  );
}

"use client";

import { useState } from "react";
import { Sparkles, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Switch } from "@/components/ui/switch";
import { ToneSelector } from "./tone-selector";
import { useSettingsStore } from "@/stores/settings-store";
import type { ToneOption, ContentFormat } from "@/types/content";

interface ContentGeneratorFormProps {
  defaultTopic?: string;
  defaultFormat?: ContentFormat;
  onGenerateTweet: (params: {
    topic: string;
    tone: ToneOption;
    niche: string;
    count: number;
  }) => void;
  onGenerateThread: (params: {
    topic: string;
    tone: ToneOption;
    niche: string;
    length: number;
  }) => void;
  isLoading: boolean;
}

export function ContentGeneratorForm({
  defaultTopic = "",
  defaultFormat = "single-tweet",
  onGenerateTweet,
  onGenerateThread,
  isLoading,
}: ContentGeneratorFormProps) {
  const settings = useSettingsStore();
  const [topic, setTopic] = useState(defaultTopic);
  const [tone, setTone] = useState<ToneOption>(settings.defaultTone);
  const [format, setFormat] = useState<ContentFormat>(defaultFormat);
  const [variations, setVariations] = useState(settings.defaultVariations);
  const [threadLength, setThreadLength] = useState(settings.defaultThreadLength);

  const niche = settings.niche.join(", ") || "general";

  const handleGenerate = () => {
    if (!topic.trim()) return;

    if (format === "thread") {
      onGenerateThread({ topic, tone, niche, length: threadLength });
    } else {
      onGenerateTweet({ topic, tone, niche, count: variations });
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <Label className="mb-2 block text-sm">Topic</Label>
        <Textarea
          placeholder="What should the content be about? (e.g., 'AI productivity tools for entrepreneurs')"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="min-h-[80px] resize-none"
        />
      </div>

      <div>
        <Label className="mb-2 block text-sm">Format</Label>
        <ToggleGroup
          type="single"
          value={format}
          onValueChange={(v) => v && setFormat(v as ContentFormat)}
        >
          <ToggleGroupItem value="single-tweet" className="text-xs">
            Tweet
          </ToggleGroupItem>
          <ToggleGroupItem value="thread" className="text-xs">
            Thread
          </ToggleGroupItem>
        </ToggleGroup>
      </div>

      <div>
        <Label className="mb-2 block text-sm">Tone</Label>
        <ToneSelector value={tone} onChange={setTone} />
      </div>

      {format === "single-tweet" && (
        <div>
          <Label className="mb-2 block text-sm">
            Variations: {variations}
          </Label>
          <input
            type="range"
            min={1}
            max={5}
            value={variations}
            onChange={(e) => setVariations(Number(e.target.value))}
            className="w-full accent-primary"
          />
          <div className="flex justify-between text-[10px] text-muted-foreground">
            <span>1</span>
            <span>5</span>
          </div>
        </div>
      )}

      {format === "thread" && (
        <div>
          <Label className="mb-2 block text-sm">
            Thread Length: {threadLength} tweets
          </Label>
          <input
            type="range"
            min={3}
            max={15}
            value={threadLength}
            onChange={(e) => setThreadLength(Number(e.target.value))}
            className="w-full accent-primary"
          />
          <div className="flex justify-between text-[10px] text-muted-foreground">
            <span>3</span>
            <span>15</span>
          </div>
        </div>
      )}

      <Button
        onClick={handleGenerate}
        disabled={!topic.trim() || isLoading}
        className="w-full"
        size="lg"
      >
        {isLoading ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Sparkles className="mr-2 h-4 w-4" />
        )}
        {isLoading ? "Generating..." : "Generate Content"}
      </Button>
    </div>
  );
}

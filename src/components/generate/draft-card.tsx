"use client";

import { useState } from "react";
import { Copy, Check, Edit3, CalendarPlus } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import type { TweetDraft } from "@/types/content";

interface DraftCardProps {
  draft: TweetDraft;
  index: number;
  total: number;
}

export function DraftCard({ draft, index, total }: DraftCardProps) {
  const [copied, setCopied] = useState(false);
  const [editing, setEditing] = useState(false);
  const [content, setContent] = useState(draft.content);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card className="overflow-hidden">
      <CardContent className="p-0">
        <div className="flex items-center justify-between border-b px-4 py-2">
          <span className="text-xs text-muted-foreground">
            Draft {index + 1}/{total}
          </span>
          <Badge variant="outline" className="text-[10px]">
            {draft.hookType}
          </Badge>
        </div>

        <div className="p-4">
          {editing ? (
            <Textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="min-h-[100px] resize-none border-none bg-transparent p-0 text-sm focus-visible:ring-0"
              autoFocus
            />
          ) : (
            <p className="whitespace-pre-wrap text-sm leading-relaxed">
              {content}
            </p>
          )}
        </div>

        <div className="border-t px-4 py-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Badge
                variant="secondary"
                className={cn(
                  "text-[10px]",
                  draft.estimatedEngagement === "high"
                    ? "border-green-500/20 bg-green-500/10 text-green-500"
                    : draft.estimatedEngagement === "medium"
                    ? "border-yellow-500/20 bg-yellow-500/10 text-yellow-500"
                    : ""
                )}
              >
                {draft.estimatedEngagement} engagement
              </Badge>
              <span className="text-[10px] text-muted-foreground">
                {content.length}/280
              </span>
            </div>
            <div className="flex items-center gap-1">
              <Button
                size="sm"
                variant="ghost"
                className="h-7 w-7 p-0"
                onClick={handleCopy}
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-green-500" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </Button>
              <Button
                size="sm"
                variant="ghost"
                className="h-7 w-7 p-0"
                onClick={() => setEditing(!editing)}
              >
                <Edit3
                  className={cn(
                    "h-3.5 w-3.5",
                    editing && "text-primary"
                  )}
                />
              </Button>
            </div>
          </div>

          {draft.suggestedHashtags.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1">
              {draft.suggestedHashtags.map((tag) => (
                <Badge
                  key={tag}
                  variant="outline"
                  className="cursor-pointer text-[10px] hover:bg-primary/10"
                  onClick={() => {
                    if (!content.includes(tag)) {
                      setContent((prev) => `${prev}\n\n${tag}`);
                    }
                  }}
                >
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

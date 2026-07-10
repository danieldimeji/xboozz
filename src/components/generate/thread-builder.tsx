"use client";

import { useState } from "react";
import { Copy, Check, GripVertical, Trash2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import type { ThreadDraft } from "@/types/content";

interface ThreadBuilderProps {
  thread: ThreadDraft;
}

export function ThreadBuilder({ thread }: ThreadBuilderProps) {
  const [tweets, setTweets] = useState(thread.tweets);
  const [copied, setCopied] = useState(false);

  const handleCopyAll = async () => {
    const full = tweets.map((t, i) => `${i + 1}/${tweets.length}\n${t.content}`).join("\n\n---\n\n");
    await navigator.clipboard.writeText(full);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const updateTweet = (position: number, content: string) => {
    setTweets((prev) =>
      prev.map((t) =>
        t.position === position
          ? { ...t, content, characterCount: content.length }
          : t
      )
    );
  };

  const removeTweet = (position: number) => {
    setTweets((prev) =>
      prev
        .filter((t) => t.position !== position)
        .map((t, i) => ({ ...t, position: i + 1 }))
    );
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <div>
          <CardTitle className="text-base">{thread.title}</CardTitle>
          <div className="mt-1 flex items-center gap-2">
            <Badge variant="secondary" className="text-[10px]">
              {tweets.length} tweets
            </Badge>
            <Badge
              variant="secondary"
              className="text-[10px] border-green-500/20 bg-green-500/10 text-green-500"
            >
              {thread.estimatedEngagement} engagement
            </Badge>
          </div>
        </div>
        <Button size="sm" variant="outline" onClick={handleCopyAll}>
          {copied ? (
            <Check className="mr-1 h-3.5 w-3.5 text-green-500" />
          ) : (
            <Copy className="mr-1 h-3.5 w-3.5" />
          )}
          Copy Thread
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {tweets.map((tweet, i) => (
            <div key={tweet.position} className="flex gap-2">
              <div className="flex shrink-0 flex-col items-center">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                  {i + 1}
                </div>
                {i < tweets.length - 1 && (
                  <div className="my-1 w-px flex-1 bg-border" />
                )}
              </div>
              <div className="flex-1 rounded-lg border p-3">
                <Textarea
                  value={tweet.content}
                  onChange={(e) => updateTweet(tweet.position, e.target.value)}
                  className="min-h-[60px] resize-none border-none bg-transparent p-0 text-sm focus-visible:ring-0"
                />
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-[10px] text-muted-foreground">
                    {tweet.content.length}/280
                  </span>
                  {tweets.length > 2 && (
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-6 w-6 p-0 text-muted-foreground hover:text-destructive"
                      onClick={() => removeTweet(tweet.position)}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

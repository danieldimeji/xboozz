"use client";

import { useMutation } from "@tanstack/react-query";
import { fetcher } from "@/lib/api/fetcher";
import type { TweetDraft, ThreadDraft } from "@/types/content";
import type { TweetGenerateParams, ThreadGenerateParams, HashtagGenerateParams } from "@/types/api";

export function useGenerateTweet() {
  return useMutation({
    mutationFn: (params: TweetGenerateParams) =>
      fetcher<TweetDraft[]>("/api/generate/tweet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(params),
      }),
  });
}

export function useGenerateThread() {
  return useMutation({
    mutationFn: (params: ThreadGenerateParams) =>
      fetcher<ThreadDraft>("/api/generate/thread", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(params),
      }),
  });
}

export function useGenerateHashtags() {
  return useMutation({
    mutationFn: (params: HashtagGenerateParams) =>
      fetcher<Array<{ tag: string; reach: string; category: string }>>(
        "/api/generate/hashtags",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(params),
        }
      ),
  });
}

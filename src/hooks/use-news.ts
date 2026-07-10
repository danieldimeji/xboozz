"use client";

import { useQuery } from "@tanstack/react-query";
import { fetcher } from "@/lib/api/fetcher";
import type { NewsArticle } from "@/types/trends";

export function useNews(category?: string) {
  return useQuery({
    queryKey: ["news", category],
    queryFn: () =>
      fetcher<NewsArticle[]>(`/api/news?category=${category || "technology"}`),
    staleTime: 10 * 60 * 1000,
  });
}

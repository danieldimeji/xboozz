"use client";

import { useQuery } from "@tanstack/react-query";
import { fetcher } from "@/lib/api/fetcher";
import type { UpcomingEvent } from "@/types/trends";

export function useEvents() {
  return useQuery({
    queryKey: ["events"],
    queryFn: () => fetcher<UpcomingEvent[]>("/api/events"),
    staleTime: 60 * 60 * 1000,
  });
}

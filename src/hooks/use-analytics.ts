"use client";

import { useQuery } from "@tanstack/react-query";
import { fetcher } from "@/lib/api/fetcher";
import type { EngagementMetrics, ScheduleOptimization, RevenueProjection } from "@/types/analytics";

export function useEngagement(userId?: string) {
  return useQuery({
    queryKey: ["engagement", userId],
    queryFn: () =>
      fetcher<EngagementMetrics>(`/api/analytics/engagement?userId=${userId || ""}`),
    staleTime: 30 * 60 * 1000,
  });
}

export function useScheduleOptimizer() {
  return useQuery({
    queryKey: ["schedule"],
    queryFn: () => fetcher<ScheduleOptimization>("/api/analytics/schedule"),
    staleTime: 60 * 60 * 1000,
  });
}

export function useRevenueProjection() {
  return useQuery({
    queryKey: ["revenue"],
    queryFn: () => fetcher<RevenueProjection>("/api/analytics/revenue"),
    staleTime: 30 * 60 * 1000,
  });
}

"use client";

import { useQuery } from "@tanstack/react-query";
import { fetcher } from "@/lib/api/fetcher";
import { useSettingsStore } from "@/stores/settings-store";
import type { TrendingTopic } from "@/types/trends";

export function useTrends(niche?: string, countryOverride?: string) {
  const settingsCountry = useSettingsStore((s) => s.country);
  const country = countryOverride || settingsCountry || "global";

  return useQuery({
    queryKey: ["trends", niche, country],
    queryFn: () =>
      fetcher<TrendingTopic[]>(
        `/api/trends?niche=${niche || ""}&country=${country}`
      ),
    refetchInterval: 5 * 60 * 1000,
    staleTime: 3 * 60 * 1000,
  });
}

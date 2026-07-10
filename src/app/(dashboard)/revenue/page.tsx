"use client";

import { PageHeader } from "@/components/shared/page-header";
import { RevenueProjection } from "@/components/revenue/revenue-projection";
import { EngagementAnalysis } from "@/components/revenue/engagement-analysis";
import { ScheduleOptimizer } from "@/components/revenue/schedule-optimizer";
import { FormatAnalysis } from "@/components/revenue/format-analysis";
import { useEngagement, useScheduleOptimizer, useRevenueProjection } from "@/hooks/use-analytics";
import { Skeleton } from "@/components/ui/skeleton";

export default function RevenuePage() {
  const { data: engagement, isLoading: engLoading } = useEngagement();
  const { data: schedule, isLoading: schedLoading } = useScheduleOptimizer();
  const { data: revenue, isLoading: revLoading } = useRevenueProjection();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Revenue Optimization"
        description="Analytics, insights, and strategies to maximize your X revenue"
      />

      <p className="rounded-lg border border-dashed p-3 text-sm text-muted-foreground">
        <strong className="font-medium text-foreground">Demo data.</strong> Revenue
        projections and the posting-time heatmap are modelled from general heuristics,
        not your account. Engagement metrics below are live when an X token is configured.
      </p>

      {revLoading ? (
        <Skeleton className="h-[400px] w-full" />
      ) : revenue ? (
        <RevenueProjection data={revenue} />
      ) : null}

      <div className="grid gap-6 lg:grid-cols-2">
        {engLoading ? (
          <Skeleton className="h-[300px]" />
        ) : engagement ? (
          <EngagementAnalysis data={engagement} />
        ) : null}

        {schedLoading ? (
          <Skeleton className="h-[300px]" />
        ) : schedule ? (
          <ScheduleOptimizer data={schedule} />
        ) : null}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <FormatAnalysis />
      </div>
    </div>
  );
}

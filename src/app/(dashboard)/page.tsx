"use client";

import { PageHeader } from "@/components/shared/page-header";
import { OverviewCards } from "@/components/dashboard/overview-cards";
import { PerformanceChart } from "@/components/dashboard/performance-chart";
import { TopPosts } from "@/components/dashboard/top-posts";
import { RecentTrends } from "@/components/dashboard/recent-trends";
import { QuickActions } from "@/components/dashboard/quick-actions";
import { useEngagement, useRevenueProjection } from "@/hooks/use-analytics";
import { useTrends } from "@/hooks/use-trends";
import { formatDate } from "@/lib/utils";

export default function DashboardPage() {
  const { data: engagement } = useEngagement();
  const { data: revenue } = useRevenueProjection();
  const { data: trends } = useTrends();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description={formatDate(new Date())}
      />

      {engagement && !engagement.hasData && (
        <p className="rounded-lg border border-dashed p-3 text-sm text-muted-foreground">
          No X account data. Set <code className="font-mono">X_BEARER_TOKEN</code> and pass a{" "}
          <code className="font-mono">userId</code> to see real engagement metrics.
        </p>
      )}

      <OverviewCards engagement={engagement} revenue={revenue} />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <PerformanceChart data={engagement?.dailyMetrics || []} />
          <TopPosts posts={engagement?.topPosts || []} />
        </div>
        <div className="space-y-6">
          <RecentTrends trends={trends || []} />
          <QuickActions />
        </div>
      </div>
    </div>
  );
}

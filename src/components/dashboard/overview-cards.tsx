"use client";

import { Eye, Heart, DollarSign, Zap } from "lucide-react";
import { MetricCard } from "@/components/shared/metric-card";
import { formatNumber, formatCurrency } from "@/lib/utils";
import type { EngagementMetrics } from "@/types/analytics";
import type { RevenueProjection } from "@/types/analytics";

interface OverviewCardsProps {
  engagement?: EngagementMetrics;
  revenue?: RevenueProjection;
}

export function OverviewCards({ engagement, revenue }: OverviewCardsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <MetricCard
        title="Total Impressions"
        value={formatNumber(engagement?.totalImpressions || 0)}
        change={12.5}
        changeLabel="vs last 30 days"
        icon={Eye}
      />
      <MetricCard
        title="Engagement Rate"
        value={`${(engagement?.engagementRate || 0).toFixed(2)}%`}
        change={8.3}
        changeLabel="vs last 30 days"
        icon={Heart}
      />
      <MetricCard
        title="Est. Monthly Revenue"
        value={formatCurrency(revenue?.currentMonthly || 0)}
        change={revenue?.growthRate || 0}
        changeLabel="projected growth"
        icon={DollarSign}
      />
      <MetricCard
        title="Content Score"
        value="78/100"
        change={5.2}
        changeLabel="improvement"
        icon={Zap}
      />
    </div>
  );
}

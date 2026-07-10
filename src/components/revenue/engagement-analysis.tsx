"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatNumber } from "@/lib/utils";
import type { EngagementMetrics } from "@/types/analytics";

interface EngagementAnalysisProps {
  data: EngagementMetrics;
}

export function EngagementAnalysis({ data }: EngagementAnalysisProps) {
  const chartData = [
    { name: "Likes", value: data.totalLikes, fill: "hsl(0, 80%, 60%)" },
    { name: "Retweets", value: data.totalRetweets, fill: "hsl(120, 60%, 50%)" },
    { name: "Replies", value: data.totalReplies, fill: "hsl(204, 88%, 53%)" },
  ];

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-medium">
          Engagement Breakdown
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} layout="vertical">
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="hsl(0, 0%, 20%)"
                horizontal={false}
              />
              <XAxis
                type="number"
                tick={{ fontSize: 10, fill: "hsl(0, 0%, 60%)" }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) => formatNumber(v)}
              />
              <YAxis
                type="category"
                dataKey="name"
                tick={{ fontSize: 11, fill: "hsl(0, 0%, 80%)" }}
                tickLine={false}
                axisLine={false}
                width={70}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(0, 0%, 14%)",
                  border: "1px solid hsl(0, 0%, 20%)",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
                formatter={(v: number) => [formatNumber(v), "Total"]}
              />
              <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={24} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-4 space-y-2">
          <h4 className="text-xs font-medium">Insights</h4>
          <ul className="space-y-1 text-xs text-muted-foreground">
            <li>Engagement rate: {data.engagementRate.toFixed(2)}%</li>
            <li>Top posts average {data.topPosts.length > 0 ? data.topPosts[0].engagementRate.toFixed(1) : 0}% engagement</li>
            <li>Questions and threads drive the most replies</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}

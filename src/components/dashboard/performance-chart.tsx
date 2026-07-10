"use client";

import { useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { DailyMetric } from "@/types/analytics";

interface PerformanceChartProps {
  data: DailyMetric[];
}

type MetricKey = "impressions" | "likes" | "retweets" | "replies";

export function PerformanceChart({ data }: PerformanceChartProps) {
  const [metric, setMetric] = useState<MetricKey>("impressions");

  const chartData = data.map((d) => ({
    date: new Date(d.date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    }),
    value: d[metric],
  }));

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-base font-medium">Performance</CardTitle>
        <ToggleGroup
          type="single"
          value={metric}
          onValueChange={(v) => v && setMetric(v as MetricKey)}
          size="sm"
        >
          <ToggleGroupItem value="impressions" className="text-xs">
            Impressions
          </ToggleGroupItem>
          <ToggleGroupItem value="likes" className="text-xs">
            Likes
          </ToggleGroupItem>
          <ToggleGroupItem value="retweets" className="text-xs">
            Retweets
          </ToggleGroupItem>
          <ToggleGroupItem value="replies" className="text-xs">
            Replies
          </ToggleGroupItem>
        </ToggleGroup>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor="hsl(204, 88%, 53%)"
                    stopOpacity={0.3}
                  />
                  <stop
                    offset="95%"
                    stopColor="hsl(204, 88%, 53%)"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="hsl(0, 0%, 20%)"
                vertical={false}
              />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 11, fill: "hsl(0, 0%, 60%)" }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "hsl(0, 0%, 60%)" }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) =>
                  v >= 1000 ? `${(v / 1000).toFixed(0)}K` : String(v)
                }
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(0, 0%, 14%)",
                  border: "1px solid hsl(0, 0%, 20%)",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
                labelStyle={{ color: "hsl(0, 0%, 60%)" }}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke="hsl(204, 88%, 53%)"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorValue)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

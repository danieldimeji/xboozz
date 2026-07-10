"use client";

import {
  Line,
  LineChart,
  CartesianGrid,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  ReferenceLine,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/utils";
import type { RevenueProjection as RevenueProjectionType } from "@/types/analytics";

interface RevenueProjectionProps {
  data: RevenueProjectionType;
}

export function RevenueProjection({ data }: RevenueProjectionProps) {
  const chartData = data.historicalData.map((d) => ({
    month: d.date,
    revenue: Math.round(d.revenue * 100) / 100,
  }));

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-medium">
            Revenue Projection
          </CardTitle>
          <Badge className="bg-green-500/10 text-green-500 border-green-500/20 text-xs">
            +{data.growthRate}% growth
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="mb-4 grid grid-cols-3 gap-4">
          <div>
            <p className="text-xs text-muted-foreground">Current Monthly</p>
            <p className="text-xl font-bold">
              {formatCurrency(data.currentMonthly)}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Projected Monthly</p>
            <p className="text-xl font-bold">
              {formatCurrency(data.projectedMonthly)}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Projected Yearly</p>
            <p className="text-xl font-bold">
              {formatCurrency(data.projectedYearly)}
            </p>
          </div>
        </div>

        <div className="mb-4 grid grid-cols-3 gap-2">
          <div className="rounded-lg bg-blue-500/10 p-2 text-center">
            <p className="text-[10px] text-blue-400">Impressions</p>
            <p className="text-sm font-semibold text-blue-500">
              {formatCurrency(data.breakdown.impressionRevenue)}
            </p>
          </div>
          <div className="rounded-lg bg-purple-500/10 p-2 text-center">
            <p className="text-[10px] text-purple-400">Subscriptions</p>
            <p className="text-sm font-semibold text-purple-500">
              {formatCurrency(data.breakdown.subscriptionRevenue)}
            </p>
          </div>
          <div className="rounded-lg bg-green-500/10 p-2 text-center">
            <p className="text-[10px] text-green-400">Tips</p>
            <p className="text-sm font-semibold text-green-500">
              {formatCurrency(data.breakdown.tipsRevenue)}
            </p>
          </div>
        </div>

        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="hsl(0, 0%, 20%)"
                vertical={false}
              />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 10, fill: "hsl(0, 0%, 60%)" }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                tick={{ fontSize: 10, fill: "hsl(0, 0%, 60%)" }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) => `$${v}`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(0, 0%, 14%)",
                  border: "1px solid hsl(0, 0%, 20%)",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
                formatter={(v: number) => [formatCurrency(v), "Revenue"]}
              />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="hsl(204, 88%, 53%)"
                strokeWidth={2}
                dot={{ fill: "hsl(204, 88%, 53%)", r: 3 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <p className="mt-2 text-[10px] text-muted-foreground text-center">
          * Revenue estimates based on X creator monetization rates. Actual earnings may vary.
        </p>
      </CardContent>
    </Card>
  );
}

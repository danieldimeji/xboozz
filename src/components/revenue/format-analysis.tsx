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

const formatData = [
  { format: "Threads", engagement: 4.8, fill: "hsl(270, 60%, 55%)" },
  { format: "Polls", engagement: 3.9, fill: "hsl(204, 88%, 53%)" },
  { format: "Images", engagement: 3.2, fill: "hsl(120, 60%, 50%)" },
  { format: "Text Only", engagement: 2.1, fill: "hsl(40, 80%, 55%)" },
  { format: "Quote Tweets", engagement: 2.8, fill: "hsl(0, 80%, 60%)" },
  { format: "Video", engagement: 5.2, fill: "hsl(330, 70%, 55%)" },
];

export function FormatAnalysis() {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-medium">
          Format Performance
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={formatData} layout="vertical">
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
                tickFormatter={(v) => `${v}%`}
              />
              <YAxis
                type="category"
                dataKey="format"
                tick={{ fontSize: 10, fill: "hsl(0, 0%, 80%)" }}
                tickLine={false}
                axisLine={false}
                width={80}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(0, 0%, 14%)",
                  border: "1px solid hsl(0, 0%, 20%)",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
                formatter={(v: number) => [`${v}%`, "Avg Engagement"]}
              />
              <Bar dataKey="engagement" radius={[0, 4, 4, 0]} barSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-4 space-y-2">
          <h4 className="text-xs font-medium">Recommendations</h4>
          <ul className="space-y-1 text-xs text-muted-foreground">
            <li>Video content has the highest avg engagement at 5.2%</li>
            <li>Increase thread frequency for consistent high engagement</li>
            <li>Use polls to boost reply counts and conversations</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}

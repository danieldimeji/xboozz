"use client";

import type { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon: LucideIcon;
}

export function MetricCard({
  title,
  value,
  change,
  changeLabel,
  icon: Icon,
}: MetricCardProps) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">{title}</p>
          <Icon className="h-4 w-4 text-muted-foreground" />
        </div>
        <div className="mt-2">
          <p className="text-2xl font-bold">{value}</p>
          {change !== undefined && (
            <p className="mt-1 text-xs text-muted-foreground">
              <span
                className={cn(
                  "font-medium",
                  change > 0 ? "text-green-500" : change < 0 ? "text-red-500" : ""
                )}
              >
                {change > 0 ? "+" : ""}
                {change.toFixed(1)}%
              </span>{" "}
              {changeLabel || "vs last period"}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

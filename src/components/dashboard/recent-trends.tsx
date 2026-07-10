"use client";

import Link from "next/link";
import { TrendingUp, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatNumber, cn } from "@/lib/utils";
import type { TrendingTopic } from "@/types/trends";

interface RecentTrendsProps {
  trends: TrendingTopic[];
}

export function RecentTrends({ trends }: RecentTrendsProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <CardTitle className="text-base font-medium">Trending Now</CardTitle>
        <Link href="/trends">
          <Button variant="ghost" size="sm" className="text-xs">
            View all
          </Button>
        </Link>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {trends.slice(0, 5).map((trend) => (
            <div
              key={trend.name}
              className="flex items-center justify-between gap-2"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-3 w-3 text-primary" />
                  <span className="truncate text-sm font-medium">
                    {trend.name}
                  </span>
                </div>
                {trend.tweetVolume && (
                  <p className="ml-5 text-xs text-muted-foreground">
                    {formatNumber(trend.tweetVolume)} tweets
                  </p>
                )}
              </div>
              <Badge
                variant="secondary"
                className={cn(
                  "shrink-0 text-[10px]",
                  trend.viralityScore >= 80
                    ? "border-green-500/20 bg-green-500/10 text-green-500"
                    : trend.viralityScore >= 50
                    ? "border-yellow-500/20 bg-yellow-500/10 text-yellow-500"
                    : ""
                )}
              >
                {trend.viralityScore}
              </Badge>
            </div>
          ))}
          {trends.length === 0 && (
            <p className="py-4 text-center text-sm text-muted-foreground">
              Loading trends...
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

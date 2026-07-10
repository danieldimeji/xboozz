"use client";

import Link from "next/link";
import { TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatNumber, cn } from "@/lib/utils";
import type { TrendingTopic } from "@/types/trends";

interface TrendCardProps {
  trend: TrendingTopic;
}

export function TrendCard({ trend }: TrendCardProps) {
  return (
    <Card className="transition-colors hover:bg-accent/5">
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 shrink-0 text-primary" />
              <h3 className="truncate font-semibold">{trend.name}</h3>
            </div>
            {trend.tweetVolume && (
              <p className="mt-1 text-xs text-muted-foreground">
                {formatNumber(trend.tweetVolume)} tweets
              </p>
            )}
            <div className="mt-2 flex items-center gap-2">
              <Badge
                variant="secondary"
                className={cn(
                  "text-[10px]",
                  trend.viralityScore >= 80
                    ? "border-green-500/20 bg-green-500/10 text-green-500"
                    : trend.viralityScore >= 50
                    ? "border-yellow-500/20 bg-yellow-500/10 text-yellow-500"
                    : "border-red-500/20 bg-red-500/10 text-red-500"
                )}
              >
                Viral: {trend.viralityScore}
              </Badge>
              <Badge variant="outline" className="text-[10px]">
                {trend.category}
              </Badge>
            </div>
          </div>
          <Link
            href={`/generate?topic=${encodeURIComponent(trend.name)}&format=single-tweet`}
          >
            <Button size="sm" className="shrink-0">
              Create Content
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}

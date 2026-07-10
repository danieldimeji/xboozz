"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatNumber } from "@/lib/utils";
import type { TweetMetrics } from "@/types/analytics";

interface TopPostsProps {
  posts: TweetMetrics[];
}

export function TopPosts({ posts }: TopPostsProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-medium">Top Performing Posts</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {posts.slice(0, 5).map((post, i) => (
            <div
              key={post.id}
              className="flex items-start gap-3 rounded-lg border p-3"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                {i + 1}
              </span>
              <div className="min-w-0 flex-1">
                <p className="line-clamp-2 text-sm">{post.text}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <Badge variant="secondary" className="text-[10px]">
                    {formatNumber(post.impressions)} views
                  </Badge>
                  <Badge variant="secondary" className="text-[10px]">
                    {formatNumber(post.likes)} likes
                  </Badge>
                  <Badge variant="secondary" className="text-[10px]">
                    {post.engagementRate.toFixed(1)}% eng.
                  </Badge>
                </div>
              </div>
            </div>
          ))}
          {posts.length === 0 && (
            <p className="py-4 text-center text-sm text-muted-foreground">
              No posts data available yet
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

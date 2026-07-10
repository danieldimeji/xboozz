import { NextResponse } from "next/server";
import { xClient } from "@/lib/api/x-client";
import type { EngagementMetrics, DailyMetric } from "@/types/analytics";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId") || "";

    const tweets = await xClient.getUserTimeline(userId, 50);

    const totalImpressions = tweets.reduce((s, t) => s + t.impressions, 0);
    const totalLikes = tweets.reduce((s, t) => s + t.likes, 0);
    const totalRetweets = tweets.reduce((s, t) => s + t.retweets, 0);
    const totalReplies = tweets.reduce((s, t) => s + t.replies, 0);
    const totalEngagements = totalLikes + totalRetweets + totalReplies;
    const engagementRate =
      totalImpressions > 0 ? (totalEngagements / totalImpressions) * 100 : 0;

    // Calculate per-tweet engagement rates
    const tweetsWithRate = tweets.map((t) => ({
      ...t,
      engagementRate:
        t.impressions > 0
          ? ((t.likes + t.retweets + t.replies) / t.impressions) * 100
          : 0,
    }));

    const topPosts = [...tweetsWithRate]
      .sort((a, b) => b.engagementRate - a.engagementRate)
      .slice(0, 5);

    // Build daily metrics from tweet dates
    const dailyMap = new Map<string, DailyMetric>();
    for (const t of tweets) {
      const date = t.createdAt.split("T")[0];
      const existing = dailyMap.get(date) || {
        date,
        impressions: 0,
        likes: 0,
        retweets: 0,
        replies: 0,
      };
      existing.impressions += t.impressions;
      existing.likes += t.likes;
      existing.retweets += t.retweets;
      existing.replies += t.replies;
      dailyMap.set(date, existing);
    }

    // Fill in missing days with zeros for the last 30 days
    const dailyMetrics: DailyMetric[] = [];
    for (let i = 29; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split("T")[0];
      dailyMetrics.push(
        dailyMap.get(dateStr) || {
          date: dateStr,
          impressions: 0,
          likes: 0,
          retweets: 0,
          replies: 0,
        }
      );
    }

    const data: EngagementMetrics = {
      hasData: tweets.length > 0,
      totalImpressions,
      totalLikes,
      totalRetweets,
      totalReplies,
      engagementRate,
      topPosts,
      dailyMetrics,
    };

    return NextResponse.json({ data, success: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to fetch analytics", success: false },
      { status: 500 }
    );
  }
}

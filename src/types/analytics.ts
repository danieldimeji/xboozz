export interface TweetMetrics {
  id: string;
  text: string;
  createdAt: string;
  impressions: number;
  likes: number;
  retweets: number;
  replies: number;
  engagementRate: number;
}

export interface DailyMetric {
  date: string;
  impressions: number;
  likes: number;
  retweets: number;
  replies: number;
}

export interface EngagementMetrics {
  /** False when no X token is configured or the timeline call failed — render an empty state, not zeros. */
  hasData: boolean;
  totalImpressions: number;
  totalLikes: number;
  totalRetweets: number;
  totalReplies: number;
  engagementRate: number;
  topPosts: TweetMetrics[];
  dailyMetrics: DailyMetric[];
}

export interface ScheduleHeatmapCell {
  day: number;
  hour: number;
  engagement: number;
}

export interface ScheduleOptimization {
  heatmap: ScheduleHeatmapCell[];
  recommendations: string[];
  bestTimes: Array<{ day: string; hour: string; score: number }>;
}

export interface RevenueProjection {
  currentMonthly: number;
  projectedMonthly: number;
  projectedYearly: number;
  growthRate: number;
  breakdown: {
    impressionRevenue: number;
    subscriptionRevenue: number;
    tipsRevenue: number;
  };
  historicalData: Array<{ date: string; revenue: number }>;
}

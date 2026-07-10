import type { TrendingTopic } from "@/types/trends";
import type { TweetMetrics } from "@/types/analytics";
import { COUNTRY_TREND_SEEDS, COUNTRY_WOEID } from "@/lib/constants";
import { scoreTrends, type PooledTweet } from "@/lib/api/trend-scoring";

const X_API_BASE = "https://api.twitter.com";

interface TweetResult {
  id: string;
  text: string;
  created_at?: string;
  public_metrics?: {
    like_count: number;
    retweet_count: number;
    reply_count: number;
    impression_count: number;
  };
}

class XClient {
  private bearerToken: string;

  constructor() {
    this.bearerToken = process.env.X_BEARER_TOKEN || "";
  }

  private async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const res = await fetch(`${X_API_BASE}${endpoint}`, {
      ...options,
      headers: {
        Authorization: `Bearer ${this.bearerToken}`,
        "Content-Type": "application/json",
        ...options?.headers,
      },
    });

    if (!res.ok) {
      const error = await res.json().catch(() => ({ detail: res.statusText }));
      throw new Error(error.detail || error?.errors?.[0]?.message || `X API error: ${res.status}`);
    }

    return res.json();
  }

  /**
   * Get trends for a country. Accepts optional dynamic topics (e.g. from news headlines)
   * which are used to discover what people on X are actually talking about right now.
   */
  async getTrends(country?: string, dynamicTopics?: string[]): Promise<TrendingTopic[]> {
    if (!this.bearerToken) return this.getMockTrends();

    const countryCode = country || "global";
    const woeid = COUNTRY_WOEID[countryCode] || 1;

    // First try v1.1 trends endpoint (requires Basic tier — $200/mo)
    try {
      const data = await this.request<Array<{ trends: Array<{ name: string; query: string; tweet_volume: number | null; url: string }> }>>(
        `/1.1/trends/place.json?id=${woeid}`
      );

      return (data[0]?.trends || []).slice(0, 20).map((t, i) => ({
        name: t.name,
        query: t.query,
        tweetVolume: t.tweet_volume,
        url: t.url,
        viralityScore: Math.max(10, 100 - i * 4),
        relevanceScore: 50,
        category: "general",
      }));
    } catch {
      // v1.1 not available — fall back to v2 search-based trend discovery
    }

    try {
      return await this.discoverTrends(countryCode, dynamicTopics || []);
    } catch (err) {
      console.error("[XClient] discoverTrends failed:", err instanceof Error ? err.message : err);
      return this.getMockTrends();
    }
  }

  /**
   * Search a mix of static seeds and dynamic news topics, pool every tweet returned,
   * and hand the pool to scoreTrends() for hashtag/term extraction and ranking.
   */
  private async discoverTrends(
    countryCode: string,
    dynamicTopics: string[]
  ): Promise<TrendingTopic[]> {
    const staticSeeds = COUNTRY_TREND_SEEDS[countryCode] || COUNTRY_TREND_SEEDS["global"] || [];

    const dynamicSeeds = dynamicTopics.slice(0, 6).map((topic) => ({
      query: `${topic} -is:retweet`,
      category: "general" as string,
    }));

    // Dynamic seeds first (more likely to be current), then static.
    // Capped at 10 queries to stay under the free tier's 10 req/min search limit.
    const selectedSeeds = [...dynamicSeeds, ...staticSeeds].slice(0, 10);

    const results = await Promise.allSettled(
      selectedSeeds.map((seed) => this.searchRecent(seed.query, 10))
    );

    const pooled: PooledTweet[] = [];
    let fulfilledCount = 0;
    let rejectedCount = 0;
    results.forEach((result, i) => {
      if (result.status === "rejected") {
        rejectedCount++;
        console.error(`[XClient] Seed ${i} ("${selectedSeeds[i].query.slice(0, 30)}") failed:`, result.reason?.message || result.reason);
        return;
      }
      fulfilledCount++;
      for (const tweet of result.value) {
        pooled.push({ tweet, seedCategory: selectedSeeds[i].category });
      }
    });

    console.log(`[XClient] Search results: ${fulfilledCount} succeeded, ${rejectedCount} failed, ${pooled.length} tweets pooled`);

    if (pooled.length === 0) return this.getMockTrends();

    const trends = scoreTrends(pooled);
    return trends.length > 0 ? trends : this.getMockTrends();
  }

  async searchRecent(
    query: string,
    maxResults: number = 10
  ): Promise<TweetResult[]> {
    const data = await this.request<{
      data?: TweetResult[];
    }>(
      `/2/tweets/search/recent?query=${encodeURIComponent(query)}&max_results=${maxResults}&tweet.fields=public_metrics,created_at`
    );
    return data.data || [];
  }

  async searchTweets(query: string, maxResults: number = 10) {
    if (!this.bearerToken) return [];
    try {
      return await this.searchRecent(query, maxResults);
    } catch {
      return [];
    }
  }

  /**
   * Returns [] when no token is configured or the call fails. Callers must treat an
   * empty timeline as "no data available", never as "this account has no engagement".
   */
  async getUserTimeline(userId: string, maxResults: number = 20): Promise<TweetMetrics[]> {
    if (!this.bearerToken || !userId) return [];

    try {
      const data = await this.request<{
        data?: Array<{
          id: string;
          text: string;
          created_at: string;
          public_metrics: { impression_count: number; like_count: number; retweet_count: number; reply_count: number };
        }>;
      }>(
        `/2/users/${userId}/tweets?max_results=${maxResults}&tweet.fields=public_metrics,created_at`
      );

      return (data.data || []).map((t) => ({
        id: t.id,
        text: t.text,
        createdAt: t.created_at,
        impressions: t.public_metrics?.impression_count || 0,
        likes: t.public_metrics?.like_count || 0,
        retweets: t.public_metrics?.retweet_count || 0,
        replies: t.public_metrics?.reply_count || 0,
        engagementRate: 0,
      }));
    } catch (err) {
      console.error("[XClient] getUserTimeline failed:", err instanceof Error ? err.message : err);
      return [];
    }
  }

  /**
   * Demo trends, served only when no X token is configured or every search failed.
   * The /api/trends route detects this set and prefers live news headlines over it.
   */
  private getMockTrends(): TrendingTopic[] {
    const trends = [
      { name: "#AI", category: "tech" },
      { name: "#Bitcoin", category: "business" },
      { name: "OpenAI", category: "tech" },
      { name: "#Startup", category: "business" },
      { name: "Climate Change", category: "science" },
      { name: "#NFT", category: "tech" },
      { name: "Elon Musk", category: "tech" },
      { name: "#Productivity", category: "lifestyle" },
      { name: "iPhone", category: "tech" },
      { name: "#Marketing", category: "business" },
      { name: "SpaceX", category: "tech" },
      { name: "#Health", category: "health" },
      { name: "NBA Finals", category: "sports" },
      { name: "#CyberSecurity", category: "tech" },
      { name: "Remote Work", category: "business" },
    ];

    return trends.map((t, i) => ({
      name: t.name,
      query: encodeURIComponent(t.name),
      tweetVolume: (i + 1) * 37_000,
      url: `https://x.com/search?q=${encodeURIComponent(t.name)}`,
      viralityScore: Math.max(20, 100 - i * 5),
      relevanceScore: Math.max(40, 95 - i * 3),
      category: t.category,
    }));
  }
}

export const xClient = new XClient();

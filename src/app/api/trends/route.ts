import { NextResponse } from "next/server";
import { xClient } from "@/lib/api/x-client";
import { newsClient } from "@/lib/api/news-client";
import { COUNTRY_NEWS_CODE } from "@/lib/constants";
import type { TrendingTopic } from "@/types/trends";
import type { NewsArticle } from "@/types/trends";

// In-memory cache to avoid hammering the APIs on every request
let cache: { key: string; data: unknown; ts: number } | null = null;
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

// Category keywords for classification
const CATEGORY_KEYWORDS: Record<string, string[]> = {
  sports: ["epl", "premier league", "football", "soccer", "nba", "nfl", "cricket",
    "match", "goal", "championship", "league", "player", "coach", "tournament",
    "cup", "defeat", "versus", "fixture", "stadium", "striker", "referee", "npfl"],
  tech: ["ai", "tech", "startup", "app", "digital", "cyber", "crypto", "bitcoin",
    "software", "google", "apple", "meta", "microsoft", "data", "fintech"],
  entertainment: ["movie", "film", "music", "album", "concert", "celebrity",
    "actor", "actress", "award", "grammy", "oscar", "nollywood", "trailer",
    "season", "series", "netflix", "spotify"],
  business: ["market", "stock", "economy", "bank", "finance", "trade", "oil",
    "billion", "million", "investment", "company", "ceo", "naira", "dollar"],
  health: ["health", "hospital", "doctor", "disease", "vaccine", "medical", "pandemic"],
  science: ["climate", "space", "nasa", "research", "discovery"],
};

function guessCategory(text: string): string {
  const lower = text.toLowerCase();
  for (const [cat, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    if (keywords.some((kw) => lower.includes(kw))) return cat;
  }
  return "general";
}

/**
 * Build trends from news headlines when X API is unavailable.
 * Each headline becomes a trend topic — because that's literally what people are discussing.
 * Headlines that appear across multiple sources get boosted (truly trending).
 */
function buildTrendsFromNews(articles: NewsArticle[]): TrendingTopic[] {
  if (articles.length === 0) return [];

  // Deduplicate articles by similarity (same story from different sources = more trending)
  const stories = new Map<string, {
    title: string;
    category: string;
    sourceCount: number;
    sources: string[];
    publishedAt: string;
  }>();

  for (const article of articles) {
    if (!article.title || article.title.length < 10) continue;

    // Clean headline: remove source suffix, parenthetical sources
    let headline = article.title.split(/\s[-|–—]\s/)[0].trim();
    headline = headline.replace(/\s*\([^)]+\)\s*$/, "").trim();
    if (headline.length < 10) continue;

    // Shorten to a punchy topic (first ~8 words, break at clause boundaries)
    const shortened = shortenHeadline(headline);
    if (shortened.length < 5) continue;

    const category = guessCategory(headline);

    // Create a similarity key (first 30 chars lowercased) to group same-story articles
    const simKey = shortened.toLowerCase().slice(0, 30).replace(/[^a-z0-9 ]/g, "").trim();

    const existing = stories.get(simKey);
    if (existing) {
      existing.sourceCount += 1;
      const srcName = article.source?.name || "News";
      if (!existing.sources.includes(srcName)) {
        existing.sources.push(srcName);
      }
    } else {
      stories.set(simKey, {
        title: shortened,
        category,
        sourceCount: 1,
        sources: [article.source?.name || "News"],
        publishedAt: article.publishedAt,
      });
    }
  }

  // Convert to trends, sort by source count (multi-source = truly trending)
  const sorted = [...stories.values()].sort((a, b) => {
    if (b.sourceCount !== a.sourceCount) return b.sourceCount - a.sourceCount;
    // Tiebreak by recency
    return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
  });

  return sorted.slice(0, 20).map((story, i) => {
    const viralityScore = Math.min(100, story.sourceCount * 25 + (20 - i) * 3);
    return {
      name: story.title,
      query: encodeURIComponent(story.title),
      tweetVolume: null,
      url: `https://x.com/search?q=${encodeURIComponent(story.title)}`,
      viralityScore,
      relevanceScore: 60,
      category: story.category,
    };
  });
}

/**
 * Shorten a headline to a punchy topic (~6-8 words).
 * Breaks at natural clause boundaries (colons, commas, semicolons).
 */
function shortenHeadline(headline: string): string {
  // If headline has a colon, use the part after it (usually the substance)
  // e.g. "EPL: Arsenal pip Chelsea to remain top" → "Arsenal pip Chelsea to remain top"
  if (headline.includes(":")) {
    const afterColon = headline.split(":").slice(1).join(":").trim();
    if (afterColon.length > 10) {
      headline = afterColon;
    }
  }

  const words = headline.split(/\s+/);

  // Cap at 8 words
  if (words.length > 8) {
    return words.slice(0, 7).join(" ");
  }

  return headline;
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const niche = searchParams.get("niche") || "";
    const country = searchParams.get("country") || "global";

    // Check cache
    const cacheKey = `${country}:${niche}`;
    if (cache && cache.key === cacheKey && Date.now() - cache.ts < CACHE_TTL) {
      return NextResponse.json(cache.data);
    }

    // Step 1: Fetch current news headlines across multiple categories
    const newsCountry = COUNTRY_NEWS_CODE[country] || "us";
    let allArticles: NewsArticle[] = [];
    let dynamicTopics: string[] = [];

    try {
      const [general, entertainment, sports, tech, business] = await Promise.all([
        newsClient.getTopHeadlines({ category: "general", country: newsCountry, pageSize: 8 }).catch(() => []),
        newsClient.getTopHeadlines({ category: "entertainment", country: newsCountry, pageSize: 5 }).catch(() => []),
        newsClient.getTopHeadlines({ category: "sports", country: newsCountry, pageSize: 5 }).catch(() => []),
        newsClient.getTopHeadlines({ category: "technology", country: newsCountry, pageSize: 4 }).catch(() => []),
        newsClient.getTopHeadlines({ category: "business", country: newsCountry, pageSize: 4 }).catch(() => []),
      ]);

      allArticles = [...general, ...entertainment, ...sports, ...tech, ...business];

      // Extract dynamic topics for X API search
      dynamicTopics = allArticles
        .map((a) => a.title)
        .filter((title) => title && title.length > 5)
        .map((title) => {
          const cleaned = title.split(/\s[-|–—]\s/)[0].trim();
          return cleaned.split(/\s+/).slice(0, 6).join(" ");
        })
        .filter((t) => t.length > 3);

      // Deduplicate
      const seen = new Set<string>();
      dynamicTopics = dynamicTopics.filter((topic) => {
        const key = topic.toLowerCase().slice(0, 20);
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      }).slice(0, 8);
    } catch {
      // News API failed
    }

    // Step 2: Try to get trends from X API (with dynamic news topics as seeds)
    let trends = await xClient.getTrends(country, dynamicTopics);

    // Step 3: Detect if we got mock data (X API out of credits)
    const isMockData =
      trends.length > 0 &&
      trends.some((t) => t.name === "#AI") &&
      trends.some((t) => t.name === "Remote Work") &&
      trends.some((t) => t.name === "OpenAI");

    if (isMockData && allArticles.length > 0) {
      console.log(`[Trends] X API unavailable — building trends from ${allArticles.length} news articles for ${country}`);
      trends = buildTrendsFromNews(allArticles);
    }

    // Step 4: Boost relevance for niche-matching trends
    if (niche) {
      const nicheWords = niche.toLowerCase().split(",").map((w) => w.trim());
      for (const trend of trends) {
        const trendLower = trend.name.toLowerCase();
        if (nicheWords.some((w) => trendLower.includes(w))) {
          trend.relevanceScore = Math.min(100, trend.relevanceScore + 30);
        }
      }
    }

    // Sort by combined score
    trends.sort(
      (a, b) =>
        b.viralityScore + b.relevanceScore - (a.viralityScore + a.relevanceScore)
    );

    const response = {
      data: trends,
      success: true,
      source: isMockData && allArticles.length > 0 ? "news" : "x-api",
      dynamicTopicsUsed: dynamicTopics.length,
    };

    cache = { key: cacheKey, data: response, ts: Date.now() };

    return NextResponse.json(response);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to fetch trends", success: false },
      { status: 500 }
    );
  }
}

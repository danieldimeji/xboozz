import type { TrendingTopic, NewsArticle } from "@/types/trends";

export function buildSystemPrompt(niche: string, tone: string): string {
  return `You are an expert X (Twitter) content strategist and ghostwriter with deep expertise in viral content creation. You specialize in the ${niche} niche and write in a ${tone} tone.

Your content consistently:
- Uses proven hook patterns that stop the scroll
- Drives high engagement (likes, retweets, replies, bookmarks)
- Stays within 280 characters per tweet unless creating threads
- Incorporates trending topics naturally
- Includes clear calls-to-action

Always respond with valid JSON only. No markdown, no explanation outside the JSON structure.`;
}

export function formatTrendContext(trends: TrendingTopic[]): string {
  if (!trends.length) return "";
  const top = trends.slice(0, 5);
  return `\n\nCurrently trending on X:\n${top.map((t) => `- ${t.name} (${t.tweetVolume ? `${t.tweetVolume} tweets` : "trending"})`).join("\n")}`;
}

export function formatNewsContext(articles: NewsArticle[]): string {
  if (!articles.length) return "";
  const top = articles.slice(0, 3);
  return `\n\nRecent news:\n${top.map((a) => `- ${a.title} (${a.source.name})`).join("\n")}`;
}

export function parseStructuredOutput<T>(raw: string): T {
  // Strip markdown code fences if present
  let cleaned = raw.trim();
  cleaned = cleaned.replace(/^```(?:json)?\s*\n?/i, "").replace(/\n?```\s*$/i, "");

  // Try direct parse first
  try {
    return JSON.parse(cleaned) as T;
  } catch {
    // fallthrough
  }

  // Try to extract JSON object from the response
  const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    try {
      return JSON.parse(jsonMatch[0]) as T;
    } catch {
      // fallthrough
    }
  }

  // Try array
  const arrayMatch = cleaned.match(/\[[\s\S]*\]/);
  if (arrayMatch) {
    try {
      return JSON.parse(arrayMatch[0]) as T;
    } catch {
      // fallthrough
    }
  }

  throw new Error("Could not parse structured output from AI response");
}

import type { TrendingTopic } from "@/types/trends";
import { formatTrendContext } from "./prompt-utils";

export function buildHashtagPrompt(params: {
  topic: string;
  niche: string;
  trendContext?: TrendingTopic[];
}): { systemPrompt: string; userPrompt: string } {
  const systemPrompt = `You are an X (Twitter) hashtag strategist. You know which hashtags drive discovery and which ones are overused. You balance broad-reach hashtags with niche-specific ones for optimal engagement. Always respond with valid JSON only.`;
  const trendInfo = params.trendContext ? formatTrendContext(params.trendContext) : "";

  const userPrompt = `Suggest the best hashtags for a tweet about: "${params.topic}" in the ${params.niche} niche.
${trendInfo}

Rules:
- Suggest 6-8 hashtags total
- Mix of high-reach (broad) and targeted (niche) hashtags
- Include any relevant trending hashtags
- Rate estimated reach for each

Respond ONLY with this JSON:
{
  "hashtags": [
    {
      "tag": "#hashtag",
      "reach": "high|medium|low",
      "category": "broad|niche|trending"
    }
  ]
}`;

  return { systemPrompt, userPrompt };
}

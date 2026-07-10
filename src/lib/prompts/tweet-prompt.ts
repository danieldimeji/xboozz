import type { TrendingTopic } from "@/types/trends";
import { buildSystemPrompt, formatTrendContext } from "./prompt-utils";

export function buildTweetPrompt(params: {
  topic: string;
  tone: string;
  niche: string;
  count: number;
  trendContext?: TrendingTopic[];
}): { systemPrompt: string; userPrompt: string } {
  const systemPrompt = buildSystemPrompt(params.niche, params.tone);
  const trendInfo = params.trendContext ? formatTrendContext(params.trendContext) : "";

  const userPrompt = `Generate ${params.count} unique tweet variations about: "${params.topic}"

Requirements:
- Each tweet must be under 280 characters
- Use a different hook pattern for each (question, bold-claim, statistic, story, contrarian)
- Include natural engagement triggers (questions, controversial takes, relatable moments)
- Rate the estimated engagement potential for each (low/medium/high)
- Suggest 2-3 relevant hashtags per tweet
${trendInfo}

Respond ONLY with this JSON structure:
{
  "tweets": [
    {
      "content": "the tweet text",
      "hookType": "question|bold-claim|statistic|story|contrarian",
      "estimatedEngagement": "low|medium|high",
      "suggestedHashtags": ["#hashtag1", "#hashtag2"],
      "characterCount": 123
    }
  ]
}`;

  return { systemPrompt, userPrompt };
}

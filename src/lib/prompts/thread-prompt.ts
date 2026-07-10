import type { TrendingTopic } from "@/types/trends";
import { buildSystemPrompt, formatTrendContext } from "./prompt-utils";

export function buildThreadPrompt(params: {
  topic: string;
  tone: string;
  niche: string;
  length: number;
  trendContext?: TrendingTopic[];
}): { systemPrompt: string; userPrompt: string } {
  const systemPrompt = buildSystemPrompt(params.niche, params.tone);
  const trendInfo = params.trendContext ? formatTrendContext(params.trendContext) : "";

  const userPrompt = `Create a ${params.length}-tweet thread about: "${params.topic}"

Thread structure requirements:
1. Tweet 1 (Hook): Must grab attention immediately. Use a bold claim, surprising stat, or compelling story opener. End with "🧵" to signal a thread.
2. Tweets 2-${params.length - 1} (Body): Each tweet should deliver one clear point. Use line breaks for readability. Include engagement hooks mid-thread.
3. Tweet ${params.length} (Close): Strong CTA - ask for follows, retweets, or saves. Reference your expertise.

Rules:
- Each tweet under 280 characters
- Each tweet should work standalone but build on the narrative
- Use strategic line breaks and formatting
- Include a mix of insights, examples, and actionable tips
${trendInfo}

Respond ONLY with this JSON structure:
{
  "title": "thread title",
  "tweets": [
    {
      "position": 1,
      "content": "tweet text",
      "characterCount": 123
    }
  ],
  "estimatedEngagement": "low|medium|high"
}`;

  return { systemPrompt, userPrompt };
}

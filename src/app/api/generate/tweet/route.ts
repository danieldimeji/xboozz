import { NextResponse } from "next/server";
import { tweetGenerateSchema } from "@/lib/validators";
import { claudeClient } from "@/lib/api/claude-client";
import { buildTweetPrompt } from "@/lib/prompts/tweet-prompt";
import { parseStructuredOutput } from "@/lib/prompts/prompt-utils";
import { generateId } from "@/lib/utils";
import type { TweetDraft } from "@/types/content";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = tweetGenerateSchema.parse(body);

    const { systemPrompt, userPrompt } = buildTweetPrompt({
      topic: parsed.topic,
      tone: parsed.tone,
      niche: parsed.niche,
      count: parsed.count,
      trendContext: body.trendContext,
    });

    const response = await claudeClient.generate({
      systemPrompt,
      userPrompt,
      temperature: 0.8,
    });

    const output = parseStructuredOutput<{
      tweets: Array<{
        content: string;
        hookType: string;
        estimatedEngagement: "low" | "medium" | "high";
        suggestedHashtags: string[];
        characterCount: number;
      }>;
    }>(response);

    const drafts: TweetDraft[] = output.tweets.map((t) => ({
      id: generateId(),
      content: t.content,
      hookType: t.hookType,
      estimatedEngagement: t.estimatedEngagement,
      suggestedHashtags: t.suggestedHashtags,
      characterCount: t.content.length,
      tone: parsed.tone,
    }));

    return NextResponse.json({ data: drafts, success: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to generate tweets", success: false },
      { status: 500 }
    );
  }
}

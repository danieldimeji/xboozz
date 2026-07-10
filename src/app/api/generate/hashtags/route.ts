import { NextResponse } from "next/server";
import { hashtagGenerateSchema } from "@/lib/validators";
import { claudeClient } from "@/lib/api/claude-client";
import { buildHashtagPrompt } from "@/lib/prompts/hashtag-prompt";
import { parseStructuredOutput } from "@/lib/prompts/prompt-utils";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = hashtagGenerateSchema.parse(body);

    const { systemPrompt, userPrompt } = buildHashtagPrompt({
      topic: parsed.topic,
      niche: parsed.niche,
      trendContext: body.trendContext,
    });

    const response = await claudeClient.generate({
      systemPrompt,
      userPrompt,
      temperature: 0.5,
    });

    const output = parseStructuredOutput<{
      hashtags: Array<{
        tag: string;
        reach: "high" | "medium" | "low";
        category: "broad" | "niche" | "trending";
      }>;
    }>(response);

    return NextResponse.json({ data: output.hashtags, success: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to generate hashtags", success: false },
      { status: 500 }
    );
  }
}

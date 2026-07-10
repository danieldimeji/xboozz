import { NextResponse } from "next/server";
import { threadGenerateSchema } from "@/lib/validators";
import { claudeClient } from "@/lib/api/claude-client";
import { buildThreadPrompt } from "@/lib/prompts/thread-prompt";
import { parseStructuredOutput } from "@/lib/prompts/prompt-utils";
import { generateId } from "@/lib/utils";
import type { ThreadDraft } from "@/types/content";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = threadGenerateSchema.parse(body);

    const { systemPrompt, userPrompt } = buildThreadPrompt({
      topic: parsed.topic,
      tone: parsed.tone,
      niche: parsed.niche,
      length: parsed.length,
      trendContext: body.trendContext,
    });

    const response = await claudeClient.generate({
      systemPrompt,
      userPrompt,
      maxTokens: 4096,
      temperature: 0.8,
    });

    const output = parseStructuredOutput<{
      title: string;
      tweets: Array<{
        position: number;
        content: string;
        characterCount: number;
      }>;
      estimatedEngagement: "low" | "medium" | "high";
    }>(response);

    const draft: ThreadDraft = {
      id: generateId(),
      title: output.title,
      tweets: output.tweets.map((t) => ({
        position: t.position,
        content: t.content,
        characterCount: t.content.length,
      })),
      estimatedEngagement: output.estimatedEngagement,
      tone: parsed.tone,
    };

    return NextResponse.json({ data: draft, success: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to generate thread", success: false },
      { status: 500 }
    );
  }
}

import Anthropic from "@anthropic-ai/sdk";

class ClaudeClient {
  private client: Anthropic | null = null;

  private getClient(): Anthropic {
    if (!this.client) {
      this.client = new Anthropic({
        apiKey: process.env.ANTHROPIC_API_KEY || "",
      });
    }
    return this.client;
  }

  async generate(params: {
    systemPrompt: string;
    userPrompt: string;
    maxTokens?: number;
    temperature?: number;
  }): Promise<string> {
    if (!process.env.ANTHROPIC_API_KEY) {
      return this.getMockResponse(params.userPrompt);
    }

    const message = await this.getClient().messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: params.maxTokens || 2048,
      temperature: params.temperature ?? 0.8,
      system: params.systemPrompt,
      messages: [{ role: "user", content: params.userPrompt }],
    });

    const block = message.content[0];
    if (block.type === "text") return block.text;
    return "";
  }

  private getMockResponse(prompt: string): string {
    if (prompt.includes("tweet")) {
      return JSON.stringify({
        tweets: [
          {
            content: "The future of AI isn't about replacing humans — it's about amplifying what makes us uniquely human.\n\nCreativity, empathy, judgment.\n\nThe best creators will be those who master AI as a tool, not compete with it as a rival.",
            hookType: "bold-claim",
            estimatedEngagement: "high",
            suggestedHashtags: ["#AI", "#FutureOfWork", "#CreatorEconomy"],
            characterCount: 234,
          },
          {
            content: "I asked AI to write my tweets for a week.\n\nThe result? 3x more engagement.\n\nBut here's what nobody tells you about the process 🧵",
            hookType: "story",
            estimatedEngagement: "high",
            suggestedHashtags: ["#AI", "#ContentCreation", "#GrowthHacking"],
            characterCount: 142,
          },
          {
            content: "Hot take: 90% of content creators will be using AI tools by 2027.\n\nThe question isn't whether to adopt — it's how fast you can learn.\n\nHere are 3 tools I can't live without:",
            hookType: "statistic",
            estimatedEngagement: "medium",
            suggestedHashtags: ["#AI", "#ContentStrategy", "#CreatorTools"],
            characterCount: 198,
          },
        ],
      });
    }

    if (prompt.includes("thread")) {
      return JSON.stringify({
        title: "The AI Content Creator's Playbook",
        tweets: [
          { position: 1, content: "I grew my X following from 1K to 50K in 6 months using AI-powered content strategies.\n\nHere's the exact playbook (save this) 🧵", characterCount: 128 },
          { position: 2, content: "Step 1: Trend Surfing\n\nDon't create content in a vacuum. Monitor trending topics daily and find angles that connect to your niche.\n\nThe best content sits at the intersection of what's trending and what you know.", characterCount: 212 },
          { position: 3, content: "Step 2: The Hook Formula\n\nYour first line determines if anyone reads the rest.\n\nUse one of these proven patterns:\n• Bold claim\n• Surprising statistic\n• Personal story\n• Contrarian take", characterCount: 195 },
          { position: 4, content: "Step 3: Consistency > Perfection\n\nPost 3-5x daily at optimal times.\n\nMorning (8-9am): Educational content\nMidday (12-1pm): Hot takes\nEvening (6-7pm): Personal stories\n\nConsistency compounds.", characterCount: 198 },
          { position: 5, content: "Step 5: Engage, Don't Broadcast\n\nReply to 20 posts in your niche daily.\nQuote tweet thought leaders.\nJoin conversations early.\n\nThe algorithm rewards engagement.\n\nFollow me for more growth strategies.", characterCount: 205 },
        ],
      });
    }

    if (prompt.includes("hashtag")) {
      return JSON.stringify({
        hashtags: [
          { tag: "#AI", reach: "high", category: "broad" },
          { tag: "#ContentCreation", reach: "medium", category: "niche" },
          { tag: "#GrowthHacking", reach: "medium", category: "niche" },
          { tag: "#CreatorEconomy", reach: "medium", category: "niche" },
        ],
      });
    }

    return JSON.stringify({
      insights: [
        "Your engagement peaks on weekdays between 8-10 AM and 6-8 PM EST.",
        "Thread content generates 3.2x more engagement than single tweets.",
        "Questions and polls drive 2.5x more replies than statements.",
      ],
      recommendations: [
        "Increase thread frequency to 3-4 per week for optimal growth.",
        "Include a strong call-to-action in your closing tweet.",
        "Use 2-3 relevant hashtags per tweet — more reduces engagement.",
      ],
    });
  }
}

export const claudeClient = new ClaudeClient();

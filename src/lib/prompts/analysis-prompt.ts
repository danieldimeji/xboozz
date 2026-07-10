export function buildAnalysisPrompt(params: {
  metrics: { impressions: number; likes: number; retweets: number; replies: number };
  topPosts: Array<{ text: string; engagementRate: number }>;
  niche: string;
}): { systemPrompt: string; userPrompt: string } {
  const systemPrompt = `You are a data-driven X (Twitter) content analyst specializing in creator monetization and growth strategy. Analyze engagement patterns and provide actionable, specific recommendations. Always respond with valid JSON only.`;

  const userPrompt = `Analyze this X creator's performance and provide growth recommendations.

Niche: ${params.niche}

Overall Metrics:
- Total Impressions: ${params.metrics.impressions}
- Total Likes: ${params.metrics.likes}
- Total Retweets: ${params.metrics.retweets}
- Total Replies: ${params.metrics.replies}
- Engagement Rate: ${((params.metrics.likes + params.metrics.retweets + params.metrics.replies) / Math.max(params.metrics.impressions, 1) * 100).toFixed(2)}%

Top Performing Posts:
${params.topPosts.slice(0, 5).map((p, i) => `${i + 1}. "${p.text.substring(0, 100)}..." (${p.engagementRate.toFixed(2)}% engagement)`).join("\n")}

Provide analysis in this JSON format:
{
  "insights": ["insight 1", "insight 2", "insight 3"],
  "recommendations": ["recommendation 1", "recommendation 2", "recommendation 3"],
  "contentPatterns": {
    "bestPerforming": "description of what works",
    "underPerforming": "description of what doesn't work",
    "opportunities": "untapped content opportunities"
  },
  "revenueStrategies": ["strategy 1", "strategy 2", "strategy 3"]
}`;

  return { systemPrompt, userPrompt };
}

import { z } from "zod";

export const tweetGenerateSchema = z.object({
  topic: z.string().min(1, "Topic is required").max(500),
  tone: z.enum(["professional", "casual", "humorous", "controversial", "educational"]),
  niche: z.string().default("general"),
  count: z.number().min(1).max(5).default(3),
});

export const threadGenerateSchema = z.object({
  topic: z.string().min(1, "Topic is required").max(500),
  tone: z.enum(["professional", "casual", "humorous", "controversial", "educational"]),
  niche: z.string().default("general"),
  length: z.number().min(3).max(15).default(5),
});

export const hashtagGenerateSchema = z.object({
  topic: z.string().min(1).max(500),
  niche: z.string().default("general"),
});

export const calendarEventSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(1).max(200),
  description: z.string().max(1000).default(""),
  date: z.string(),
  time: z.string().optional(),
  type: z.enum(["post", "thread", "event-reminder", "milestone"]),
  status: z.enum(["draft", "scheduled", "published"]).default("draft"),
  linkedDraft: z.string().optional(),
});

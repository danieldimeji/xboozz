import type { ToneOption } from "./content";
import type { TrendingTopic } from "./trends";

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  error?: string;
}

export interface TweetGenerateParams {
  topic: string;
  tone: ToneOption;
  niche: string;
  count: number;
  trendContext?: TrendingTopic[];
}

export interface ThreadGenerateParams {
  topic: string;
  tone: ToneOption;
  niche: string;
  length: number;
  trendContext?: TrendingTopic[];
}

export interface HashtagGenerateParams {
  topic: string;
  niche: string;
  trendContext?: TrendingTopic[];
}

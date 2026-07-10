export interface TweetDraft {
  id: string;
  content: string;
  hookType: string;
  estimatedEngagement: "low" | "medium" | "high";
  suggestedHashtags: string[];
  characterCount: number;
  tone: string;
}

export interface ThreadDraft {
  id: string;
  title: string;
  tweets: Array<{
    position: number;
    content: string;
    characterCount: number;
  }>;
  estimatedEngagement: "low" | "medium" | "high";
  tone: string;
}

export type ToneOption =
  | "professional"
  | "casual"
  | "humorous"
  | "controversial"
  | "educational";

export type ContentFormat = "single-tweet" | "thread" | "poll" | "quote-tweet";

export interface TrendingTopic {
  name: string;
  query: string;
  tweetVolume: number | null;
  url: string;
  viralityScore: number;
  relevanceScore: number;
  category: string;
}

export interface NewsArticle {
  title: string;
  description: string;
  url: string;
  source: { id: string | null; name: string };
  publishedAt: string;
  urlToImage: string | null;
}

export interface UpcomingEvent {
  id: string;
  name: string;
  date: string;
  category: "sports" | "tech" | "holiday" | "entertainment" | "business" | "other";
  daysUntil: number;
  contentSuggestion: string;
}

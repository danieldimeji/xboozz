import type { TrendingTopic } from "@/types/trends";

// Kept free of value imports so it stays runnable under `node --test` (type imports are erased).

export interface ScorableTweet {
  text: string;
  public_metrics?: {
    like_count: number;
    retweet_count: number;
    reply_count: number;
    impression_count: number;
  };
}

export interface PooledTweet {
  tweet: ScorableTweet;
  seedCategory: string;
}

// Common English words to ignore when extracting trending terms
export const STOP_WORDS = new Set([
  "the", "this", "that", "with", "from", "have", "been", "will", "just",
  "more", "about", "after", "would", "could", "should", "what", "when",
  "where", "which", "their", "there", "here", "they", "them", "than",
  "then", "some", "into", "your", "also", "very", "much", "most",
  "only", "even", "back", "over", "such", "like", "make", "know",
  "take", "come", "want", "look", "give", "good", "great", "first",
  "never", "still", "going", "being", "doing", "other", "every",
  "people", "think", "right", "these", "those", "thing", "really",
  "today", "years", "time", "need", "best", "world", "life", "work",
  "way", "new", "now", "out", "how", "all", "can", "her", "was",
  "one", "our", "get", "has", "him", "his", "not", "but", "had",
  "are", "for", "any", "its", "say", "she", "you", "did",
  "why", "too", "use", "who", "may", "let", "see", "got", "own",
  "yes", "yet", "same", "sure", "long", "big", "old", "last",
  "next", "real", "full", "keep", "help", "each", "both", "few",
  "many", "well", "read", "via", "per", "don", "doesn", "didn",
  "won", "isn", "aren", "wasn", "weren", "hasn", "haven", "hadn",
  "couldn", "wouldn", "shouldn", "http", "https", "amp", "and",
  // Common nouns/verbs that appear capitalized at sentence start
  "please", "state", "says", "said", "watch", "check", "join",
  "follow", "click", "share", "sign", "free", "open", "close", "live",
  "breaking", "update", "alert", "report", "must", "stop", "start",
  "show", "game", "play", "week", "year", "month", "day", "days",
  "city", "country", "man", "woman", "team", "group", "according",
  "video", "photo", "image", "news", "latest", "official",
  "president", "minister", "government", "national", "international",
  "million", "billion", "three", "four", "five", "number", "data",
  "high", "low", "top", "part", "case", "house", "school", "court",
  "south", "north", "east", "west", "central", "public", "local",
  "major", "global", "under", "found", "former", "deal",
  "plans", "ahead", "face", "head", "move", "call", "calls",
  "amid", "sets", "eyes", "push", "lead", "rise", "set",
  "told", "added", "asked", "made", "left", "end",
]);

// Generic bot-spam hashtags to filter out
export const SPAM_HASHTAGS = new Set([
  "#showbiz", "#celebrities", "#lifestyle", "#foryou", "#fyp",
  "#trending", "#viral", "#follow", "#followme", "#like",
  "#love", "#instagood", "#photooftheday", "#beautiful",
  "#happy", "#cute", "#tbt", "#repost", "#us", "#uk", "#ng",
  "#news", "#breaking", "#breakingnews", "#latest", "#update",
  "#latestnews", "#live", "#today", "#now", "#alert",
  "#sports", "#sport", "#entertainment", "#politics", "#business",
  "#technology", "#tech", "#health", "#science", "#education",
  "#music", "#movies", "#film", "#tv", "#television",
  "#football", "#soccer", "#basketball", "#cricket",
]);

const MIN_HASHTAG_MENTIONS = 2;
const MIN_TERM_MENTIONS = 3;
const MAX_NON_HASHTAG_TERMS = 5;
const MAX_TRENDS = 20;

function engagementOf(tweet: ScorableTweet): number {
  return (
    (tweet.public_metrics?.like_count || 0) +
    (tweet.public_metrics?.retweet_count || 0) +
    (tweet.public_metrics?.reply_count || 0)
  );
}

function toTrend(
  name: string,
  score: number,
  totalEngagement: number,
  count: number,
  category: string,
  relevanceScore: number
): TrendingTopic {
  return {
    name,
    query: encodeURIComponent(name),
    tweetVolume: Math.round(totalEngagement * 50 + count * 5000),
    url: `https://x.com/search?q=${encodeURIComponent(name)}`,
    viralityScore: Math.min(100, Math.round(score / 5)),
    relevanceScore,
    category,
  };
}

/**
 * Pool every tweet from every search, extract hashtags, @mentions and proper nouns,
 * then rank by frequency x average engagement. Hashtags and terms below the mention
 * thresholds are dropped, as are known bot-spam hashtags.
 */
export function scoreTrends(pooled: PooledTweet[]): TrendingTopic[] {
  const hashtagData = new Map<
    string,
    { count: number; totalEngagement: number; category: string; tweets: number }
  >();
  const mentionedTerms = new Map<
    string,
    { count: number; totalEngagement: number; category: string }
  >();

  for (const { tweet, seedCategory } of pooled) {
    const engagement = engagementOf(tweet);

    for (const tag of tweet.text.match(/#[\w\u0080-\uFFFF]+/g) || []) {
      const lower = tag.toLowerCase();
      const existing = hashtagData.get(lower) || {
        count: 0,
        totalEngagement: 0,
        category: seedCategory,
        tweets: 0,
      };
      existing.count += 1;
      existing.totalEngagement += engagement;
      existing.tweets += 1;
      hashtagData.set(lower, existing);
    }

    // @mentions of popular accounts become trends when enough tweets name them
    for (const mention of tweet.text.match(/@[\w]+/g) || []) {
      const lower = mention.toLowerCase();
      const existing = mentionedTerms.get(lower) || {
        count: 0,
        totalEngagement: 0,
        category: seedCategory,
      };
      existing.count += 1;
      existing.totalEngagement += engagement;
      mentionedTerms.set(lower, existing);
    }

    for (const noun of tweet.text.match(/\b[A-Z][\w'-]{2,}\b/g) || []) {
      if (STOP_WORDS.has(noun.toLowerCase())) continue;
      if (noun.length <= 3) continue;
      const existing = mentionedTerms.get(noun) || {
        count: 0,
        totalEngagement: 0,
        category: seedCategory,
      };
      existing.count += 1;
      existing.totalEngagement += engagement;
      mentionedTerms.set(noun, existing);
    }
  }

  const trends: TrendingTopic[] = [];

  for (const [tag, data] of hashtagData) {
    if (data.count < MIN_HASHTAG_MENTIONS) continue;
    if (SPAM_HASHTAGS.has(tag)) continue;
    const avgEngagement = data.totalEngagement / data.tweets;
    const score = data.count * 10 + avgEngagement;
    trends.push(toTrend(tag, score, data.totalEngagement, data.count, data.category, 50));
  }

  const sortedTerms = [...mentionedTerms.entries()]
    .filter(([, data]) => data.count >= MIN_TERM_MENTIONS)
    .sort(
      (a, b) =>
        b[1].count * 10 + b[1].totalEngagement - (a[1].count * 10 + a[1].totalEngagement)
    )
    .slice(0, MAX_NON_HASHTAG_TERMS);

  for (const [term, data] of sortedTerms) {
    if (hashtagData.has(`#${term.toLowerCase()}`)) continue;
    const score = data.count * 10 + data.totalEngagement;
    trends.push(toTrend(term, score, data.totalEngagement, data.count, data.category, 40));
  }

  trends.sort((a, b) => b.viralityScore - a.viralityScore);
  return trends.slice(0, MAX_TRENDS);
}

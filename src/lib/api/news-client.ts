import type { NewsArticle } from "@/types/trends";

// ── NewsAPI.org ──────────────────────────────────────────────────────
class NewsApiOrg {
  private apiKey: string;
  private base = "https://newsapi.org/v2";

  constructor() {
    this.apiKey = process.env.NEWS_API_KEY || "";
  }

  get enabled() {
    return !!this.apiKey;
  }

  async getTopHeadlines(category: string, country: string, pageSize: number): Promise<NewsArticle[]> {
    const params = new URLSearchParams({
      category,
      country,
      pageSize: String(pageSize),
      apiKey: this.apiKey,
    });
    const res = await fetch(`${this.base}/top-headlines?${params}`);
    if (!res.ok) return [];
    const data = await res.json();
    return (data.articles || []).map((a: Record<string, unknown>) => this.normalize(a));
  }

  async search(query: string, pageSize: number): Promise<NewsArticle[]> {
    const params = new URLSearchParams({
      q: query,
      sortBy: "publishedAt",
      language: "en",
      pageSize: String(pageSize),
      apiKey: this.apiKey,
    });
    const res = await fetch(`${this.base}/everything?${params}`);
    if (!res.ok) return [];
    const data = await res.json();
    return (data.articles || []).map((a: Record<string, unknown>) => this.normalize(a));
  }

  private normalize(a: Record<string, unknown>): NewsArticle {
    const source = a.source as { id?: string | null; name?: string } | undefined;
    return {
      title: String(a.title || ""),
      description: String(a.description || ""),
      url: String(a.url || ""),
      source: { id: source?.id ?? null, name: source?.name || "NewsAPI" },
      publishedAt: String(a.publishedAt || new Date().toISOString()),
      urlToImage: a.urlToImage ? String(a.urlToImage) : null,
    };
  }
}

// ── NewsData.io ──────────────────────────────────────────────────────
class NewsDataIo {
  private apiKey: string;
  private base = "https://newsdata.io/api/1";

  constructor() {
    this.apiKey = process.env.NEWSDATA_API_KEY || "";
  }

  get enabled() {
    return !!this.apiKey;
  }

  async getLatest(category: string, country: string, size: number): Promise<NewsArticle[]> {
    const params = new URLSearchParams({
      apikey: this.apiKey,
      category,
      country,
      language: "en",
      size: String(Math.min(size, 10)),
    });
    const res = await fetch(`${this.base}/latest?${params}`);
    if (!res.ok) return [];
    const data = await res.json();
    return (data.results || []).map((a: Record<string, unknown>) => this.normalize(a));
  }

  async search(query: string, size: number): Promise<NewsArticle[]> {
    const params = new URLSearchParams({
      apikey: this.apiKey,
      q: query,
      language: "en",
      size: String(Math.min(size, 10)),
    });
    const res = await fetch(`${this.base}/latest?${params}`);
    if (!res.ok) return [];
    const data = await res.json();
    return (data.results || []).map((a: Record<string, unknown>) => this.normalize(a));
  }

  private normalize(a: Record<string, unknown>): NewsArticle {
    const sourceId = Array.isArray(a.source_id) ? a.source_id[0] : a.source_id;
    const sourceName = Array.isArray(a.source_name) ? a.source_name[0] : a.source_name;
    return {
      title: String(a.title || ""),
      description: String(a.description || ""),
      url: String(a.link || ""),
      source: { id: sourceId ? String(sourceId) : null, name: sourceName ? String(sourceName) : "NewsData" },
      publishedAt: String(a.pubDate || new Date().toISOString()),
      urlToImage: a.image_url ? String(a.image_url) : null,
    };
  }
}

// ── GNews ────────────────────────────────────────────────────────────
class GNewsClient {
  private apiKey: string;
  private base = "https://gnews.io/api/v4";

  constructor() {
    this.apiKey = process.env.GNEWS_API_KEY || "";
  }

  get enabled() {
    return !!this.apiKey;
  }

  async getTopHeadlines(category: string, country: string, max: number): Promise<NewsArticle[]> {
    const params = new URLSearchParams({
      token: this.apiKey,
      topic: this.mapCategory(category),
      country,
      lang: "en",
      max: String(max),
    });
    const res = await fetch(`${this.base}/top-headlines?${params}`);
    if (!res.ok) return [];
    const data = await res.json();
    return (data.articles || []).map((a: Record<string, unknown>) => this.normalize(a));
  }

  async search(query: string, max: number): Promise<NewsArticle[]> {
    const params = new URLSearchParams({
      token: this.apiKey,
      q: query,
      lang: "en",
      max: String(max),
    });
    const res = await fetch(`${this.base}/search?${params}`);
    if (!res.ok) return [];
    const data = await res.json();
    return (data.articles || []).map((a: Record<string, unknown>) => this.normalize(a));
  }

  private mapCategory(category: string): string {
    const map: Record<string, string> = {
      technology: "technology",
      business: "business",
      sports: "sports",
      entertainment: "entertainment",
      science: "science",
      health: "health",
      general: "breaking-news",
    };
    return map[category] || "breaking-news";
  }

  private normalize(a: Record<string, unknown>): NewsArticle {
    const source = a.source as { name?: string; url?: string } | undefined;
    return {
      title: String(a.title || ""),
      description: String(a.description || ""),
      url: String(a.url || ""),
      source: { id: null, name: source?.name || "GNews" },
      publishedAt: String(a.publishedAt || new Date().toISOString()),
      urlToImage: a.image ? String(a.image) : null,
    };
  }
}

// ── Aggregator ───────────────────────────────────────────────────────
class NewsAggregator {
  private newsApi = new NewsApiOrg();
  private newsData = new NewsDataIo();
  private gnews = new GNewsClient();

  get enabledSources(): string[] {
    const sources: string[] = [];
    if (this.newsApi.enabled) sources.push("NewsAPI.org");
    if (this.newsData.enabled) sources.push("NewsData.io");
    if (this.gnews.enabled) sources.push("GNews");
    return sources;
  }

  async getTopHeadlines(params: {
    category?: string;
    country?: string;
    pageSize?: number;
  } = {}): Promise<NewsArticle[]> {
    const category = params.category || "technology";
    const country = params.country || "us";
    const perSource = Math.max(3, Math.ceil((params.pageSize || 15) / 3));

    const fetches: Promise<NewsArticle[]>[] = [];

    if (this.newsApi.enabled) {
      fetches.push(this.newsApi.getTopHeadlines(category, country, perSource).catch(() => []));
    }
    if (this.newsData.enabled) {
      fetches.push(this.newsData.getLatest(category, country, perSource).catch(() => []));
    }
    if (this.gnews.enabled) {
      fetches.push(this.gnews.getTopHeadlines(category, country, perSource).catch(() => []));
    }

    if (fetches.length === 0) return this.getMockNews();

    const results = await Promise.all(fetches);
    return this.deduplicateAndSort(results.flat(), params.pageSize || 15);
  }

  async search(params: {
    query: string;
    pageSize?: number;
  }): Promise<NewsArticle[]> {
    const perSource = Math.max(3, Math.ceil((params.pageSize || 15) / 3));

    const fetches: Promise<NewsArticle[]>[] = [];

    if (this.newsApi.enabled) {
      fetches.push(this.newsApi.search(params.query, perSource).catch(() => []));
    }
    if (this.newsData.enabled) {
      fetches.push(this.newsData.search(params.query, perSource).catch(() => []));
    }
    if (this.gnews.enabled) {
      fetches.push(this.gnews.search(params.query, perSource).catch(() => []));
    }

    if (fetches.length === 0) return this.getMockNews();

    const results = await Promise.all(fetches);
    return this.deduplicateAndSort(results.flat(), params.pageSize || 15);
  }

  private deduplicateAndSort(articles: NewsArticle[], limit: number): NewsArticle[] {
    // Deduplicate by normalized title (lowercase, stripped of extra spaces)
    const seen = new Set<string>();
    const unique: NewsArticle[] = [];

    for (const article of articles) {
      if (!article.title) continue;
      const key = article.title.toLowerCase().replace(/\s+/g, " ").trim();
      if (seen.has(key)) continue;
      seen.add(key);
      unique.push(article);
    }

    // Sort by newest first
    unique.sort(
      (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );

    return unique.slice(0, limit);
  }

  private getMockNews(): NewsArticle[] {
    return [
      {
        title: "AI Revolution: New Models Break Records in Reasoning Tasks",
        description: "Latest AI models show unprecedented capabilities in complex reasoning, coding, and creative tasks.",
        url: "https://example.com/ai-revolution",
        source: { id: null, name: "TechCrunch" },
        publishedAt: new Date(Date.now() - 3600000).toISOString(),
        urlToImage: null,
      },
      {
        title: "Crypto Market Surges as Institutional Adoption Grows",
        description: "Major financial institutions announce new cryptocurrency investment products.",
        url: "https://example.com/crypto-surge",
        source: { id: null, name: "Bloomberg" },
        publishedAt: new Date(Date.now() - 7200000).toISOString(),
        urlToImage: null,
      },
      {
        title: "Remote Work Trends: Companies Embrace Hybrid Models",
        description: "Survey reveals 73% of companies plan to maintain hybrid work arrangements.",
        url: "https://example.com/remote-work",
        source: { id: null, name: "Forbes" },
        publishedAt: new Date(Date.now() - 10800000).toISOString(),
        urlToImage: null,
      },
      {
        title: "Startup Funding Hits New Highs in Q1 2026",
        description: "Venture capital investments reach record levels with AI startups leading the charge.",
        url: "https://example.com/startup-funding",
        source: { id: null, name: "Reuters" },
        publishedAt: new Date(Date.now() - 14400000).toISOString(),
        urlToImage: null,
      },
      {
        title: "Climate Tech Innovations Promise Carbon-Neutral Future",
        description: "Breakthrough technologies in carbon capture and renewable energy gain momentum.",
        url: "https://example.com/climate-tech",
        source: { id: null, name: "The Verge" },
        publishedAt: new Date(Date.now() - 18000000).toISOString(),
        urlToImage: null,
      },
      {
        title: "Social Media Platforms Roll Out Creator Monetization Updates",
        description: "X, YouTube, and TikTok announce enhanced revenue sharing for content creators.",
        url: "https://example.com/creator-monetization",
        source: { id: null, name: "The Information" },
        publishedAt: new Date(Date.now() - 21600000).toISOString(),
        urlToImage: null,
      },
    ];
  }
}

export const newsClient = new NewsAggregator();

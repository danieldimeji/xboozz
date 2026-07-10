import { NextResponse } from "next/server";
import { newsClient } from "@/lib/api/news-client";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category") || "technology";
    const country = searchParams.get("country") || "us";
    const query = searchParams.get("q");

    let articles;
    if (query) {
      articles = await newsClient.search({ query, pageSize: 15 });
    } else {
      articles = await newsClient.getTopHeadlines({
        category,
        country,
        pageSize: 15,
      });
    }

    return NextResponse.json({
      data: articles,
      success: true,
      sources: newsClient.enabledSources,
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to fetch news", success: false },
      { status: 500 }
    );
  }
}

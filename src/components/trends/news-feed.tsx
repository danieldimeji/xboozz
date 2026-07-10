"use client";

import Link from "next/link";
import { ExternalLink, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatRelativeTime } from "@/lib/utils";
import type { NewsArticle } from "@/types/trends";

interface NewsFeedProps {
  articles: NewsArticle[];
}

export function NewsFeed({ articles }: NewsFeedProps) {
  return (
    <div className="space-y-2">
      {articles.map((article, i) => (
        <Card key={i} className="transition-colors hover:bg-accent/5">
          <CardContent className="p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-medium text-primary">
                    {article.source.name}
                  </span>
                  <span className="text-[10px] text-muted-foreground">
                    {formatRelativeTime(article.publishedAt)}
                  </span>
                </div>
                <h3 className="mt-1 line-clamp-2 text-sm font-medium">
                  {article.title}
                </h3>
                {article.description && (
                  <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                    {article.description}
                  </p>
                )}
              </div>
              <div className="flex shrink-0 flex-col gap-1">
                <Link
                  href={`/generate?topic=${encodeURIComponent(article.title)}&format=single-tweet`}
                >
                  <Button size="sm" variant="outline" className="h-7 text-xs">
                    <Sparkles className="mr-1 h-3 w-3" />
                    Use Topic
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
      {articles.length === 0 && (
        <p className="py-8 text-center text-sm text-muted-foreground">
          No news articles available
        </p>
      )}
    </div>
  );
}

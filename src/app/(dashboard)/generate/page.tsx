"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { ContentGeneratorForm } from "@/components/generate/content-generator-form";
import { DraftCard } from "@/components/generate/draft-card";
import { ThreadBuilder } from "@/components/generate/thread-builder";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles } from "lucide-react";
import { useGenerateTweet, useGenerateThread } from "@/hooks/use-generate";
import { useDraftStore } from "@/stores/draft-store";
import type { ContentFormat } from "@/types/content";

function GenerateContent() {
  const searchParams = useSearchParams();
  const defaultTopic = searchParams.get("topic") || "";
  const defaultFormat = (searchParams.get("format") || "single-tweet") as ContentFormat;

  const tweetMutation = useGenerateTweet();
  const threadMutation = useGenerateThread();
  const { tweetDrafts, threadDrafts, addTweetDrafts, addThreadDraft } = useDraftStore();

  const isLoading = tweetMutation.isPending || threadMutation.isPending;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Content Generator"
        description="AI-powered content creation for maximum engagement"
      />

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Card>
            <CardContent className="p-5">
              <ContentGeneratorForm
                defaultTopic={defaultTopic}
                defaultFormat={defaultFormat}
                isLoading={isLoading}
                onGenerateTweet={async (params) => {
                  const data = await tweetMutation.mutateAsync(params);
                  addTweetDrafts(data);
                }}
                onGenerateThread={async (params) => {
                  const data = await threadMutation.mutateAsync(params);
                  addThreadDraft(data);
                }}
              />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4 lg:col-span-3">
          {tweetMutation.data && tweetMutation.data.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-sm font-medium text-muted-foreground">
                Generated Tweets
              </h2>
              {tweetMutation.data.map((draft, i) => (
                <DraftCard
                  key={draft.id}
                  draft={draft}
                  index={i}
                  total={tweetMutation.data!.length}
                />
              ))}
            </div>
          )}

          {threadMutation.data && (
            <div className="space-y-3">
              <h2 className="text-sm font-medium text-muted-foreground">
                Generated Thread
              </h2>
              <ThreadBuilder thread={threadMutation.data} />
            </div>
          )}

          {!tweetMutation.data && !threadMutation.data && !isLoading && (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-16">
                <Sparkles className="h-12 w-12 text-muted-foreground/30" />
                <h3 className="mt-4 text-lg font-semibold">Ready to Create</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Enter a topic and generate AI-powered content
                </p>
              </CardContent>
            </Card>
          )}

          {tweetMutation.isError && (
            <Card className="border-destructive/50">
              <CardContent className="p-4 text-sm text-destructive">
                Error: {tweetMutation.error?.message || "Failed to generate tweets"}
              </CardContent>
            </Card>
          )}

          {threadMutation.isError && (
            <Card className="border-destructive/50">
              <CardContent className="p-4 text-sm text-destructive">
                Error: {threadMutation.error?.message || "Failed to generate thread"}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

export default function GeneratePage() {
  return (
    <Suspense>
      <GenerateContent />
    </Suspense>
  );
}

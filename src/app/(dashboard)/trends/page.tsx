"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PageHeader } from "@/components/shared/page-header";
import { TrendingTopicsList } from "@/components/trends/trending-topics-list";
import { NewsFeed } from "@/components/trends/news-feed";
import { EventsTimeline } from "@/components/trends/events-timeline";
import { useTrends } from "@/hooks/use-trends";
import { useNews } from "@/hooks/use-news";
import { useEvents } from "@/hooks/use-events";
import { useSettingsStore } from "@/stores/settings-store";
import { COUNTRIES } from "@/lib/constants";
import { Skeleton } from "@/components/ui/skeleton";

export default function TrendsPage() {
  const country = useSettingsStore((s) => s.country);
  const setCountry = useSettingsStore((s) => s.setCountry);
  const { data: trends, isLoading: trendsLoading } = useTrends();
  const { data: news, isLoading: newsLoading } = useNews();
  const { data: events, isLoading: eventsLoading } = useEvents();

  const currentCountry = COUNTRIES.find((c) => c.code === country);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <PageHeader
          title="Trends & Events"
          description="Discover trending topics, current news, and upcoming events for content creation"
        />
        <Select value={country} onValueChange={setCountry}>
          <SelectTrigger className="w-[200px] shrink-0">
            <SelectValue>
              {currentCountry
                ? `${currentCountry.flag} ${currentCountry.label}`
                : "Select country"}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            {COUNTRIES.map((c) => (
              <SelectItem key={c.code} value={c.code}>
                {c.flag} {c.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Tabs defaultValue="trends" className="space-y-4">
        <TabsList>
          <TabsTrigger value="trends">Trending Topics</TabsTrigger>
          <TabsTrigger value="news">News Feed</TabsTrigger>
          <TabsTrigger value="events">Upcoming Events</TabsTrigger>
        </TabsList>

        <TabsContent value="trends" className="space-y-4">
          {trendsLoading ? (
            <div className="space-y-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="h-24 w-full" />
              ))}
            </div>
          ) : (
            <TrendingTopicsList trends={trends || []} />
          )}
        </TabsContent>

        <TabsContent value="news" className="space-y-4">
          {newsLoading ? (
            <div className="space-y-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="h-24 w-full" />
              ))}
            </div>
          ) : (
            <NewsFeed articles={news || []} />
          )}
        </TabsContent>

        <TabsContent value="events" className="space-y-4">
          {eventsLoading ? (
            <div className="space-y-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="h-20 w-full" />
              ))}
            </div>
          ) : (
            <EventsTimeline events={events || []} />
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

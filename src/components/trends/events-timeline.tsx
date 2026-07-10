"use client";

import Link from "next/link";
import {
  Trophy,
  Cpu,
  Gift,
  Clapperboard,
  Briefcase,
  CircleDot,
  Sparkles,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { UpcomingEvent } from "@/types/trends";

const categoryIcons: Record<string, React.ElementType> = {
  sports: Trophy,
  tech: Cpu,
  holiday: Gift,
  entertainment: Clapperboard,
  business: Briefcase,
  other: CircleDot,
};

const categoryColors: Record<string, string> = {
  sports: "text-green-500 bg-green-500/10",
  tech: "text-blue-500 bg-blue-500/10",
  holiday: "text-red-500 bg-red-500/10",
  entertainment: "text-purple-500 bg-purple-500/10",
  business: "text-yellow-500 bg-yellow-500/10",
  other: "text-gray-500 bg-gray-500/10",
};

interface EventsTimelineProps {
  events: UpcomingEvent[];
}

export function EventsTimeline({ events }: EventsTimelineProps) {
  return (
    <div className="space-y-2">
      {events.map((event) => {
        const Icon = categoryIcons[event.category] || CircleDot;
        const color = categoryColors[event.category] || categoryColors.other;

        return (
          <Card key={event.id} className="transition-colors hover:bg-accent/5">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                    color
                  )}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold">{event.name}</h3>
                    <Badge
                      variant={event.daysUntil <= 3 ? "default" : "secondary"}
                      className="shrink-0 text-[10px]"
                    >
                      {event.daysUntil === 0
                        ? "Today!"
                        : event.daysUntil === 1
                        ? "Tomorrow"
                        : `${event.daysUntil} days`}
                    </Badge>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {event.contentSuggestion}
                  </p>
                  <Link
                    href={`/generate?topic=${encodeURIComponent(event.name)}&format=single-tweet`}
                  >
                    <Button
                      size="sm"
                      variant="ghost"
                      className="mt-2 h-7 text-xs text-primary"
                    >
                      <Sparkles className="mr-1 h-3 w-3" />
                      Prepare Content
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
      {events.length === 0 && (
        <p className="py-8 text-center text-sm text-muted-foreground">
          No upcoming events
        </p>
      )}
    </div>
  );
}

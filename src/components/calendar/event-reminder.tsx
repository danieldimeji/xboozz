"use client";

import Link from "next/link";
import { Bell, Sparkles, X } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { UpcomingEvent } from "@/types/trends";

interface EventReminderProps {
  events: UpcomingEvent[];
}

export function EventReminder({ events }: EventReminderProps) {
  const upcoming = events.filter((e) => e.daysUntil <= 7);

  if (upcoming.length === 0) return null;

  return (
    <div className="space-y-2">
      <h3 className="flex items-center gap-2 text-sm font-medium">
        <Bell className="h-4 w-4 text-orange-500" />
        Upcoming Events
      </h3>
      {upcoming.map((event) => (
        <Card key={event.id} className="border-orange-500/20 bg-orange-500/5">
          <CardContent className="p-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-sm font-medium">{event.name}</p>
                <p className="text-xs text-muted-foreground">
                  {event.daysUntil === 0
                    ? "Today!"
                    : event.daysUntil === 1
                    ? "Tomorrow"
                    : `In ${event.daysUntil} days`}{" "}
                  - {event.contentSuggestion}
                </p>
              </div>
              <Link
                href={`/generate?topic=${encodeURIComponent(event.name)}`}
              >
                <Button size="sm" variant="outline" className="h-7 shrink-0 text-xs">
                  <Sparkles className="mr-1 h-3 w-3" />
                  Create
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

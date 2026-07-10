import { NextResponse } from "next/server";
import { MAJOR_EVENTS } from "@/lib/constants";
import type { UpcomingEvent } from "@/types/trends";

export async function GET() {
  try {
    const now = new Date();
    const events: UpcomingEvent[] = [];

    for (const event of MAJOR_EVENTS) {
      let eventDate = new Date(now.getFullYear(), event.month - 1, event.day);

      // If the event has already passed this year, look at next year
      if (eventDate < now) {
        eventDate = new Date(now.getFullYear() + 1, event.month - 1, event.day);
      }

      const daysUntil = Math.ceil(
        (eventDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
      );

      // Only include events within the next 90 days
      if (daysUntil <= 90) {
        events.push({
          id: `${event.name}-${eventDate.getFullYear()}`,
          name: event.name,
          date: eventDate.toISOString().split("T")[0],
          category: event.category,
          daysUntil,
          contentSuggestion: getContentSuggestion(event.name, event.category, daysUntil),
        });
      }
    }

    events.sort((a, b) => a.daysUntil - b.daysUntil);

    return NextResponse.json({ data: events, success: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to fetch events", success: false },
      { status: 500 }
    );
  }
}

function getContentSuggestion(name: string, category: string, daysUntil: number): string {
  if (daysUntil <= 1) return `Create real-time content about ${name} today!`;
  if (daysUntil <= 3) return `Prepare hype content for ${name} - it's almost here!`;
  if (daysUntil <= 7) return `Start building anticipation content for ${name} this week.`;
  if (daysUntil <= 14) return `Plan your ${name} content strategy for next week.`;

  const categoryTips: Record<string, string> = {
    sports: `Draft predictions and analysis threads about ${name}.`,
    tech: `Create tech roundup content leading up to ${name}.`,
    holiday: `Plan seasonal content and promotions for ${name}.`,
    entertainment: `Build engagement with ${name} countdown content.`,
    business: `Prepare business insights and deals content for ${name}.`,
  };

  return categoryTips[category] || `Start planning content for ${name}.`;
}

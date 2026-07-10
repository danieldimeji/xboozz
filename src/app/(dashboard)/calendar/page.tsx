"use client";

import { PageHeader } from "@/components/shared/page-header";
import { ContentCalendar } from "@/components/calendar/content-calendar";
import { EventReminder } from "@/components/calendar/event-reminder";
import { useEvents } from "@/hooks/use-events";

export default function CalendarPage() {
  const { data: events } = useEvents();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Content Calendar"
        description="Plan and schedule your content for maximum impact"
      />

      <div className="grid gap-6 lg:grid-cols-4">
        <div className="lg:col-span-3">
          <ContentCalendar />
        </div>
        <div>
          <EventReminder events={events || []} />
        </div>
      </div>
    </div>
  );
}

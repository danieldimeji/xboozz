export interface CalendarEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  time?: string;
  type: "post" | "thread" | "event-reminder" | "milestone";
  status: "draft" | "scheduled" | "published";
  linkedDraft?: string;
  color?: string;
}

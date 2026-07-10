import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CalendarEvent } from "@/types/calendar";
import { generateId } from "@/lib/utils";

interface CalendarState {
  events: CalendarEvent[];
  addEvent: (event: Omit<CalendarEvent, "id">) => CalendarEvent;
  updateEvent: (id: string, event: Partial<CalendarEvent>) => void;
  removeEvent: (id: string) => void;
  getEventsForDate: (date: string) => CalendarEvent[];
}

export const useCalendarStore = create<CalendarState>()(
  persist(
    (set, get) => ({
      events: [],
      addEvent: (event) => {
        const newEvent = { ...event, id: generateId() };
        set((state) => ({ events: [...state.events, newEvent] }));
        return newEvent;
      },
      updateEvent: (id, updates) =>
        set((state) => ({
          events: state.events.map((e) =>
            e.id === id ? { ...e, ...updates } : e
          ),
        })),
      removeEvent: (id) =>
        set((state) => ({
          events: state.events.filter((e) => e.id !== id),
        })),
      getEventsForDate: (date) =>
        get().events.filter((e) => e.date === date),
    }),
    { name: "xboozz-calendar" }
  )
);

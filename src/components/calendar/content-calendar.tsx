"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Plus, Trash2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { CALENDAR_EVENT_COLORS } from "@/lib/constants";
import { useCalendarStore } from "@/stores/calendar-store";
import { CreateEventDialog } from "./create-event-dialog";

export function ContentCalendar() {
  const { events, removeEvent } = useCalendarStore();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string>("");

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date().toISOString().split("T")[0];

  const monthName = currentDate.toLocaleString("default", {
    month: "long",
    year: "numeric",
  });

  const prevMonth = () =>
    setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () =>
    setCurrentDate(new Date(year, month + 1, 1));

  const getDayEvents = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return events.filter((e) => e.date === dateStr);
  };

  const handleDayClick = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    setSelectedDate(dateStr);
    setDialogOpen(true);
  };

  const cells = [];
  // Empty cells for days before the first day
  for (let i = 0; i < firstDay; i++) {
    cells.push(<div key={`empty-${i}`} className="h-24 border-b border-r border-border/50" />);
  }
  // Day cells
  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const dayEvents = getDayEvents(day);
    const isToday = dateStr === today;

    cells.push(
      <div
        key={day}
        className="relative h-24 cursor-pointer border-b border-r border-border/50 p-1 transition-colors hover:bg-accent/5"
        onClick={() => handleDayClick(day)}
      >
        <span
          className={cn(
            "inline-flex h-6 w-6 items-center justify-center rounded-full text-xs",
            isToday && "bg-primary text-primary-foreground font-bold"
          )}
        >
          {day}
        </span>
        <div className="mt-0.5 space-y-0.5">
          {dayEvents.slice(0, 3).map((event) => (
            <div
              key={event.id}
              className={cn(
                "flex items-center justify-between rounded px-1 py-0.5 text-[9px] font-medium text-white",
                CALENDAR_EVENT_COLORS[event.type] || "bg-gray-500"
              )}
              onClick={(e) => e.stopPropagation()}
            >
              <span className="truncate">{event.title}</span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  removeEvent(event.id);
                }}
                className="ml-1 shrink-0 opacity-0 hover:opacity-100 group-hover:opacity-100"
              >
                <Trash2 className="h-2.5 w-2.5" />
              </button>
            </div>
          ))}
          {dayEvents.length > 3 && (
            <span className="text-[9px] text-muted-foreground">
              +{dayEvents.length - 3} more
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-3">
          <CardTitle className="text-base font-medium">{monthName}</CardTitle>
          <div className="flex items-center gap-2">
            <Button size="icon" variant="ghost" className="h-7 w-7" onClick={prevMonth}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              size="sm"
              variant="ghost"
              className="text-xs"
              onClick={() => setCurrentDate(new Date())}
            >
              Today
            </Button>
            <Button size="icon" variant="ghost" className="h-7 w-7" onClick={nextMonth}>
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button
              size="sm"
              onClick={() => {
                setSelectedDate(today);
                setDialogOpen(true);
              }}
            >
              <Plus className="mr-1 h-3.5 w-3.5" />
              Add
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {/* Day of week headers */}
          <div className="grid grid-cols-7 border-b">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
              <div
                key={d}
                className="border-r border-border/50 px-2 py-1.5 text-center text-[10px] font-medium text-muted-foreground"
              >
                {d}
              </div>
            ))}
          </div>
          {/* Calendar grid */}
          <div className="grid grid-cols-7">{cells}</div>
        </CardContent>
      </Card>

      <CreateEventDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        defaultDate={selectedDate}
      />
    </>
  );
}

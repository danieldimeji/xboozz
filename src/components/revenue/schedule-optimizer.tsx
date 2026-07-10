"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { DAYS_OF_WEEK } from "@/lib/constants";
import type { ScheduleOptimization } from "@/types/analytics";

interface ScheduleOptimizerProps {
  data: ScheduleOptimization;
}

export function ScheduleOptimizer({ data }: ScheduleOptimizerProps) {
  const hours = Array.from({ length: 24 }, (_, i) => i);

  const getColor = (engagement: number) => {
    if (engagement >= 80) return "bg-primary/80";
    if (engagement >= 60) return "bg-primary/50";
    if (engagement >= 40) return "bg-primary/30";
    if (engagement >= 20) return "bg-primary/15";
    return "bg-muted/30";
  };

  const getCellValue = (day: number, hour: number) => {
    const cell = data.heatmap.find((c) => c.day === day && c.hour === hour);
    return cell?.engagement || 0;
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-medium">
          Optimal Posting Schedule
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <div className="min-w-[600px]">
            {/* Hour labels */}
            <div className="mb-1 flex">
              <div className="w-16 shrink-0" />
              {hours.filter((_, i) => i % 3 === 0).map((h) => (
                <div
                  key={h}
                  className="flex-1 text-center text-[9px] text-muted-foreground"
                  style={{ minWidth: 0 }}
                >
                  {h === 0 ? "12a" : h < 12 ? `${h}a` : h === 12 ? "12p" : `${h - 12}p`}
                </div>
              ))}
            </div>

            {/* Heatmap grid */}
            {DAYS_OF_WEEK.map((day, dayIdx) => (
              <div key={day} className="mb-0.5 flex items-center">
                <div className="w-16 shrink-0 text-[10px] text-muted-foreground">
                  {day.slice(0, 3)}
                </div>
                <div className="flex flex-1 gap-0.5">
                  {hours.map((hour) => {
                    const value = getCellValue(dayIdx, hour);
                    return (
                      <div
                        key={hour}
                        className={cn(
                          "h-5 flex-1 rounded-[2px] transition-colors",
                          getColor(value)
                        )}
                        title={`${day} ${hour}:00 - Engagement: ${value}`}
                      />
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="mt-3 flex items-center justify-center gap-2">
          <span className="text-[10px] text-muted-foreground">Low</span>
          <div className="flex gap-0.5">
            {["bg-muted/30", "bg-primary/15", "bg-primary/30", "bg-primary/50", "bg-primary/80"].map((c) => (
              <div key={c} className={cn("h-3 w-6 rounded-sm", c)} />
            ))}
          </div>
          <span className="text-[10px] text-muted-foreground">High</span>
        </div>

        {/* Best times */}
        <div className="mt-4 space-y-2">
          <h4 className="text-xs font-medium">Best Posting Times</h4>
          <div className="flex flex-wrap gap-2">
            {data.bestTimes.slice(0, 5).map((t, i) => (
              <Badge key={i} variant="secondary" className="text-[10px]">
                {t.day} {t.hour}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

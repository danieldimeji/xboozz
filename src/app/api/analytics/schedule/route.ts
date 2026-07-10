import { NextResponse } from "next/server";
import type { ScheduleOptimization, ScheduleHeatmapCell } from "@/types/analytics";

/**
 * SIMULATED DATA — this heatmap is not derived from your audience.
 *
 * It encodes general engagement heuristics (weekday commute peaks, lunch, evening)
 * rather than analyzing your own posting history. Real optimization needs per-account
 * post-time vs engagement history. See README "Data sources".
 */
export async function GET() {
  try {
    // Generate schedule heatmap data
    // In production, this would analyze actual tweet posting times vs engagement
    const heatmap: ScheduleHeatmapCell[] = [];

    for (let day = 0; day < 7; day++) {
      for (let hour = 0; hour < 24; hour++) {
        let engagement = 0;
        // Simulate engagement patterns
        const isWeekday = day < 5;

        if (isWeekday) {
          if (hour >= 8 && hour <= 10) engagement = 70 + Math.random() * 30;
          else if (hour >= 12 && hour <= 13) engagement = 60 + Math.random() * 25;
          else if (hour >= 17 && hour <= 20) engagement = 65 + Math.random() * 35;
          else if (hour >= 6 && hour <= 22) engagement = 20 + Math.random() * 30;
          else engagement = Math.random() * 15;
        } else {
          if (hour >= 10 && hour <= 14) engagement = 55 + Math.random() * 30;
          else if (hour >= 18 && hour <= 21) engagement = 50 + Math.random() * 25;
          else if (hour >= 8 && hour <= 22) engagement = 15 + Math.random() * 25;
          else engagement = Math.random() * 10;
        }

        heatmap.push({ day, hour, engagement: Math.round(engagement) });
      }
    }

    const data: ScheduleOptimization = {
      heatmap,
      recommendations: [
        "Post between 8-10 AM EST on weekdays for maximum reach",
        "Lunch hour (12-1 PM) is a strong secondary posting window",
        "Evening engagement peaks at 6-8 PM — great for threads and longer content",
        "Weekend mornings (10 AM-12 PM) work well for casual, personal content",
        "Avoid posting between 11 PM-6 AM — engagement drops 80%",
      ],
      bestTimes: [
        { day: "Tuesday", hour: "9:00 AM", score: 95 },
        { day: "Wednesday", hour: "8:30 AM", score: 92 },
        { day: "Thursday", hour: "6:00 PM", score: 90 },
        { day: "Monday", hour: "12:00 PM", score: 87 },
        { day: "Friday", hour: "9:00 AM", score: 85 },
      ],
    };

    return NextResponse.json({ data, success: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to fetch schedule data", success: false },
      { status: 500 }
    );
  }
}

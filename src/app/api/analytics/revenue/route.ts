import { NextResponse } from "next/server";
import type { RevenueProjection } from "@/types/analytics";

/**
 * SIMULATED DATA — this route does not reflect real earnings.
 *
 * It applies published X creator-monetization rates to a hardcoded impression
 * baseline. Producing a real projection needs historical per-account payout data,
 * which the X free tier does not expose. See README "Data sources".
 */
export async function GET() {
  try {
    // Revenue estimation model based on X's creator monetization
    // Rates: ~$0.02-$0.10 per 1K impressions for Premium subscribers
    const baseImpressions = 250000; // Monthly impressions estimate
    const impressionRate = 0.05; // $0.05 per 1K impressions (mid-range)
    const impressionRevenue = (baseImpressions / 1000) * impressionRate;

    const subscriptionRevenue = 45; // Example subscription revenue
    const tipsRevenue = 25; // Example tips/donations

    const currentMonthly = impressionRevenue + subscriptionRevenue + tipsRevenue;
    const growthRate = 15.5; // 15.5% monthly growth
    const projectedMonthly = currentMonthly * (1 + growthRate / 100);
    const projectedYearly = currentMonthly * 12 * (1 + growthRate / 100);

    // Generate 6 months of historical data
    const historicalData = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date();
      d.setMonth(d.getMonth() - i);
      const monthlyRevenue = currentMonthly * (1 - i * 0.12) + Math.random() * 20;
      historicalData.push({
        date: d.toISOString().split("T")[0].substring(0, 7),
        revenue: Math.max(0, monthlyRevenue),
      });
    }

    // Add projected months
    for (let i = 1; i <= 3; i++) {
      const d = new Date();
      d.setMonth(d.getMonth() + i);
      historicalData.push({
        date: d.toISOString().split("T")[0].substring(0, 7),
        revenue: currentMonthly * Math.pow(1 + growthRate / 100, i),
      });
    }

    const data: RevenueProjection = {
      currentMonthly,
      projectedMonthly,
      projectedYearly,
      growthRate,
      breakdown: {
        impressionRevenue,
        subscriptionRevenue,
        tipsRevenue,
      },
      historicalData,
    };

    return NextResponse.json({ data, success: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to calculate revenue", success: false },
      { status: 500 }
    );
  }
}

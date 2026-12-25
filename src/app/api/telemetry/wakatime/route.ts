import { NextResponse } from "next/server";
import { TELEMETRY_DEFAULTS } from "@/data/portfolio";

export async function GET() {
  const apiKey = process.env.WAKATIME_API_KEY;

  if (!apiKey) {
    return NextResponse.json({
      source: "snapshot",
      ...TELEMETRY_DEFAULTS.wakatime,
    });
  }

  try {
    const auth = Buffer.from(apiKey).toString("base64");
    const res = await fetch(
      "https://wakatime.com/api/v1/users/current/stats/last_7_days",
      {
        headers: { Authorization: `Basic ${auth}` },
        next: { revalidate: 300 },
      }
    );

    if (!res.ok) {
      throw new Error(`WakaTime API failed: ${res.status}`);
    }

    const payload = await res.json();
    const totalSeconds = payload?.data?.total_seconds ?? 0;
    const dailyAvgSeconds = payload?.data?.daily_average ?? 0;

    return NextResponse.json({
      source: "live",
      totalWeekHrs: Math.round(totalSeconds / 3600) || TELEMETRY_DEFAULTS.wakatime.totalWeekHrs,
      dailyAvgHrs: Math.round(dailyAvgSeconds / 3600) || TELEMETRY_DEFAULTS.wakatime.dailyAvgHrs,
      bestDayHrs: TELEMETRY_DEFAULTS.wakatime.bestDayHrs,
      allTimeHrs: TELEMETRY_DEFAULTS.wakatime.allTimeHrs,
    });
  } catch {
    return NextResponse.json({
      source: "snapshot",
      ...TELEMETRY_DEFAULTS.wakatime,
    });
  }
}

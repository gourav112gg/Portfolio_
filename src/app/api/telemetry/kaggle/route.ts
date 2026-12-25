import { NextResponse } from "next/server";
import { TELEMETRY_DEFAULTS } from "@/data/portfolio";

export async function GET() {
  const username = process.env.KAGGLE_USERNAME;
  const key = process.env.KAGGLE_KEY;

  if (!username || !key) {
    return NextResponse.json({
      source: "snapshot",
      ...TELEMETRY_DEFAULTS.kaggle,
    });
  }

  try {
    const auth = Buffer.from(`${username}:${key}`).toString("base64");
    const res = await fetch(
      `https://www.kaggle.com/api/v1/datasets/list?user=${encodeURIComponent(username)}`,
      {
        headers: { Authorization: `Basic ${auth}` },
        next: { revalidate: 600 },
      }
    );

    if (!res.ok) {
      throw new Error(`Kaggle API failed: ${res.status}`);
    }

    const datasets = await res.json();
    return NextResponse.json({
      source: "live",
      ...TELEMETRY_DEFAULTS.kaggle,
      datasetsCount: Array.isArray(datasets)
        ? datasets.length
        : TELEMETRY_DEFAULTS.kaggle.datasetsCount,
    });
  } catch {
    return NextResponse.json({
      source: "snapshot",
      ...TELEMETRY_DEFAULTS.kaggle,
    });
  }
}

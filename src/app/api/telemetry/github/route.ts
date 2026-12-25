import { NextResponse } from "next/server";
import { TELEMETRY_DEFAULTS } from "@/data/portfolio";

export async function GET() {
  const username = process.env.GITHUB_USERNAME || TELEMETRY_DEFAULTS.github.username;
  const token = process.env.GITHUB_TOKEN;

  if (!token) {
    return NextResponse.json({
      source: "snapshot",
      ...TELEMETRY_DEFAULTS.github,
    });
  }

  try {
    const headers: HeadersInit = {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
    };

    const userRes = await fetch(`https://api.github.com/users/${username}`, {
      headers,
      next: { revalidate: 300 },
    });

    if (!userRes.ok) {
      throw new Error(`GitHub user fetch failed: ${userRes.status}`);
    }

    const userData = await userRes.json();

    return NextResponse.json({
      source: "live",
      ...TELEMETRY_DEFAULTS.github,
      username,
      followers: userData.followers ?? TELEMETRY_DEFAULTS.github.followers,
      repositories: userData.public_repos ?? TELEMETRY_DEFAULTS.github.repositories,
    });
  } catch {
    return NextResponse.json({
      source: "snapshot",
      ...TELEMETRY_DEFAULTS.github,
    });
  }
}

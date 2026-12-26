import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import {
  DEFAULT_PORTFOLIO_CONTENT,
  PortfolioContent,
  mergePortfolioContent,
} from "@/lib/cms-types";
import { isAdminAuthenticated } from "@/lib/admin-auth";

const STORE_PATH = path.join(process.cwd(), "src", "data", "cms-store.json");

async function readStore(): Promise<{
  content: PortfolioContent;
  source: "disk" | "default";
}> {
  try {
    const raw = await fs.readFile(STORE_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<PortfolioContent>;
    return {
      content: mergePortfolioContent(parsed),
      source: "disk",
    };
  } catch {
    return {
      content: DEFAULT_PORTFOLIO_CONTENT,
      source: "default",
    };
  }
}

async function writeStore(payload: Partial<PortfolioContent>) {
  const merged = mergePortfolioContent(payload);

  try {
    await fs.mkdir(path.dirname(STORE_PATH), { recursive: true });
    await fs.writeFile(STORE_PATH, JSON.stringify(merged, null, 2), "utf-8");
    return NextResponse.json({
      ok: true,
      persisted: "disk" as const,
      content: merged,
    });
  } catch {
    return NextResponse.json({
      ok: true,
      persisted: "client-only" as const,
      content: merged,
    });
  }
}

export async function GET() {
  const { content, source } = await readStore();
  return NextResponse.json({
    ok: true,
    source,
    content,
  });
}

export async function PUT(request: NextRequest) {
  if (!isAdminAuthenticated(request)) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = (await request.json()) as Partial<PortfolioContent>;
    return await writeStore(body);
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload" }, { status: 400 });
  }
}

export async function POST(request: NextRequest) {
  if (!isAdminAuthenticated(request)) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = (await request.json()) as Partial<PortfolioContent>;
    return await writeStore(body);
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload" }, { status: 400 });
  }
}

export async function DELETE(request: NextRequest) {
  if (!isAdminAuthenticated(request)) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  try {
    await fs.unlink(STORE_PATH);
  } catch {
    // Store may not exist yet
  }
  return NextResponse.json({
    ok: true,
    content: DEFAULT_PORTFOLIO_CONTENT,
  });
}

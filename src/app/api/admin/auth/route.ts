import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createSessionToken,
  isAdminAuthenticated,
  isPasskeyConfigured,
  verifyPasskey,
} from "@/lib/admin-auth";

export async function GET(request: NextRequest) {
  return NextResponse.json({
    authenticated: isAdminAuthenticated(request),
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as { passkey?: string };
    const passkey = typeof body.passkey === "string" ? body.passkey.trim() : "";

    if (!isPasskeyConfigured()) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "ADMIN_PASSKEY is not set on this deployment. Add it to Vercel → Settings → Environment Variables (Production) and redeploy.",
        },
        { status: 503 }
      );
    }

    if (!passkey || !verifyPasskey(passkey)) {
      return NextResponse.json(
        { ok: false, error: "Invalid passkey. Please try again." },
        { status: 401 }
      );
    }

    const isSecure =
      request.headers.get("x-forwarded-proto") === "https" ||
      request.nextUrl.protocol === "https:";
    const token = createSessionToken();
    if (!token) {
      return NextResponse.json(
        { ok: false, error: "ADMIN_PASSKEY is not configured on the server" },
        { status: 500 }
      );
    }
    const response = NextResponse.json({ ok: true, authenticated: true });
    response.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: isSecure,
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });
    return response;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request" },
      { status: 400 }
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true, authenticated: false });
  response.cookies.set(ADMIN_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return response;
}

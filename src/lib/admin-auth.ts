import crypto from "crypto";
import { NextRequest } from "next/server";

export const ADMIN_COOKIE_NAME = "portfolio_admin_session";

function getPasskey(): string {
  return process.env.ADMIN_PASSKEY || "Gourav@2026";
}

function getExpectedToken(): string {
  return crypto
    .createHmac("sha256", getPasskey())
    .update("portfolio-admin-session-v1")
    .digest("hex");
}

export function verifyPasskey(input: string): boolean {
  const expected = Buffer.from(getPasskey(), "utf-8");
  const actual = Buffer.from(input, "utf-8");
  if (expected.length !== actual.length) return false;
  return crypto.timingSafeEqual(expected, actual);
}

export function createSessionToken(): string {
  return getExpectedToken();
}

export function isAdminAuthenticated(request: NextRequest): boolean {
  const cookie = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  if (!cookie) return false;
  const expected = Buffer.from(getExpectedToken(), "utf-8");
  const actual = Buffer.from(cookie, "utf-8");
  if (expected.length !== actual.length) return false;
  return crypto.timingSafeEqual(expected, actual);
}

import crypto from "crypto";
import { NextRequest } from "next/server";

export const ADMIN_COOKIE_NAME = "portfolio_admin_session";

function getPasskey(): string | null {
  const value = process.env.ADMIN_PASSKEY?.trim();
  return value ? value : null;
}

export function isPasskeyConfigured(): boolean {
  return getPasskey() !== null;
}

function getExpectedToken(): string | null {
  const passkey = getPasskey();
  if (!passkey) return null;
  return crypto
    .createHmac("sha256", passkey)
    .update("portfolio-admin-session-v1")
    .digest("hex");
}

export function verifyPasskey(input: string): boolean {
  const passkey = getPasskey();
  if (!passkey || !input) return false;
  const expected = Buffer.from(passkey, "utf-8");
  const actual = Buffer.from(input, "utf-8");
  if (expected.length !== actual.length) return false;
  return crypto.timingSafeEqual(expected, actual);
}

export function createSessionToken(): string | null {
  return getExpectedToken();
}

export function isAdminAuthenticated(request: NextRequest): boolean {
  const token = getExpectedToken();
  const cookie = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  if (!token || !cookie) return false;
  const expected = Buffer.from(token, "utf-8");
  const actual = Buffer.from(cookie, "utf-8");
  if (expected.length !== actual.length) return false;
  return crypto.timingSafeEqual(expected, actual);
}

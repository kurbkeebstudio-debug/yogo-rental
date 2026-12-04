import crypto from "crypto";
import { NextRequest } from "next/server";

export const ADMIN_COOKIE_NAME = "yogo_admin_session";

function getSecret(): string {
  return process.env.ADMIN_PASSWORD || "yogo-admin-1234";
}

export function createAdminToken(): string {
  return crypto
    .createHmac("sha256", getSecret())
    .update("yogo-rental-admin-v1")
    .digest("hex");
}

export function verifyAdminPassword(password: string): boolean {
  const expected = getSecret();
  return Boolean(password) && password === expected;
}

export function isAdminRequest(req: NextRequest): boolean {
  const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  if (!token) return false;
  return token === createAdminToken();
}

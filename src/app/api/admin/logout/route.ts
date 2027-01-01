import { NextResponse } from "next/server";
import { ADMIN_COOKIE_NAME, getSessionCookieOptions } from "@/lib/adminAuth";

export const dynamic = "force-dynamic";

export async function POST() {
  const response = NextResponse.json({ ok: true }, { status: 200 });
  response.cookies.set(ADMIN_COOKIE_NAME, "", getSessionCookieOptions(0));
  return response;
}

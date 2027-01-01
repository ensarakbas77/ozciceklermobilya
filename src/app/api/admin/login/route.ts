import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createSessionToken,
  getSessionCookieOptions,
  verifyAdminPassword,
} from "@/lib/adminAuth";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as { password?: unknown };
    const password = typeof body.password === "string" ? body.password : "";

    const result = verifyAdminPassword(password);

    if (result.unconfigured) {
      return NextResponse.json(
        {
          error:
            "Yönetici şifresi yapılandırılmadı. Lütfen Vercel ortam değişkenlerine ADMIN_PASSWORD ekleyin.",
        },
        { status: 503 }
      );
    }

    if (!result.ok) {
      return NextResponse.json(
        { error: "Şifre hatalı. Lütfen tekrar deneyin." },
        { status: 401 }
      );
    }

    const token = createSessionToken();
    const response = NextResponse.json({ ok: true }, { status: 200 });
    response.cookies.set(ADMIN_COOKIE_NAME, token, getSessionCookieOptions());
    return response;
  } catch {
    return NextResponse.json(
      { error: "Giriş işlemi sırasında bir hata oluştu." },
      { status: 400 }
    );
  }
}

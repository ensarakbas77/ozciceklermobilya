import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import {
  createMessage,
  getStorageMode,
  listMessages,
} from "@/lib/messageStore";

export const dynamic = "force-dynamic";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Record<string, unknown>;

    const website =
      typeof body.website === "string" ? body.website.trim() : "";
    if (website.length > 0) {
      // Silent honeypot success
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const subject = typeof body.subject === "string" ? body.subject.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (name.length < 2 || name.length > 100) {
      return NextResponse.json(
        { error: "Lütfen geçerli bir ad soyad girin (2 ile 100 karakter)." },
        { status: 400 }
      );
    }

    if (phone.length < 7 || phone.length > 30) {
      return NextResponse.json(
        { error: "Lütfen geçerli bir telefon numarası girin." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email) || email.length > 120) {
      return NextResponse.json(
        { error: "Lütfen geçerli bir e-posta adresi girin." },
        { status: 400 }
      );
    }

    if (subject.length < 2 || subject.length > 160) {
      return NextResponse.json(
        { error: "Lütfen geçerli bir konu başlığı girin (2 ile 160 karakter)." },
        { status: 400 }
      );
    }

    if (message.length < 5 || message.length > 3000) {
      return NextResponse.json(
        { error: "Lütfen en az 5 karakter uzunluğunda bir mesaj yazın." },
        { status: 400 }
      );
    }

    const created = await createMessage({
      name,
      phone,
      email,
      subject,
      message,
    });

    return NextResponse.json({ ok: true, id: created.id }, { status: 201 });
  } catch (err) {
    const errorMessage =
      err instanceof Error
        ? err.message
        : "Mesaj gönderilirken bir hata oluştu. Lütfen tekrar deneyin.";
    const status = getStorageMode() === "unconfigured" ? 503 : 500;
    return NextResponse.json({ error: errorMessage }, { status });
  }
}

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  }

  try {
    const messages = await listMessages();
    const unreadCount = messages.filter((item) => !item.read).length;

    return NextResponse.json(
      {
        messages,
        storageMode: getStorageMode(),
        unreadCount,
      },
      { status: 200 }
    );
  } catch (err) {
    const errorMessage =
      err instanceof Error ? err.message : "Mesajlar yüklenemedi.";
    const status = getStorageMode() === "unconfigured" ? 503 : 500;
    return NextResponse.json({ error: errorMessage }, { status });
  }
}

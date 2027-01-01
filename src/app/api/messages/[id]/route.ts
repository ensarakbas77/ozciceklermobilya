import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import {
  deleteMessage,
  getStorageMode,
  toggleMessageRead,
} from "@/lib/messageStore";

export const dynamic = "force-dynamic";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const body = (await request.json()) as { read?: unknown };

    if (typeof body.read !== "boolean") {
      return NextResponse.json(
        { error: "Geçersiz okundu bilgisi." },
        { status: 400 }
      );
    }

    const updated = await toggleMessageRead(id, body.read);
    if (!updated) {
      return NextResponse.json(
        { error: "Mesaj bulunamadı." },
        { status: 404 }
      );
    }

    return NextResponse.json({ message: updated }, { status: 200 });
  } catch (err) {
    const errorMessage =
      err instanceof Error ? err.message : "Mesaj güncellenemedi.";
    const status = getStorageMode() === "unconfigured" ? 503 : 500;
    return NextResponse.json({ error: errorMessage }, { status });
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const deleted = await deleteMessage(id);

    if (!deleted) {
      return NextResponse.json(
        { error: "Mesaj bulunamadı." },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err) {
    const errorMessage =
      err instanceof Error ? err.message : "Mesaj silinemedi.";
    const status = getStorageMode() === "unconfigured" ? 503 : 500;
    return NextResponse.json({ error: errorMessage }, { status });
  }
}

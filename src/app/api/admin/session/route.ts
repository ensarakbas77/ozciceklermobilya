import { NextResponse } from "next/server";
import {
  isAdminAuthenticated,
  isUsingDefaultPassword,
} from "@/lib/adminAuth";
import { getStorageMode } from "@/lib/messageStore";

export const dynamic = "force-dynamic";

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  return NextResponse.json(
    {
      authenticated,
      storageMode: getStorageMode(),
      usingDefaultPassword: isUsingDefaultPassword(),
    },
    { status: 200 }
  );
}

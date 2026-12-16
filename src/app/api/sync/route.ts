import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { safeEqual } from "@/lib/security";

// Vercel Cron chama com "Authorization: Bearer $CRON_SECRET".
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  const auth = req.headers.get("authorization") ?? "";
  if (!secret || !safeEqual(auth, `Bearer ${secret}`)) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  revalidateTag("catalog");
  return NextResponse.json({ ok: true, at: new Date().toISOString() });
}

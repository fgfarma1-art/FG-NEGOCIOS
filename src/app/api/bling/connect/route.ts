import { NextResponse } from "next/server";
import { randomBytes } from "node:crypto";
import { blingAuthorizeUrl } from "@/lib/bling";
import { safeEqual } from "@/lib/security";

// Uso único do dono: /api/bling/connect?key=<CRON_SECRET> -> autoriza o app no Bling.
export async function GET(req: Request) {
  const key = new URL(req.url).searchParams.get("key") ?? "";
  if (!process.env.CRON_SECRET || !safeEqual(key, process.env.CRON_SECRET)) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const state = randomBytes(16).toString("hex");
  const res = NextResponse.redirect(blingAuthorizeUrl(state));
  res.cookies.set("bling_state", state, { httpOnly: true, secure: true, sameSite: "lax", maxAge: 600, path: "/api/bling" });
  return res;
}

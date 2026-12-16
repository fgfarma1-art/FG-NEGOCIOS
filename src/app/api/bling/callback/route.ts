import { NextResponse } from "next/server";
import { blingExchangeCode } from "@/lib/bling";
import { safeEqual } from "@/lib/security";

export async function GET(req: Request) {
  const u = new URL(req.url);
  const code = u.searchParams.get("code") ?? "";
  const state = u.searchParams.get("state") ?? "";
  const cookie = /(?:^|;\s*)bling_state=([a-f0-9]+)/.exec(req.headers.get("cookie") ?? "")?.[1] ?? "";
  if (!code || !cookie || !safeEqual(state, cookie)) return NextResponse.json({ error: "state inválido" }, { status: 400 });
  await blingExchangeCode(code);
  return new NextResponse("Bling conectado com sucesso. Pode fechar esta página.", { status: 200 });
}

import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { verifyHmacSha256 } from "@/lib/security";

export const runtime = "nodejs";

// Configure no Bling (Webhooks): eventos de produto e estoque -> https://SEUSITE/api/bling/webhook
// O Bling assina o corpo com HMAC-SHA256 usando o client_secret (header X-Bling-Signature-256).
export async function POST(req: Request) {
  const secret = process.env.BLING_CLIENT_SECRET;
  const body = await req.text();
  if (!secret || !verifyHmacSha256(body, secret, req.headers.get("x-bling-signature-256"))) {
    return NextResponse.json({ error: "assinatura inválida" }, { status: 401 });
  }
  revalidateTag("catalog"); // próximo acesso já traz estoque/preço novos
  return NextResponse.json({ ok: true });
}

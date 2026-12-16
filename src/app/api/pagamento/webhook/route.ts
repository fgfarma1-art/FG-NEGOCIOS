import { NextResponse } from "next/server";
import { fetchPayment, mpConfigured } from "@/lib/mercadopago";
import { getOrder, updateOrder } from "@/lib/orders";
import { createBlingOrder, blingConfigured } from "@/lib/bling";

export const runtime = "nodejs";

// O Mercado Pago só avisa "payment X mudou". Confirmamos consultando a API deles
// (fonte da verdade), então um POST forjado não consegue marcar pedido como pago.
export async function POST(req: Request) {
  if (!mpConfigured()) return NextResponse.json({ ok: true });
  const url = new URL(req.url);
  let id = url.searchParams.get("data.id") || url.searchParams.get("id");
  if (!id) { try { id = String((await req.json())?.data?.id ?? ""); } catch {} }
  if (!id || !/^\d{3,20}$/.test(id)) return NextResponse.json({ ok: true });

  const pay = await fetchPayment(id);
  if (!pay || pay.status !== "approved" || !pay.external_reference) return NextResponse.json({ ok: true });
  const order = await getOrder(pay.external_reference);
  if (!order || order.status === "pago") return NextResponse.json({ ok: true });
  if (Math.abs(pay.transaction_amount - order.total) > 0.01) {
    console.error("[mp] valor divergente", order.code);
    return NextResponse.json({ ok: true });
  }
  order.status = "pago";
  if (blingConfigured() && !order.blingId) {
    try { order.blingId = await createBlingOrder(order); } catch (e) { console.error("[mp→bling]", (e as Error).message); }
  }
  await updateOrder(order);
  return NextResponse.json({ ok: true });
}

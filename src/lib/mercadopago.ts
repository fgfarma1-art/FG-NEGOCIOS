import "server-only";
import { STORE } from "./config";
import type { Order } from "./types";

export const mpConfigured = () => Boolean(process.env.MP_ACCESS_TOKEN);

/** Cria um link de pagamento (Checkout Pro: PIX + cartão) para o pedido. */
export async function createPaymentLink(o: Order): Promise<string | undefined> {
  const token = process.env.MP_ACCESS_TOKEN;
  if (!token) return undefined;
  const res = await fetch("https://api.mercadopago.com/checkout/preferences", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", "X-Idempotency-Key": o.id },
    body: JSON.stringify({
      external_reference: o.id,
      items: [
        ...o.items.map((i) => ({ id: i.sku, title: i.name.slice(0, 120), quantity: i.qty, unit_price: i.price, currency_id: "BRL" })),
        ...(o.deliveryFee > 0 ? [{ id: "frete", title: "Taxa de entrega", quantity: 1, unit_price: o.deliveryFee, currency_id: "BRL" }] : []),
      ],
      payer: { name: o.customer.name },
      back_urls: Object.fromEntries(["success", "failure", "pending"].map((k) => [k, `${STORE.siteUrl}/pedido/${o.id}`])),
      auto_return: "approved",
      notification_url: `${STORE.siteUrl}/api/pagamento/webhook`,
      statement_descriptor: "SAUDE FARMA",
    }),
  });
  if (!res.ok) {
    console.error("[mp] preferência falhou", res.status);
    return undefined;
  }
  const j = (await res.json()) as { init_point?: string };
  return j.init_point;
}

export async function fetchPayment(id: string) {
  const res = await fetch(`https://api.mercadopago.com/v1/payments/${encodeURIComponent(id)}`, {
    headers: { Authorization: `Bearer ${process.env.MP_ACCESS_TOKEN}` },
    cache: "no-store",
  });
  if (!res.ok) return null;
  return (await res.json()) as { status: string; external_reference?: string; transaction_amount: number };
}

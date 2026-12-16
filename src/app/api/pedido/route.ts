import { NextResponse } from "next/server";
import { randomUUID, randomBytes } from "node:crypto";
import { DELIVERY_ZONES, STORE } from "@/lib/config";
import { getProducts, inStock } from "@/lib/catalog";
import { saveOrder, updateOrder } from "@/lib/orders";
import { createBlingOrder, blingConfigured } from "@/lib/bling";
import { createPaymentLink, mpConfigured } from "@/lib/mercadopago";
import { clean, clientIp, rateLimit, sameOrigin, validCpf } from "@/lib/security";
import type { Order, OrderInput } from "@/lib/types";

export const runtime = "nodejs";
const fail = (error: string, status = 400) => NextResponse.json({ error }, { status });
const code = () => "SF-" + randomBytes(4).toString("hex").slice(0, 6).toUpperCase();

export async function POST(req: Request) {
  if (!sameOrigin(req)) return fail("Origem inválida", 403);
  if (!rateLimit(`pedido:${clientIp(req)}`, 6, 10 * 60_000)) return fail("Muitas tentativas. Aguarde alguns minutos ou chame no WhatsApp.", 429);
  const raw = await req.text();
  if (raw.length > 20_000) return fail("Requisição muito grande", 413);
  let b: Partial<OrderInput>;
  try { b = JSON.parse(raw); } catch { return fail("JSON inválido"); }

  if (b.hp) return NextResponse.json({ id: randomUUID() }); // bot: finge sucesso
  if (!b.consent) return fail("É necessário aceitar a política de privacidade (LGPD).");

  const name = clean(b.name, 80);
  const phone = clean(b.phone, 20).replace(/\D/g, "");
  if (name.length < 3) return fail("Informe seu nome completo.");
  if (!/^\d{10,11}$/.test(phone)) return fail("Informe um celular com DDD válido.");
  const cpf = clean(b.cpf, 14).replace(/\D/g, "");
  if (cpf && !validCpf(cpf)) return fail("CPF inválido.");

  const mode = b.mode === "pickup" ? "pickup" : "delivery";
  const payment: Order["payment"] = mode === "delivery" ? "online" : "store";

  if (!Array.isArray(b.lines) || !b.lines.length || b.lines.length > 40) return fail("Carrinho vazio ou inválido.");
  const catalog = await getProducts();
  const items: Order["items"] = [];
  for (const l of b.lines) {
    const p = catalog.find((x) => x.id === l.id);
    const qty = Math.floor(Number(l.qty));
    if (!p || !qty || qty < 1 || qty > 20) return fail("Item inválido no carrinho.");
    if (p.restricted) return fail(`"${p.name}" exige receita. Fale com nosso farmacêutico no WhatsApp.`);
    if (!inStock(p) || qty > p.stock) return fail(`"${p.name}" sem estoque suficiente (disponível: ${p.stock}).`);
    items.push({ id: p.id, sku: p.sku, name: p.name, qty, price: p.price }); // preço SEMPRE do servidor
  }
  const subtotal = Math.round(items.reduce((s, i) => s + i.price * i.qty, 0) * 100) / 100;

  let deliveryFee = 0;
  let address: Order["address"];
  if (mode === "delivery") {
    const zone = DELIVERY_ZONES.find((z) => z.name === b.zone);
    if (!zone) return fail("Escolha um bairro atendido.");
    const street = clean(b.street, 100), number = clean(b.number, 10);
    if (street.length < 3 || !number) return fail("Informe rua e número.");
    if (subtotal < STORE.minOrder) return fail(`Pedido mínimo para entrega: R$ ${STORE.minOrder},00.`);
    deliveryFee = subtotal >= STORE.freeDeliveryFrom ? 0 : zone.fee;
    address = { zone: zone.name, street, number, complement: clean(b.complement, 40) || undefined, cep: clean(b.cep, 9).replace(/\D/g, "") || undefined };
  }

  const order: Order = {
    id: randomUUID(), code: code(), createdAt: new Date().toISOString(),
    status: payment === "online" ? "aguardando_pagamento" : "novo",
    customer: { name, phone, cpf: cpf || undefined },
    mode, address, items, subtotal, deliveryFee,
    total: Math.round((subtotal + deliveryFee) * 100) / 100,
    payment, note: clean(b.note, 200) || undefined,
  };

  try { await saveOrder(order); } catch (e) {
    console.error("[pedido] falha ao salvar", (e as Error).message);
    return fail("Não conseguimos registrar o pedido agora. Chame no WhatsApp.", 503);
  }

  // Retirada (paga na loja) ou sem gateway: entra no Bling já. Entrega com gateway: só após pagamento.
  const sendNow = payment === "store" || !mpConfigured();
  if (sendNow && blingConfigured()) {
    try { order.blingId = await createBlingOrder(order); await updateOrder(order); }
    catch (e) { console.error("[pedido] Bling falhou (pedido salvo):", (e as Error).message); }
  }
  if (payment === "online" && mpConfigured()) {
    order.paymentUrl = await createPaymentLink(order);
    if (order.paymentUrl) await updateOrder(order).catch(() => {});
  }
  return NextResponse.json({ id: order.id, paymentUrl: order.paymentUrl });
}

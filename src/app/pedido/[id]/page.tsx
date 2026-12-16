import type { Metadata } from "next";
import { getOrder } from "@/lib/orders";
import { STORE, brl, waLink } from "@/lib/config";

export const metadata: Metadata = { title: "Seu pedido", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

const STATUS: Record<string, string> = {
  novo: "Recebido", aguardando_pagamento: "Aguardando pagamento", pago: "Pago · em separação", pronto: "Pronto", cancelado: "Cancelado",
};

export default async function Pedido({ params }: { params: Promise<{ id: string }> }) {
  const o = await getOrder((await params).id);
  if (!o) return <div className="wrap section"><h1>Pedido não encontrado</h1><p>Se você acabou de pedir, fale com a gente no WhatsApp.</p><a className="btn btn-wa btn-lg" href={waLink("Olá! Quero saber do meu pedido.")} rel="noopener">WhatsApp</a></div>;
  const msg = `Olá! Fiz o pedido ${o.code} no site (${o.mode === "delivery" ? "entrega" : "retirada"}) no valor de ${brl(o.total)}. Nome: ${o.customer.name}.`;
  return (
    <div className="wrap section narrow">
      <p className="ok big">✅ Pedido {o.code} registrado!</p>
      <h1>{STATUS[o.status]}</h1>
      <ul className="mini">{o.items.map((i) => <li key={i.id}><span>{i.qty}× {i.name}</span><span>{brl(i.qty * i.price)}</span></li>)}</ul>
      <p className="row"><span>Entrega</span><span>{o.deliveryFee ? brl(o.deliveryFee) : "Grátis"}</span></p>
      <p className="row total"><span>Total</span><strong>{brl(o.total)}</strong></p>
      {o.status === "aguardando_pagamento" && o.paymentUrl && <a className="btn btn-primary btn-lg block" href={o.paymentUrl}>Pagar agora</a>}
      {o.status === "aguardando_pagamento" && !o.paymentUrl && <p className="notice">Vamos enviar o link de pagamento (PIX ou cartão) no seu WhatsApp em instantes. Para agilizar, toque abaixo.</p>}
      {o.mode === "pickup" && <p className="notice">Retire em {STORE.address.street}, {STORE.address.neighborhood}. Pagamento na loja.</p>}
      <a className="btn btn-wa btn-lg block" href={waLink(msg)} rel="noopener">Acompanhar pelo WhatsApp</a>
    </div>
  );
}

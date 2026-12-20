"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/components/CartProvider";
import { DELIVERY_ZONES, STORE, brl } from "@/lib/config";

const maskPhone = (v: string) => { const d = v.replace(/\D/g, "").slice(0, 11); return d.length > 6 ? `(${d.slice(0,2)}) ${d.slice(2, d.length > 10 ? 7 : 6)}-${d.slice(d.length > 10 ? 7 : 6)}` : d.length > 2 ? `(${d.slice(0,2)}) ${d.slice(2)}` : d; };
const maskCpf = (v: string) => v.replace(/\D/g, "").slice(0, 11).replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d{1,2})$/, "$1-$2");
const maskCep = (v: string) => v.replace(/\D/g, "").slice(0, 8).replace(/(\d{5})(\d)/, "$1-$2");

export default function CheckoutForm() {
  const { items, subtotal, clear, ready, refresh } = useCart();
  useEffect(() => { if (ready) refresh(); // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);
  const router = useRouter();
  const [mode, setMode] = useState<"delivery" | "pickup">("delivery");
  const [zone, setZone] = useState(DELIVERY_ZONES[0].name);
  const [f, setF] = useState({ name: "", phone: "", cpf: "", street: "", number: "", complement: "", cep: "", note: "", hp: "" });
  const [consent, setConsent] = useState(false);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  if (!ready) return <p>Carregando…</p>;
  if (!items.length) return <div className="empty"><p>Seu carrinho está vazio.</p><Link className="btn btn-primary btn-lg" href="/">Ver produtos</Link></div>;

  const z = DELIVERY_ZONES.find((x) => x.name === zone)!;
  const fee = mode === "pickup" ? 0 : subtotal >= STORE.freeDeliveryFrom ? 0 : z.fee;
  const total = subtotal + fee;
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr(""); setBusy(true);
    try {
      const r = await fetch("/api/pedido", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...f, mode, zone, consent, payment: mode === "delivery" ? "online" : "store", lines: items.map((i) => ({ id: i.id, qty: i.qty })) }),
      });
      const j = await r.json();
      if (!r.ok) { setErr(j.error || "Não foi possível enviar o pedido."); setBusy(false); return; }
      clear();
      if (j.paymentUrl) window.location.href = j.paymentUrl; else router.push(`/pedido/${j.id}`);
    } catch { setErr("Sem conexão. Tente novamente ou chame no WhatsApp."); setBusy(false); }
  }

  return (
    <form onSubmit={submit} className="cart-grid" noValidate={false}>
      <div className="stack">
        <fieldset>
          <legend>1. Como você quer receber?</legend>
          <div className="choice">
            <label className={mode === "delivery" ? "on" : ""}><input type="radio" name="mode" checked={mode === "delivery"} onChange={() => setMode("delivery")} /><strong>🚚 Entrega</strong><span>{STORE.deliveryEtaMin} · pagamento online</span></label>
            <label className={mode === "pickup" ? "on" : ""}><input type="radio" name="mode" checked={mode === "pickup"} onChange={() => setMode("pickup")} /><strong>🏬 Retirar na loja</strong><span>Pague no local · sem taxa</span></label>
          </div>
        </fieldset>

        <fieldset>
          <legend>2. Seus dados</legend>
          <label>Nome completo<input required autoComplete="name" value={f.name} onChange={set("name")} maxLength={80} /></label>
          <label>Celular com DDD (WhatsApp)<input required inputMode="tel" autoComplete="tel-national" value={f.phone} onChange={(e) => setF({ ...f, phone: maskPhone(e.target.value) })} placeholder="(11) 98888-7777" /></label>
          <label>CPF na nota <span className="muted">(opcional)</span><input inputMode="numeric" autoComplete="off" value={f.cpf} onChange={(e) => setF({ ...f, cpf: maskCpf(e.target.value) })} placeholder="000.000.000-00" /></label>
        </fieldset>

        {mode === "delivery" && (
          <fieldset>
            <legend>3. Endereço de entrega</legend>
            <label>Bairro
              <select value={zone} onChange={(e) => setZone(e.target.value)}>
                {DELIVERY_ZONES.map((x) => <option key={x.name} value={x.name}>{x.name} · taxa {brl(x.fee)}</option>)}
              </select>
            </label>
            <label>Rua / Avenida<input required autoComplete="address-line1" value={f.street} onChange={set("street")} maxLength={100} /></label>
            <div className="two">
              <label>Número<input required autoComplete="off" value={f.number} onChange={set("number")} maxLength={10} /></label>
              <label>Complemento<input autoComplete="address-line2" value={f.complement} onChange={set("complement")} maxLength={40} /></label>
            </div>
            <label>CEP <span className="muted">(opcional)</span><input inputMode="numeric" autoComplete="postal-code" value={f.cep} onChange={(e) => setF({ ...f, cep: maskCep(e.target.value) })} placeholder="03568-000" /></label>
            <p className="small muted">Não encontrou seu bairro? <a href={`https://wa.me/${STORE.phoneDigits}`} rel="noopener">Chame no WhatsApp</a>.</p>
          </fieldset>
        )}
        {mode === "pickup" && (
          <div className="notice">Retire em: <strong>{STORE.address.street}, {STORE.address.neighborhood}</strong>. Avisamos no WhatsApp quando estiver pronto. Pagamento na loja (PIX, cartão ou dinheiro).</div>
        )}

        <label>Observações <span className="muted">(opcional)</span><textarea rows={2} value={f.note} onChange={set("note")} maxLength={200} /></label>
        <div className="hp" aria-hidden="true"><label>Não preencha<input tabIndex={-1} autoComplete="off" value={f.hp} onChange={set("hp")} /></label></div>

        <label className="check">
          <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} required />
          <span>Concordo com a <Link href="/privacidade" target="_blank">Política de Privacidade</Link> e os <Link href="/termos" target="_blank">Termos</Link>. Usaremos seus dados só para processar este pedido.</span>
        </label>
      </div>

      <aside className="summary" aria-label="Resumo do pedido">
        <h2>Resumo</h2>
        <ul className="mini">{items.map((i) => <li key={i.id}><span>{i.qty}× {i.name}</span><span>{brl(i.qty * i.price)}</span></li>)}</ul>
        <p className="row"><span>Subtotal</span><span>{brl(subtotal)}</span></p>
        <p className="row"><span>{mode === "pickup" ? "Retirada" : "Entrega"}</span><span>{fee ? brl(fee) : "Grátis"}</span></p>
        <p className="row total"><span>Total</span><strong>{brl(total)}</strong></p>
        {mode === "delivery" && subtotal < STORE.minOrder && <p className="notice">Pedido mínimo para entrega: {brl(STORE.minOrder)}.</p>}
        <p className="small muted">{mode === "delivery" ? "Você será levado ao pagamento seguro (PIX ou cartão)." : "Pagamento na loja, na retirada."}</p>
        {err && <p role="alert" className="error">{err}</p>}
        <button className="btn btn-primary btn-lg block" disabled={busy || !consent || (mode === "delivery" && subtotal < STORE.minOrder)}>
          {busy ? "Enviando…" : mode === "delivery" ? "Ir para o pagamento" : "Confirmar pedido"}
        </button>
        <p className="small center muted">🔒 Conexão segura · seus dados protegidos (LGPD)</p>
      </aside>
    </form>
  );
}

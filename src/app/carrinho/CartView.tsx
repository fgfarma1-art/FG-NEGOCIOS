"use client";
import Link from "next/link";
import { useEffect } from "react";
import { useCart } from "@/components/CartProvider";
import ProductImage from "@/components/ProductImage";
import { STORE, brl } from "@/lib/config";

export default function CartView() {
  const { items, subtotal, setQty, ready, refresh } = useCart();
  useEffect(() => { if (ready) refresh(); // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);
  if (!ready) return <p>Carregando…</p>;
  if (!items.length) return <div className="empty"><p>Seu carrinho está vazio.</p><Link className="btn btn-primary btn-lg" href="/">Ver produtos</Link></div>;
  const missing = Math.max(0, STORE.freeDeliveryFrom - subtotal);
  return (
    <div className="cart-grid">
      <ul className="cart-list">
        {items.map((i) => (
          <li key={i.id}>
            <div className="thumb"><ProductImage src={i.image} name={i.name} category={i.category} size={96} /></div>
            <div className="grow">
              <Link href={`/produto/${i.slug}`}>{i.name}</Link>
              <p className="muted small">{brl(i.price)} cada</p>
              <div className="qty" role="group" aria-label={`Quantidade de ${i.name}`}>
                <button type="button" onClick={() => setQty(i.id, i.qty - 1)} aria-label="Diminuir">−</button>
                <output>{i.qty}</output>
                <button type="button" onClick={() => setQty(i.id, i.qty + 1)} aria-label="Aumentar" disabled={i.qty >= Math.min(i.stock, 20)}>+</button>
              </div>
            </div>
            <div className="line-total">
              <strong>{brl(i.price * i.qty)}</strong>
              <button type="button" className="link-btn" onClick={() => setQty(i.id, 0)}>Remover</button>
            </div>
          </li>
        ))}
      </ul>
      <aside className="summary" aria-label="Resumo">
        <h2>Resumo</h2>
        <p className="row"><span>Subtotal</span><strong>{brl(subtotal)}</strong></p>
        {missing > 0
          ? <p className="notice">Faltam {brl(missing)} para <strong>frete grátis</strong>.</p>
          : <p className="ok">🎉 Você ganhou frete grátis!</p>}
        <Link href="/checkout" className="btn btn-primary btn-lg block">Finalizar pedido</Link>
        <Link href="/" className="center small">Continuar comprando</Link>
      </aside>
    </div>
  );
}

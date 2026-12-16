"use client";
import { useState } from "react";
import { useCart } from "./CartProvider";
import type { Product } from "@/lib/types";

export default function AddToCart({ p, big = false, withQty = false }: { p: Product; big?: boolean; withQty?: boolean }) {
  const { add, items } = useCart();
  const [q, setQ] = useState(1);
  const inCart = items.find((i) => i.id === p.id)?.qty ?? 0;
  const max = Math.min(p.stock, 20) - inCart;
  const item = { id: p.id, slug: p.slug, name: p.name, price: p.price, stock: p.stock, image: p.image, category: p.category };
  return (
    <div className={withQty ? "addrow" : undefined}>
      {withQty && (
        <div className="qty" role="group" aria-label="Quantidade">
          <button type="button" onClick={() => setQ(Math.max(1, q - 1))} aria-label="Diminuir quantidade">−</button>
          <output aria-live="polite">{q}</output>
          <button type="button" onClick={() => setQ(Math.min(Math.max(max, 1), q + 1))} aria-label="Aumentar quantidade">+</button>
        </div>
      )}
      <button type="button" className={`btn btn-primary ${big ? "btn-lg" : ""}`} disabled={max <= 0}
        onClick={() => { add(item, q); setQ(1); }}>
        {max <= 0 ? "Máximo no carrinho" : "Adicionar"}
      </button>
    </div>
  );
}

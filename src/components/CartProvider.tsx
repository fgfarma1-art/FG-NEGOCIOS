"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState, type ReactNode } from "react";

export type CartItem = { id: string; slug: string; name: string; price: number; stock: number; image?: string; category: string; qty: number };
type Action =
  | { t: "add"; item: Omit<CartItem, "qty">; qty: number }
  | { t: "set"; id: string; qty: number }
  | { t: "clear" }
  | { t: "load"; items: CartItem[] }
  | { t: "sync"; fresh: { id: string; name: string; price: number; stock: number; image?: string }[] };

const MAX = 20;
function reduce(s: CartItem[], a: Action): CartItem[] {
  switch (a.t) {
    case "load": return a.items;
    case "sync": return s.flatMap((i) => {
      const f = a.fresh.find((x) => x.id === i.id);
      if (!f || f.stock <= 0) return [];
      return [{ ...i, name: f.name, price: f.price, stock: f.stock, image: f.image ?? i.image, qty: Math.min(i.qty, f.stock, MAX) }];
    });
    case "clear": return [];
    case "set": return s.flatMap((i) => i.id !== a.id ? [i] : a.qty <= 0 ? [] : [{ ...i, qty: Math.min(a.qty, i.stock, MAX) }]);
    case "add": {
      const ex = s.find((i) => i.id === a.item.id);
      if (ex) return s.map((i) => i.id === ex.id ? { ...i, ...a.item, qty: Math.min(i.qty + a.qty, a.item.stock, MAX) } : i);
      return [...s, { ...a.item, qty: Math.min(a.qty, a.item.stock, MAX) }];
    }
  }
}

type Ctx = {
  items: CartItem[]; count: number; subtotal: number; ready: boolean; toast: string;
  add: (i: Omit<CartItem, "qty">, qty?: number) => void;
  setQty: (id: string, qty: number) => void; clear: () => void; refresh: () => Promise<void>;
};
const C = createContext<Ctx | null>(null);
export const useCart = () => { const c = useContext(C); if (!c) throw new Error("CartProvider ausente"); return c; };

export default function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(reduce, []);
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState("");
  const itemsRef = useRef(items);
  itemsRef.current = items;
  const refresh = useCallback(async () => {
    const cur = itemsRef.current;
    if (!cur.length) return;
    try {
      const r = await fetch(`/api/carrinho?ids=${encodeURIComponent(cur.map((i) => i.id).join(","))}`);
      if (!r.ok) return;
      const { items: fresh } = await r.json();
      const changed = cur.some((i) => { const f = fresh.find((x: { id: string }) => x.id === i.id); return !f || f.stock <= 0 || f.price !== i.price || f.stock < i.qty; });
      dispatch({ t: "sync", fresh });
      if (changed) setToast("Atualizamos preços e disponibilidade do seu carrinho");
    } catch {}
  }, []);

  useEffect(() => {
    try { const v = JSON.parse(localStorage.getItem("sf-cart") || "[]"); if (Array.isArray(v)) dispatch({ t: "load", items: v }); } catch {}
    setReady(true);
  }, []);
  useEffect(() => { if (ready) localStorage.setItem("sf-cart", JSON.stringify(items)); }, [items, ready]);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(""), 2500); return () => clearTimeout(t); }, [toast]);

  const value = useMemo<Ctx>(() => ({
    items, ready, toast,
    count: items.reduce((s, i) => s + i.qty, 0),
    subtotal: Math.round(items.reduce((s, i) => s + i.qty * i.price, 0) * 100) / 100,
    add: (item, qty = 1) => { dispatch({ t: "add", item, qty }); setToast(`${item.name} adicionado ao carrinho`); },
    setQty: (id, qty) => dispatch({ t: "set", id, qty }),
    clear: () => dispatch({ t: "clear" }), refresh,
  }), [items, ready, toast, refresh]);

  return (
    <C.Provider value={value}>
      {children}
      <div role="status" aria-live="polite" className={`toast ${toast ? "show" : ""}`}>{toast}{toast.includes("adicionado") && <> · <a href="/carrinho">Ver carrinho</a></>}</div>
    </C.Provider>
  );
}

"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useCart } from "./CartProvider";
import { brl } from "@/lib/config";

export default function StickyCartBar() {
  const { count, subtotal, ready } = useCart();
  const path = usePathname();
  const show = ready && count > 0 && !/^\/(carrinho|checkout|pedido)/.test(path);
  useEffect(() => { document.body.classList.toggle("has-cartbar", show); return () => document.body.classList.remove("has-cartbar"); }, [show]);
  if (!show) return null;
  return (
    <Link href="/carrinho" className="cartbar">
      <span>🛒 {count} {count === 1 ? "item" : "itens"}</span>
      <strong>{brl(subtotal)}</strong>
      <span className="cartbar-go">Ver carrinho →</span>
    </Link>
  );
}

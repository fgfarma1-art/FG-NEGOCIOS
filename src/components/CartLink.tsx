"use client";
import Link from "next/link";
import { useCart } from "./CartProvider";
import { brl } from "@/lib/config";

export default function CartLink() {
  const { count, subtotal, ready } = useCart();
  return (
    <Link href="/carrinho" className="cartlink" aria-label={`Carrinho: ${ready ? count : 0} itens`}>
      <span aria-hidden="true">🛒</span>
      <span className="cartcount">{ready ? count : 0}</span>
      <span className="cartsum">{ready && count ? brl(subtotal) : "Carrinho"}</span>
    </Link>
  );
}

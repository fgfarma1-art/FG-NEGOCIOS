import type { Metadata } from "next";
import CartView from "./CartView";
export const metadata: Metadata = { title: "Carrinho", robots: { index: false } };
export default function Page() { return <div className="wrap section"><h1>Seu carrinho</h1><CartView /></div>; }

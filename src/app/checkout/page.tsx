import type { Metadata } from "next";
import CheckoutForm from "./CheckoutForm";
export const metadata: Metadata = { title: "Finalizar pedido", robots: { index: false } };
export default function Page() { return <div className="wrap section"><h1>Finalizar pedido</h1><CheckoutForm /></div>; }

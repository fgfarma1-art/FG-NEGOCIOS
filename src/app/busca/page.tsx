import type { Metadata } from "next";
import ProductCard from "@/components/ProductCard";
import { getProducts, search } from "@/lib/catalog";
import { waLink } from "@/lib/config";

export const metadata: Metadata = { title: "Busca", robots: { index: false, follow: true } };

export default async function Busca({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const q = ((await searchParams).q ?? "").slice(0, 80);
  const res = search(await getProducts(), q);
  return (
    <div className="wrap section">
      <h1>Resultados para “{q}”</h1>
      {res.length ? (
        <div className="grid">{res.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      ) : (
        <div className="empty">
          <p>Não encontramos “{q}”. Podemos ter o produto na loja!</p>
          <a className="btn btn-wa btn-lg" href={waLink(`Olá! Procuro: ${q}`)} rel="noopener">Perguntar no WhatsApp</a>
        </div>
      )}
    </div>
  );
}

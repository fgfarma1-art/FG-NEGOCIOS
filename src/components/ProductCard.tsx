import Link from "next/link";
import ProductImage from "./ProductImage";
import AddToCart from "./AddToCart";
import { brl, waLink } from "@/lib/config";
import { inStock } from "@/lib/stock";
import type { Product } from "@/lib/types";

export default function ProductCard({ p, priority = false }: { p: Product; priority?: boolean }) {
  const ok = inStock(p);
  const off = p.oldPrice && p.oldPrice > p.price ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
  return (
    <article className="card">
      <Link href={`/produto/${p.slug}`} prefetch={false} className="card-link" aria-label={p.name} tabIndex={-1}>
        <ProductImage src={p.image} name={p.name} category={p.category} size={300} priority={priority} />
        {off > 0 && <span className="badge">-{off}%</span>}
      </Link>
      <div className="card-body">
        {p.brand && <p className="muted small">{p.brand}</p>}
        <h3><Link href={`/produto/${p.slug}`} prefetch={false}>{p.name}</Link></h3>
        {p.restricted ? (
          <a className="btn btn-wa" href={waLink(`Olá! Preciso de orientação sobre: ${p.name}`)} rel="noopener">Falar com farmacêutico</a>
        ) : ok ? (
          <>
            <p className="price">
              {p.oldPrice && <s className="muted small">{brl(p.oldPrice)}</s>} <strong>{brl(p.price)}</strong>
            </p>
            {p.stock <= 5 && <p className="small warn">Últimas {p.stock} unidades</p>}
            <AddToCart p={p} />
          </>
        ) : (
          <>
            <p className="small warn">Indisponível no momento</p>
            <a className="btn btn-ghost" href={waLink(`Olá! Quando chega: ${p.name}?`)} rel="noopener">Avisar no WhatsApp</a>
          </>
        )}
      </div>
    </article>
  );
}

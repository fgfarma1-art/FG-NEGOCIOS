import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ProductImage from "@/components/ProductImage";
import AddToCart from "@/components/AddToCart";
import ProductCard from "@/components/ProductCard";
import JsonLd from "@/components/JsonLd";
import { getProduct, getProducts, inStock } from "@/lib/catalog";
import { catBySlug } from "@/lib/categories";
import { STORE, brl, waLink } from "@/lib/config";

export const revalidate = 300;
type P = { params: Promise<{ slug: string }> };
export const dynamicParams = true;
export async function generateStaticParams() {
  return (await getProducts()).slice(0, 200).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = await getProduct((await params).slug);
  if (!p) return {};
  const desc = p.restricted ? `${p.name}: fale com nosso farmacêutico.` : `${p.name} por ${brl(p.price)}. Entrega no Arthur Alvim em ${STORE.deliveryEtaMin} ou retire na loja. ${p.description}`.slice(0, 158);
  return { title: p.name, description: desc, alternates: { canonical: `/produto/${p.slug}` }, openGraph: { title: p.name, description: desc, images: p.image ? [p.image] : undefined } };
}

export default async function ProductPage({ params }: P) {
  const p = await getProduct((await params).slug);
  if (!p) notFound();
  const c = catBySlug(p.category);
  const ok = inStock(p);
  const related = (await getProducts()).filter((x) => x.category === p.category && x.id !== p.id && inStock(x)).slice(0, 4);
  const ld = {
    "@context": "https://schema.org", "@type": "Product", name: p.name, sku: p.sku, description: p.description || p.name,
    ...(p.brand ? { brand: { "@type": "Brand", name: p.brand } } : {}),
    ...(p.image ? { image: [p.image] } : {}),
    ...(p.restricted ? {} : {
      offers: {
        "@type": "Offer", url: `${STORE.siteUrl}/produto/${p.slug}`, priceCurrency: "BRL", price: p.price.toFixed(2),
        availability: ok ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
        seller: { "@type": "Pharmacy", name: STORE.name },
      },
    }),
  };
  const crumbs = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: STORE.siteUrl },
      ...(c ? [{ "@type": "ListItem", position: 2, name: c.name, item: `${STORE.siteUrl}/categoria/${c.slug}` }] : []),
      { "@type": "ListItem", position: c ? 3 : 2, name: p.name, item: `${STORE.siteUrl}/produto/${p.slug}` },
    ],
  };
  return (
    <div className="wrap section">
      <nav aria-label="Você está em" className="crumbs"><Link href="/">Início</Link> / {c && <><Link href={`/categoria/${c.slug}`}>{c.name}</Link> / </>}<span>{p.name}</span></nav>
      <div className="pdp">
        <div className="pdp-img"><ProductImage src={p.image} name={p.name} category={p.category} size={600} priority /></div>
        <div>
          {p.brand && <p className="muted">{p.brand}</p>}
          <h1>{p.name}</h1>
          <p className="muted small">Cód.: {p.sku}</p>
          {p.restricted ? (
            <>
              <p className="notice">Este medicamento exige receita médica retida e <strong>não é vendido pelo site</strong>. Fale com nosso farmacêutico.</p>
              <a className="btn btn-wa btn-lg" href={waLink(`Olá! Preciso de orientação sobre: ${p.name}`)} rel="noopener">Falar com farmacêutico</a>
            </>
          ) : ok ? (
            <>
              <p className="price big">{p.oldPrice && <s className="muted small">{brl(p.oldPrice)}</s>} <strong>{brl(p.price)}</strong></p>
              {p.stock <= 5 && <p className="warn">Apenas {p.stock} em estoque</p>}
              <AddToCart p={p} big withQty />
              <ul className="benefits">
                <li>🚚 Entrega em {STORE.deliveryEtaMin} · grátis acima de R$ {STORE.freeDeliveryFrom}</li>
                <li>🏬 Retirada na loja com pagamento no local</li>
                <li>👩‍⚕️ <a href={waLink(`Olá! Tenho uma dúvida sobre: ${p.name}`)} rel="noopener">Tire dúvidas com o farmacêutico</a></li>
              </ul>
            </>
          ) : (
            <>
              <p className="warn">Indisponível no momento</p>
              <a className="btn btn-wa btn-lg" href={waLink(`Olá! Quando chega: ${p.name}?`)} rel="noopener">Avisar no WhatsApp</a>
            </>
          )}
          {p.description && <section><h2>Sobre o produto</h2><p>{p.description}</p></section>}
          <p className="small muted">Leia a bula. Ao persistirem os sintomas, o médico deverá ser consultado.</p>
        </div>
      </div>
      {related.length > 0 && <section className="section"><h2>Quem viu também comprou</h2><div className="grid">{related.map((r) => <ProductCard key={r.id} p={r} />)}</div></section>}
      <JsonLd data={ld} /><JsonLd data={crumbs} />
    </div>
  );
}

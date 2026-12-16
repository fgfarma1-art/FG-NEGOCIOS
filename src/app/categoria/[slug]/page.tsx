import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ProductCard from "@/components/ProductCard";
import JsonLd from "@/components/JsonLd";
import { getProducts } from "@/lib/catalog";
import { CATEGORIES, catBySlug } from "@/lib/categories";
import { STORE } from "@/lib/config";

export const revalidate = 300;
export const generateStaticParams = () => CATEGORIES.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = catBySlug((await params).slug);
  if (!c) return {};
  return {
    title: `${c.name} no Arthur Alvim`,
    description: `${c.seo}. Compre online e receba em casa no Arthur Alvim ou retire na loja. ${STORE.name}.`,
    alternates: { canonical: `/categoria/${c.slug}` },
  };
}

export default async function Category({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = catBySlug(slug);
  if (!c) notFound();
  const list = (await getProducts()).filter((p) => p.category === slug);
  const crumbs = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: STORE.siteUrl },
      { "@type": "ListItem", position: 2, name: c.name, item: `${STORE.siteUrl}/categoria/${slug}` },
    ],
  };
  return (
    <div className="wrap section">
      <nav aria-label="Você está em" className="crumbs"><a href="/">Início</a> / <span>{c.name}</span></nav>
      <h1>{c.name}</h1>
      <p className="lead">{c.seo}. Entrega no Arthur Alvim e retirada na loja.</p>
      {list.length ? <div className="grid">{list.map((p, i) => <ProductCard key={p.id} p={p} priority={i < 4} />)}</div> : <p>Em breve novos produtos nesta categoria.</p>}
      <JsonLd data={crumbs} />
    </div>
  );
}

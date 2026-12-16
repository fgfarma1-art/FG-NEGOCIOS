import "server-only";
import { cache } from "react";
import { unstable_cache } from "next/cache";
import { SEED } from "./seed";
import type { Product } from "./types";
import { blingConfigured, fetchBlingCatalog, fetchBlingDetail } from "./bling";

const loadAll = unstable_cache(
  async (): Promise<Product[]> => {
    if (!blingConfigured()) return SEED;
    try {
      const list = await fetchBlingCatalog();
      return list.length ? list : SEED;
    } catch (e) {
      console.error("[catalog] Bling falhou, usando seed:", (e as Error).message);
      return SEED;
    }
  },
  ["catalog-v1"],
  { revalidate: 300, tags: ["catalog"] }
);

export const getProducts = cache(loadAll);

export async function getProduct(slug: string) {
  const p = (await getProducts()).find((x) => x.slug === slug);
  if (!p) return null;
  if (blingConfigured() && /^\d+$/.test(p.id) && !p.description) {
    const d = await fetchBlingDetail(p.id);
    if (d) return { ...p, description: d.description || p.name, brand: d.brand || p.brand, image: p.image || d.image };
  }
  return p;
}

export const inStock = (p: Product) => !p.restricted && p.stock > 0;

export function search(all: Product[], q: string) {
  const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const terms = norm(q).split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  return all.filter((p) => {
    const hay = norm(`${p.name} ${p.brand} ${p.sku}`);
    return terms.every((t) => hay.includes(t));
  });
}

import type { MetadataRoute } from "next";
import { getProducts } from "@/lib/catalog";
import { CATEGORIES } from "@/lib/categories";
import { DELIVERY_ZONES, STORE, slugify } from "@/lib/config";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const u = STORE.siteUrl;
  const now = new Date();
  return [
    { url: u, lastModified: now, priority: 1 },
    { url: `${u}/farmacia-no-arthur-alvim`, lastModified: now, priority: 0.9 },
    ...DELIVERY_ZONES.map((z) => ({ url: `${u}/entrega/${slugify(z.name)}`, lastModified: now, priority: 0.8 })),
    ...CATEGORIES.map((c) => ({ url: `${u}/categoria/${c.slug}`, lastModified: now, priority: 0.8 })),
    ...(await getProducts()).map((p) => ({ url: `${u}/produto/${p.slug}`, lastModified: now, priority: 0.6 })),
    { url: `${u}/privacidade`, lastModified: now, priority: 0.2 },
    { url: `${u}/termos`, lastModified: now, priority: 0.2 },
  ];
}

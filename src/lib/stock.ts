import type { Product } from "./types";
export const inStock = (p: Product) => !p.restricted && p.stock > 0;

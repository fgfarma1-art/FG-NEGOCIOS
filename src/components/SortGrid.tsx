"use client";
import { useMemo, useState } from "react";
import ProductCard from "./ProductCard";
import { inStock } from "@/lib/stock";
import type { Product } from "@/lib/types";

export default function SortGrid({ products }: { products: Product[] }) {
  const [sort, setSort] = useState("relevancia");
  const [onlyStock, setOnlyStock] = useState(false);
  const list = useMemo(() => {
    const l = onlyStock ? products.filter(inStock) : [...products];
    if (sort === "menor") l.sort((a, b) => a.price - b.price);
    if (sort === "maior") l.sort((a, b) => b.price - a.price);
    if (sort === "nome") l.sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
    return l;
  }, [products, sort, onlyStock]);
  return (
    <>
      <div className="toolbar">
        <p className="muted" aria-live="polite">{list.length} {list.length === 1 ? "produto" : "produtos"}</p>
        <label className="inline"><input type="checkbox" checked={onlyStock} onChange={(e) => setOnlyStock(e.target.checked)} /> Só disponíveis</label>
        <label className="inline">Ordenar:
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="relevancia">Relevância</option><option value="menor">Menor preço</option><option value="maior">Maior preço</option><option value="nome">Nome (A–Z)</option>
          </select>
        </label>
      </div>
      <div className="grid">{list.map((p, i) => <ProductCard key={p.id} p={p} priority={i < 4} />)}</div>
    </>
  );
}

import { NextResponse } from "next/server";
import { getProducts } from "@/lib/catalog";
import { clientIp, rateLimit } from "@/lib/security";

// Preço e estoque atuais dos itens do carrinho (o carrinho fica no navegador e pode ficar velho).
export async function GET(req: Request) {
  if (!rateLimit(`cart:${clientIp(req)}`, 40, 60_000)) return NextResponse.json({ error: "limite" }, { status: 429 });
  const ids = (new URL(req.url).searchParams.get("ids") ?? "").split(",").filter((x) => /^[\w-]{1,40}$/.test(x)).slice(0, 40);
  const all = await getProducts();
  const items = ids.flatMap((id) => {
    const p = all.find((x) => x.id === id);
    return p && !p.restricted ? [{ id: p.id, name: p.name, price: p.price, stock: p.stock, image: p.image }] : [];
  });
  return NextResponse.json({ items });
}

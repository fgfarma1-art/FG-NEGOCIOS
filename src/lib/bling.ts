import "server-only";
import { db, hasDb } from "./supabase";
import type { Order, Product } from "./types";
import { CATEGORIES } from "./categories";

const API = "https://api.bling.com.br/Api/v3";
const ID = process.env.BLING_CLIENT_ID;
const SECRET = process.env.BLING_CLIENT_SECRET;

export const blingConfigured = () => Boolean(ID && SECRET && hasDb());

type Tok = { access_token: string; refresh_token: string; expires_at: string };
let mem: Tok | null = null;

const basic = () => "Basic " + Buffer.from(`${ID}:${SECRET}`).toString("base64");

export const blingAuthorizeUrl = (state: string) =>
  `https://www.bling.com.br/Api/v3/oauth/authorize?response_type=code&client_id=${ID}&state=${state}`;

async function tokenRequest(params: Record<string, string>) {
  const res = await fetch("https://www.bling.com.br/Api/v3/oauth/token", {
    method: "POST",
    headers: { Authorization: basic(), "Content-Type": "application/x-www-form-urlencoded", Accept: "1.0" },
    body: new URLSearchParams(params),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Bling OAuth ${res.status}`);
  const j = (await res.json()) as { access_token: string; refresh_token: string; expires_in: number };
  const tok: Tok = {
    access_token: j.access_token,
    refresh_token: j.refresh_token,
    expires_at: new Date(Date.now() + (j.expires_in - 60) * 1000).toISOString(),
  };
  await db("integration_tokens?on_conflict=provider", {
    method: "POST",
    body: { provider: "bling", ...tok },
    prefer: "resolution=merge-duplicates,return=minimal",
  });
  mem = tok;
  return tok;
}

export const blingExchangeCode = (code: string) =>
  tokenRequest({ grant_type: "authorization_code", code });

async function accessToken(): Promise<string> {
  if (mem && new Date(mem.expires_at) > new Date()) return mem.access_token;
  const rows = await db<Tok[]>("integration_tokens?provider=eq.bling&select=*");
  const row = rows?.[0];
  if (!row) throw new Error("Bling não autorizado: acesse /api/bling/connect");
  if (new Date(row.expires_at) > new Date()) {
    mem = row;
    return row.access_token;
  }
  // refresh_token rotaciona a cada uso: persistimos sempre o novo
  const t = await tokenRequest({ grant_type: "refresh_token", refresh_token: row.refresh_token });
  return t.access_token;
}

async function bling<T>(path: string, init: RequestInit = {}, revalidate = 0): Promise<T> {
  const token = await accessToken();
  for (let attempt = 0; attempt < 3; attempt++) {
    const res = await fetch(API + path, {
      ...init,
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", ...(init.headers || {}) },
      ...(revalidate ? { next: { revalidate, tags: ["catalog"] } } : { cache: "no-store" as const }),
    });
    if (res.status === 429) {
      await new Promise((r) => setTimeout(r, 400 * (attempt + 1)));
      continue;
    }
    if (!res.ok) throw new Error(`Bling ${res.status} ${path}: ${(await res.text()).slice(0, 200)}`);
    return (await res.json()) as T;
  }
  throw new Error("Bling: limite de requisições");
}

const slugify = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

type BCat = { id: number; descricao: string };
type BProd = {
  id: number; codigo: string; nome: string; preco: number; situacao: string; imagemURL?: string;
  estoque?: { saldoVirtualTotal?: number };
};

/**
 * Catálogo = produtos ativos do Bling nas categorias cujo NOME bate com as da loja
 * (crie no Bling categorias com os mesmos nomes de src/lib/categories.ts).
 * Categoria cujo nome contém "controlad" ou "receita" => restrita (não vende online).
 */
export async function fetchBlingCatalog(): Promise<Product[]> {
  const cats = await bling<{ data: BCat[] }>("/categorias/produtos?limite=100", {}, 600);
  const out: Product[] = [];
  for (const c of cats.data) {
    const slug = slugify(c.descricao);
    const known = CATEGORIES.find((k) => k.slug === slug || slugify(k.name) === slug);
    const restricted = /controlad|receita/.test(slug);
    if (!known && !restricted) continue;
    for (let page = 1; page < 20; page++) {
      const r = await bling<{ data: BProd[] }>(
        `/produtos?pagina=${page}&limite=100&tipo=P&criterio=2&idCategoria=${c.id}`, {}, 600
      );
      for (const b of r.data) {
        if (b.situacao && b.situacao !== "A") continue;
        const name = b.nome.trim();
        out.push({
          id: String(b.id),
          sku: b.codigo || String(b.id),
          slug: `${slugify(name)}-${b.id}`,
          name,
          brand: "",
          category: known?.slug ?? "medicamentos-isentos",
          price: restricted ? 0 : Number(b.preco) || 0,
          stock: restricted ? 0 : Math.max(0, Math.floor(b.estoque?.saldoVirtualTotal ?? 0)),
          image: b.imagemURL || undefined,
          description: "",
          restricted,
        });
      }
      if (r.data.length < 100) break;
    }
  }
  return out;
}

export async function fetchBlingDetail(id: string): Promise<{ description: string; brand: string; image?: string } | null> {
  try {
    const r = await bling<{ data: { descricaoCurta?: string; marca?: string; midia?: { imagens?: { externas?: { link: string }[]; internas?: { link: string }[] } } } }>(
      `/produtos/${id}`, {}, 600
    );
    const d = r.data;
    const strip = (h = "") => h.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    return {
      description: strip(d.descricaoCurta),
      brand: d.marca || "",
      image: d.midia?.imagens?.externas?.[0]?.link || d.midia?.imagens?.internas?.[0]?.link,
    };
  } catch {
    return null;
  }
}

/** Envia o pedido para o Bling como Pedido de Venda (baixa de estoque conforme sua configuração no Bling). */
export async function createBlingOrder(o: Order): Promise<string | undefined> {
  const today = new Date().toISOString().slice(0, 10);
  const r = await bling<{ data: { id: number } }>("/pedidos/vendas", {
    method: "POST",
    body: JSON.stringify({
      data: today,
      numeroLoja: o.code,
      contato: {
        nome: o.customer.name,
        tipoPessoa: "F",
        ...(o.customer.cpf ? { numeroDocumento: o.customer.cpf } : {}),
        celular: o.customer.phone,
      },
      itens: o.items.map((i) => ({
        codigo: i.sku,
        descricao: i.name,
        quantidade: i.qty,
        valor: i.price,
        produto: /^\d+$/.test(i.id) ? { id: Number(i.id) } : undefined,
      })),
      transporte: { frete: o.deliveryFee },
      observacoes: `Pedido site ${o.code} | ${o.mode === "delivery" ? "ENTREGA" : "RETIRADA"} | Pgto: ${o.payment === "online" ? "online" : "na loja"}${o.note ? " | " + o.note : ""}`,
      observacoesInternas: o.address
        ? `${o.address.street}, ${o.address.number} ${o.address.complement ?? ""} - ${o.address.zone} ${o.address.cep ?? ""}`
        : "Retirada na loja",
    }),
  });
  return String(r.data.id);
}

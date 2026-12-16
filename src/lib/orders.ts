import "server-only";
import { db, hasDb } from "./supabase";
import type { Order } from "./types";

// Fallback em memória (somente desenvolvimento/sem banco).
const mem = new Map<string, Order>();

export async function saveOrder(o: Order) {
  if (hasDb()) {
    await db("orders", { method: "POST", body: { id: o.id, code: o.code, status: o.status, data: o }, prefer: "return=minimal" });
  } else mem.set(o.id, o);
}

export async function updateOrder(o: Order) {
  if (hasDb()) {
    await db(`orders?id=eq.${o.id}`, { method: "PATCH", body: { status: o.status, data: o }, prefer: "return=minimal" });
  } else mem.set(o.id, o);
}

const UUID = /^[0-9a-f-]{36}$/i;
export async function getOrder(id: string): Promise<Order | null> {
  if (!UUID.test(id)) return null;
  if (hasDb()) {
    const r = await db<{ data: Order }[]>(`orders?id=eq.${id}&select=data`);
    return r?.[0]?.data ?? null;
  }
  return mem.get(id) ?? null;
}

export async function getOrderByCode(code: string): Promise<Order | null> {
  if (!/^SF-[0-9A-Z]{6}$/.test(code)) return null;
  if (hasDb()) {
    const r = await db<{ data: Order }[]>(`orders?code=eq.${code}&select=data`);
    return r?.[0]?.data ?? null;
  }
  return [...mem.values()].find((o) => o.code === code) ?? null;
}

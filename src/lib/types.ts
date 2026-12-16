export type Product = {
  id: string; // id no Bling (ou seed)
  sku: string;
  slug: string;
  name: string;
  brand: string;
  category: string; // slug da categoria
  price: number;
  oldPrice?: number;
  stock: number;
  image?: string;
  description: string;
  // true = exige receita retida/controlado: NÃO vende online, só orientação no WhatsApp
  restricted?: boolean;
};

export type CartLine = { id: string; qty: number };

export type OrderInput = {
  name: string;
  phone: string;
  cpf?: string;
  mode: "delivery" | "pickup";
  zone?: string;
  street?: string;
  number?: string;
  complement?: string;
  cep?: string;
  payment: "online" | "store";
  note?: string;
  lines: CartLine[];
  consent: boolean;
  hp?: string; // honeypot anti-bot
};

export type Order = {
  id: string;
  code: string;
  createdAt: string;
  status: "novo" | "aguardando_pagamento" | "pago" | "pronto" | "cancelado";
  customer: { name: string; phone: string; cpf?: string };
  mode: "delivery" | "pickup";
  address?: { zone: string; street: string; number: string; complement?: string; cep?: string };
  items: { id: string; sku: string; name: string; qty: number; price: number }[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  payment: "online" | "store";
  note?: string;
  blingId?: string;
  paymentUrl?: string;
};

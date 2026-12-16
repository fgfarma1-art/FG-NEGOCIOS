// Única fonte de verdade da marca e da loja. Troque aqui logo, cores e dados.
export const STORE = {
  name: "Saúde Farma Popular",
  shortName: "Saúde Farma",
  tagline: "Sua farmácia de confiança no Arthur Alvim",
  description:
    "Farmácia no Parque Arthur Alvim, Zona Leste de São Paulo. Medicamentos, genéricos, higiene e beleza com entrega rápida no bairro e retirada na loja.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://www.saudefarmapopular.com.br",
  phoneDigits: "5511988270482", // E.164 sem +
  phoneDisplay: "(11) 98827-0482",
  address: {
    street: "Rua Doutor Luis Aires, 2072",
    neighborhood: "Parque Arthur Alvim",
    city: "São Paulo",
    state: "SP",
    zip: "03568-000",
  },
  geo: { lat: -23.5335, lng: -46.4825 }, // aproximado: confirme no Google Maps
  hours: [
    { days: ["Mo", "Tu", "We", "Th", "Fr", "Sa"], opens: "08:00", closes: "20:00", label: "Seg a Sáb: 8h às 20h" },
    { days: ["Su"], opens: "09:00", closes: "13:00", label: "Dom: 9h às 13h" },
  ],
  // OBRIGATÓRIO exibir (RDC ANVISA 44/2009). Preencha com os dados reais.
  legal: {
    cnpj: "00.000.000/0001-00",
    razaoSocial: "Preencher razão social",
    afe: "Preencher nº AFE/ANVISA",
    licencaSanitaria: "Preencher nº licença sanitária",
    farmaceutico: "Preencher nome do farmacêutico responsável",
    crf: "CRF-SP 00000",
  },
  social: { instagram: "", facebook: "" },
  deliveryEtaMin: "30–60 min",
  freeDeliveryFrom: 80, // R$
  minOrder: 15, // R$ pedido mínimo para entrega
};

// Bairros atendidos e taxa. Ajuste livremente.
export const DELIVERY_ZONES: { name: string; fee: number }[] = [
  { name: "Parque Arthur Alvim", fee: 4 },
  { name: "Arthur Alvim", fee: 4 },
  { name: "Vila Matilde", fee: 7 },
  { name: "Cidade Líder", fee: 7 },
  { name: "Conj. Hab. Prefeito Mendes de Sousa", fee: 6 },
  { name: "Vila Ré", fee: 8 },
  { name: "Penha", fee: 9 },
  { name: "Itaquera", fee: 9 },
];

export const BRAND = {
  // Contraste calculado >= 7:1 (WCAG AAA) para texto normal
  primary: "#0A5C3A",
  primaryDark: "#073D27",
  accent: "#FFC845",
  ink: "#10231B",
};

export const waLink = (text: string) =>
  `https://wa.me/${STORE.phoneDigits}?text=${encodeURIComponent(text)}`;

export const brl = (n: number) =>
  n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export const slugify = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
export const zoneBySlug = (s: string) => DELIVERY_ZONES.find((z) => slugify(z.name) === s);

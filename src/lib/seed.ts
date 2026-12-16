import type { Product } from "./types";

// Catálogo de DEMONSTRAÇÃO (usado até conectar o Bling). Preços fictícios.
const p = (
  id: number, name: string, brand: string, category: string, price: number,
  description: string, extra: Partial<Product> = {}
): Product => ({
  id: `seed-${id}`, sku: `SF${String(id).padStart(4, "0")}`,
  slug: `${name}-${brand}`.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
  name, brand, category, price, stock: 25, description, ...extra,
});

export const SEED: Product[] = [
  p(1, "Dipirona Sódica 500mg 10 comprimidos", "Genérico", "genericos", 5.9, "Analgésico e antitérmico para dores e febre. Use conforme orientação da bula ou do farmacêutico."),
  p(2, "Paracetamol 750mg 20 comprimidos", "Genérico", "genericos", 9.9, "Analgésico e antitérmico indicado para dor de cabeça, dor de dente e febre."),
  p(3, "Ibuprofeno 600mg 10 comprimidos", "Genérico", "genericos", 12.5, "Anti-inflamatório e analgésico. Tomar com alimento. Siga a bula."),
  p(4, "Omeprazol 20mg 28 cápsulas", "Genérico", "genericos", 14.9, "Reduz a acidez estomacal. Indicado para azia e refluxo conforme bula."),
  p(5, "Loratadina 10mg 12 comprimidos", "Genérico", "genericos", 8.5, "Antialérgico para rinite, coriza e coceira."),
  p(6, "Soro Fisiológico 0,9% 500ml", "Fresenius", "primeiros-socorros", 6.9, "Solução para higiene nasal, ocular e limpeza de ferimentos."),
  p(7, "Dorflex 36 comprimidos", "Sanofi", "medicamentos-isentos", 21.9, "Relaxante muscular e analgésico para dores musculares."),
  p(8, "Neosaldina 30 drágeas", "Takeda", "medicamentos-isentos", 24.9, "Alívio de dores de cabeça e enxaqueca leve."),
  p(9, "Estomazil sachê 6 unidades", "Hypera", "medicamentos-isentos", 11.9, "Antiácido para má digestão e azia."),
  p(10, "Vitamina C 1g 30 comprimidos efervescentes", "Cimed", "vitaminas", 16.9, "Suplemento de vitamina C para o dia a dia."),
  p(11, "Vitamina D3 2000UI 30 cápsulas", "Essential", "vitaminas", 29.9, "Suplemento de vitamina D. Consulte um profissional de saúde."),
  p(12, "Polivitamínico A-Z 60 comprimidos", "Sundown", "vitaminas", 39.9, "Complexo de vitaminas e minerais."),
  p(13, "Creme Dental Colgate Total 12 90g", "Colgate", "higiene", 6.5, "Proteção completa 12 horas contra cáries e placa."),
  p(14, "Sabonete Dove Original 90g", "Dove", "higiene", 3.9, "Hidratação com 1/4 de creme hidratante."),
  p(15, "Desodorante Rexona Aerosol 150ml", "Rexona", "higiene", 13.9, "Proteção 48 horas contra o suor."),
  p(16, "Absorvente Always Noites Tranquilas 8 unid.", "Always", "higiene", 9.9, "Absorvente com abas para a noite."),
  p(17, "Protetor Solar FPS 50 200ml", "Nivea Sun", "dermocosmeticos", 49.9, "Alta proteção UVA/UVB, resistente à água."),
  p(18, "Hidratante Corporal Nivea Milk 400ml", "Nivea", "dermocosmeticos", 22.9, "Hidratação intensa por 48 horas."),
  p(19, "Fralda Pampers Confort Sec M 36 unid.", "Pampers", "mamae-e-bebe", 44.9, "Conforto e proteção contra vazamentos."),
  p(20, "Lenço Umedecido Huggies 48 unid.", "Huggies", "mamae-e-bebe", 8.9, "Suave com a pele do bebê."),
  p(21, "Curativo Band-Aid 40 unidades", "Band-Aid", "primeiros-socorros", 11.9, "Curativos adesivos resistentes à água."),
  p(22, "Álcool 70% 1 litro", "Zulu", "primeiros-socorros", 9.5, "Antisséptico para superfícies e pele íntegra."),
  p(23, "Termômetro Digital", "G-Tech", "primeiros-socorros", 19.9, "Medição rápida, com alarme de febre."),
  p(24, "Preservativo Jontex 3 unidades", "Jontex", "saude-sexual", 7.9, "Lubrificado, alta sensibilidade."),
  p(25, "Rivotril 2mg (controlado)", "Referência", "medicamentos-isentos", 0, "Medicamento controlado: exige receita retida. Consulte nosso farmacêutico no WhatsApp.", { restricted: true, stock: 0 }),
];

export const CATEGORIES = [
  { slug: "medicamentos-isentos", name: "Medicamentos sem receita", icon: "💊", seo: "Analgésicos, antitérmicos, antigripais e antiácidos sem prescrição" },
  { slug: "genericos", name: "Genéricos", icon: "🧪", seo: "Medicamentos genéricos com o melhor preço do Arthur Alvim" },
  { slug: "vitaminas", name: "Vitaminas e suplementos", icon: "🍊", seo: "Vitaminas, minerais e suplementos alimentares" },
  { slug: "higiene", name: "Higiene pessoal", icon: "🧼", seo: "Sabonetes, cremes dentais, desodorantes e absorventes" },
  { slug: "dermocosmeticos", name: "Dermocosméticos", icon: "🧴", seo: "Protetor solar, hidratantes e cuidados com a pele" },
  { slug: "mamae-e-bebe", name: "Mamãe e bebê", icon: "🍼", seo: "Fraldas, lenços, pomadas e cuidados com o bebê" },
  { slug: "primeiros-socorros", name: "Primeiros socorros", icon: "🩹", seo: "Curativos, gaze, antissépticos e termômetros" },
  { slug: "saude-sexual", name: "Saúde íntima", icon: "💙", seo: "Preservativos, lubrificantes e testes" },
] as const;

export const catBySlug = (s: string) => CATEGORIES.find((c) => c.slug === s);

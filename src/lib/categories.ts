export const CATEGORIES = [
  { slug: "medicamentos-isentos", c1: "#DFF3E8", c2: "#9ED8B8", name: "Medicamentos sem receita", icon: "💊", seo: "Analgésicos, antitérmicos, antigripais e antiácidos sem prescrição" },
  { slug: "genericos", c1: "#DDF0F7", c2: "#9CCFE6", name: "Genéricos", icon: "🧪", seo: "Medicamentos genéricos com o melhor preço do Arthur Alvim" },
  { slug: "vitaminas", c1: "#FFF0D2", c2: "#FFCF7A", name: "Vitaminas e suplementos", icon: "🍊", seo: "Vitaminas, minerais e suplementos alimentares" },
  { slug: "higiene", c1: "#E7EBFB", c2: "#B5C0F2", name: "Higiene pessoal", icon: "🧼", seo: "Sabonetes, cremes dentais, desodorantes e absorventes" },
  { slug: "dermocosmeticos", c1: "#FBE5EE", c2: "#F2AFC8", name: "Dermocosméticos", icon: "🧴", seo: "Protetor solar, hidratantes e cuidados com a pele" },
  { slug: "mamae-e-bebe", c1: "#E8F5DA", c2: "#B9E08E", name: "Mamãe e bebê", icon: "🍼", seo: "Fraldas, lenços, pomadas e cuidados com o bebê" },
  { slug: "primeiros-socorros", c1: "#FCE3DF", c2: "#F2A99E", name: "Primeiros socorros", icon: "🩹", seo: "Curativos, gaze, antissépticos e termômetros" },
  { slug: "saude-sexual", c1: "#E4E8F7", c2: "#A9B6EA", name: "Saúde íntima", icon: "💙", seo: "Preservativos, lubrificantes e testes" },
] as const;

export const catBySlug = (s: string) => CATEGORIES.find((c) => c.slug === s);

import { catBySlug } from "@/lib/categories";

export default function ProductImage({ src, name, category, size = 400, priority = false }: { src?: string; name: string; category: string; size?: number; priority?: boolean }) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={name} width={size} height={size} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} decoding="async" className="pimg" />;
  }
  const c = catBySlug(category);
  return (
    <div className="pimg ph" role="img" aria-label={name} style={{ background: `radial-gradient(circle at 30% 25%, #fff8 0, #fff0 45%), linear-gradient(145deg, ${c?.c1 ?? "#DFF3E8"}, ${c?.c2 ?? "#9ED8B8"})` }}>
      <span aria-hidden="true">{c?.icon ?? "💊"}</span>
    </div>
  );
}

import { catBySlug } from "@/lib/categories";

export default function ProductImage({ src, name, category, size = 400, priority = false }: { src?: string; name: string; category: string; size?: number; priority?: boolean }) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={name} width={size} height={size} loading={priority ? "eager" : "lazy"} decoding="async" className="pimg" />;
  }
  const c = catBySlug(category);
  return (
    <div className="pimg ph" role="img" aria-label={name}>
      <span aria-hidden="true">{c?.icon ?? "💊"}</span>
    </div>
  );
}

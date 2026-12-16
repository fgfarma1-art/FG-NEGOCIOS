import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { getProducts, inStock } from "@/lib/catalog";
import { CATEGORIES } from "@/lib/categories";
import { STORE, waLink } from "@/lib/config";

export const revalidate = 300;

export default async function Home() {
  const all = (await getProducts()).filter(inStock);
  const featured = all.slice(0, 8);
  return (
    <>
      <section className="hero">
        <div className="wrap hero-in">
          <div>
            <p className="eyebrow">Parque Arthur Alvim · São Paulo</p>
            <h1>Sua farmácia de confiança, <span>a poucos minutos de você</span></h1>
            <p className="lead">Medicamentos, genéricos, higiene e beleza com entrega em {STORE.deliveryEtaMin} no bairro. Retire na loja e pague lá, ou receba em casa.</p>
            <div className="cta-row">
              <Link href="/categoria/genericos" className="btn btn-primary btn-lg">Ver ofertas</Link>
              <a href={waLink("Olá! Quero fazer um pedido.")} className="btn btn-wa btn-lg" rel="noopener">Pedir pelo WhatsApp</a>
            </div>
          </div>
          <ul className="trust" aria-label="Vantagens">
            <li><strong>🚚 Entrega rápida</strong><span>Frete grátis acima de R$ {STORE.freeDeliveryFrom}</span></li>
            <li><strong>🏬 Retire na loja</strong><span>Pague só quando chegar</span></li>
            <li><strong>👩‍⚕️ Farmacêutico</strong><span>Tire dúvidas no WhatsApp</span></li>
            <li><strong>🔒 Compra segura</strong><span>Pagamento protegido</span></li>
          </ul>
        </div>
      </section>

      <section className="wrap section" aria-labelledby="h-cats">
        <h2 id="h-cats">Compre por categoria</h2>
        <ul className="cats">
          {CATEGORIES.map((c) => (
            <li key={c.slug}><Link href={`/categoria/${c.slug}`}><span aria-hidden="true">{c.icon}</span>{c.name}</Link></li>
          ))}
        </ul>
      </section>

      <section className="wrap section" aria-labelledby="h-dest">
        <h2 id="h-dest">Mais pedidos</h2>
        <div className="grid">{featured.map((p, i) => <ProductCard key={p.id} p={p} priority={i < 4} />)}</div>
      </section>

      <section className="wrap section local">
        <h2>Farmácia no Arthur Alvim, perto de você</h2>
        <p>
          A {STORE.name} fica na {STORE.address.street}, {STORE.address.neighborhood}, e atende o Arthur Alvim, Vila Matilde, Cidade Líder e região.
          Peça pelo site ou WhatsApp e receba em casa, ou passe aqui para retirar.{" "}
          <Link href="/farmacia-no-arthur-alvim">Veja como chegar e horários</Link>.
        </p>
      </section>
    </>
  );
}

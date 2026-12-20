import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import OpenNow from "@/components/OpenNow";
import { getProducts } from "@/lib/catalog";
import { inStock } from "@/lib/stock";
import { CATEGORIES } from "@/lib/categories";
import { STORE, brl, waLink } from "@/lib/config";

export const revalidate = 300;

const FAQ = [
  { q: "Vocês entregam no meu bairro?", a: `Entregamos no Parque Arthur Alvim, Arthur Alvim, Vila Matilde, Cidade Líder e região, em ${STORE.deliveryEtaMin}. Veja a lista completa no rodapé.` },
  { q: "Como funciona o pagamento?", a: "Na entrega, o pagamento é online (PIX ou cartão) antes do envio. Na retirada, você paga na loja, no balcão." },
  { q: "Posso comprar medicamento controlado pelo site?", a: "Não. Controlados e itens com retenção de receita exigem atendimento presencial com o farmacêutico." },
  { q: "Qual o pedido mínimo e o frete?", a: `Pedido mínimo de ${brl(STORE.minOrder)} para entrega. Frete grátis acima de ${brl(STORE.freeDeliveryFrom)}.` },
];

export default async function Home() {
  const all = (await getProducts()).filter(inStock);
  const featured = all.slice(0, 8);
  const a = STORE.address;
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
            <p className="hero-open"><OpenNow /></p>
          </div>
          <ul className="trust" aria-label="Vantagens">
            <li><span className="ti" aria-hidden="true">🚚</span><strong>Entrega rápida</strong><span>Frete grátis acima de R$ {STORE.freeDeliveryFrom}</span></li>
            <li><span className="ti" aria-hidden="true">🏬</span><strong>Retire na loja</strong><span>Pague só quando chegar</span></li>
            <li><span className="ti" aria-hidden="true">👩‍⚕️</span><strong>Farmacêutico</strong><span>Tire dúvidas no WhatsApp</span></li>
            <li><span className="ti" aria-hidden="true">🔒</span><strong>Compra segura</strong><span>PIX e cartão protegidos</span></li>
          </ul>
        </div>
      </section>

      <section className="wrap section" aria-labelledby="h-cats">
        <h2 id="h-cats">Compre por categoria</h2>
        <ul className="cats">
          {CATEGORIES.map((c) => (
            <li key={c.slug}><Link href={`/categoria/${c.slug}`} style={{ ["--c1" as string]: c.c1, ["--c2" as string]: c.c2 }}><span aria-hidden="true">{c.icon}</span>{c.name}</Link></li>
          ))}
        </ul>
      </section>

      <section className="wrap section deferred" aria-labelledby="h-dest">
        <div className="sec-head"><h2 id="h-dest">Mais pedidos</h2><Link href="/categoria/genericos">Ver todos →</Link></div>
        <div className="grid">{featured.map((p, i) => <ProductCard key={p.id} p={p} priority={i < 4} />)}</div>
      </section>

      <section className="wrap section deferred" aria-labelledby="h-how">
        <h2 id="h-how">Como comprar</h2>
        <ol className="steps">
          <li><b>1</b><div><strong>Escolha os produtos</strong><p>Busque pelo nome ou navegue pelas categorias.</p></div></li>
          <li><b>2</b><div><strong>Entrega ou retirada</strong><p>Receba em casa ou retire na loja sem taxa.</p></div></li>
          <li><b>3</b><div><strong>Pague e acompanhe</strong><p>Online na entrega, na loja na retirada. Avisamos no WhatsApp.</p></div></li>
        </ol>
      </section>

      <section className="wrap section deferred">
        <div className="local-card">
          <div>
            <h2>Farmácia no Arthur Alvim, pertinho de você</h2>
            <address>{a.street}, {a.neighborhood}<br />{a.city}/{a.state} · CEP {a.zip}</address>
            <ul className="plain">{STORE.hours.map((h) => <li key={h.label}>{h.label}</li>)}</ul>
            <p><OpenNow /></p>
            <p className="cta-row">
              <a className="btn btn-primary" rel="noopener" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${a.street}, ${a.neighborhood}, ${a.city} ${a.zip}`)}`}>Como chegar</a>
              <a className="btn btn-ghost" href={`tel:+${STORE.phoneDigits}`}>Ligar {STORE.phoneDisplay}</a>
            </p>
          </div>
          <p className="local-text">
            A {STORE.name} atende o Arthur Alvim, Vila Matilde, Cidade Líder e região com farmacêutico no balcão, preços populares e entrega rápida.{" "}
            <Link href="/farmacia-no-arthur-alvim">Saiba mais</Link>.
          </p>
        </div>
      </section>

      <section className="wrap section narrow deferred" aria-labelledby="h-faq">
        <h2 id="h-faq">Perguntas frequentes</h2>
        {FAQ.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
      </section>
    </>
  );
}

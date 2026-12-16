import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { DELIVERY_ZONES, STORE, brl, slugify, waLink, zoneBySlug } from "@/lib/config";

export const generateStaticParams = () => DELIVERY_ZONES.map((z) => ({ bairro: slugify(z.name) }));

export async function generateMetadata({ params }: { params: Promise<{ bairro: string }> }): Promise<Metadata> {
  const z = zoneBySlug((await params).bairro);
  if (!z) return {};
  return {
    title: `Farmácia com entrega em ${z.name}`,
    description: `Peça medicamentos e produtos de farmácia com entrega em ${z.name} (${STORE.deliveryEtaMin}). Taxa ${brl(z.fee)}, grátis acima de R$ ${STORE.freeDeliveryFrom}. ${STORE.name}.`,
    alternates: { canonical: `/entrega/${slugify(z.name)}` },
  };
}

export default async function Page({ params }: { params: Promise<{ bairro: string }> }) {
  const z = zoneBySlug((await params).bairro);
  if (!z) notFound();
  const faq = [
    { q: `Quanto tempo leva a entrega em ${z.name}?`, a: `A previsão é de ${STORE.deliveryEtaMin} após a confirmação do pagamento, de acordo com o movimento.` },
    { q: `Qual a taxa de entrega em ${z.name}?`, a: `A taxa é de ${brl(z.fee)}. Em compras acima de ${brl(STORE.freeDeliveryFrom)} a entrega é grátis.` },
    { q: "Como pago?", a: "Na entrega, o pagamento é feito online (PIX ou cartão) antes do envio. Na retirada na loja você paga no local." },
    { q: "Vocês vendem medicamento controlado pelo site?", a: "Não. Medicamentos com retenção de receita exigem atendimento presencial com o farmacêutico." },
  ];
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <div className="wrap section narrow">
      <h1>Farmácia com entrega em {z.name}</h1>
      <p className="lead">Receba medicamentos, higiene e beleza em casa. Saímos do {STORE.address.neighborhood}, em {STORE.address.street}.</p>
      <p><Link href="/" className="btn btn-primary btn-lg">Começar meu pedido</Link>{" "}<a className="btn btn-wa btn-lg" href={waLink(`Olá! Moro em ${z.name} e quero fazer um pedido.`)} rel="noopener">Pedir no WhatsApp</a></p>
      <h2>Perguntas frequentes</h2>
      {faq.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
      <JsonLd data={ld} />
    </div>
  );
}

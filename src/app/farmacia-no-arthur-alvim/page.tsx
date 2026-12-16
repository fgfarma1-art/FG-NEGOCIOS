import type { Metadata } from "next";
import Link from "next/link";
import { DELIVERY_ZONES, STORE, brl, slugify, waLink } from "@/lib/config";

export const metadata: Metadata = {
  title: "Farmácia no Arthur Alvim · endereço, horário e telefone",
  description: `${STORE.name}: ${STORE.address.street}, Parque Arthur Alvim, CEP ${STORE.address.zip}. Horários, telefone ${STORE.phoneDisplay}, entrega e retirada.`,
  alternates: { canonical: "/farmacia-no-arthur-alvim" },
};

export default function Page() {
  const a = STORE.address;
  const q = encodeURIComponent(`${a.street}, ${a.neighborhood}, ${a.city} ${a.zip}`);
  return (
    <div className="wrap section narrow">
      <h1>Farmácia no Parque Arthur Alvim</h1>
      <p className="lead">A {STORE.name} atende a Zona Leste de São Paulo com medicamentos, genéricos, higiene, beleza e cuidados com o bebê, com atendimento de farmacêutico e entrega rápida.</p>
      <h2>Endereço e contato</h2>
      <address>{a.street}<br />{a.neighborhood}, {a.city}/{a.state}<br />CEP {a.zip}</address>
      <p>Telefone/WhatsApp: <a href={`tel:+${STORE.phoneDigits}`}>{STORE.phoneDisplay}</a></p>
      <p><a className="btn btn-primary" href={`https://www.google.com/maps/search/?api=1&query=${q}`} rel="noopener">Abrir no Google Maps</a>{" "}
        <a className="btn btn-wa" href={waLink("Olá! Vim pelo site.")} rel="noopener">Chamar no WhatsApp</a></p>
      <h2>Horário de funcionamento</h2>
      <ul>{STORE.hours.map((h) => <li key={h.label}>{h.label}</li>)}</ul>
      <h2>Entrega no Arthur Alvim e região</h2>
      <p>Entregamos em {STORE.deliveryEtaMin}. Frete grátis em compras acima de {brl(STORE.freeDeliveryFrom)}.</p>
      <ul>{DELIVERY_ZONES.map((z) => <li key={z.name}><Link href={`/entrega/${slugify(z.name)}`}>Entrega em {z.name}</Link> · taxa {brl(z.fee)}</li>)}</ul>
      <h2>Retire na loja</h2>
      <p>Faça o pedido pelo site, e quando estiver pronto avisamos no WhatsApp. O pagamento é feito na retirada.</p>
    </div>
  );
}

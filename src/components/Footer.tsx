import Link from "next/link";
import { STORE, DELIVERY_ZONES, waLink, slugify } from "@/lib/config";
import { CATEGORIES } from "@/lib/categories";

export default function Footer() {
  const a = STORE.address, l = STORE.legal;
  return (
    <footer className="site-footer">
      <div className="wrap foot-grid">
        <section>
          <h2>{STORE.name}</h2>
          <address>
            {a.street}<br />{a.neighborhood} · {a.city}/{a.state}<br />CEP {a.zip}
          </address>
          <p><a href={`tel:+${STORE.phoneDigits}`}>{STORE.phoneDisplay}</a> · <a href={waLink("Olá!")} rel="noopener">WhatsApp</a></p>
          <ul className="plain">{STORE.hours.map((h) => <li key={h.label}>{h.label}</li>)}</ul>
        </section>
        <section>
          <h2>Comprar</h2>
          <ul className="plain">{CATEGORIES.map((c) => <li key={c.slug}><Link href={`/categoria/${c.slug}`}>{c.name}</Link></li>)}</ul>
        </section>
        <section>
          <h2>Entregamos em</h2>
          <ul className="plain">
            {DELIVERY_ZONES.slice(0, 6).map((z) => (
              <li key={z.name}><Link href={`/entrega/${slugify(z.name)}`}>{z.name}</Link></li>
            ))}
          </ul>
          <ul className="plain"><li><Link href="/farmacia-no-arthur-alvim">Sobre a farmácia</Link></li><li><Link href="/privacidade">Privacidade (LGPD)</Link></li><li><Link href="/termos">Termos e trocas</Link></li></ul>
        </section>
      </div>
      <div className="wrap legal">
        <p>
          {l.razaoSocial} · CNPJ {l.cnpj} {!/preencher/i.test(l.afe) && <>· AFE/ANVISA {l.afe} </>}· Licença sanitária {l.licencaSanitaria}<br />
          Farmacêutico(a) responsável: {l.farmaceutico} · {l.crf}
        </p>
        <p><strong>AO PERSISTIREM OS SINTOMAS, O MÉDICO DEVERÁ SER CONSULTADO.</strong> Medicamentos podem causar efeitos indesejados; leia a bula. Medicamentos controlados e com retenção de receita não são vendidos pelo site. Preços e estoque sujeitos a alteração.</p>
        <p>© {new Date().getFullYear()} {STORE.name}</p>
      </div>
    </footer>
  );
}

import Link from "next/link";
import SearchBox from "./SearchBox";
import CartLink from "./CartLink";
import { CATEGORIES } from "@/lib/categories";
import OpenNow from "./OpenNow";
import { STORE, waLink } from "@/lib/config";

export default function Header() {
  return (
    <header className="site-header">
      <div className="topbar">
        <div className="wrap topbar-in">
          <span>🚚 Entrega em {STORE.deliveryEtaMin} · Frete grátis acima de R$ {STORE.freeDeliveryFrom}</span>
          <OpenNow className="topopen" />
          <a href={waLink("Olá! Vim pelo site.")} rel="noopener">WhatsApp {STORE.phoneDisplay}</a>
        </div>
      </div>
      <div className="wrap head-main">
        <Link href="/" className="logo" aria-label={`${STORE.name} - início`}>
          <svg className="logo-mark" viewBox="0 0 48 48" width="46" height="46" aria-hidden="true"><rect width="48" height="48" rx="13" fill="#0A5C3A"/><path d="M20 9h8v11h11v8H28v11h-8V28H9v-8h11z" fill="#fff"/><circle cx="37" cy="11" r="4.5" fill="#FFC845"/></svg>
          <span><strong>Saúde Farma</strong><small>Popular</small></span>
        </Link>
        <SearchBox />
        <CartLink />
      </div>
      <nav className="wrap catnav" aria-label="Categorias">
        <ul>
          {CATEGORIES.map((c) => (
            <li key={c.slug}><Link href={`/categoria/${c.slug}`}>{c.name}</Link></li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

import Link from "next/link";
import SearchBox from "./SearchBox";
import CartLink from "./CartLink";
import { CATEGORIES } from "@/lib/categories";
import { STORE, waLink } from "@/lib/config";

export default function Header() {
  return (
    <header className="site-header">
      <div className="topbar">
        <div className="wrap topbar-in">
          <span>🚚 Entrega em {STORE.deliveryEtaMin} no Arthur Alvim · Frete grátis acima de R$ {STORE.freeDeliveryFrom}</span>
          <a href={waLink("Olá! Vim pelo site.")} rel="noopener">WhatsApp {STORE.phoneDisplay}</a>
        </div>
      </div>
      <div className="wrap head-main">
        <Link href="/" className="logo" aria-label={`${STORE.name} - início`}>
          <span className="logo-mark" aria-hidden="true">+</span>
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

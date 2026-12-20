import type { Metadata, Viewport } from "next";
import "./globals.css";
import CartProvider from "@/components/CartProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import StickyCartBar from "@/components/StickyCartBar";
import JsonLd from "@/components/JsonLd";
import { STORE } from "@/lib/config";

export const metadata: Metadata = {
  metadataBase: new URL(STORE.siteUrl),
  title: {
    default: `Farmácia no Arthur Alvim com entrega rápida | ${STORE.name}`,
    template: `%s | ${STORE.name}`,
  },
  description: STORE.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website", locale: "pt_BR", siteName: STORE.name, url: "/",
    title: `${STORE.name} · Farmácia no Arthur Alvim`, description: STORE.description,
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = { themeColor: "#0A5C3A", width: "device-width", initialScale: 1 };

const dayMap = { Mo: "Monday", Tu: "Tuesday", We: "Wednesday", Th: "Thursday", Fr: "Friday", Sa: "Saturday", Su: "Sunday" } as const;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const a = STORE.address;
  const org = {
    "@context": "https://schema.org",
    "@type": ["Pharmacy", "LocalBusiness"],
    "@id": `${STORE.siteUrl}/#farmacia`,
    name: STORE.name,
    url: STORE.siteUrl,
    telephone: `+${STORE.phoneDigits}`,
    description: STORE.description,
    image: `${STORE.siteUrl}/icon.svg`,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress", streetAddress: a.street, addressLocality: a.city,
      addressRegion: a.state, postalCode: a.zip, addressCountry: "BR",
    },
    geo: { "@type": "GeoCoordinates", latitude: STORE.geo.lat, longitude: STORE.geo.lng },
    areaServed: ["Parque Arthur Alvim", "Arthur Alvim", "Vila Matilde", "Cidade Líder", "Penha", "Itaquera"].map((n) => ({ "@type": "Place", name: `${n}, São Paulo` })),
    openingHoursSpecification: STORE.hours.map((h) => ({
      "@type": "OpeningHoursSpecification", dayOfWeek: h.days.map((d) => dayMap[d as keyof typeof dayMap]), opens: h.opens, closes: h.closes,
    })),
    sameAs: Object.values(STORE.social).filter(Boolean),
  };
  const site = {
    "@context": "https://schema.org", "@type": "WebSite", name: STORE.name, url: STORE.siteUrl,
    potentialAction: { "@type": "SearchAction", target: `${STORE.siteUrl}/busca?q={search_term_string}`, "query-input": "required name=search_term_string" },
  };
  return (
    <html lang="pt-BR">
      <body>
        <a href="#conteudo" className="skip">Pular para o conteúdo</a>
        <CartProvider>
          <Header />
          <main id="conteudo">{children}</main>
          <Footer />
          <WhatsAppFloat />
          <StickyCartBar />
        </CartProvider>
        <JsonLd data={org} />
        <JsonLd data={site} />
      </body>
    </html>
  );
}

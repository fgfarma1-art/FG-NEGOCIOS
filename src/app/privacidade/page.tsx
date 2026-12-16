import type { Metadata } from "next";
import { STORE } from "@/lib/config";
export const metadata: Metadata = { title: "Política de Privacidade (LGPD)", alternates: { canonical: "/privacidade" } };
export default function Page() {
  return (
    <div className="wrap section narrow">
      <h1>Política de Privacidade</h1>
      <p className="notice">Modelo inicial. Peça revisão de um advogado antes de publicar.</p>
      <h2>Quais dados coletamos</h2>
      <p>Nome, celular, CPF (opcional, para nota fiscal), endereço de entrega e itens do pedido.</p>
      <h2>Para que usamos</h2>
      <p>Somente para processar, entregar e emitir nota do seu pedido e falar com você sobre ele (base legal: execução de contrato, art. 7º, V, LGPD). Não vendemos seus dados.</p>
      <h2>Com quem compartilhamos</h2>
      <p>Bling (emissão e estoque), meio de pagamento (Mercado Pago) e infraestrutura de hospedagem, apenas o necessário.</p>
      <h2>Seus direitos</h2>
      <p>Você pode pedir acesso, correção ou exclusão dos dados pelo WhatsApp {STORE.phoneDisplay}.</p>
      <h2>Saúde</h2>
      <p>Não pedimos informações de saúde pelo site. Dúvidas sobre tratamento devem ser tratadas com o farmacêutico.</p>
    </div>
  );
}

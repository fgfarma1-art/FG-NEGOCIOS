import type { Metadata } from "next";
import { STORE } from "@/lib/config";
export const metadata: Metadata = { title: "Termos, entrega e trocas", alternates: { canonical: "/termos" } };
export default function Page() {
  return (
    <div className="wrap section narrow">
      <h1>Termos, entrega e trocas</h1>
      <p className="notice">Modelo inicial. Revise com seu contador/advogado.</p>
      <h2>Pedidos e preços</h2>
      <p>Preços e estoque podem mudar sem aviso. Se um item acabar após o pedido, entraremos em contato para troca ou reembolso.</p>
      <h2>Pagamento</h2>
      <p>Entrega: pagamento online antes do envio. Retirada: pagamento na loja.</p>
      <h2>Medicamentos</h2>
      <p>Não vendemos pelo site medicamentos controlados ou com retenção de receita. Produtos sujeitos a prescrição só são entregues mediante apresentação de receita válida.</p>
      <h2>Trocas e devoluções</h2>
      <p>Por segurança sanitária, medicamentos não podem ser devolvidos após a entrega, salvo erro nosso ou produto com defeito (CDC). Fale conosco em até 7 dias pelo WhatsApp {STORE.phoneDisplay}.</p>
    </div>
  );
}

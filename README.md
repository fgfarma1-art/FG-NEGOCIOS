# Saúde Farma Popular — loja online

Next.js 15 (SSG/ISR) + Supabase + Bling API v3 + Mercado Pago. Foco: SEO local (Parque Arthur Alvim), velocidade, acessibilidade AAA e conversão.

## Rodar localmente
```bash
npm install
npm run dev        # http://localhost:3000 (usa catálogo de demonstração)
```
Sem variáveis de ambiente o site funciona com `src/lib/seed.ts` (produtos fictícios), pedidos em memória e WhatsApp.

## O que editar primeiro
- `src/lib/config.ts`: dados da loja, **CNPJ/AFE/farmacêutico (obrigatório, RDC 44/2009)**, horários, bairros e taxas, frete grátis, coordenadas (confirmar no Google Maps).
- `src/app/icon.svg` e `BRAND` em `config.ts` / variáveis CSS em `globals.css`: logo e cores oficiais (hoje provisórios, contraste já validado ≥ 7:1).
- `NEXT_PUBLIC_SITE_URL` com o domínio final.

## Ligar ao Bling (estoque e pedidos)
1. Supabase: crie projeto e rode `supabase/schema.sql`. Preencha `SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY` (só servidor).
2. Bling → Central de Extensões → criar app OAuth. Redirect URL: `https://SEUSITE/api/bling/callback`. Escopos: Produtos, Estoques, Pedidos de Venda. Preencha `BLING_CLIENT_ID/SECRET`.
3. Defina `CRON_SECRET` e abra uma vez `https://SEUSITE/api/bling/connect?key=<CRON_SECRET>` para autorizar.
4. No Bling crie categorias com os **mesmos nomes** de `src/lib/categories.ts`. Categoria com "controlado" ou "receita" no nome = não vende online.
5. Webhook no Bling (produtos/estoque) → `https://SEUSITE/api/bling/webhook` (assinatura HMAC validada). O cron em `vercel.json` também atualiza a cada 10 min.

## Pagamento
- **Entrega:** pagamento online (Mercado Pago). Defina `MP_ACCESS_TOKEN` e aponte o webhook para `/api/pagamento/webhook`. Pedido só vai ao Bling após pagamento confirmado direto na API do MP. Sem token, o pedido fica "aguardando pagamento" e segue pelo WhatsApp.
- **Retirada:** pagamento na loja; pedido vai direto ao Bling.

## Segurança já implementada
Preço/estoque sempre recalculados no servidor; validação de origem, limite de requisições, honeypot, CPF validado; webhooks autenticados; RLS sem policies (banco só via servidor); CSP/HSTS/X-Frame; sem dados de saúde coletados.

## Deploy
Vercel (plano Pro para uso comercial) → importar repositório → definir variáveis do `.env.example` → domínio.

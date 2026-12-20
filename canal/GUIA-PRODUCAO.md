# Guia de produção — Miau & Bolt (passo a passo)

Ferramentas citadas são exemplos. Preços e recursos mudam: confira antes de assinar. Comece pelos planos gratuitos ou de 1 mês.

## Parte 1. Preparar o canal (1 vez, ~1 h)
1. Crie uma conta Google só para o canal (ou use a sua) e o canal "Miau & Bolt".
2. No YouTube Studio > Personalização: nome, foto (rosto do Miau) e banner (Miau e Bolt lado a lado).
3. Configurações > Canal > Configurações avançadas > Público: **"Não, este canal não é feito para crianças"**.
4. Verifique o canal por telefone (libera vídeos longos e miniaturas personalizadas).
5. Crie a playlist "Miau & Bolt".
6. Abra `canal/licencas.md` e deixe ao lado para preencher.

## Parte 2. Imagens de referência (1 vez, ~1 h) — o que mais importa para consistência
1. Em uma ferramenta de imagem por IA, use o guia de `ciclo-01/03-arte.md` e gere **Miau** de frente, 8 a 10 variações; escolha 1.
2. Gere **Bolt** (3 cores de luz: azul, verde, vermelha) e escolha 1.
3. Gere o **cenário** (sala, piso claro, sofá amarelo, tapete azul).
4. Salve numa pasta `referencias/` (fora do repositório, se forem pesadas) e use sempre as mesmas como imagem inicial.

## Parte 3. Por vídeo (~1 a 2 h cada, ao ganhar prática)
1. Abra `02-roteiro.md` e `03-arte.md` do ciclo.
2. Em ferramenta de **imagem-para-vídeo** (exemplos: Kling, Veo, Runway; confira a atual), gere **cena a cena**, clipes de 3 a 6 s. Use a imagem de referência + o prompt do ciclo.
3. Gere 2 a 3 versões por cena e escolha a melhor. Descarte as que deformam rosto, patas ou o Bolt.
4. Monte na ordem do roteiro em **DaVinci Resolve** ou **CapCut**, formato **1080x1920 (9:16)**, 24 ou 30 fps.
5. **Loop:** o último quadro precisa ser igual ao primeiro. Corte para que o final emende no início.
6. **Som:** coloque os efeitos e a trilha de `04-som.md`. Baixe só de fontes licenciadas (YouTube Audio Library; ou outra com licença comercial confirmada). Preencha `canal/licencas.md` na hora.
7. Exporte em MP4 H.264, 1080x1920. Duração: nossos Shorts têm 20 a 35 s.
8. Assista no celular, sem som e com som. Se algo deformar, refaça a cena.

## Parte 4. Publicar (~10 min por vídeo)
1. YouTube Studio > Criar > Enviar vídeo.
2. Título e descrição de `05-publicacao.md`; escolha um dos 3 títulos. Adicione tradução em en e es (Configurações do vídeo > Traduções).
3. Público: **não é para crianças**.
4. Conteúdo alterado ou sintético: animação claramente irreal geralmente não exige. Se tiver dúvida, marque; a página de ajuda diz que divulgar não limita alcance nem monetização. Confirme na página atual.
5. Playlist "Miau & Bolt". Publicar na hora do calendário.
6. Teste de gancho: respeite a versão A/B de cada Short (ciclo 02: S6 A, S7 B, S8 A, S9 B, S10 A). Anote em planilha qual versão foi.

## Parte 5. Depois de publicar (~15 min por semana)
1. Studio > Análises > Alcance: anote para cada Short: views, "visualizado vs. passou", duração média assistida.
2. Cole os números em `canal/relatorios/AAAA-MM-DD.md` e peça: "analista, relatório da semana".
3. Se aparecer aviso de política ou mudança de classificação, pare de publicar e me avise.

## Parte 6. Compilação 1 (depois do S10)
1. Junte S1–S10 em ordem, com 2 s de transição entre cenas, títulos de capítulo ("Carona", "Degrau" etc.) e uma abertura de 5 s.
2. Formato 16:9, 8 a 10 min (mais de 8 min permite anúncios no meio do vídeo, se o canal for elegível).
3. Miniatura própria (Miau e Bolt lado a lado, fundo amarelo).
4. Fixe o link nos comentários dos Shorts.

## Cronograma realista
| Etapa | Tempo |
|---|---|
| Canal + referências | ~2 h (uma vez) |
| 5 Shorts do ciclo | ~8 a 12 h na 1ª semana; menos depois |
| Publicação e métricas | ~1 h por semana |

## Custo (estimativa, a confirmar)
Ferramenta de vídeo por IA (principal gasto): US$ 50 a 150/mês. Edição (DaVinci ou CapCut): grátis ou até ~US$ 10. Sons: grátis na YouTube Audio Library. Total esperado: US$ 50 a 160/mês.

## Se der errado
- Rosto do Miau muda entre cenas: use sempre a mesma imagem inicial e peça variações menores.
- Bolt aparece com boca ou rosto: reforce "no mouth, no face" no prompt e no negative prompt.
- Gasto acima do previsto: gere menos versões por cena e pare quando passar do orçamento.

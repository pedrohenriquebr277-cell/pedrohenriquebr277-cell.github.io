# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack
Next.js (App Router, TypeScript, Tailwind), exportação estática. Definido no briefing.

## Users
- **/restaurante:** pessoa sentada à mesa, com o celular na mão, muitas vezes à noite e com pouca luz, que leu o QR code e quer decidir o que pedir. Público secundário: o próprio restaurante, que imprime a plaquinha da mesa.
- **/otica e /otica-casco:** pessoa comprando armação ou óculos de sol pela internet, comparando formato e tamanho sem poder provar.
- **/:** quem visita o portfólio (possíveis clientes do estúdio).

## Product Purpose
Três sites conceito que provam capacidade de frontend. Cada um funciona de verdade dentro do próprio escopo: o cardápio substitui o impresso; cada loja vai da vitrine ao fim de um checkout simulado.

## Positioning
- O cardápio abre direto nos pratos e termina no garçom: não pede, não cadastra, não vende.
- As óticas parecem loja de verdade: foto real, home curta, e as medidas na página da armação. Mesma lógica, duas marcas e dois desenhos.

## Operating Context
QR code na mesa, conexão de celular, uso com uma mão, conversa em volta. Pedido feito com o garçom.

## Capabilities and Constraints
- Dados em arquivos TypeScript locais. Sem backend, chaves ou serviços pagos.
- Restaurante: categorias sempre à mão, busca, filtros (vegetariano, sem glúten, picante), foto, descrição, preço, porção, alérgenos, itens esgotados, página imprimível com QR code. Proibido: carrinho, pedido, entrega, cadastro, WhatsApp, landing page antes do cardápio.
- Óticas: vitrine curta sem filtros, produto com tamanho e lente, carrinho persistente e separado por loja, checkout simulado sem cobrança. Proibido: óculos desenhado, "meça com um cartão de banco".
- Primeiro carregamento em 390px: até 1 MB no total e 200 KB de JavaScript comprimido.

## Brand Commitments
Marcas fictícias. Todo rodapé informa "Projeto conceito". Personalidade do restaurante: cardápio impresso bem desenhado, nunca app de delivery. Os sites não repetem fonte de título, cor dominante nem composição da primeira tela.

## Evidence on Hand
Nenhuma prova real. Não inventar depoimentos, prêmios nem números. Fotos só de bancos com licença livre, com origem em CREDITS.md.

## Product Principles
1. O conteúdo é a primeira tela.
2. Uma mão, pouca luz, sem ajuda.
3. O que não existe (pagamento, pedido) é dito com clareza.
4. Peso é parte do design.

## Accessibility & Inclusion
WCAG 2.2 AA, teclado completo, `prefers-reduced-motion`, alvos de toque de pelo menos 44px.

## Assumptions
Inferidas do briefing, sem entrevista: nomes das marcas, tipo de cozinha, linha de produtos e preços.

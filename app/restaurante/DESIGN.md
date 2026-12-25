# Sarnambi: direção de design

Rota `/restaurante`. Cardápio digital do restaurante fictício Sarnambi, cozinha de beira-mar.

## Brief

- **Quem chega:** uma pessoa à mesa, de noite, com o celular em uma das mãos, no meio de uma conversa.
- **O que precisa:** decidir o que pedir. O pedido é feito com o garçom, e a página diz isso.
- **Primeira tela:** os pratos. Nenhuma capa, boas-vindas ou passo anterior.
- **Nunca:** carrinho, botão de pedir, selo de "mais vendido", estrela, cartão branco arredondado de app de delivery.
- **Estados:** disponível, esgotado hoje, busca sem resultado, filtro ativo, prato aberto, categoria atual.

## Conceito

Sarnambi é um marisco de concha pequena que se cata na areia. O cardápio é um **painel de azulejos modernista brasileiro**, na tradição dos painéis de prédio público dos anos 1950 e 1960: um módulo geométrico simples, repetido e girado sem regra, até virar mar.

- O nome da casa é um painel: oito letras, oito azulejos, cada uma construída com quartos de círculo e quadrados. No celular ele é uma faixa contínua no topo. Em tela larga ele é uma placa de 4 por 2.
- Cada categoria tem um módulo próprio. Ele aparece na abertura da seção e na plaquinha impressa.
- As fotos entram como azulejos: quadradas, canto vivo, assentadas na mesma malha.
- Prato esgotado é azulejo sem esmalte: a foto perde a cor e recebe a palavra "Esgotado hoje". O estado nunca depende só da cor.

O que recusamos: papel creme com serifa e terracota (cardápio genérico) e a lista de cartões brancos (delivery).

## Paleta

Uma cor inunda a página inteira. Mesa com pouca luz pede fundo escuro que não ofusque; azul de esmalte faz o laranja e o dourado da comida saltarem.

| Papel | Token | Valor | Uso |
|---|---|---|---|
| Fundo | `--cobalto` | `#16309a` | a página |
| Fundo fundo | `--anil` | `#0e2174` | barra de categorias, campos, rodapé |
| Rejunte | `--rejunte` | `#5d79dc` | linhas, módulos em segundo plano |
| Esmalte | `--esmalte` | `#f4f7ff` | texto, painel do prato |
| Esmalte apagado | `--nevoa` | `#c9d5fb` | texto secundário |
| Gema | `--gema` | `#ffc83a` | preço, estado ativo, foco |

Gema é o único acento e sempre significa "aqui": preço, categoria atual, filtro ligado, foco. No painel do prato o esquema inverte: fundo esmalte, tinta anil.

## Tipografia

- **League Spartan** (títulos): geométrica, pesada, compacta. Mesma construção de círculo e quadrado dos azulejos.
- **Atkinson Hyperlegible Next** (texto): desenhada para baixa visão, com letras e números que não se confundem. Mesa escura é baixa visão temporária.
- Texto corrido nunca abaixo de 16px; rótulos nunca abaixo de 14px. Preços em algarismos tabulares.

## Layout

- **390px:** faixa do nome, barra fixa com categorias roláveis, busca e filtros, lista em uma coluna. Cada prato é uma linha: texto à esquerda, azulejo da foto à direita, preço na linha do nome. Fio de rejunte entre linhas, sem cartão.
- **1440px:** coluna fixa à esquerda com a placa 4 por 2, o índice de categorias, a busca e os filtros. Pratos à direita em duas colunas.
- Cantos vivos em tudo. Sem sombra: azulejo é plano.
- Cada seção abre com uma faixa de módulos que vai até a borda.

## Movimento

Um único gesto: **o azulejo gira**. Quando a categoria atual muda, os módulos da faixa daquela seção giram um quarto de volta, em cascata curta. O painel do prato sobe a partir da borda inferior no celular e abre no lugar em tela larga. Curva `cubic-bezier(0.16, 1, 0.3, 1)`, 250 a 500 ms. Com `prefers-reduced-motion`, nada gira nem desliza.

## Voz

Frases curtas de quem cozinha: ingrediente, preparo, ponto. Alérgenos ditos por extenso. Preço sempre com porção.

## Página imprimível

`/restaurante/qrcode`: plaquinha A6 com a placa do nome, o QR code e uma frase. O endereço vem de `app/restaurante/config.ts`. Impressão em fundo branco com tinta anil, para gastar pouca tinta e garantir leitura do código.

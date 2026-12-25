# Vista Grossa: direção de design

Rota `/otica`. Loja da ótica fictícia Vista Grossa, só de armações de acetato grosso.

## Brief

- **Quem chega:** alguém comprando óculos pela internet, sem poder provar.
- **A dúvida que trava a compra:** "serve no meu rosto?". A loja responde com medida: tudo é desenhado em milímetros, na mesma escala, e comparado com um cartão de banco.
- **Ação principal:** pôr um par na sacola. Ela já funciona na primeira tela.
- **Nunca:** cronômetro de oferta, avaliação inventada, desconto falso, pedido de dado de cartão.
- **Estados:** variação esgotada, filtro sem resultado, sacola vazia, campo inválido, pedido simulado concluído.

## Conceito

A **fachada de ótica de bairro**: parede pintada em duas cores, com barrado escuro embaixo, e um par de óculos enorme pendurado sobre a calçada, com olhos pintados dentro das lentes.

- O letreiro é produto de verdade: o modelo pendurado muda de acetato na própria placa e vai para a sacola dali.
- A vitrine é prateleira. As armações se apoiam nela, na mesma escala: a que parece maior é maior.
- As armações são desenhos vetoriais gerados das medidas de cada modelo (lente, altura, ponte, espessura). Trocar cor ou tamanho redesenha a peça, sem baixar foto nova.

O que recusamos: fundo branco com foto recortada e grade de cartões (loja genérica) e preto com serifa fina (ótica de luxo).

## Paleta

Parede de casario. Loja é vista de dia, no celular, na rua: fundo claro e saturado.

| Papel | Token | Valor | Uso |
|---|---|---|---|
| Parede | `--rosa` | `#f3a6b8` | a página |
| Cal | `--cal` | `#fde9ed` | painéis, campos |
| Barrado | `--vinho` | `#420a1f` | faixa inferior, texto, botão principal |
| Placa | `--verde` | `#0b5d3b` | pedido concluído e botão sob o cursor |
| Erro | `--tijolo` | `#a3180c` | campo inválido |

O resto da cor vem do acetato.

## Tipografia

- **Shrikhand** (letreiro): inclinada, gorda, de pintor de placa. Só em nome da casa, títulos e nomes de modelo.
- **Schibsted Grotesk** (texto): firme em tamanho pequeno, números claros para preço e milímetro. Sem algarismos tabulares: nela, eles afastam ponto e vírgula dos preços.

Nada em comum com o Sarnambi: lá, geométrica reta em azulejo azul; aqui, letra inclinada em parede rosa.

## Layout

- **Primeira tela:** o letreiro pende de uma barra sob o nome da casa e, no celular, ocupa a largura toda. O barrado traz a frase, o preço, os acetatos e o botão.
- **Vitrine:** prateleiras contínuas, 2 colunas em 390px e 4 em 1440px, com nome, preço, uso e largura em milímetros sob cada peça. Os filtros ficam no endereço: voltar de um produto encontra a vitrine como estava.
- **Produto:** palco grande com três vistas (frente, no rosto, medidas) e as escolhas ao lado. No celular o botão fica preso ao rodapé da tela.
- **Sacola e checkout:** uma coluna de tarefa e um resumo. Aqui a fachada recua: só parede clara e formulário.
- Cantos quase vivos (4px). Sombra só onde há objeto pendurado ou apoiado.

## Movimento

- O letreiro balança uma vez ao carregar e para, como placa em dia de vento.
- Da vitrine para o produto, a armação viaja de um lugar ao outro (View Transitions nativas entre páginas).
- Com `prefers-reduced-motion`, nada balança nem viaja.

## Voz

Direta, com humor de rua. Os modelos têm nome de expressão com olho: Soslaio, Butuca, Rabo de Olho. Preço, medida e simulação são ditos sem piada.

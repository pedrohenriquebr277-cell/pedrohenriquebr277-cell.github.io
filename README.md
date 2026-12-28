# Sites conceito

Portfólio em Next.js com exportação estática. Cada site fica em uma rota, com layout, estilo, dados e `DESIGN.md` próprios.

| Rota | Site |
|---|---|
| `/` | Página inicial, lista os sites de `app/(inicio)/sites.ts` |
| `/restaurante` | Sarnambi, cardápio digital |
| `/restaurante/qrcode` | Plaquinha A6 da mesa; endereço em `app/restaurante/config.ts` |
| `/otica` | Vista Grossa, loja de óculos com checkout simulado |
| `/otica-casco` | Casco, loja de óculos em tons de tartaruga; mesma lógica, outro desenho |

As duas óticas dividem catálogo, sacola, compra e checkout em `app/_loja/`. O nome de cada loja está em `lojas`, no `catalogo.ts`; o visual fica na pasta da rota.

## Comandos

```
npm run dev
npm run lint
npm run typecheck
npm run build        # gera out/
npm test             # Playwright em 390px e 1440px; rode o build antes
npx serve out -l 4173 -L
node scripts/medir.mjs /restaurante/        # peso do primeiro carregamento
node scripts/lighthouse.mjs /restaurante/   # Lighthouse mobile
node scripts/fotos.mjs                      # baixa fotos novas e refaz o CREDITS.md
node scripts/telas.mjs                      # refaz as telas da página inicial
```

## Publicação

No ar em https://pedrohenriquebr277-cell.github.io/. Cada envio para a `main` gera e publica o site (`.github/workflows/publicar.yml`). Rode os testes antes: eles não rodam lá. Os caminhos partem da raiz, então o site não funciona dentro de uma subpasta sem ajuste.

## Novo site

Crie `app/<rota>/` com `layout.tsx` (é um layout raiz: inclui `<html>`), e acrescente um item em `app/(inicio)/sites.ts`. Depois do build, rode `node scripts/telas.mjs` e refaça o build.

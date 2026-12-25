# Sites conceito

Portfólio em Next.js com exportação estática. Cada site fica em uma rota, com layout, estilo, dados e `DESIGN.md` próprios.

| Rota | Site |
|---|---|
| `/` | Página inicial, lista os sites de `app/(inicio)/sites.ts` |
| `/restaurante` | Sarnambi, cardápio digital |
| `/restaurante/qrcode` | Plaquinha A6 da mesa; endereço em `app/restaurante/config.ts` |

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
```

## Novo site

Crie `app/<rota>/` com `layout.tsx` (é um layout raiz: inclui `<html>`), e acrescente um item em `app/(inicio)/sites.ts`.

// Baixa as fotos do Unsplash listadas em fotos.json e grava AVIF no tamanho de uso.
// Também reescreve o CREDITS.md. Só refaz as fotos que ainda não existem.
// Uso: node scripts/fotos.mjs
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import sharp from "sharp";

const fotos = JSON.parse(readFileSync(new URL("./fotos.json", import.meta.url)));

for (const [pasta, { tamanhos, itens }] of Object.entries(fotos)) {
  mkdirSync(`public/${pasta}`, { recursive: true });
  await Promise.all(
    itens.map(async ({ nome, foto, girar = 0, recorte, base = 1600, desfocar, tamanhos: proprios }) => {
      const saidas = (proprios ?? tamanhos).map((t) => ({ ...t, arquivo: `public/${pasta}/${nome}${t.sufixo}.avif` }));
      if (saidas.every((s) => existsSync(s.arquivo))) return;
      const resposta = await fetch(`https://images.unsplash.com/photo-${foto}?w=${base}&q=85&fm=jpg`);
      if (!resposta.ok) throw new Error(`${nome}: HTTP ${resposta.status}`);
      let original = sharp(await resposta.arrayBuffer()).rotate(girar);
      if (recorte) original = original.extract(recorte);
      if (desfocar) {
        // Apaga marca de terceiro gravada no produto.
        const inteira = await original.png().toBuffer();
        const input = await sharp(inteira).extract(desfocar).blur(14).toBuffer();
        original = sharp(await sharp(inteira).composite([{ input, left: desfocar.left, top: desfocar.top }]).png().toBuffer());
      }
      for (const { largura, altura, qualidade, arquivo } of saidas)
        await original.clone().resize(largura, altura).avif({ quality: qualidade }).toFile(arquivo);
    }),
  );
}

const creditos = Object.entries(fotos).map(
  ([pasta, { itens }]) =>
    `## /${pasta}\n\n| Arquivo | Autoria no Unsplash | Página da foto |\n|---|---|---|\n` +
    itens
      .map((f) => `| ${f.nome} | [@${f.autor}](https://unsplash.com/@${f.autor}) | https://unsplash.com/photos/${f.pagina} |`)
      .join("\n"),
);
writeFileSync(
  "CREDITS.md",
  `# Créditos das fotos\n\nTodas do [Unsplash](https://unsplash.com), sob a [Licença Unsplash](https://unsplash.com/license), recortadas e convertidas para AVIF. Gerado por \`scripts/fotos.mjs\` a partir de \`scripts/fotos.json\`.\n\n${creditos.join("\n\n")}\n`,
);

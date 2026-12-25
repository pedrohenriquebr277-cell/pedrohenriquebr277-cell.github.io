import { Suspense } from "react";
import { Cabecalho } from "./cabecalho";
import { faixas, modelos } from "./catalogo";
import { Letreiro } from "./letreiro";
import { Medidas } from "./medidas";
import { Vitrine, VitrineDoEndereco } from "./vitrine";

const vigia = modelos.find((m) => m.slug === "vigia")!;

export default function Page() {
  return (
    <>
      <Cabecalho />
      <main>
        <Letreiro />
        <Suspense fallback={<Vitrine />}>
          <VitrineDoEndereco />
        </Suspense>
        <section id="medir" aria-labelledby="t-medir" className="mt-16 bg-cal px-4 py-14 lg:mt-24 lg:px-10 lg:py-24">
          <div className="mx-auto grid max-w-[80rem] gap-10 lg:grid-cols-2 lg:items-center lg:gap-20">
            <div>
              <h2 id="t-medir" className="text-4xl lg:text-6xl">
                Meça com um cartão de banco
              </h2>
              <p className="mt-5 max-w-prose text-lg">
                Todo cartão tem 85,6 mm de largura. Encoste um deles na testa, na frente do espelho, e veja quanto do rosto sobra de cada
                lado, de têmpora a têmpora.
              </p>
              <dl className="mt-6 text-lg">
                {[
                  { ...faixas.estreita, sinal: "Sobram até 2,4 cm de cada lado" },
                  { ...faixas.media, sinal: "Sobram de 2,4 a 2,8 cm de cada lado" },
                  { ...faixas.larga, sinal: "Sobram mais de 2,8 cm de cada lado" },
                ].map((f) => (
                  <div key={f.nome} className="grid grid-cols-[6.5rem_1fr] gap-x-4 border-t-2 border-vinho/25 py-3">
                    <dt className="font-bold">{f.nome}</dt>
                    <dd>
                      {f.sinal} <span className="whitespace-nowrap">({f.nota})</span>
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 max-w-prose text-lg">
                Já usa óculos? Olhe dentro da haste: os números, como 52-20-145, são lente, ponte e haste em milímetros.
              </p>
            </div>
            <Medidas modelo={vigia} tamanho={vigia.tamanhos[0]} cor="garrafa" />
          </div>
        </section>
      </main>
    </>
  );
}

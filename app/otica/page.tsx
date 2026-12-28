import { Foto, IconePasso, passos } from "../_loja/pecas";
import { Armacoes } from "./armacoes";
import { Cabecalho } from "./cabecalho";

const botao =
  "inline-flex shrink-0 min-h-13 items-center rounded-md bg-laranja px-6 text-lg font-bold text-fundo transition-colors hover:bg-white focus-visible:outline-white";

export default function Page() {
  return (
    <>
      <Cabecalho />

      <main>
        <section className="relative overflow-hidden bg-petroleo lg:grid lg:min-h-[min(52rem,calc(100svh-4rem))]">
          <Foto
            loja="otica"
            nome="horizonte"
            alt="Homem de óculos olha para um lago cheio de ilhas"
            prioridade
            className="paisagem h-[46svh] max-h-[34rem] min-h-72 w-full object-cover object-[50%_20%] lg:absolute lg:inset-0 lg:h-full lg:max-h-none lg:object-[60%_30%]"
          />
          <div className="relative mr-10 -mt-20 bg-petroleo px-4 pt-8 pb-12 text-white sm:mr-[30%] lg:mt-20 lg:mr-0 lg:ml-16 lg:flex lg:w-[min(36vw,33rem)] lg:flex-col lg:justify-center lg:self-stretch lg:p-8 xl:p-12">
            <h1 className="font-titulo leading-[0.95] font-bold tracking-tight">
              <span className="block text-6xl text-lago lg:text-[min(5.5rem,6.4vw)]">Até onde</span>{" "}
              <span className="mt-1 block text-4xl font-medium lg:text-[min(3.25rem,3.8vw)]">a vista alcança</span>
            </h1>
            <p className="mt-6 text-lg lg:text-xl">
              Armações de grau e de sol com a lente já montada na sua receita. Você escolhe, manda a foto e recebe pronto para usar.
            </p>
            <a href="#armacoes" className={`${botao} mt-8 self-start`}>
              Ver armações
            </a>
          </div>
        </section>

        <section id="armacoes" aria-labelledby="t-armacoes" className="py-16 lg:py-28">
          <div className="px-4 lg:px-16">
            <h2 id="t-armacoes" className="titulo text-4xl lg:text-6xl">
              Quatro para começar
            </h2>
            <p className="mt-3 max-w-prose text-lg">
              Todas aceitam lente de grau, e as medidas ficam na página de cada uma. Quer de sol?{" "}
              <a href="/otica/mirante/" className="font-bold underline underline-offset-4">
                Veja o Mirante
              </a>
              .
            </p>
          </div>
          <Armacoes slugs={["vigia", "butuca", "espia", "soslaio"]} />
        </section>

        <section id="lentes" aria-labelledby="t-lentes" className="relative bg-fundo text-white lg:grid lg:min-h-[min(54rem,56vw)]">
          <Foto
            loja="otica"
            nome="horizonte-lente"
            alt="Mão segura óculos transparentes diante de um lago entre montanhas"
            className="aspect-square w-full object-cover lg:absolute lg:inset-0 lg:aspect-auto lg:h-full"
          />
          <div className="relative flex flex-col gap-8 px-4 py-10 lg:justify-between lg:bg-linear-to-t lg:from-fundo/85 lg:via-transparent lg:via-45% lg:px-16 lg:py-12 xl:py-20">
            <h2 id="t-lentes" className="titulo text-4xl lg:max-w-[14ch] lg:self-end lg:text-[min(3.75rem,4.4vw)] lg:text-petroleo">
              A lente já vem no lugar
            </h2>
            <dl className="grid gap-5 text-lg lg:ml-auto lg:w-[56%] lg:grid-cols-3 lg:gap-8">
              {[
                ["Com grau", "Visão simples, montada na armação por mais R$ 220."],
                ["Antirreflexo", "Incluso em toda lente de grau, sem escolher pacote."],
                ["De sol", "Proteção UV400 em todas. Com grau, mais R$ 260."],
              ].map(([nome, nota]) => (
                <div key={nome}>
                  <dt className="font-titulo text-2xl font-bold text-lago">{nome}</dt>
                  <dd className="mt-1">{nota}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="comprar" aria-labelledby="t-comprar" className="bg-nevoa px-4 py-16 lg:px-16 lg:py-28">
          <h2 id="t-comprar" className="max-w-[18ch] titulo text-4xl lg:text-6xl">
            Da receita ao rosto em três paradas
          </h2>
          <ol className="mt-10 lg:mt-16 lg:grid lg:grid-cols-3">
            {passos.map((p, i) => (
              <li key={p.titulo} className="group relative grid grid-cols-[4.5rem_1fr] gap-x-5 pb-10 last:pb-0 lg:block lg:pr-12 lg:pb-0">
                {/* O caminho entre as paradas: vertical no celular, horizontal na tela larga. */}
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-9 h-full border-l-3 border-dashed border-petroleo/35 group-last:hidden lg:top-12 lg:left-0 lg:h-0 lg:w-full lg:border-t-3 lg:border-l-0"
                />
                <span className="relative grid size-18 place-items-center rounded-full bg-petroleo text-white lg:size-24">
                  <IconePasso passo={i} className="size-10 lg:size-14" />
                </span>
                <div className="pt-1 lg:pt-6">
                  <h3 className="font-titulo text-2xl leading-tight font-bold lg:text-3xl">{p.titulo}</h3>
                  <p className="mt-1.5 max-w-[34ch] text-lg">{p.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="t-olhos" className="bg-petroleo text-white">
          <div className="grid gap-1 pt-1 sm:grid-cols-2">
            {[1, 2, 3, 4].map((n) => (
              <img
                key={n}
                src={`/otica/olhos-${n}.avif`}
                alt=""
                width={900}
                height={300}
                loading="lazy"
                className="aspect-3/1 w-full object-cover"
              />
            ))}
          </div>
          <div className="flex flex-col items-start gap-8 px-4 py-14 lg:flex-row lg:items-center lg:justify-between lg:bg-linear-to-t lg:from-fundo/85 lg:via-transparent lg:via-45% lg:px-16 lg:py-12 xl:py-20">
            <h2 id="t-olhos" className="max-w-[16ch] titulo text-4xl lg:text-6xl">
              Cada olhar pede uma armação
            </h2>
            <a href="#armacoes" className={botao}>
              Achar a minha
            </a>
          </div>
        </section>
      </main>
    </>
  );
}

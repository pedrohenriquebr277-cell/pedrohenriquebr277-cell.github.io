import { Foto, passos } from "../_loja/pecas";
import { Armacoes } from "./armacoes";
import { Cabecalho } from "./cabecalho";
import { Quadro } from "./quadro";

export default function Page() {
  return (
    <main>
      <section className="flex flex-col bg-mel lg:grid lg:min-h-[min(56rem,100svh)] lg:grid-cols-[5fr_6fr]">
        <div className="contents lg:flex lg:flex-col">
          <Cabecalho />
          <div className="order-last px-4 pt-8 pb-14 lg:order-none lg:my-auto lg:px-12 lg:py-10">
            <h1 className="font-titulo text-[4.25rem] leading-[0.92] tracking-tight lg:text-[min(6rem,8vw)]">Olho no olho</h1>
            <p className="mt-6 max-w-[34ch] text-xl lg:text-2xl">
              Óculos bons somem para quem usa e aparecem para quem olha. Armações em tom de tartaruga, com a lente no seu grau.
            </p>
            <a
              href="#armacoes"
              className="mt-8 inline-flex min-h-14 items-center rounded-full bg-cafe px-8 text-lg font-bold text-white transition-colors hover:bg-tartaruga"
            >
              Ver armações
            </a>
          </div>
        </div>
        <div className="relative aspect-[1.12] overflow-hidden sm:aspect-[1.6] lg:aspect-auto">
          <Foto
            loja="otica-casco"
            nome="iris"
            alt="Olho castanho visto de muito perto através de uma armação redonda de metal"
            prioridade
            className="foco absolute inset-0 size-full object-cover object-[50%_35%]"
          />
        </div>
      </section>

      <section id="lentes" aria-labelledby="t-lentes" className="px-4 py-16 lg:px-12 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center lg:gap-20">
          <div>
            <h2 id="t-lentes" className="titulo text-[2.6rem] lg:text-6xl">
              A diferença está na lente
            </h2>
            <p className="mt-5 max-w-prose text-lg">
              Mande a foto da receita e a lente vem montada na armação que você escolher. O antirreflexo já está no preço.
            </p>
            <dl className="mt-8 text-lg">
              {[
                ["Só a armação", "sem custo extra"],
                ["Com grau, visão simples", "+ R$ 220"],
                ["De sol com grau, UV400", "+ R$ 260"],
              ].map(([nome, preco]) => (
                <div key={nome} className="flex justify-between gap-4 border-t border-cafe/30 py-3.5 last:border-b">
                  <dt>{nome}</dt>
                  <dd className="font-bold whitespace-nowrap">{preco}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Quadro />
        </div>
      </section>

      <section id="armacoes" aria-labelledby="t-armacoes" className="lg:px-12">
        <h2 id="t-armacoes" className="px-4 pb-8 titulo text-[2.6rem] lg:px-0 lg:pb-12 lg:text-6xl">
          Do mel ao café
        </h2>
        <Armacoes />
      </section>

      <section id="comprar" aria-labelledby="t-comprar" className="mt-20 md:grid md:grid-cols-2 lg:mt-32">
        <img
          src="/otica-casco/exame.avif"
          alt="Aparelho de exame de vista com várias lentes redondas"
          width={1200}
          height={950}
          loading="lazy"
          className="aspect-4/3 w-full object-cover md:aspect-auto md:h-full"
        />
        <div className="px-4 pt-10 pb-16 md:px-8 md:py-14 lg:px-16 lg:py-24">
          <h2 id="t-comprar" className="titulo text-[2.6rem] lg:text-6xl">
            Do exame à sua porta
          </h2>
          <ol className="mt-8 lg:mt-12">
            {passos.map((p, i) => (
              <li key={p.titulo} className="grid grid-cols-[3.5rem_1fr] border-t border-cafe/30 py-6 lg:grid-cols-[5.5rem_1fr]">
                <span aria-hidden="true" className="font-titulo text-5xl leading-[0.85] text-tartaruga lg:text-7xl">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-titulo text-2xl leading-tight lg:text-3xl">{p.titulo}</h3>
                  <p className="mt-2 max-w-[40ch] text-lg">{p.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}

import { daLoja, reais, type Modelo } from "../_loja/catalogo";
import { FotoPeca } from "../_loja/pecas";

/** Coleção inteira: fotos grandes, larguras alternadas na tela larga. */
export function Armacoes({ menos }: { menos?: Modelo }) {
  const lista = daLoja("otica-casco").filter((m) => m !== menos);
  // Quatro em pares alternados; três dividem a linha por igual.
  const alternada = lista.length === 4;
  const colunas = alternada ? ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"] : ["lg:col-span-4"];
  return (
    <ul className="grid gap-y-10 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-14">
      {lista.map((m, i) => (
        <li key={m.slug} className={colunas[i % colunas.length]}>
          <a href={`/otica-casco/${m.slug}/`} className="group block">
            <span className="block overflow-hidden">
              <FotoPeca
                modelo={m}
                tamanhos={`(min-width: 64rem) ${alternada ? 55 : 30}vw, 100vw`}
                className={`aspect-4/3 w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none ${alternada ? "lg:aspect-auto lg:h-[clamp(20rem,34vw,34rem)]" : ""}`}
              />
            </span>
            <span className="flex items-baseline justify-between gap-4 px-4 pt-4 lg:px-0">
              <h3 className="titulo text-3xl underline-offset-4 group-hover:underline">{m.nome}</h3>
              <span className="text-xl font-bold">{reais(m.preco)}</span>
            </span>
            <p className="px-4 pt-1.5 text-lg lg:px-0">{m.alt}</p>
          </a>
        </li>
      ))}
    </ul>
  );
}

import { achar, reais } from "../_loja/catalogo";
import { FotoPeca } from "../_loja/pecas";

/** Fileira de armações: rola de lado no celular e vira grade de quatro na tela larga. */
export function Armacoes({ slugs }: { slugs: string[] }) {
  return (
    <ul
      tabIndex={0}
      aria-label="Armações"
      className="mt-8 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-4 lg:mt-12 lg:grid lg:grid-cols-4 lg:gap-6 lg:px-16"
    >
      {slugs.map(achar).map((m) => (
        <li key={m.slug} className="w-[78%] max-w-80 shrink-0 snap-start lg:w-auto lg:max-w-none">
          <a href={`/otica/${m.slug}/`} className="group block">
            <span className="block overflow-hidden rounded-md">
              <FotoPeca
                modelo={m}
                tamanhos="(min-width: 64rem) 22vw, 20rem"
                className="aspect-4/3 w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
              />
            </span>
            <h3 className="titulo mt-4 text-2xl underline-offset-4 group-hover:underline">{m.nome}</h3>
            <p className="mt-1.5 text-lg">{reais(m.preco)}</p>
          </a>
        </li>
      ))}
    </ul>
  );
}

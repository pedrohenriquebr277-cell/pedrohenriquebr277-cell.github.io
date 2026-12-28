import { LinkSacola } from "../_loja/controles";

const link = "min-h-12 items-center px-1.5 underline-offset-4 hover:underline";

export function Cabecalho() {
  return (
    <header className="flex items-center justify-between gap-2 bg-petroleo px-4 text-white lg:px-16">
      <a href="/otica/" className="py-4 font-titulo text-[min(1.5rem,6.4vw)] leading-none font-bold whitespace-nowrap">
        Vista Grossa
      </a>
      <nav aria-label="Principal" className="flex font-semibold sm:gap-4">
        <a href="/otica/#armacoes" className={`flex ${link}`}>
          Armações
        </a>
        <a href="/otica/#lentes" className={`hidden sm:flex ${link}`}>
          Lentes
        </a>
        <a href="/otica/#comprar" className={`hidden sm:flex ${link}`}>
          Como comprar
        </a>
        <LinkSacola loja="otica" className={`flex gap-1.5 whitespace-nowrap ${link}`} />
      </nav>
    </header>
  );
}

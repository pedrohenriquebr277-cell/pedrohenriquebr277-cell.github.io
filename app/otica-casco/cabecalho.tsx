import { LinkSacola } from "../_loja/controles";

const link = "min-h-12 items-center px-1.5 underline-offset-4 hover:underline";

export function Cabecalho() {
  return (
    <header className="flex items-center justify-between gap-2 bg-mel px-4 lg:px-12 lg:py-2">
      <a href="/otica-casco/" className="py-3 font-titulo text-3xl leading-none">
        Casco
      </a>
      <nav aria-label="Principal" className="flex font-semibold lg:gap-3">
        <a href="/otica-casco/#armacoes" className={`flex ${link}`}>
          Armações
        </a>
        <a href="/otica-casco/#lentes" className={`hidden min-[22.5rem]:flex ${link}`}>
          Lentes
        </a>
        <LinkSacola loja="otica-casco" className={`flex gap-1.5 whitespace-nowrap ${link}`} />
      </nav>
    </header>
  );
}

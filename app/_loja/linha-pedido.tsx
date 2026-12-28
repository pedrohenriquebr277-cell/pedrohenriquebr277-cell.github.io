import { reais } from "./catalogo";
import { FotoPeca } from "./pecas";
import type { Linha } from "./sacola";

/** Um item da sacola: foto, variação e preço. O espaço de baixo recebe controles, se houver. */
export function LinhaPedido({ linha, children }: { linha: Linha; children?: React.ReactNode }) {
  const { modelo, tamanho, opcao, preco, qtd } = linha;
  return (
    <li className="grid grid-cols-[min(6.5rem,28vw)_minmax(0,1fr)] items-center gap-x-4 border-t border-current/25 py-4 sm:grid-cols-[10rem_1fr]">
      <FotoPeca modelo={modelo} tamanhos="10rem" className="aspect-4/3 w-full rounded-caixa object-cover" />
      <div>
        <p className="flex items-baseline justify-between gap-3">
          <a href={`/${modelo.loja}/${modelo.slug}/`} className="titulo py-1 text-2xl underline-offset-4 hover:underline">
            {modelo.nome}
          </a>
          <span className="font-bold whitespace-nowrap">{reais(preco * qtd)}</span>
        </p>
        <p>
          Lente {tamanho.lente}&nbsp;mm, {opcao.nome.toLowerCase()}
          {!children && qtd > 1 && `, ${qtd} pares`}
        </p>
        {children}
      </div>
    </li>
  );
}

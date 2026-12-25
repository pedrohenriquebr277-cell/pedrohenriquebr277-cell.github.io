import { acetatos, reais } from "./catalogo";
import { Oculos } from "./oculos";
import type { Linha } from "./sacola";

/** Um item da sacola: desenho, variação e preço. O espaço de baixo recebe controles, se houver. */
export function LinhaPedido({ linha, children }: { linha: Linha; children?: React.ReactNode }) {
  const { modelo, cor, tamanho, opcao, preco, qtd } = linha;
  return (
    <li className="grid grid-cols-[7rem_1fr] items-center gap-x-4 border-t-2 border-vinho/20 py-4 sm:grid-cols-[10rem_1fr]">
      <Oculos modelo={modelo} cor={cor} tamanho={tamanho} className="block w-full rounded-placa bg-rosa px-1 py-3" />
      <div>
        <p className="flex items-baseline justify-between gap-3">
          <a
            href={`/otica/${modelo.slug}/?cor=${cor}&lente=${tamanho.lente}`}
            className="font-letreiro text-2xl underline-offset-4 hover:underline"
          >
            {modelo.nome}
          </a>
          <span className="font-bold">{reais(preco * qtd)}</span>
        </p>
        <p>
          {acetatos[cor].nome}, lente {tamanho.lente}&nbsp;mm, {opcao.nome.toLowerCase()}
          {!children && qtd > 1 && `, ${qtd} pares`}
        </p>
        {children}
      </div>
    </li>
  );
}

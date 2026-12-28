import { faixaDe, larguraTotal, type Modelo } from "./catalogo";

/** Medidas de cada tamanho, lado a lado. */
export function Medidas({ modelo, className }: { modelo: Modelo; className?: string }) {
  const { tamanhos, proporcao, espessura } = modelo;
  const linhas: [string, number[]][] = [
    ["Largura total", tamanhos.map((t) => larguraTotal(modelo, t))],
    ["Largura da lente", tamanhos.map((t) => t.lente)],
    ["Altura da lente", tamanhos.map((t) => Math.round(t.lente * proporcao))],
    ["Ponte", tamanhos.map((t) => t.ponte)],
    ["Haste", tamanhos.map((t) => t.haste)],
    ["Espessura do aro", tamanhos.map(() => espessura)],
  ];
  const [{ lente, ponte, haste }] = tamanhos;
  return (
    <section aria-labelledby="t-medidas" className={className}>
      <h2 id="t-medidas" className="titulo text-4xl lg:text-5xl">
        Medidas
      </h2>
      <table className="mt-6 w-full text-left text-lg">
        <thead>
          <tr>
            <td />
            {tamanhos.map((t) => (
              <th key={t.lente} scope="col" className="pb-2 text-right">
                {faixaDe(modelo, t)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {linhas.map(([nome, valores]) => (
            <tr key={nome} className="border-t border-current/25">
              <th scope="row" className="py-2.5 font-normal">
                {nome}
              </th>
              {valores.map((valor, i) => (
                <td key={i} className="py-2.5 pl-4 text-right font-bold whitespace-nowrap">
                  {valor} mm
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-5 max-w-prose text-lg">
        Já usa óculos? Olhe dentro da haste: os números, como {lente}-{ponte}-{haste}, são lente, ponte e haste em milímetros.
      </p>
    </section>
  );
}

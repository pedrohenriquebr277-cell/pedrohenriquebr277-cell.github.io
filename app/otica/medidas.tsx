import { larguraTotal, type Cor, type Modelo, type Tamanho } from "./catalogo";
import { Armacao } from "./oculos";

function Cota({ x1, x2, y, texto }: { x1: number; x2: number; y: number; texto?: string }) {
  return (
    <g>
      <path d={`M${x1} ${y - 2.5}v5M${x2} ${y - 2.5}v5M${x1} ${y}H${x2}`} fill="none" stroke="currentColor" strokeWidth=".6" />
      <text x={(x1 + x2) / 2} y={y - 2.5} textAnchor="middle">
        {texto}
      </text>
    </g>
  );
}

/** Armação cotada sobre um cartão de banco (85,6 por 54 mm), os dois na mesma escala. */
export function Medidas({ modelo, tamanho, cor }: { modelo: Modelo; tamanho: Tamanho; cor: Cor }) {
  const { lente, ponte } = tamanho;
  const total = larguraTotal(modelo, tamanho);
  return (
    <svg
      viewBox="-82 -48 164 152"
      role="img"
      aria-label={`${modelo.nome}: ${total} mm de largura total, lente de ${lente} mm, ponte de ${ponte} mm, ao lado de um cartão de banco de 85,6 mm`}
      className="block w-full fill-current text-[7px] font-semibold"
    >
      <Cota x1={-total / 2} x2={total / 2} y={-36} texto={`${total} mm no total`} />
      <Armacao modelo={modelo} tamanho={tamanho} cor={cor} />
      <Cota x1={-ponte / 2 - lente} x2={-ponte / 2} y={40} texto={`lente ${lente}`} />
      <Cota x1={-ponte / 2} x2={ponte / 2} y={40} />
      <text x={ponte / 2 + 4} y="42.5">
        ponte {ponte}
      </text>
      <rect
        x="-42.8"
        y="47"
        width="85.6"
        height="54"
        rx="3.2"
        fill="none"
        stroke="currentColor"
        strokeWidth=".6"
        strokeDasharray="2.5 1.8"
      />
      <text x="0" y="72" textAnchor="middle">
        cartão de banco
      </text>
      <text x="0" y="82" textAnchor="middle">
        85,6 mm
      </text>
    </svg>
  );
}

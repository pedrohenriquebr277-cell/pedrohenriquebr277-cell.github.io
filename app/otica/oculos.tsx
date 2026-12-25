import { useId } from "react";
import { acetatos, type Cor, type Forma, type Modelo, type Tamanho } from "./catalogo";

/** Cantos da lente direita: x vai do nariz (-1) à têmpora (1), y de cima (-1) a baixo (1), e o quanto o canto arredonda. */
const cantos: Record<Forma, [x: number, y: number, r: number][]> = {
  redondo: [
    [-1, -1, 1],
    [1, -1, 1],
    [1, 1, 1],
    [-1, 1, 1],
  ],
  oval: [
    [-1, -1, 1],
    [1, -1, 1],
    [1, 1, 1],
    [-1, 1, 1],
  ],
  panto: [
    [-0.98, -0.96, 0.62],
    [1, -1, 0.62],
    [0.96, 1, 1],
    [-0.9, 1, 1],
  ],
  quadrado: [
    [-0.98, -0.96, 0.4],
    [1, -1, 0.34],
    [0.95, 1, 0.55],
    [-0.86, 1, 0.62],
  ],
  retangular: [
    [-0.98, -0.95, 0.4],
    [1, -1, 0.34],
    [0.95, 1, 0.5],
    [-0.88, 1, 0.55],
  ],
  gatinho: [
    [-0.98, -0.78, 0.7],
    [1.06, -1.12, 0.26],
    [0.86, 1, 0.95],
    [-0.88, 1, 0.9],
  ],
  aviador: [
    [-0.92, -0.96, 0.5],
    [1, -1, 0.5],
    [0.94, 1.02, 0.95],
    [-0.36, 0.98, 0.8],
    [-1, -0.05, 0.8],
  ],
  hexagonal: [
    [-0.56, -1, 0.26],
    [0.6, -1, 0.26],
    [1.02, -0.05, 0.3],
    [0.6, 1, 0.3],
    [-0.5, 1, 0.3],
    [-1.02, -0.05, 0.3],
  ],
};

const n = (valor: number) => Math.round(valor * 100) / 100;

/** Polígono de cantos arredondados. 0,56 aproxima um arco de círculo com curva cúbica. */
function tracado(forma: Forma, largura: number, altura: number, centro: number) {
  const pontos = cantos[forma].map(([x, y, r]) => ({ x: centro + (x * largura) / 2, y: (y * altura) / 2, r }));
  const rumo = (de: { x: number; y: number }, ate: { x: number; y: number }, t: number) => [
    n(de.x + (ate.x - de.x) * t),
    n(de.y + (ate.y - de.y) * t),
  ];
  const partes = pontos.map((p, i) => {
    const antes = pontos.at(i - 1)!;
    const depois = pontos[(i + 1) % pontos.length];
    const t = p.r / 2;
    return `${i ? "L" : "M"}${rumo(p, antes, t)}C${rumo(p, antes, t * 0.44)} ${rumo(p, depois, t * 0.44)} ${rumo(p, depois, t)}`;
  });
  return `${partes.join("")}Z`;
}

type Props = {
  modelo: Modelo;
  tamanho: Tamanho;
  cor: Cor;
  /** Desenha o que se vê através das lentes. */
  atras?: React.ReactNode;
};

/** Frente da armação em milímetros, centrada na origem. Todo desenho do site sai daqui, na mesma escala. */
export function Armacao({ modelo, tamanho, cor, atras }: Props) {
  const id = useId();
  const { base, manchas, opacidade = 1 } = acetatos[cor];
  const { lente, ponte } = tamanho;
  const e = modelo.espessura;
  const altura = lente * modelo.proporcao;
  const centro = (ponte + lente) / 2;
  const borda = ponte / 2 + lente;
  const contorno = tracado(modelo.forma, lente, altura, centro);
  const charneira = -altura * (modelo.forma === "gatinho" ? 0.44 : 0.3);
  const topo = -altura * 0.3;
  const meia = ponte / 2 + 1.5;
  const tinta = manchas ? `url(#${id}m)` : base;
  const lados = [1, -1];

  return (
    <g>
      <defs>
        {manchas && (
          <pattern id={`${id}m`} width="37" height="29" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)">
            <rect width="37" height="29" fill={base} />
            <path
              fill={manchas[0]}
              d="M2 3C7-1 13 2 12 7S4 12 1 9 0 5 2 3ZM20 1C26-1 33 1 32 5S24 8 20 7 17 3 20 1ZM14 14C20 11 25 13 24 18S15 23 12 20 11 16 14 14ZM29 17C34 15 38 18 36 22S28 26 26 23 26 19 29 17ZM2 20C6 18 9 20 8 24S2 28 0 26 0 21 2 20Z"
            />
            <path
              fill={manchas[1]}
              d="M14 4C17 2 19 5 17 8S12 9 12 7 12 5 14 4ZM26 10C30 9 33 11 31 14S25 15 24 13 24 11 26 10ZM4 13C8 12 10 14 8 17S2 18 2 16 2 14 4 13ZM17 24C21 22 24 24 22 27S16 28 15 27 15 25 17 24Z"
            />
          </pattern>
        )}
        <clipPath id={`${id}l`}>
          {lados.map((lado) => (
            <path key={lado} d={contorno} transform={`scale(${lado} 1)`} />
          ))}
        </clipPath>
        <mask id={`${id}f`} maskUnits="userSpaceOnUse" x="-100" y="-60" width="200" height="120">
          <rect x="-100" y="-60" width="200" height="120" fill="#fff" />
          {lados.map((lado) => (
            <path key={lado} d={contorno} transform={`scale(${lado} 1)`} />
          ))}
        </mask>
        <linearGradient id={`${id}b`} x2="0" y2="1">
          <stop stopColor="#fff" stopOpacity=".75" />
          <stop offset=".45" stopColor="#fff" stopOpacity=".12" />
          <stop offset="1" stopColor="#000" stopOpacity=".3" />
        </linearGradient>
        <linearGradient id={`${id}s`} x2="0" y2="1">
          <stop stopColor="#1c1512" stopOpacity=".93" />
          <stop offset="1" stopColor="#5a3a2a" stopOpacity=".78" />
        </linearGradient>
      </defs>

      <g clipPath={`url(#${id}l)`}>
        {atras}
        <rect
          x={-borda}
          y={-altura}
          width={borda * 2}
          height={altura * 2}
          fill={modelo.uso === "sol" ? `url(#${id}s)` : "#fff"}
          opacity={modelo.uso === "sol" ? 1 : 0.14}
        />
        {lados.map((lado) => (
          <path
            key={lado}
            fill="#fff"
            opacity=".2"
            d={`M${lado * centro - 12} ${-altura}h9L${lado * centro - 15} ${altura}h-9ZM${lado * centro + 2} ${-altura}h3.5L${lado * centro - 7} ${altura}h-3.5Z`}
          />
        ))}
      </g>

      <g mask={`url(#${id}f)`}>
        <g opacity={opacidade} fill={tinta} stroke={tinta}>
          {lados.map((lado) => (
            <g key={lado} transform={`scale(${lado} 1)`}>
              <path d={contorno} strokeWidth={e * 2} strokeLinejoin="round" />
              <path
                stroke="none"
                d={`M${n(borda - 6)} ${n(charneira - 5)}H${n(borda + e)}q2 0 2 2V${n(charneira + 4)}q0 2-2 2.5L${n(borda - 6)} ${n(charneira + 13)}Z`}
              />
              {/* Meia ponte de cada lado, para as manchas seguirem sem emenda. */}
              <path
                strokeWidth=".1"
                d={`M0 ${n(topo - 4)}Q${n(meia / 2)} ${n(topo - 4)} ${meia} ${n(topo - 2)}V${n(topo + 14)}Q${n(meia / 2)} ${n(topo + 5.5)} 0 ${n(topo + 5.5)}Z`}
              />
            </g>
          ))}
        </g>
        {lados.map((lado) => (
          <g key={lado} transform={`scale(${lado} 1)`} fill="none">
            <path d={tracado(modelo.forma, lente + e * 1.1, altura + e * 1.1, centro)} stroke={`url(#${id}b)`} strokeWidth={e * 0.22} />
            <path d={tracado(modelo.forma, lente + 0.8, altura + 0.8, centro)} stroke="#000" strokeOpacity=".28" strokeWidth=".8" />
            <path
              d={`M${n(borda + e - 3.4)} ${n(charneira - 1.5)}v4.5M${n(borda + e - 0.8)} ${n(charneira - 1.5)}v4.5`}
              stroke="#e8e2da"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </g>
        ))}
        <path
          d={`M${-meia} ${n(topo - 1.5)}Q0 ${n(topo - 4)} ${meia} ${n(topo - 1.5)}`}
          fill="none"
          stroke="#fff"
          strokeOpacity=".4"
          strokeWidth={e * 0.18}
        />
      </g>
    </g>
  );
}

/** Armação sozinha, apoiada na base do quadro. A largura é fixa em 164 mm: em telas iguais, peça maior aparece maior. */
export function Oculos({ className, ...props }: Props & { className?: string }) {
  const base = (props.tamanho.lente * props.modelo.proporcao) / 2 + props.modelo.espessura;
  return (
    <svg viewBox={`-82 ${n(base - 66)} 164 66`} aria-hidden="true" className={className}>
      <Armacao {...props} />
    </svg>
  );
}

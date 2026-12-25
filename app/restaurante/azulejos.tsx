/** Letras do nome, cada uma desenhada em um azulejo de 40 por 40 com quartos de círculo. */
const letras = [
  ["var(--color-anil)", "var(--color-esmalte)", "M36 4H14a10 10 0 0 0 0 20H25a2 2 0 0 1 0 4H4V36H26a10 10 0 0 0 0-20H15a2 2 0 0 1 0-4H36Z"],
  ["var(--color-esmalte)", "var(--color-cobalto)", "M4 36V20a16 16 0 0 1 32 0V36H26V29H14V36ZM14 21H26a6 6 0 0 0-12 0Z"],
  [
    "var(--color-rejunte)",
    "var(--color-anil)",
    "M4 4H25a10.5 10.5 0 0 1 3.5 20.4A9 9 0 0 1 36 33V36H26V32a5 5 0 0 0-5-5H14V36H4ZM14 12V18H24a3 3 0 0 0 0-6Z",
  ],
  ["var(--color-gema)", "var(--color-anil)", "M4 36V4H20a16 16 0 0 1 16 16V36H26V20a6 6 0 0 0-6-6H14V36Z"],
  ["var(--color-anil)", "var(--color-esmalte)", "M4 36V20a16 16 0 0 1 32 0V36H26V29H14V36ZM14 21H26a6 6 0 0 0-12 0Z"],
  [
    "var(--color-esmalte)",
    "var(--color-cobalto)",
    "M4 36V12a8 8 0 0 1 16 0a8 8 0 0 1 16 0V36H28V14a2 2 0 0 0-4 0V36H16V14a2 2 0 0 0-4 0V36Z",
  ],
  [
    "var(--color-rejunte)",
    "var(--color-anil)",
    "M4 4H27a8 8 0 0 1 5 14a9.5 9.5 0 0 1-5 18H4ZM13 11.5V15.5H24a2 2 0 0 0 0-4ZM13 23.5V28.5H24a2.5 2.5 0 0 0 0-5Z",
  ],
  ["var(--color-anil)", "var(--color-gema)", "M14 4H26V36H14Z"],
];

/** Nome da casa em azulejos: faixa de 8 por 1 ou placa de 4 por 2, conforme a grade do contêiner. */
export function Nome({ className }: { className: string }) {
  return (
    <span className={`grid ${className}`}>
      <span className="sr-only">Sarnambi</span>
      {letras.map(([fundo, tinta, d], i) => (
        <svg key={i} viewBox="0 0 40 40" aria-hidden="true" className="block w-full" style={{ background: fundo }}>
          <path d={d} fill={tinta} fillRule="evenodd" />
        </svg>
      ))}
    </span>
  );
}

/** Um módulo por categoria, na ordem do cardápio. */
const modulos: Record<string, string> = {
  comecos: "M0 0H40A40 40 0 0 1 0 40Z",
  "do-gelo": "M0 0H40L20 20L40 40H0L20 20Z",
  "da-panela": "M0 0H40A20 20 0 0 1 0 0ZM0 40A20 20 0 0 1 40 40Z",
  "da-brasa": "M0 40A40 40 0 0 1 40 0V20A20 20 0 0 0 20 40Z",
  "da-horta": "M0 0A40 40 0 0 1 40 40A40 40 0 0 1 0 0Z",
  doces: "M0 0H40A40 40 0 0 1 0 40ZM0 14V26A26 26 0 0 0 26 0H14A14 14 0 0 1 0 14Z",
  copos: "M0 0H40L28 40H12Z",
};

const giros = [0, 1, 3, 2, 2, 0, 1, 1, 3, 0, 2, 3];
const tintas = ["var(--color-esmalte)", "var(--color-rejunte)", "var(--color-rejunte)", "var(--color-esmalte)", "var(--color-anil)"];

/** Faixa de abertura de seção: o mesmo módulo, girado sem regra, como o azulejista quis. */
export function Faixa({ categoria, modulosVisiveis = 24, className }: { categoria: string; modulosVisiveis?: number; className: string }) {
  return (
    <svg
      viewBox={`0 0 ${modulosVisiveis * 40} 40`}
      preserveAspectRatio="xMinYMid slice"
      aria-hidden="true"
      className={`faixa block w-full ${className}`}
    >
      {Array.from({ length: modulosVisiveis }, (_, i) => (
        <g key={i} transform={`translate(${i * 40}) rotate(${giros[(i * 5) % 12] * 90} 20 20)`}>
          <path d={modulos[categoria]} fill={tintas[(i * 3) % 5]} fillRule="evenodd" style={{ transitionDelay: `${i * 18}ms` }} />
        </g>
      ))}
    </svg>
  );
}

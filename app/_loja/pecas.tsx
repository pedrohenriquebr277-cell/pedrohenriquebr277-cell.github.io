import type { Loja, Modelo } from "./catalogo";

export const passos = [
  { titulo: "Escolha a armação", texto: "Veja a foto de perto e as medidas na página de cada modelo." },
  { titulo: "Fotografe a receita", texto: "Mande a foto na hora da compra. A lente é montada com o seu grau." },
  { titulo: "Receba pronto", texto: "Os óculos chegam montados, de 5 a 8 dias úteis no frete padrão." },
];

/** `tamanhos` diz ao navegador a largura em que a foto aparece, para ele baixar o arquivo certo. */
export function FotoPeca({
  modelo,
  tamanhos,
  className,
  prioridade = false,
}: {
  modelo: Modelo;
  tamanhos: string;
  className?: string;
  prioridade?: boolean;
}) {
  const foto = `/${modelo.loja}/p-${modelo.slug}`;
  return (
    <img
      src={`${foto}.avif`}
      srcSet={`${foto}.avif 1000w, ${foto}-g.avif 1600w`}
      sizes={tamanhos}
      alt={modelo.alt}
      width={1000}
      height={750}
      loading={prioridade ? "eager" : "lazy"}
      fetchPriority={prioridade ? "high" : "auto"}
      className={className}
    />
  );
}

/** Foto com recorte próprio para celular (sufixo -m) e para tela larga. */
export function Foto({
  loja,
  nome,
  alt,
  className,
  prioridade = false,
}: {
  loja: Loja;
  nome: string;
  alt: string;
  className?: string;
  prioridade?: boolean;
}) {
  return (
    <picture className="contents">
      {/* Com <picture> em "contents", o <source> viraria item da grade. */}
      <source hidden media="(min-width: 64rem)" srcSet={`/${loja}/${nome}.avif`} />
      <img
        src={`/${loja}/${nome}-m.avif`}
        alt={alt}
        loading={prioridade ? "eager" : "lazy"}
        fetchPriority={prioridade ? "high" : "auto"}
        className={className}
      />
    </picture>
  );
}

const tracos = [
  <>
    <circle cx="15" cy="34" r="10" />
    <circle cx="45" cy="34" r="10" />
    <path d="M25 32c2-3 8-3 10 0M5 32 9 18c.6-2 2-3 4-3M55 32l-4-14c-.6-2-2-3-4-3" />
  </>,
  <>
    <path d="M18 6h24a4 4 0 0 1 4 4v40a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4V10a4 4 0 0 1 4-4ZM27 11h6" />
    <path d="M22 18h16v22H22zM26 24h8M26 29h8M26 34h4M28 47h4" />
  </>,
  <path key="caixa" d="m30 7 22 11v24L30 53 8 42V18L30 7ZM8 18l22 11 22-11M30 29v24M19 12.5l22 11v8" />,
];

/** Desenho de cada passo da compra, na ordem de `passos`. */
export function IconePasso({ passo, className }: { passo: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 60 60"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {tracos[passo]}
    </svg>
  );
}

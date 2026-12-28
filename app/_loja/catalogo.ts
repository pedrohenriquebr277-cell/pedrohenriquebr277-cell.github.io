/** Lojas que usam este código. A chave é a rota, a pasta das fotos e a sacola guardada no navegador. */
export const lojas = { otica: "Vista Grossa", "otica-casco": "Casco" };
export type Loja = keyof typeof lojas;

/** Medidas em milímetros, como vêm gravadas na haste: lente, ponte, haste. */
export type Tamanho = { lente: number; ponte: number; haste: number; esgotado?: true };

export type Modelo = {
  loja: Loja;
  slug: string;
  nome: string;
  uso: "grau" | "sol";
  preco: number;
  /** O que a foto mostra. */
  alt: string;
  descricao: string;
  /** Altura da lente dividida pela largura. */
  proporcao: number;
  /** Espessura do aro, em milímetros. */
  espessura: number;
  tamanhos: Tamanho[];
};

export const modelos: Modelo[] = [
  {
    loja: "otica",
    slug: "vigia",
    nome: "Vigia",
    uso: "grau",
    preco: 459,
    alt: "Armação arredondada em cinza transparente",
    descricao: "Cinza transparente, de canto macio. Para quem não sabe qual levar.",
    proporcao: 0.86,
    espessura: 4,
    tamanhos: [
      { lente: 49, ponte: 20, haste: 140 },
      { lente: 52, ponte: 20, haste: 145 },
    ],
  },
  {
    loja: "otica",
    slug: "butuca",
    nome: "Butuca",
    uso: "grau",
    preco: 429,
    alt: "Armação redonda preta com ponte de metal",
    descricao: "Redonda de verdade, com ponte de metal. Fica de butuca no meio do rosto e não escorrega.",
    proporcao: 0.94,
    espessura: 3,
    tamanhos: [
      { lente: 48, ponte: 21, haste: 140 },
      { lente: 52, ponte: 21, haste: 145, esgotado: true },
    ],
  },
  {
    loja: "otica",
    slug: "espia",
    nome: "Espia",
    uso: "grau",
    preco: 409,
    alt: "Armação preta de contorno facetado",
    descricao: "Contorno facetado e aro fino. Estranha por cinco minutos, depois só sua.",
    proporcao: 0.88,
    espessura: 3,
    tamanhos: [{ lente: 51, ponte: 20, haste: 145 }],
  },
  {
    loja: "otica",
    slug: "soslaio",
    nome: "Soslaio",
    uso: "grau",
    preco: 489,
    alt: "Armação gatinho preta com ponte dourada",
    descricao: "Canto puxado, mas sem exagero. Para olhar de lado e ser visto de frente.",
    proporcao: 0.82,
    espessura: 3,
    tamanhos: [
      { lente: 50, ponte: 19, haste: 140 },
      { lente: 53, ponte: 19, haste: 145 },
    ],
  },
  {
    loja: "otica",
    slug: "mirante",
    nome: "Mirante",
    uso: "sol",
    preco: 569,
    alt: "Óculos de sol amarelos translúcidos",
    descricao: "Amarelo translúcido da frente à haste. Leve no nariz e fácil de achar na bolsa.",
    proporcao: 0.84,
    espessura: 4,
    tamanhos: [{ lente: 53, ponte: 18, haste: 145 }],
  },
  {
    loja: "otica-casco",
    slug: "relance",
    nome: "Relance",
    uso: "grau",
    preco: 399,
    alt: "Armação arredondada em acetato tartaruga",
    descricao: "O clássico arredondado, com mancha de mel e café. Combina com quase tudo sem sumir no rosto.",
    proporcao: 0.88,
    espessura: 5,
    tamanhos: [
      { lente: 48, ponte: 21, haste: 140 },
      { lente: 51, ponte: 21, haste: 145, esgotado: true },
    ],
  },
  {
    loja: "otica-casco",
    slug: "rabo-de-olho",
    nome: "Rabo de Olho",
    uso: "grau",
    preco: 519,
    alt: "Armação quadrada em acetato tartaruga",
    descricao: "Quadrada, com o canto levemente puxado e detalhe dourado na haste.",
    proporcao: 0.8,
    espessura: 6,
    tamanhos: [
      { lente: 50, ponte: 18, haste: 140 },
      { lente: 53, ponte: 18, haste: 145 },
    ],
  },
  {
    loja: "otica-casco",
    slug: "luneta",
    nome: "Luneta",
    uso: "sol",
    preco: 549,
    alt: "Óculos de sol redondos com aro dourado e lente marrom",
    descricao: "Redondo de metal dourado, com lente marrom em degradê. Cara de quem chegou atrasado.",
    proporcao: 0.98,
    espessura: 2,
    tamanhos: [{ lente: 51, ponte: 21, haste: 145 }],
  },
  {
    loja: "otica-casco",
    slug: "janela",
    nome: "Janela",
    uso: "sol",
    preco: 589,
    alt: "Óculos de sol quadrados tartaruga com lente marrom",
    descricao: "Lente grande e topo reto. Deixa a vista entrar e o sol do lado de fora.",
    proporcao: 0.82,
    espessura: 5,
    tamanhos: [{ lente: 56, ponte: 18, haste: 145 }],
  },
];

export const daLoja = (loja: Loja) => modelos.filter((m) => m.loja === loja);
export const achar = (slug: string) => modelos.find((m) => m.slug === slug)!;

/** Opções de lente e quanto cada uma soma ao preço, em reais. */
export const lentes = {
  grau: [
    { id: "apresentacao", nome: "Só a armação", nota: "Com lente de apresentação, sem grau", soma: 0, receita: false },
    { id: "visao-simples", nome: "Com grau", nota: "Visão simples, antirreflexo", soma: 220, receita: true },
  ],
  sol: [
    { id: "solar", nome: "Solar", nota: "Lente escura com proteção UV400", soma: 0, receita: false },
    { id: "solar-grau", nome: "Solar com grau", nota: "Visão simples, UV400", soma: 260, receita: true },
  ],
};

/** Largura total da frente, em milímetros. */
export const larguraTotal = (m: Modelo, t: Tamanho) => 2 * t.lente + t.ponte + 2 * m.espessura + 4;

export function faixaDe(m: Modelo, t: Tamanho) {
  const largura = larguraTotal(m, t);
  return largura <= 130 ? "Estreita" : largura <= 136 ? "Média" : "Larga";
}

const moeda = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
export const reais = (valor: number) => moeda.format(valor).replace(/,00$/, "");

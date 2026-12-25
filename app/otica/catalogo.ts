export type Forma = "redondo" | "oval" | "panto" | "quadrado" | "retangular" | "gatinho" | "aviador" | "hexagonal";

export type Cor = "graxa" | "tartaruga" | "caramelo" | "cristal" | "garrafa" | "piscina" | "mostarda" | "jabuticaba";

type Acetato = { nome: string; base: string; manchas?: [string, string]; opacidade?: number };

export const acetatos: Record<Cor, Acetato> = {
  graxa: { nome: "Preto graxa", base: "#17130f" },
  tartaruga: { nome: "Tartaruga", base: "#c4761f", manchas: ["#3a1a08", "#7a3b10"] },
  caramelo: { nome: "Caramelo", base: "#b5611c" },
  cristal: { nome: "Cristal", base: "#ffffff", opacidade: 0.62 },
  garrafa: { nome: "Verde garrafa", base: "#0f5236" },
  piscina: { nome: "Azul piscina", base: "#1f8fc0" },
  mostarda: { nome: "Mostarda", base: "#d99a12" },
  jabuticaba: { nome: "Jabuticaba", base: "#4a1238", manchas: ["#24061b", "#7c2a5f"] },
};

/** Medidas em milímetros, como vêm gravadas na haste: lente, ponte, haste. */
export type Tamanho = { lente: number; ponte: number; haste: number };

export type Modelo = {
  slug: string;
  nome: string;
  forma: Forma;
  uso: "grau" | "sol";
  /** Altura da lente dividida pela largura. */
  proporcao: number;
  /** Espessura do aro, em milímetros. */
  espessura: number;
  preco: number;
  tamanhos: Tamanho[];
  cores: Cor[];
  descricao: string;
  /** Combinações sem estoque, no formato cor-lente. */
  esgotados?: string[];
};

export const modelos: Modelo[] = [
  {
    slug: "soslaio",
    nome: "Soslaio",
    forma: "gatinho",
    uso: "grau",
    proporcao: 0.8,
    espessura: 7,
    preco: 489,
    tamanhos: [{ lente: 52, ponte: 18, haste: 145 }],
    cores: ["tartaruga", "graxa", "garrafa", "piscina"],
    descricao: "Canto puxado, mas sem exagero. Para olhar de lado e ser visto de frente.",
  },
  {
    slug: "butuca",
    nome: "Butuca",
    forma: "redondo",
    uso: "grau",
    proporcao: 0.98,
    espessura: 6,
    preco: 429,
    tamanhos: [
      { lente: 47, ponte: 22, haste: 140 },
      { lente: 50, ponte: 22, haste: 145 },
    ],
    cores: ["caramelo", "cristal", "graxa", "jabuticaba"],
    descricao: "Redondo de verdade, com ponte larga. Fica de butuca no meio do rosto e não escorrega.",
    esgotados: ["cristal-50"],
  },
  {
    slug: "farol",
    nome: "Farol",
    forma: "quadrado",
    uso: "grau",
    proporcao: 0.84,
    espessura: 8,
    preco: 529,
    tamanhos: [
      { lente: 51, ponte: 19, haste: 145 },
      { lente: 54, ponte: 20, haste: 150 },
    ],
    cores: ["graxa", "garrafa", "mostarda", "tartaruga"],
    descricao: "O mais grosso da casa: 8 mm de aro. Chega antes de você.",
    esgotados: ["mostarda-51"],
  },
  {
    slug: "relance",
    nome: "Relance",
    forma: "panto",
    uso: "grau",
    proporcao: 0.88,
    espessura: 5,
    preco: 399,
    tamanhos: [
      { lente: 48, ponte: 21, haste: 140 },
      { lente: 51, ponte: 21, haste: 145 },
    ],
    cores: ["jabuticaba", "tartaruga", "cristal"],
    descricao: "O clássico arredondado, reto em cima. Discreto para o padrão da casa.",
  },
  {
    slug: "janela",
    nome: "Janela",
    forma: "quadrado",
    uso: "sol",
    proporcao: 0.86,
    espessura: 8,
    preco: 589,
    tamanhos: [{ lente: 57, ponte: 18, haste: 145 }],
    cores: ["mostarda", "graxa", "tartaruga"],
    descricao: "Lente enorme, sobrancelha protegida, sol do lado de fora.",
  },
  {
    slug: "rabo-de-olho",
    nome: "Rabo de Olho",
    forma: "gatinho",
    uso: "grau",
    proporcao: 0.74,
    espessura: 8,
    preco: 519,
    tamanhos: [{ lente: 50, ponte: 17, haste: 140 }],
    cores: ["piscina", "jabuticaba", "graxa"],
    descricao: "O gatinho sem juízo: baixo, comprido e com o canto lá em cima.",
  },
  {
    slug: "olheiro",
    nome: "Olheiro",
    forma: "retangular",
    uso: "grau",
    proporcao: 0.66,
    espessura: 6,
    preco: 419,
    tamanhos: [
      { lente: 53, ponte: 18, haste: 145 },
      { lente: 56, ponte: 18, haste: 150 },
    ],
    cores: ["garrafa", "graxa", "caramelo"],
    descricao: "Baixo e largo. Bom para quem lê o dia inteiro e olha por cima.",
  },
  {
    slug: "luneta",
    nome: "Luneta",
    forma: "redondo",
    uso: "sol",
    proporcao: 0.96,
    espessura: 7,
    preco: 549,
    tamanhos: [{ lente: 51, ponte: 21, haste: 145 }],
    cores: ["graxa", "caramelo", "piscina"],
    descricao: "Redondo grande de sol. Lente escura, aro grosso e cara de quem chegou atrasado.",
  },
  {
    slug: "vigia",
    nome: "Vigia",
    forma: "quadrado",
    uso: "grau",
    proporcao: 0.8,
    espessura: 7,
    preco: 459,
    tamanhos: [
      { lente: 49, ponte: 20, haste: 140 },
      { lente: 52, ponte: 20, haste: 145 },
    ],
    cores: ["cristal", "tartaruga", "garrafa"],
    descricao: "Quadrado de canto macio. O que quase todo mundo leva quando não sabe qual levar.",
  },
  {
    slug: "espia",
    nome: "Espia",
    forma: "hexagonal",
    uso: "grau",
    proporcao: 0.86,
    espessura: 5,
    preco: 409,
    tamanhos: [{ lente: 48, ponte: 20, haste: 140 }],
    cores: ["mostarda", "piscina", "graxa"],
    descricao: "Seis lados e aro mais fino. Estranho por cinco minutos, depois só seu.",
  },
  {
    slug: "mirante",
    nome: "Mirante",
    forma: "aviador",
    uso: "sol",
    proporcao: 0.84,
    espessura: 5,
    preco: 569,
    tamanhos: [{ lente: 57, ponte: 16, haste: 145 }],
    cores: ["tartaruga", "graxa", "cristal"],
    descricao: "Aviador de acetato, sem metal nenhum. Leve no nariz, cobre a bochecha.",
  },
  {
    slug: "pestana",
    nome: "Pestana",
    forma: "oval",
    uso: "sol",
    proporcao: 0.68,
    espessura: 7,
    preco: 479,
    tamanhos: [{ lente: 49, ponte: 19, haste: 140 }],
    cores: ["jabuticaba", "mostarda", "graxa"],
    descricao: "Oval baixinho de sol, bom para o fim de tarde e para a noite seguinte.",
    esgotados: ["graxa-49"],
  },
];

/** Opções de lente e quanto cada uma soma ao preço, em reais. */
export const lentes = {
  grau: [
    { id: "apresentacao", nome: "Só a armação", nota: "Com lente de apresentação, sem grau", soma: 0 },
    { id: "visao-simples", nome: "Com grau", nota: "Visão simples, antirreflexo", soma: 220 },
  ],
  sol: [
    { id: "solar", nome: "Solar", nota: "Lente escura com proteção UV400", soma: 0 },
    { id: "solar-grau", nome: "Solar com grau", nota: "Visão simples, UV400", soma: 260 },
  ],
};

/** Largura total da frente, em milímetros. O desenho da armação usa a mesma conta. */
export const larguraTotal = (m: Modelo, t: Tamanho) => 2 * t.lente + t.ponte + 2 * m.espessura + 4;

export const faixas = {
  estreita: { nome: "Estreita", nota: "até 133 mm" },
  media: { nome: "Média", nota: "134 a 141 mm" },
  larga: { nome: "Larga", nota: "142 mm ou mais" },
};

export type Faixa = keyof typeof faixas;

export function faixaDe(m: Modelo, t: Tamanho): Faixa {
  const largura = larguraTotal(m, t);
  return largura <= 133 ? "estreita" : largura <= 141 ? "media" : "larga";
}

export const temEstoque = (m: Modelo, cor: Cor, t: Tamanho) => !m.esgotados?.includes(`${cor}-${t.lente}`);

const moeda = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
export const reais = (valor: number) => moeda.format(valor).replace(/,00$/, "");

export const dietas = {
  vegetariano: "Vegetariano",
  semGluten: "Sem glúten",
  picante: "Picante",
} as const;

export type Dieta = keyof typeof dietas;

export type Prato = {
  /** Também é o nome do arquivo da foto e a âncora do prato. */
  slug: string;
  nome: string;
  descricao: string;
  detalhe: string;
  preco: number;
  porcao: string;
  alergenos: string[];
  dietas: Dieta[];
  esgotado?: true;
};

export type Categoria = { slug: string; nome: string; nota: string; pratos: Prato[] };

export const cardapio: Categoria[] = [
  {
    slug: "comecos",
    nome: "Começos",
    nota: "Para o meio da mesa.",
    pratos: [
      {
        slug: "lula-frita",
        nome: "Lula frita",
        descricao: "Anéis e tentáculos em farinha fina, com maionese de coentro.",
        detalhe: "A lula descansa no leite por uma noite e frita em menos de dois minutos. Chega seca, salgada na hora, com meio limão.",
        preco: 58,
        porcao: "300 g, para 2",
        alergenos: ["Moluscos", "Glúten", "Leite", "Ovos"],
        dietas: [],
      },
      {
        slug: "bolinho-de-siri",
        nome: "Bolinho de siri",
        descricao: "Siri desfiado, leite de coco e pimenta, em crosta de pão.",
        detalhe: "Quase só siri: o pão fica do lado de fora. A pimenta-de-cheiro perfuma e a malagueta esquenta no fim.",
        preco: 42,
        porcao: "2 unidades",
        alergenos: ["Crustáceos", "Glúten", "Ovos"],
        dietas: ["picante"],
      },
      {
        slug: "camarao-alho-e-manteiga",
        nome: "Camarão no alho",
        descricao: "Camarão médio na frigideira de ferro, manteiga e salsinha.",
        detalhe: "Vai do fogo para a mesa na mesma frigideira, ainda chiando. Peça pão para o molho que sobra.",
        preco: 64,
        porcao: "250 g, para 2",
        alergenos: ["Crustáceos", "Leite"],
        dietas: ["semGluten"],
      },
      {
        slug: "batata-frita",
        nome: "Batata frita",
        descricao: "Cortada à mão, frita duas vezes, com catchup da casa.",
        detalhe: "Óleo separado, usado só para batata. O catchup leva tomate assado na brasa e rapadura.",
        preco: 32,
        porcao: "400 g, para 2",
        alergenos: [],
        dietas: ["vegetariano", "semGluten"],
      },
    ],
  },
  {
    slug: "do-gelo",
    nome: "Do gelo",
    nota: "Cru, frio e cortado na hora.",
    pratos: [
      {
        slug: "ostras",
        nome: "Ostras",
        descricao: "Abertas quando você pede. Limão, e mais nada.",
        detalhe: "Servidas sobre gelo, na própria água. Quem quiser pede vinagrete de cebola roxa à parte.",
        preco: 54,
        porcao: "6 unidades",
        alergenos: ["Moluscos"],
        dietas: ["semGluten"],
      },
      {
        slug: "ceviche",
        nome: "Ceviche de peixe branco",
        descricao: "Peixe do dia, limão, dedo-de-moça, milho e batata-doce.",
        detalhe: "O peixe fica quatro minutos no limão: firme por fora, cru no meio. Pergunte ao garçom qual peixe entrou hoje.",
        preco: 56,
        porcao: "220 g",
        alergenos: ["Peixes"],
        dietas: ["semGluten", "picante"],
      },
      {
        slug: "tartare-de-atum",
        nome: "Tartare de atum",
        descricao: "Atum na ponta da faca, manga verde, pepino e limão.",
        detalhe: "Cubos grandes, para mastigar. A manga entra quase verde e faz o papel do vinagre.",
        preco: 62,
        porcao: "180 g",
        alergenos: ["Peixes", "Gergelim"],
        dietas: ["semGluten"],
      },
    ],
  },
  {
    slug: "da-panela",
    nome: "Da panela",
    nota: "Fogo baixo, colher de pau. Leva uns 30 minutos.",
    pratos: [
      {
        slug: "moqueca",
        nome: "Moqueca",
        descricao: "Peixe em postas, dendê, leite de coco, coentro e pimentão.",
        detalhe: "Montada crua na panela de barro e cozida sem água, só no próprio caldo. Acompanha arroz branco, pirão e farofa de dendê.",
        preco: 148,
        porcao: "Para 2",
        alergenos: ["Peixes"],
        dietas: ["semGluten"],
      },
      {
        slug: "arroz-de-mar",
        nome: "Arroz de mar",
        descricao: "Arroz de panela larga com mexilhão, lula, camarão e tomate.",
        detalhe: "O arroz cozinha no caldo das cascas e agarra no fundo da panela de propósito. Raspe: é a melhor parte.",
        preco: 156,
        porcao: "Para 2",
        alergenos: ["Moluscos", "Crustáceos", "Peixes"],
        dietas: ["semGluten"],
      },
      {
        slug: "mexilhoes",
        nome: "Mexilhões no vinho branco",
        descricao: "Panelada de mexilhão no vapor, limão e pão na chapa.",
        detalhe: "Abrem no vapor do vinho em cinco minutos. O pão vem para o caldo. Mexilhão que não abriu, a gente tira antes.",
        preco: 72,
        porcao: "500 g",
        alergenos: ["Moluscos", "Glúten", "Leite", "Sulfitos"],
        dietas: [],
      },
      {
        slug: "arroz-de-cogumelos",
        nome: "Arroz de cogumelos",
        descricao: "Arroz cremoso, cogumelos tostados, queijo curado e salsinha.",
        detalhe: "Caldo de legumes assados, sem nada do mar. O cogumelo doura separado e entra só no fim, para não murchar.",
        preco: 68,
        porcao: "Individual",
        alergenos: ["Leite", "Sulfitos"],
        dietas: ["vegetariano", "semGluten"],
      },
    ],
  },
  {
    slug: "da-brasa",
    nome: "Da brasa",
    nota: "Carvão, sal grosso e pouca conversa.",
    pratos: [
      {
        slug: "polvo",
        nome: "Polvo com verdura",
        descricao: "Tentáculo tostado, acelga na brasa, azeite e limão.",
        detalhe: "Cozido devagar e só depois levado ao carvão: casca crocante, meio macio. A acelga pega o tostado da mesma grelha.",
        preco: 118,
        porcao: "200 g",
        alergenos: ["Moluscos"],
        dietas: ["semGluten"],
      },
      {
        slug: "peixe-inteiro",
        nome: "Peixe inteiro na folha",
        descricao: "Assado com pele e espinha, na folha de bananeira.",
        detalhe: "Vem inteiro para a mesa e o garçom ajuda a limpar, se você quiser. Acompanha vinagrete e farofa de mandioca.",
        preco: 132,
        porcao: "900 g, para 2",
        alergenos: ["Peixes"],
        dietas: ["semGluten"],
      },
      {
        slug: "sardinha",
        nome: "Sardinha aberta",
        descricao: "Sardinha espalmada, tostada na pele, com ervas.",
        detalhe: "Só entra no cardápio quando chega fresca do barco. Sem espinha, para comer de garfo ou com a mão.",
        preco: 46,
        porcao: "2 unidades",
        alergenos: ["Peixes"],
        dietas: ["semGluten"],
        esgotado: true,
      },
      {
        slug: "camarao-na-brasa",
        nome: "Camarão com malagueta",
        descricao: "Camarão grande na casca, manteiga de malagueta e limão.",
        detalhe: "Arde de verdade. A casca segura o suco e o sal: coma com a mão, que a gente traz a lavanda.",
        preco: 124,
        porcao: "5 unidades",
        alergenos: ["Crustáceos", "Leite"],
        dietas: ["semGluten", "picante"],
      },
    ],
  },
  {
    slug: "da-horta",
    nome: "Da horta",
    nota: "Prato inteiro, não acompanhamento.",
    pratos: [
      {
        slug: "couve-flor",
        nome: "Couve-flor tostada",
        descricao: "Fatias grossas no forno alto, romã, ervas e castanha.",
        detalhe: "Assada até a borda quase queimar. A romã corta, a castanha-de-caju dá o crocante.",
        preco: 48,
        porcao: "Individual",
        alergenos: ["Castanhas"],
        dietas: ["vegetariano", "semGluten"],
      },
      {
        slug: "legumes-na-grelha",
        nome: "Legumes na grelha",
        descricao: "Berinjela, abobrinha, tomate e pimentão marcados na brasa.",
        detalhe: "Só azeite, sal e carvão. Serve como prato leve ou para dividir ao lado de um peixe.",
        preco: 44,
        porcao: "350 g, para 2",
        alergenos: [],
        dietas: ["vegetariano", "semGluten"],
      },
      {
        slug: "tomate-e-queijo",
        nome: "Tomate com queijo fresco",
        descricao: "Tomate maduro, queijo de leite de vaca e manjericão.",
        detalhe: "Tomate em temperatura ambiente, nunca de geladeira. Azeite e sal entram na mesa.",
        preco: 39,
        porcao: "Individual",
        alergenos: ["Leite"],
        dietas: ["vegetariano", "semGluten"],
      },
      {
        slug: "berinjela",
        nome: "Rolinhos de berinjela",
        descricao: "Berinjela recheada de coalhada, romã e pimenta fresca.",
        detalhe: "A coalhada fria segura a pimenta, que vem por cima em rodelas. Dá para pedir sem.",
        preco: 41,
        porcao: "8 unidades",
        alergenos: ["Leite"],
        dietas: ["vegetariano", "semGluten", "picante"],
      },
    ],
  },
  {
    slug: "doces",
    nome: "Doces",
    nota: "Peça com duas colheres.",
    pratos: [
      {
        slug: "pudim",
        nome: "Pudim de leite",
        descricao: "Liso, sem furinho, com calda quase amarga.",
        detalhe: "Uma hora e meia de forno baixo em banho-maria e uma noite de geladeira. A calda passa do ponto de propósito.",
        preco: 24,
        porcao: "Individual",
        alergenos: ["Leite", "Ovos"],
        dietas: ["vegetariano", "semGluten"],
      },
      {
        slug: "bolo-de-chocolate",
        nome: "Bolo quente de chocolate",
        descricao: "Bolo úmido, calda de chocolate e sorvete de creme.",
        detalhe: "Cacau da Bahia, pouca farinha. Sai do forno em fornadas pequenas ao longo da noite.",
        preco: 32,
        porcao: "Individual",
        alergenos: ["Glúten", "Leite", "Ovos"],
        dietas: ["vegetariano"],
        esgotado: true,
      },
      {
        slug: "manga-e-maracuja",
        nome: "Manga com maracujá",
        descricao: "Manga em cubos na polpa de maracujá, com hortelã.",
        detalhe: "Sem açúcar e sem leite. A manga adoça, o maracujá acorda.",
        preco: 22,
        porcao: "Individual",
        alergenos: [],
        dietas: ["vegetariano", "semGluten"],
      },
    ],
  },
  {
    slug: "copos",
    nome: "Copos",
    nota: "Fruta de verdade, gelo de sobra.",
    pratos: [
      {
        slug: "caipirinha",
        nome: "Caipirinha",
        descricao: "Cachaça branca, limão-taiti, açúcar e gelo.",
        detalhe: "Limão macerado sem a parte branca, para não amargar. Contém álcool: só para maiores de 18 anos.",
        preco: 28,
        porcao: "300 ml",
        alergenos: [],
        dietas: ["vegetariano", "semGluten"],
      },
      {
        slug: "refresco-de-maracuja",
        nome: "Refresco de maracujá",
        descricao: "Polpa fresca, água com gás e alecrim. Sem álcool.",
        detalhe: "Vem com a semente. O açúcar é servido à parte.",
        preco: 18,
        porcao: "400 ml",
        alergenos: [],
        dietas: ["vegetariano", "semGluten"],
      },
      {
        slug: "mate-com-limao",
        nome: "Mate com limão",
        descricao: "Mate tostado, bem gelado, como na areia. Sem álcool.",
        detalhe: "Feito todo dia, sem concentrado. Peça sem açúcar, se preferir.",
        preco: 14,
        porcao: "400 ml",
        alergenos: [],
        dietas: ["vegetariano", "semGluten"],
      },
    ],
  },
];

const semAcento = (texto: string) => texto.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

/** Mantém só os pratos que têm todas as palavras da busca e atendem a todos os filtros. */
export function filtrar(busca: string, filtros: Dieta[]): Categoria[] {
  const palavras = semAcento(busca).split(/\s+/).filter(Boolean);
  return cardapio
    .map((categoria) => ({
      ...categoria,
      pratos: categoria.pratos.filter((prato) => {
        const texto = semAcento(`${prato.nome} ${prato.descricao} ${categoria.nome}`);
        return palavras.every((p) => texto.includes(p)) && filtros.every((f) => prato.dietas.includes(f));
      }),
    }))
    .filter((categoria) => categoria.pratos.length > 0);
}

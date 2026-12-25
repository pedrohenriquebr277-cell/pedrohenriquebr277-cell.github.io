import { useSyncExternalStore } from "react";
import { lentes, modelos, temEstoque, type Cor } from "./catalogo";

const CHAVE = "vista-grossa:sacola";
export const MAXIMO = 5;

export type Item = { modelo: string; cor: Cor; lente: number; opcao: string; qtd: number };

/** Junta o item guardado ao catálogo. Nome e preço vêm sempre do catálogo, nunca do que está salvo no navegador. */
export function detalhar(item: Item) {
  const modelo = modelos.find((m) => m.slug === item.modelo);
  const tamanho = modelo?.tamanhos.find((t) => t.lente === item.lente);
  const opcao = modelo && lentes[modelo.uso].find((l) => l.id === item.opcao);
  if (!modelo || !tamanho || !opcao || !modelo.cores.includes(item.cor) || !temEstoque(modelo, item.cor, tamanho)) return;
  if (!Number.isInteger(item.qtd) || item.qtd < 1) return;
  return { ...item, qtd: Math.min(item.qtd, MAXIMO), modelo, tamanho, opcao, preco: modelo.preco + opcao.soma };
}

export type Linha = NonNullable<ReturnType<typeof detalhar>>;

export function interpretar(texto: string | null): Item[] {
  try {
    const dados: unknown = JSON.parse(texto ?? "[]");
    if (!Array.isArray(dados)) return [];
    return dados.flatMap((d) => {
      const linha = d && detalhar(d);
      return linha ? { ...d, qtd: linha.qtd } : [];
    });
  } catch {
    return [];
  }
}

let textoLido: string | null | undefined;
let itensLidos: Item[] = [];

function ler() {
  let texto: string | null = null;
  try {
    texto = localStorage.getItem(CHAVE);
  } catch {
    // Armazenamento bloqueado pelo navegador: a loja segue utilizável, com a sacola vazia.
  }
  if (texto !== textoLido) {
    textoLido = texto;
    itensLidos = interpretar(texto);
  }
  return itensLidos;
}

const ouvintes = new Set<() => void>();

function assinar(avisar: () => void) {
  ouvintes.add(avisar);
  addEventListener("storage", avisar);
  return () => {
    ouvintes.delete(avisar);
    removeEventListener("storage", avisar);
  };
}

/** Devolve false se o navegador não deixar gravar. */
function gravar(itens: Item[]) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(itens));
  } catch {
    return false;
  }
  ouvintes.forEach((avisar) => avisar());
  return true;
}

export const chaveDe = (i: Item) => [i.modelo, i.cor, i.lente, i.opcao].join("|");

export function adicionar(novo: Item) {
  const itens = ler();
  const igual = itens.find((i) => chaveDe(i) === chaveDe(novo));
  return gravar(igual ? itens.map((i) => (i === igual ? { ...i, qtd: Math.min(i.qtd + novo.qtd, MAXIMO) } : i)) : [...itens, novo]);
}

/** Quantidade 0 remove o item. */
export const mudarQtd = (item: Item, qtd: number) =>
  gravar(ler().flatMap((i) => (chaveDe(i) !== chaveDe(item) ? i : qtd > 0 ? { ...i, qtd: Math.min(qtd, MAXIMO) } : [])));

export const esvaziar = () => gravar([]);

/** null enquanto a página ainda não leu o navegador (HTML estático e hidratação). */
export function useSacola() {
  return useSyncExternalStore<Item[] | null>(assinar, ler, () => null);
}

export const subtotalDe = (linhas: Linha[]) => linhas.reduce((soma, l) => soma + l.preco * l.qtd, 0);

export const fretes = {
  padrao: { nome: "Padrão", prazo: "5 a 8 dias úteis", preco: 24 },
  expresso: { nome: "Expresso", prazo: "2 a 3 dias úteis", preco: 45 },
};

export type Frete = keyof typeof fretes;
export const FRETE_GRATIS = 600;

export const precoFrete = (frete: Frete, subtotal: number) => (frete === "padrao" && subtotal >= FRETE_GRATIS ? 0 : fretes[frete].preco);

/** Pix tem 5% de desconto nos produtos. Preços são reais inteiros, então o resultado cai exato no centavo. */
export const descontoPix = (subtotal: number) => (subtotal * 5) / 100;

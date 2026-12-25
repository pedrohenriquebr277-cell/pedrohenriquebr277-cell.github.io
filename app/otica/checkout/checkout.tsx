"use client";

import { useState } from "react";
import { reais } from "../catalogo";
import { Opcao } from "../controles";
import { LinhaPedido } from "../linha-pedido";
import { chaveDe, descontoPix, detalhar, esvaziar, fretes, precoFrete, subtotalDe, useSacola, type Frete, type Linha } from "../sacola";
import { SacolaVazia } from "../sacola/lista-sacola";

const ufs = "AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO".split(" ");

type Campo = { nome: string; rotulo: string; erro?: string; largura?: string } & React.InputHTMLAttributes<HTMLInputElement>;

/** Campo sem `erro` é opcional. */
const campos: Campo[] = [
  { nome: "nome", rotulo: "Nome completo", erro: "Escreva nome e sobrenome.", autoComplete: "name", pattern: "\\s*\\S+(\\s+\\S+)+\\s*" },
  { nome: "email", rotulo: "E-mail", erro: "Confira o e-mail: falta algo, como o @.", type: "email", autoComplete: "email" },
  {
    nome: "cep",
    rotulo: "CEP",
    erro: "O CEP tem 8 números, como 01310-100.",
    autoComplete: "postal-code",
    inputMode: "numeric",
    pattern: "\\d{5}-?\\d{3}",
    maxLength: 9,
    largura: "sm:col-span-2",
  },
  { nome: "endereco", rotulo: "Rua ou avenida", erro: "Escreva o nome da rua.", autoComplete: "address-line1", largura: "sm:col-span-4" },
  { nome: "numero", rotulo: "Número", erro: "Escreva o número, ou s/n.", largura: "sm:col-span-2", autoComplete: "off" },
  { nome: "complemento", rotulo: "Complemento (opcional)", autoComplete: "address-line2", largura: "sm:col-span-4" },
  { nome: "cidade", rotulo: "Cidade", erro: "Escreva a cidade.", autoComplete: "address-level2", largura: "sm:col-span-4" },
];

const pagamentos = {
  pix: { nome: "Pix", nota: "5% de desconto nos óculos" },
  cartao: { nome: "Cartão de crédito", nota: "Até 10x sem juros" },
  boleto: { nome: "Boleto", nota: "Vence em 3 dias" },
};
type Pagamento = keyof typeof pagamentos;

type Pedido = { linhas: Linha[]; total: number; nome: string; email: string; frete: Frete; pagamento: Pagamento };

const caixa = "h-12 w-full rounded-placa border-2 border-vinho/60 bg-cal px-3 text-lg aria-invalid:border-tijolo";

export function Checkout() {
  const itens = useSacola();
  const [erros, setErros] = useState<Record<string, string>>({});
  const [frete, setFrete] = useState<Frete>("padrao");
  const [pagamento, setPagamento] = useState<Pagamento>("pix");
  const [pedido, setPedido] = useState<Pedido>();

  if (pedido) return <Concluido pedido={pedido} />;

  const linhas = itens?.flatMap((i) => detalhar(i) ?? []) ?? [];
  const subtotal = subtotalDe(linhas);
  const desconto = pagamento === "pix" ? descontoPix(subtotal) : 0;
  const total = subtotal - desconto + precoFrete(frete, subtotal);

  function concluir(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const elementos = e.currentTarget.elements;
    const controle = (nome: string) => elementos.namedItem(nome) as HTMLInputElement | HTMLSelectElement;
    const invalidos = [...campos, { nome: "uf", erro: "Escolha o estado." }].filter((c) => !controle(c.nome).validity.valid);
    setErros(Object.fromEntries(invalidos.map((c) => [c.nome, c.erro ?? ""])));
    if (invalidos.length) return controle(invalidos[0].nome).focus();
    setPedido({ linhas, total, frete, pagamento, nome: controle("nome").value.trim().split(/\s+/)[0], email: controle("email").value });
    esvaziar();
  }

  const limparErro = (nome: string) => () => erros[nome] && setErros({ ...erros, [nome]: "" });

  return (
    <>
      <h1 className="text-5xl lg:text-6xl">Fechar pedido</h1>
      {!itens ? (
        <p className="mt-6 text-lg">Abrindo a sacola…</p>
      ) : linhas.length === 0 ? (
        <SacolaVazia />
      ) : (
        <form noValidate onSubmit={concluir} className="mt-4 grid gap-10 lg:grid-cols-[1fr_24rem] lg:gap-16">
          <div className="space-y-10">
            <p className="max-w-prose text-lg">
              Checkout simulado: nada é cobrado, e o que você digitar não sai deste navegador nem fica guardado. Pode inventar os dados.
            </p>
            <section aria-labelledby="t-entrega">
              <h2 id="t-entrega" className="text-3xl">
                Entrega
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-6">
                {campos.map(({ nome, rotulo, erro, largura = "sm:col-span-6", ...resto }) => (
                  <div key={nome} className={largura}>
                    <label htmlFor={nome} className="mb-1 block font-semibold">
                      {rotulo}
                    </label>
                    <input
                      id={nome}
                      name={nome}
                      required={!!erro}
                      aria-invalid={!!erros[nome]}
                      aria-describedby={erros[nome] ? `erro-${nome}` : undefined}
                      onChange={limparErro(nome)}
                      className={caixa}
                      {...resto}
                    />
                    <Erro nome={nome} erros={erros} />
                  </div>
                ))}
                <div className="sm:col-span-2">
                  <label htmlFor="uf" className="mb-1 block font-semibold">
                    Estado
                  </label>
                  <select
                    id="uf"
                    name="uf"
                    required
                    defaultValue=""
                    autoComplete="address-level1"
                    aria-invalid={!!erros.uf}
                    aria-describedby={erros.uf ? "erro-uf" : undefined}
                    onChange={limparErro("uf")}
                    className={caixa}
                  >
                    <option value="" disabled>
                      Escolha
                    </option>
                    {ufs.map((uf) => (
                      <option key={uf}>{uf}</option>
                    ))}
                  </select>
                  <Erro nome="uf" erros={erros} />
                </div>
              </div>
            </section>

            <fieldset>
              <legend className="mb-4 font-letreiro text-3xl">Frete</legend>
              <div className="grid gap-2">
                {(Object.keys(fretes) as Frete[]).map((f) => (
                  <Opcao
                    key={f}
                    grupo="frete"
                    marcada={f === frete}
                    aoMarcar={() => setFrete(f)}
                    nome={fretes[f].nome}
                    nota={fretes[f].prazo}
                    valor={precoFrete(f, subtotal) ? reais(precoFrete(f, subtotal)) : "Grátis"}
                  />
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-4 font-letreiro text-3xl">Pagamento</legend>
              <div className="grid gap-2">
                {(Object.keys(pagamentos) as Pagamento[]).map((p) => (
                  <Opcao key={p} grupo="pagamento" marcada={p === pagamento} aoMarcar={() => setPagamento(p)} {...pagamentos[p]} />
                ))}
              </div>
              <p className="mt-3">Nenhum dado de cartão ou conta é pedido.</p>
            </fieldset>
          </div>

          <section aria-labelledby="t-resumo" className="self-start lg:sticky lg:top-8">
            <h2 id="t-resumo" className="mb-4 text-3xl">
              Resumo
            </h2>
            <ul>
              {linhas.map((linha, i) => (
                <LinhaPedido key={chaveDe(itens[i])} linha={linha} />
              ))}
            </ul>
            <dl className="border-t-2 border-vinho/20 pt-3 text-lg">
              {[
                ["Óculos", reais(subtotal)],
                ...(desconto ? [["Desconto do Pix", `− ${reais(desconto)}`]] : []),
                ["Frete", precoFrete(frete, subtotal) ? reais(precoFrete(frete, subtotal)) : "Grátis"],
              ].map(([nome, valor]) => (
                <div key={nome} className="flex justify-between py-0.5">
                  <dt>{nome}</dt>
                  <dd>{valor}</dd>
                </div>
              ))}
              <div className="mt-2 flex items-baseline justify-between border-t-2 border-vinho/20 pt-3 font-bold">
                <dt>Total</dt>
                <dd className="text-3xl">{reais(total)}</dd>
              </div>
            </dl>
            <button
              type="submit"
              className="mt-5 h-13 w-full cursor-pointer rounded-placa bg-vinho px-6 text-lg font-bold text-cal hover:bg-verde"
            >
              Concluir pedido simulado
            </button>
          </section>
        </form>
      )}
    </>
  );
}

function Erro({ nome, erros }: { nome: string; erros: Record<string, string> }) {
  return erros[nome] ? (
    <p id={`erro-${nome}`} className="mt-1 font-semibold text-tijolo">
      {erros[nome]}
    </p>
  ) : null;
}

function Concluido({ pedido }: { pedido: Pedido }) {
  return (
    <div className="max-w-[44rem]">
      <h1 ref={(titulo) => titulo?.focus()} tabIndex={-1} className="text-5xl text-verde outline-none lg:text-6xl">
        Pedido simulado concluído
      </h1>
      <p className="mt-5 text-lg">
        {pedido.nome}, numa loja de verdade a confirmação iria para {pedido.email}, com entrega em {fretes[pedido.frete].prazo}. Aqui nada
        foi cobrado nem enviado.
      </p>
      <ul className="mt-8">
        {pedido.linhas.map((linha) => (
          <LinhaPedido key={`${linha.modelo.slug}${linha.cor}${linha.lente}${linha.opcao.id}`} linha={linha} />
        ))}
      </ul>
      <p className="flex items-baseline justify-between border-t-2 border-vinho/20 pt-4 text-lg font-bold">
        Total ({pagamentos[pedido.pagamento].nome}) <span className="text-3xl">{reais(pedido.total)}</span>
      </p>
      <a
        href="/otica/"
        className="mt-8 inline-flex h-13 items-center rounded-placa bg-vinho px-6 text-lg font-bold text-cal hover:bg-verde"
      >
        Voltar à loja
      </a>
    </div>
  );
}

"use client";

import { useState } from "react";
import { reais, type Loja } from "./catalogo";
import { botao, Opcao } from "./controles";
import { LinhaPedido } from "./linha-pedido";
import { chaveDe, descontoPix, detalhar, esvaziar, fretes, precoFrete, subtotalDe, useSacola, type Frete, type Linha } from "./sacola";
import { SacolaVazia } from "./lista-sacola";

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

const caixa = "h-12 w-full rounded-caixa border-2 border-current/55 bg-white px-3 text-lg aria-invalid:border-erro";

export function Checkout({ loja }: { loja: Loja }) {
  const itens = useSacola(loja);
  const [erros, setErros] = useState<Record<string, string>>({});
  const [frete, setFrete] = useState<Frete>("padrao");
  const [pagamento, setPagamento] = useState<Pagamento>("pix");
  const [pedido, setPedido] = useState<Pedido>();

  if (pedido) return <Concluido loja={loja} pedido={pedido} />;

  const linhas = itens?.flatMap((i) => detalhar(loja, i) ?? []) ?? [];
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
    esvaziar(loja);
  }

  const limparErro = (nome: string) => () => erros[nome] && setErros({ ...erros, [nome]: "" });

  return (
    <>
      <h1 className="titulo text-5xl lg:text-6xl">Fechar pedido</h1>
      {!itens ? (
        <p className="mt-6 text-lg">Abrindo a sacola…</p>
      ) : linhas.length === 0 ? (
        <SacolaVazia loja={loja} />
      ) : (
        <form noValidate onSubmit={concluir} className="mt-4 grid gap-10 lg:grid-cols-[1fr_24rem] lg:gap-16">
          <div className="space-y-10">
            <p className="max-w-prose text-lg">
              Checkout simulado: nada é cobrado, e o que você digitar não sai deste navegador nem fica guardado. Pode inventar os dados.
            </p>
            <section aria-labelledby="t-entrega">
              <h2 id="t-entrega" className="titulo text-3xl">
                Entrega
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-6">
                {campos.map(({ nome, rotulo, erro, largura = "sm:col-span-6", ...resto }) => (
                  <div key={nome} className={largura}>
                    <label htmlFor={nome} className="mb-1 block font-bold">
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
                  <label htmlFor="uf" className="mb-1 block font-bold">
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

            {linhas.some((l) => l.opcao.receita) && (
              <section aria-labelledby="t-receita">
                <h2 id="t-receita" className="titulo text-3xl">
                  Receita
                </h2>
                <label htmlFor="receita" className="mt-4 mb-1 block font-bold">
                  Foto da receita (opcional aqui)
                </label>
                <input
                  id="receita"
                  type="file"
                  accept="image/*,application/pdf"
                  aria-describedby="nota-receita"
                  className="w-full cursor-pointer rounded-caixa border-2 border-dashed border-current/55 p-3 file:mr-4 file:min-h-11 file:cursor-pointer file:rounded-botao file:bg-escolha file:px-5 file:font-bold file:text-sobre-escolha"
                />
                <p id="nota-receita" className="mt-2">
                  Numa loja de verdade, a lente seria montada a partir desta foto. Aqui ela não é enviada nem lida.
                </p>
              </section>
            )}

            <fieldset>
              <legend className="mb-4 titulo text-3xl">Frete</legend>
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
              <legend className="mb-4 titulo text-3xl">Pagamento</legend>
              <div className="grid gap-2">
                {(Object.keys(pagamentos) as Pagamento[]).map((p) => (
                  <Opcao key={p} grupo="pagamento" marcada={p === pagamento} aoMarcar={() => setPagamento(p)} {...pagamentos[p]} />
                ))}
              </div>
              <p className="mt-3">Nenhum dado de cartão ou conta é pedido.</p>
            </fieldset>
          </div>

          <section aria-labelledby="t-resumo" className="self-start lg:sticky lg:top-8">
            <h2 id="t-resumo" className="titulo mb-4 text-3xl">
              Resumo
            </h2>
            <ul>
              {linhas.map((linha, i) => (
                <LinhaPedido key={chaveDe(itens[i])} linha={linha} />
              ))}
            </ul>
            <dl className="border-t border-current/25 pt-3 text-lg">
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
              <div className="mt-2 flex items-baseline justify-between border-t border-current/25 pt-3 font-bold">
                <dt>Total</dt>
                <dd className="text-3xl">{reais(total)}</dd>
              </div>
            </dl>
            <button type="submit" className={`${botao} mt-5 w-full`}>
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
    <p id={`erro-${nome}`} className="mt-1 font-bold text-erro">
      {erros[nome]}
    </p>
  ) : null;
}

function Concluido({ loja, pedido }: { loja: Loja; pedido: Pedido }) {
  return (
    <div className="max-w-[44rem]">
      <h1 ref={(titulo) => titulo?.focus()} tabIndex={-1} className="titulo text-5xl outline-none lg:text-6xl">
        Pedido simulado concluído
      </h1>
      <p className="mt-5 text-lg">
        {pedido.nome}, numa loja de verdade a confirmação iria para {pedido.email}, com entrega em {fretes[pedido.frete].prazo}. Aqui nada
        foi cobrado nem enviado.
      </p>
      <ul className="mt-8">
        {pedido.linhas.map((linha) => (
          <LinhaPedido key={`${linha.modelo.slug}${linha.lente}${linha.opcao.id}`} linha={linha} />
        ))}
      </ul>
      <p className="flex items-baseline justify-between border-t border-current/25 pt-4 text-lg font-bold">
        Total ({pagamentos[pedido.pagamento].nome}) <span className="text-3xl">{reais(pedido.total)}</span>
      </p>
      <a href={`/${loja}/`} className={`${botao} mt-8 w-fit`}>
        Voltar à loja
      </a>
    </div>
  );
}

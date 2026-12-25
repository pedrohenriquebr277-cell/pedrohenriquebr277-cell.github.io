import type { Metadata } from "next";
import QRCode from "qrcode";
import { Nome } from "../azulejos";
import { urlCardapio } from "../config";
import { BotaoImprimir } from "./botao-imprimir";

export const metadata: Metadata = {
  title: "Plaquinha da mesa | Sarnambi",
  description: "Plaquinha A6 com o QR code do cardápio do Sarnambi, pronta para imprimir.",
  robots: { index: false },
};

export default async function Page() {
  const qr = await QRCode.toString(urlCardapio, {
    type: "svg",
    errorCorrectionLevel: "M",
    margin: 0,
    color: { dark: "#0e2174", light: "#0000" },
  });
  return (
    <main className="mx-auto max-w-xl px-4 py-8 print:m-0 print:max-w-none print:p-0">
      <style>{"@page { size: 105mm 148mm; margin: 0 } @media print { html { background: #fff } }"}</style>
      <div className="mb-8 print:hidden">
        <h1 className="text-4xl font-bold">Plaquinha da mesa</h1>
        <p className="mt-2 text-lg text-nevoa">
          Tamanho A6. O código abre <span className="break-all text-esmalte">{urlCardapio}</span>
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-5">
          <BotaoImprimir />
          <a href="/restaurante/" className="flex h-12 items-center font-bold text-gema underline underline-offset-4">
            Ver o cardápio
          </a>
        </div>
      </div>

      <section
        aria-label="Plaquinha para imprimir"
        className="mx-auto flex h-[148mm] w-[105mm] max-w-full flex-col bg-papel text-anil [print-color-adjust:exact] print:mx-0"
      >
        <Nome className="grid-cols-4" />
        <div className="flex grow flex-col items-center justify-center gap-[4mm] p-[6mm] text-center">
          <div role="img" aria-label={`QR code para ${urlCardapio}`} className="w-[48mm]" dangerouslySetInnerHTML={{ __html: qr }} />
          <p className="font-titulo text-[7mm] leading-none font-bold">Aponte a câmera e veja o cardápio</p>
          <p className="text-[3.6mm]">Escolheu? É só chamar o garçom.</p>
        </div>
      </section>

      <p className="mt-8 text-nevoa print:hidden">Projeto conceito. Troque o endereço em app/restaurante/config.ts antes de imprimir.</p>
    </main>
  );
}

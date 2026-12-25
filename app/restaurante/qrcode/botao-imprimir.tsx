"use client";

export function BotaoImprimir() {
  return (
    <button
      type="button"
      onClick={() => print()}
      className="h-12 cursor-pointer bg-gema px-6 font-titulo text-lg font-semibold text-anil hover:bg-esmalte"
    >
      Imprimir
    </button>
  );
}

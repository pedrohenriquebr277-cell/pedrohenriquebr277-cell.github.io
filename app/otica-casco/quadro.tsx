"use client";

import { useEffect, useRef } from "react";

const linhas: [string, string][] = [
  ["Dá", "text-[8em] lg:text-[11em]"],
  ["para ler", "text-[5em] lg:text-[7.5em]"],
  ["esta linha", "text-[3.6em] lg:text-[5.25em]"],
  ["sem apertar os olhos", "text-[2em] lg:text-[2.9em]"],
  ["e até a letra miúda do contrato", "text-[1.2em] lg:text-[1.6em]"],
];

const Texto = () =>
  linhas.map(([texto, tamanho]) => (
    <span key={texto} className={`block font-titulo leading-[1.08] whitespace-nowrap ${tamanho}`}>
      {texto}
    </span>
  ));

const limitar = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);

/**
 * Letras desfocadas direto na página; a lente mostra o trecho nítido.
 * Com mouse, ela segue o ponteiro sem precisar segurar e, sem ele, desce com a rolagem.
 * No toque, só anda quando o dedo arrasta a própria lente; fora dela, o dedo rola a página.
 */
export function Quadro() {
  const quadro = useRef<HTMLDivElement>(null);
  const comMouse = useRef(false);
  // Do dedo até o centro da lente, para ela não pular ao ser pega pela borda.
  const pega = useRef({ x: 0, y: 0 });

  function mover({ x, y }: { x?: number; y?: number }) {
    const el = quadro.current!;
    const raio = el.querySelector<HTMLElement>(".aro")!.offsetWidth / 2;
    if (x !== undefined) el.style.setProperty("--x", `${limitar(x, raio, el.offsetWidth - raio) - el.offsetWidth / 2}px`);
    if (y !== undefined) el.style.setProperty("--y", `${limitar(y, raio, el.offsetHeight - raio)}px`);
  }

  useEffect(() => {
    const seguirRolagem = () => {
      if (comMouse.current || matchMedia("(pointer: coarse)").matches) return;
      const { top, height } = quadro.current!.getBoundingClientRect();
      // Começa quando o quadro entra pela metade de baixo da tela e termina quando ele sai pela de cima.
      const inicio = innerHeight * 0.6;
      const fim = innerHeight * 0.5 - height;
      mover({ y: limitar((inicio - top) / (inicio - fim), 0, 1) * height });
    };
    seguirRolagem();
    addEventListener("scroll", seguirRolagem, { passive: true });
    return () => removeEventListener("scroll", seguirRolagem);
  }, []);

  return (
    <div>
      <p className="mb-2 text-center text-lg font-bold">
        <span className="pointer-coarse:hidden">Passe o mouse para ler</span>
        <span className="hidden pointer-coarse:inline">Arraste a lente para ler</span>
      </p>
      <div
        ref={quadro}
        onPointerMove={(e) => {
          const area = e.currentTarget.getBoundingClientRect();
          const [x, y] = [e.clientX - area.left, e.clientY - area.top];
          if (e.pointerType === "mouse") {
            comMouse.current = true;
            mover({ x, y });
          } else if ((e.target as Element).matches(".aro")) {
            mover({ x: x + pega.current.x, y: y + pega.current.y });
          }
        }}
        onPointerLeave={(e) => {
          if (e.pointerType !== "mouse") return;
          comMouse.current = false;
          e.currentTarget.style.removeProperty("--x");
        }}
        className="quadro relative text-center text-[min(1rem,4.3vw)] select-none"
      >
        <p aria-hidden="true" className="pt-8 pb-24 opacity-60 blur-[8px] lg:pt-12 lg:pb-36 lg:blur-[11px]">
          <Texto />
        </p>
        <p className="nitido absolute inset-0 bg-mel-claro pt-8 lg:pt-12">
          <Texto />
        </p>
        <span
          aria-hidden="true"
          onPointerDown={(e) => {
            const aro = e.currentTarget.getBoundingClientRect();
            pega.current = { x: aro.left + aro.width / 2 - e.clientX, y: aro.top + aro.height / 2 - e.clientY };
          }}
          className="aro absolute touch-none top-0 left-1/2 aspect-square rounded-full border-[7px] border-cafe lg:border-10"
        />
      </div>
    </div>
  );
}

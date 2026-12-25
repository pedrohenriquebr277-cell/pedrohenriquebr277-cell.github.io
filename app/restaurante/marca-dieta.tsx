import type { Dieta } from "./cardapio";

const desenhos: Record<Dieta, string> = {
  vegetariano: "M4 16C3 8 8 3 17 3C17 12 12 17 4 16ZM3 18L11 9",
  semGluten:
    "M10 18V7M10 7C8 6 8 4 10 2C12 4 12 6 10 7ZM10 12C7 12 6 10 6 8C9 8 10 10 10 12ZM10 12C13 12 14 10 14 8C11 8 10 10 10 12ZM3 3L17 17",
  picante: "M12 6C15 6 16 8 15 11C13 15 8 18 3 17C8 15 9 12 9 9C9 7 10 6 12 6ZM12 6C12 4 13 3 15 2",
};

export function MarcaDieta({ dieta }: { dieta: Dieta }) {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className="size-5 fill-none stroke-current stroke-[1.75] [stroke-linecap:round] [stroke-linejoin:round]"
    >
      <path d={desenhos[dieta]} />
    </svg>
  );
}

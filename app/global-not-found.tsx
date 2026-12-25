import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Página não encontrada" };

export default function NaoEncontrada() {
  return (
    <html lang="pt-BR">
      <body style={{ font: "1.125rem/1.5 system-ui", margin: "20vh auto", maxWidth: "32rem", padding: "0 1rem" }}>
        <h1>Esta página não existe</h1>
        <p>
          O endereço pode ter mudado. <Link href="/">Ver os sites</Link>
        </p>
      </body>
    </html>
  );
}

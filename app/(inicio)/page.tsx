import { sites } from "./sites";

export default function Page() {
  return (
    <main className="flex min-h-dvh flex-col">
      <h1 className="p-5 text-2xl font-bold">Sites conceito</h1>
      {sites.map((site) => (
        <a
          key={site.rota}
          href={site.rota}
          className="flex grow flex-col justify-end p-5"
          style={{ background: site.cor, color: site.tinta }}
        >
          <h2 className="text-5xl font-bold">{site.nome}</h2>
          <p className="mt-2 max-w-prose text-lg">{site.resumo}</p>
        </a>
      ))}
      <footer className="p-5">Projeto conceito: as marcas são fictícias.</footer>
    </main>
  );
}

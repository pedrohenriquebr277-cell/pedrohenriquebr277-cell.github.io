import { sites } from "./sites";

export default function Page() {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="flex flex-wrap items-baseline gap-x-8 gap-y-2 px-5 py-6 lg:px-10 lg:py-8">
        <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">Sites conceito</h1>
        <p className="text-lg lg:text-xl">Marcas inventadas, interfaces que funcionam. Abra e use.</p>
      </header>
      <main className="grid grow grid-cols-[repeat(auto-fit,minmax(min(100%,28rem),1fr))]">
        {sites.map((site) => (
          <a
            key={site.rota}
            href={site.rota}
            className="group flex flex-col overflow-hidden px-5 pt-8 focus-visible:outline-4 focus-visible:-outline-offset-8 lg:px-10 lg:pt-12"
            style={{ background: site.cor, color: site.tinta }}
          >
            <h2 className="text-5xl font-bold tracking-tight underline-offset-8 group-hover:underline lg:text-7xl">{site.nome}</h2>
            <p className="mt-3 mb-8 max-w-[34rem] text-lg lg:mb-12 lg:text-xl">
              <strong>{site.tipo}.</strong> {site.resumo}
            </p>
            <img
              src={`/inicio${site.rota.slice(0, -1)}.avif`}
              alt=""
              width="680"
              height="1255"
              className="mx-auto -mb-40 mt-auto h-[34rem] w-[21rem] max-w-full rounded-t-3xl border-8 border-current object-cover object-top transition-transform duration-500 ease-out group-hover:-translate-y-4 motion-reduce:transition-none lg:-mb-24"
            />
          </a>
        ))}
      </main>
      <footer className="px-5 py-6 lg:px-10">Projeto conceito: as marcas são fictícias e nada está à venda.</footer>
    </div>
  );
}

"use client";

import { useState } from "react";

type Listing = {
  id: string;
  kind: "Embarcación" | "Repuesto" | "Accesorio";
  title: string;
  price: string;
  provider: string;
  expires?: string;
  rating: string;
  location: string;
};

const SAMPLE_LISTINGS: Listing[] = [
  {
    id: "1",
    kind: "Embarcación",
    title: "Lancha 21 ft Yamaha 150 HP — 4 tiempos",
    price: "USD 32.000",
    provider: "Broker NauticPro",
    rating: "Intermediación",
    location: "Asunción / Río Paraguay",
  },
  {
    id: "2",
    kind: "Repuesto",
    title: "Hélice de aluminio 3 aspas (OEM compatible)",
    price: "Gs. 1.450.000",
    provider: "Náutica del Este",
    expires: "Vence 15/01/2027",
    rating: "4.9 ★",
    location: "Ciudad del Este",
  },
  {
    id: "3",
    kind: "Accesorio",
    title: "Chaleco salvavidas homologado + cabo náutico",
    price: "Gs. 420.000",
    provider: "Paraná Marine Supply",
    expires: "Vence 31/12/2026",
    rating: "4.8 ★",
    location: "Encarnación",
  },
];

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"Todos" | "Embarcación" | "Repuesto" | "Accesorio">("Todos");

  const filtered = SAMPLE_LISTINGS.filter((item) => {
    const matchesKind = filter === "Todos" || item.kind === filter;
    const matchesText =
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.provider.toLowerCase().includes(query.toLowerCase());
    return matchesKind && matchesText;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div>
            <span className="text-xl font-bold tracking-tight text-white">
              NauticPro <span className="text-sky-400">Market</span>
            </span>
            <p className="text-xs text-slate-400">
              Embarcaciones, repuestos con oferta vigente y proveedores verificados
            </p>
          </div>
          <div className="flex gap-2 text-sm">
            <span className="rounded-lg border border-slate-700 px-3 py-1.5 text-slate-300">
              Publicar
            </span>
            <span className="rounded-lg bg-sky-500 px-3 py-1.5 font-medium text-slate-950">
              Ingresar
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10">
        <section className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 p-6 md:p-10">
          <h1 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
            Todo el mundo náutico en un solo lugar
          </h1>
          <p className="mt-2 max-w-2xl text-slate-400">
            Intermediación de lanchas, yates y jetskis; catálogo de empresas con fecha de
            vencimiento de oferta, pago dividido y reputación posventa.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar lancha, jetski, hélice, empresa..."
              className="flex-1 rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
            />
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {(["Todos", "Embarcación", "Repuesto", "Accesorio"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                  filter === tab
                    ? "bg-sky-500 text-slate-950"
                    : "border border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </section>

        <section className="mt-8">
          <h2 className="mb-4 text-lg font-semibold text-white">Publicaciones destacadas</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {filtered.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900 p-5"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-sky-400">
                    <span className="font-semibold uppercase">{item.kind}</span>
                    <span className="text-slate-400">{item.rating}</span>
                  </div>
                  <h3 className="mt-2 text-base font-semibold text-white">{item.title}</h3>
                  <p className="mt-1 text-sm text-slate-400">{item.provider}</p>
                  <p className="text-xs text-slate-500">{item.location}</p>
                </div>

                <div className="mt-5 border-t border-slate-800 pt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-white">{item.price}</span>
                    {item.expires && (
                      <span className="rounded bg-amber-500/15 px-2 py-0.5 text-xs text-amber-300">
                        {item.expires}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

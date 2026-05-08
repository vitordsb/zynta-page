import { PlayCircle } from "lucide-react";

const PODS = [
  {
    title: "O pod é nosso · Saúde",
    host: "com Dra. Renata de Nóbrega",
    note: "#014",
    accent: "from-emerald-500 to-emerald-700",
  },
  {
    title: "Salto Alto",
    host: "com Cléo Pilon",
    note: "#025",
    accent: "from-rose-500 to-amber-500",
  },
];

export default function Podcasts() {
  return (
    <section className="relative bg-gold py-24 text-navy-900 md:py-28">
      <div className="container-x grid gap-12 md:grid-cols-[1fr_1.2fr] md:items-center">
        <div>
          <span className="text-[0.72rem] uppercase tracking-[0.32em] text-navy-900/70">
            Produção
          </span>
          <h2 className="h-display mt-3 text-4xl md:text-6xl">
            Produção de
            <br />
            <em className="not-italic underline decoration-navy-900/30 underline-offset-8">
              podcasts
            </em>
          </h2>
          <p className="mt-6 max-w-md text-navy-900/75">
            Estúdio próprio, pauta, captação, roteiro e edição. Formatos pensados para
            posicionar autoridade e abrir portas comerciais.
          </p>
        </div>

        <div className="grid gap-5">
          {PODS.map((p) => (
            <article
              key={p.title}
              className="flex items-center gap-5 rounded-2xl border border-navy-900/10 bg-navy-900 p-5 text-cream"
            >
              <div
                className={`flex h-20 w-32 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${p.accent}`}
              >
                <PlayCircle className="h-10 w-10 text-white" strokeWidth={1.5} />
              </div>
              <div className="flex-1">
                <div className="text-xs uppercase tracking-[0.18em] text-gold">
                  Episódio {p.note}
                </div>
                <h3 className="mt-1 font-display text-xl text-cream">{p.title}</h3>
                <p className="text-sm text-cream/65">{p.host}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

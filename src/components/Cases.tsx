import { ArrowUpRight, PlayCircle } from "lucide-react";
import { whatsappLink } from "@/lib/contact";

const CASES = [
  {
    tag: "Marketing médico",
    title: "Dr. Ronan Araújo",
    metric: "Aparição em rede nacional",
    body: "Posicionamento como autoridade médica, conteúdo recorrente e PR convertido em mídia espontânea.",
    accent: "from-amber-400/40 to-amber-700/20",
  },
  {
    tag: "Marca pessoal",
    title: "Sheila Mello",
    metric: "Quem · 100 anos",
    body: "Cobertura editorial em revista nacional, repaginação de presença digital e feed coerente com o lifestyle.",
    accent: "from-rose-400/40 to-rose-700/20",
  },
  {
    tag: "Saúde estética",
    title: "Dra. Renata Castilho",
    metric: "Pipeline qualificado",
    body: "Branding refeito, site novo e tráfego pago alimentando agenda em ritmo previsível.",
    accent: "from-sky-400/40 to-sky-700/20",
  },
  {
    tag: "Entretenimento",
    title: "Negritude Jr.",
    metric: "Gestão 360",
    body: "Posicionamento de marca, conteúdo, audiovisual e mídia integrados para uma das marcas mais icônicas do Brasil.",
    accent: "from-emerald-400/40 to-emerald-700/20",
  },
];

export default function Cases() {
  return (
    <section id="cases" className="relative bg-navy-900 py-24 md:py-32">
      <div className="container-x">
        <div className="mb-14 grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-end">
          <div>
            <h2 className="h-display mt-4 text-4xl text-cream md:text-6xl">
              Resultado que <span className="text-gold">aparece</span>.
            </h2>
          </div>
          <p className="text-cream/70">
            Selecionamos quatro projetos que mostram como o ecossistema funciona na
            prática — de profissionais da saúde a marcas pessoais consagradas.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {CASES.map((c) => (
            <article
              key={c.title}
              className="card group relative border-cream/10 bg-navy-800/40 p-7 hover:border-gold/40 hover:-translate-y-1"
            >
              <div
                aria-hidden
                className={`absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br ${c.accent} blur-3xl transition-opacity`}
              />
              <div className="relative flex flex-col gap-5">
                <div className="flex items-center justify-between">
                  <span className="text-eyebrow text-gold">{c.tag}</span>
                  <ArrowUpRight className="h-5 w-5 text-cream/40 transition group-hover:text-gold" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-cream md:text-3xl">
                  {c.title}
                </h3>
                <p className="text-sm leading-relaxed text-cream/70">{c.body}</p>
                <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-gold/15 px-4 py-1.5 text-xs font-semibold text-gold w-fit">
                  <PlayCircle className="h-3.5 w-3.5" />
                  {c.metric}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center gap-3 text-center">
          <a
            href={whatsappLink("Quero ver mais cases da Zynta no WhatsApp.")}
            target="_blank"
            rel="noreferrer"
            className="btn-primary text-base"
          >
            Ver mais cases no WhatsApp
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <span className="text-sm text-cream/45">
            Antes e depois, prints de campanha e métricas reais sob NDA.
          </span>
        </div>
      </div>
    </section>
  );
}

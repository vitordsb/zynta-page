import { ArrowRight } from "lucide-react";
import { whatsappLink } from "@/lib/contact";

const STEPS = [
  {
    n: "01",
    title: "Entendemos seu negócio",
    body: "Imersão completa: mercado, oferta, posicionamento e metas comerciais.",
  },
  {
    n: "02",
    title: "Criamos a estratégia",
    body: "Plano de crescimento integrado — narrativa, funil, pilares de conteúdo e KPIs.",
  },
  {
    n: "03",
    title: "Produzimos o conteúdo",
    body: "Audiovisual, design, copy e materiais comerciais com a mesma assinatura.",
  },
  {
    n: "04",
    title: "Estruturamos o tráfego",
    body: "Campanhas em Meta, Google e canais estratégicos com tracking e otimização.",
  },
  {
    n: "05",
    title: "Escalamos sua operação",
    body: "Acompanhamento semanal, relatórios e ajustes para virar previsibilidade.",
  },
];

export default function Process() {
  return (
    <section id="processo" className="relative surface-light py-24 md:py-32">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-eyebrow">Como funciona</span>
          <h2 className="section-title--dark mt-4">
            5 passos para um <span className="text-gold">crescimento previsível</span>.
          </h2>
          <p className="section-sub--dark mt-6 text-base md:text-lg">
            Sem mistério, sem buzzword. Um processo simples para uma operação séria.
          </p>
        </div>

        <ol className="mx-auto mt-16 grid max-w-6xl gap-4 md:grid-cols-5">
          {STEPS.map((s, i) => (
            <li
              key={s.n}
              className="card relative border-navy-900/10 bg-white p-6 transition-all hover:-translate-y-1 hover:border-gold hover:shadow-[0_18px_40px_-22px_rgba(11,15,44,0.2)]"
            >
              <span className="font-display text-2xl font-bold text-gold">{s.n}</span>
              {i < STEPS.length - 1 && (
                <ArrowRight
                  className="absolute -right-3 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-gold md:block"
                  strokeWidth={1.5}
                />
              )}
              <h3 className="mt-3 font-display text-base font-semibold text-navy-900">
                {s.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-navy-900/60">{s.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-14 flex justify-center">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
            className="btn-primary text-base"
          >
            Começar pelo passo 1
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

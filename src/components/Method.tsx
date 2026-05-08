import {
  BarChart3,
  Compass,
  Palette,
  Sparkles,
  MonitorSmartphone,
  Clapperboard,
  Megaphone,
  Newspaper,
  PenLine,
  ArrowRight,
} from "lucide-react";
import { whatsappLink } from "@/lib/contact";

const FRENTES = [
  { icon: BarChart3, title: "Gestão de marketing" },
  { icon: Compass, title: "Estratégia & posicionamento" },
  { icon: Palette, title: "Design & identidade" },
  { icon: Sparkles, title: "Artes gráficas" },
  { icon: MonitorSmartphone, title: "Sites & landing pages" },
  { icon: Clapperboard, title: "Audiovisual & podcasts" },
  { icon: Megaphone, title: "Tráfego pago" },
  { icon: Newspaper, title: "Assessoria de imprensa" },
  { icon: PenLine, title: "Conteúdo & copy" },
];

const PASSOS = [
  { n: "01", title: "Entendemos seu negócio", body: "Imersão em mercado, oferta e metas." },
  { n: "02", title: "Criamos a estratégia", body: "Plano integrado, narrativa, funil e KPIs." },
  { n: "03", title: "Produzimos o conteúdo", body: "Audiovisual, design e copy com a mesma assinatura." },
  { n: "04", title: "Estruturamos o tráfego", body: "Campanhas em Meta, Google e canais com tracking." },
  { n: "05", title: "Escalamos sua operação", body: "Acompanhamento semanal e otimização contínua." },
];

export default function Method() {
  return (
    <section id="ecossistema" className="relative surface-light py-24 md:py-32">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="section-title--dark">
            Nove frentes.
            <br />
            <span className="text-gold">Cinco passos.</span> Um time só.
          </h2>
          <p className="section-sub--dark mx-auto mt-6 max-w-2xl text-base md:text-lg">
            O que entregamos e como entregamos — em um fluxo só. Você deixa de gerenciar
            agências, freelancers e produtoras: a Zynta resolve a estrutura inteira.
          </p>
        </div>

        <div id="processo" className="mx-auto mt-16 grid max-w-6xl gap-12 md:grid-cols-2 md:gap-16">
          {/* 9 FRENTES (esquerda) */}
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="font-display text-xs font-bold uppercase tracking-[0.18em] text-gold">
                O que fazemos
              </span>
              <span className="h-px flex-1 bg-navy-900/15" />
              <span className="font-display text-xs font-semibold text-navy-900/60">9 frentes</span>
            </div>
            <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {FRENTES.map(({ icon: Icon, title }) => (
                <li
                  key={title}
                  className="group flex flex-col items-start gap-3 rounded-xl border border-navy-900/10 bg-white/60 p-4 transition hover:border-gold hover:bg-white"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900 text-gold transition group-hover:bg-gold group-hover:text-navy-900">
                    <Icon className="h-4 w-4" strokeWidth={1.6} />
                  </span>
                  <span className="font-display text-[0.82rem] font-semibold leading-tight text-navy-900">
                    {title}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* 5 PASSOS (direita) */}
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="font-display text-xs font-bold uppercase tracking-[0.18em] text-gold">
                Como entregamos
              </span>
              <span className="h-px flex-1 bg-navy-900/15" />
              <span className="font-display text-xs font-semibold text-navy-900/60">5 passos</span>
            </div>
            <ol className="relative">
              {/* linha vertical conectando os passos */}
              <span
                aria-hidden
                className="absolute left-[14px] top-2 bottom-2 w-px bg-navy-900/15"
              />
              {PASSOS.map((s) => (
                <li key={s.n} className="relative flex gap-4 pb-5 last:pb-0">
                  <span className="relative z-10 mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold font-display text-[0.7rem] font-bold text-navy-900">
                    {s.n}
                  </span>
                  <div>
                    <h3 className="font-display text-[0.95rem] font-semibold text-navy-900">
                      {s.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-navy-900/65">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center gap-4 text-center">
          <p className="max-w-xl text-navy-900/70">
            Você não precisa contratar 5 empresas. Contrata uma.
          </p>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
            className="btn-primary text-base"
          >
            Quero uma demonstração
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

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

const SERVICES = [
  {
    icon: BarChart3,
    title: "Gestão de marketing",
    body: "Operação completa, calendário, métricas e conteúdo orgânico que constrói autoridade.",
  },
  {
    icon: Compass,
    title: "Estratégia & posicionamento",
    body: "Diagnóstico de marca, narrativa e plano para você ocupar um lugar único no mercado.",
  },
  {
    icon: Palette,
    title: "Design & identidade visual",
    body: "Identidade, sistema visual e guidelines que tornam sua marca reconhecível em qualquer canal.",
  },
  {
    icon: Sparkles,
    title: "Artes gráficas",
    body: "Feed, stories, apresentações e kits comerciais com consistência editorial.",
  },
  {
    icon: MonitorSmartphone,
    title: "Sites & landing pages",
    body: "Sites institucionais, landing pages e e-commerces sob medida — performance e conversão.",
  },
  {
    icon: Clapperboard,
    title: "Audiovisual & podcasts",
    body: "Filmagens, podcasts, edição e direção criativa — bastidores e formatos pensados para escala.",
  },
  {
    icon: Megaphone,
    title: "Tráfego pago",
    body: "Mídia performance em Meta, Google e plataformas estratégicas com tracking e otimização.",
  },
  {
    icon: Newspaper,
    title: "Assessoria de imprensa",
    body: "Posicionamento em Globo, SBT, Record, Band, RedeTV — autoridade construída de verdade.",
  },
  {
    icon: PenLine,
    title: "Conteúdo & copy",
    body: "Roteiros, copy, artigos e legendas que convertem leitor em lead e em comunidade.",
  },
];

export default function Ecosystem() {
  return (
    <section id="ecossistema" className="relative surface-light py-24 md:py-32">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="section-title--dark mt-4">
            Nove frentes.
            <br />
            <span className="text-gold">Um time só.</span>
          </h2>
          <p className="section-sub--dark mt-6 mx-auto max-w-2xl text-base md:text-lg">
            Você deixa de gastar energia gerenciando agências, freelancers e produtoras.
            A Zynta resolve a estrutura inteira de crescimento em um só lugar.
          </p>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ icon: Icon, title, body }) => (
            <article
              key={title}
              className="card group flex flex-col gap-5 border-navy-900/10 bg-white p-7 hover:border-gold hover:-translate-y-1 hover:shadow-[0_22px_50px_-22px_rgba(11,15,44,0.18)]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-gold transition group-hover:bg-gold group-hover:text-navy-900">
                <Icon className="h-6 w-6" strokeWidth={1.6} />
              </div>
              <h3 className="font-display text-xl font-semibold text-navy-900">
                {title}
              </h3>
              <p className="text-sm leading-relaxed text-navy-900/65">{body}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center gap-6 text-center">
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

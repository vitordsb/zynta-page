import { Layers, Gauge, Target, Workflow, ArrowRight } from "lucide-react";
import { whatsappLink } from "@/lib/contact";

const PILLARS = [
  {
    icon: Layers,
    title: "Estrutura, não pacote",
    body: "Você contrata um departamento de marketing inteiro — não um serviço solto. Tudo conectado e responsabilizado.",
  },
  {
    icon: Gauge,
    title: "Velocidade",
    body: "Briefing, produção e publicação em ritmo de quem precisa crescer. Time interno, sem fila de fornecedor.",
  },
  {
    icon: Target,
    title: "Posicionamento",
    body: "Marca clara, narrativa coerente e prova social construída de forma intencional — não no improviso.",
  },
  {
    icon: Workflow,
    title: "Execução integrada",
    body: "Tráfego conversa com conteúdo, conteúdo conversa com vendas. Um só fluxo, uma só responsabilidade.",
  },
];

export default function WhyZynta() {
  return (
    <section id="diferenciais" className="relative bg-navy-900 py-24 md:py-32">
      <div className="container-x">
        <div className="grid gap-14 md:grid-cols-[1fr_1.4fr]">
          <div>
            <span className="text-eyebrow">Por que a Zynta</span>
            <h2 className="h-display mt-4 text-4xl text-cream md:text-5xl">
              Não vendemos serviço.
              <br />
              <span className="text-gold">Vendemos estrutura.</span>
            </h2>
            <p className="mt-5 text-cream/70">
              É o que separa a Zynta de freelancer e agência tradicional. Aqui não tem
              terceirização disfarçada nem entrega genérica.
            </p>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              className="btn-primary mt-8 text-base"
            >
              Conversar com nosso time
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {PILLARS.map(({ icon: Icon, title, body }) => (
              <div
                key={title}
                className="card-glass rounded-2xl p-7 transition-transform hover:-translate-y-1"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold/15 text-gold">
                  <Icon className="h-6 w-6" strokeWidth={1.6} />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-cream">
                  {title}
                </h3>
                <p className="mt-2 text-sm text-cream/65">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { Quote } from "lucide-react";

const ITEMS = [
  {
    quote:
      "A Zynta não entrega serviço solto, entrega operação. Estruturaram tráfego, conteúdo e mídia em um fluxo só — e o resultado apareceu no caixa.",
    author: "Cliente · Saúde",
    role: "Marketing médico",
  },
  {
    quote:
      "Em poucos meses fomos para emissora nacional. A combinação de assessoria, conteúdo e produção fez nossa marca pessoal saltar de patamar.",
    author: "Cliente · Marca pessoal",
    role: "Personalidade pública",
  },
  {
    quote:
      "Um time só, com várias frentes. Resolveram site, branding, vídeo e tráfego sem ficar empurrando para fornecedor. Foi a primeira vez que tive marketing de verdade.",
    author: "Cliente · E-commerce",
    role: "Diretor de marca",
  },
];

export default function Testimonials() {
  return (
    <section className="relative surface-light py-24 md:py-32">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="section-title--dark mt-4">
            Quem trabalha com a Zynta <span className="text-gold">sabe a diferença</span>.
          </h2>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {ITEMS.map((t) => (
            <figure
              key={t.author}
              className="card flex h-full flex-col gap-5 border-navy-900/10 bg-white p-7 hover:border-gold hover:-translate-y-1"
            >
              <Quote className="h-8 w-8 text-gold" strokeWidth={1.5} />
              <blockquote className="font-display text-lg font-medium leading-snug text-navy-900">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-auto">
                <div className="font-semibold text-navy-900">{t.author}</div>
                <div className="text-xs text-navy-900/55">{t.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

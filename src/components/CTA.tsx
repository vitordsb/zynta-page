import { ArrowRight } from "lucide-react";
import { whatsappLink, CONTACT } from "@/lib/contact";

export default function CTA() {
  return (
    <section id="contato" className="relative isolate overflow-hidden py-28 md:py-36">
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(1000px 500px at 50% 0%, rgba(229,181,60,0.18), transparent 70%), linear-gradient(180deg, #0F1334, #1B2150)",
        }}
      />
      <div className="container-x text-center">
        <span className="text-eyebrow">Próximo passo</span>
        <h2 className="h-display mx-auto mt-4 max-w-4xl text-4xl text-cream md:text-7xl">
          Vamos construir o seu
          <br />
          <span className="text-gold">próximo capítulo</span>?
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-cream/70">
          Conte sobre a sua marca. A gente avalia se faz sentido entrar para o ecossistema
          Zynta — e o que precisaria acontecer para você começar a crescer com previsibilidade.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
            className="btn-primary text-base"
          >
            Falar agora no WhatsApp
            <ArrowRight className="h-4 w-4" />
          </a>
          <a href={CONTACT.instagramUrl} target="_blank" rel="noreferrer" className="btn-outline text-base">
            @{CONTACT.instagram}
          </a>
        </div>

        <p className="mt-6 text-sm text-cream/55">
          Atendimento direto · {CONTACT.whatsappDisplay}
        </p>
      </div>
    </section>
  );
}

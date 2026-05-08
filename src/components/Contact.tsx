import { ArrowRight, Instagram, MessageCircle } from "lucide-react";
import { CONTACT, whatsappLink } from "@/lib/contact";
import LeadForm from "./LeadForm";

export default function Contact() {
  return (
    <section id="contato" className="relative isolate overflow-hidden py-24 md:py-32">
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(900px 500px at 30% 0%, rgba(229,181,60,0.18), transparent 60%), linear-gradient(180deg, #08091F, #0B0F2C)",
        }}
      />
      <div className="container-x grid gap-14 md:grid-cols-[1fr_1fr] md:items-center">
        <div>
          <span className="text-eyebrow">Próximo passo</span>
          <h2 className="h-display mt-4 text-4xl text-cream md:text-6xl">
            Vamos construir o seu <span className="text-gold">próximo capítulo</span>?
          </h2>
          <p className="mt-6 text-cream/70 md:text-lg">
            Conta um pouco sobre a sua marca. A gente avalia se faz sentido entrar para o
            ecossistema Zynta — e o que precisa acontecer para você começar a crescer com
            previsibilidade.
          </p>

          <div className="mt-10 flex flex-col gap-3">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              className="btn-primary w-fit text-base"
            >
              <MessageCircle className="h-4 w-4" />
              Falar agora · {CONTACT.whatsappDisplay}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={CONTACT.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-fit items-center gap-2 text-sm text-cream/65 hover:text-gold"
            >
              <Instagram className="h-4 w-4" />@{CONTACT.instagram}
            </a>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-cream/10 pt-8">
            {[
              { k: "<24h", v: "tempo de resposta" },
              { k: "1:1", v: "atendimento humano" },
              { k: "100%", v: "diagnóstico gratuito" },
            ].map((s) => (
              <div key={s.v}>
                <div className="font-display text-xl font-bold text-gold">{s.k}</div>
                <div className="mt-1 text-xs text-cream/55">{s.v}</div>
              </div>
            ))}
          </div>
        </div>

        <LeadForm />
      </div>
    </section>
  );
}

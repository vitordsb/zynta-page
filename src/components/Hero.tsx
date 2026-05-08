import { ArrowDown } from "lucide-react";
import HeroBackgroundCarousel from "./HeroBackgroundCarousel";
import { whatsappLink } from "@/lib/contact";

const NAV = [
  { href: "#ecossistema", label: "Ecossistema" },
  { href: "#processo", label: "Processo" },
  { href: "#cases", label: "Cases" },
  { href: "#clientes", label: "Clientes" },
  { href: "#equipe", label: "Time" },
  { href: "#contato", label: "Contato" },
];

function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.81 11.81 0 0 1 8.413 3.488 11.823 11.823 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.886a9.86 9.86 0 0 0 1.51 5.262l-.999 3.648 3.978-1.611zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.371-.025-.521-.075-.149-.669-1.611-.916-2.206-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.71.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden">
      <HeroBackgroundCarousel />
      <div aria-hidden className="absolute inset-0 -z-10 grain" />

      <div className="container-x relative flex min-h-[100svh] flex-col justify-end pb-44 pt-32 md:pb-52">
        <div className="grid items-end gap-12 md:grid-cols-[1.4fr_auto] md:gap-16 lg:gap-24">
          {/* Bloco de texto */}
          <div className="max-w-2xl">
            <h1 className="h-display text-cream text-[clamp(2.4rem,5.6vw,4.8rem)]">
              Tudo que sua marca precisa para{" "}
              <span className="text-gold">crescer</span>,
              <br />
              em um só ecossistema.
            </h1>

            <p className="mt-6 max-w-xl text-sm text-cream/75 md:text-base">
              Tráfego, branding, audiovisual, sites, conteúdo e estratégia operando como
              um time só. Sem freelancer perdido, sem agência genérica — só estrutura
              para você escalar.
            </p>
          </div>

          {/* Menu vertical à direita */}
          <nav aria-label="Navegação principal" className="hidden md:block">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-12 bg-cream/60" />
              <span className="font-sans text-sm text-cream/70">Menu</span>
            </div>
            <ul className="flex flex-col items-start gap-3">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="font-display text-xl font-semibold uppercase tracking-tight text-cream/90 transition hover:text-gold lg:text-2xl"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="mt-2">
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-md bg-gold px-5 py-2.5 font-display text-sm font-semibold text-navy-900 transition hover:bg-gold-400"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp
                </a>
              </li>
            </ul>
          </nav>
        </div>

        {/* Nav mobile */}
        <nav
          aria-label="Navegação principal mobile"
          className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 md:hidden"
        >
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-display text-base font-semibold uppercase text-cream/85 hover:text-gold"
            >
              {item.label}
            </a>
          ))}
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-gold px-4 py-2 text-sm font-semibold text-navy-900"
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp
          </a>
        </nav>
      </div>

      {/* Scroll-down dourado canto inferior-direito */}
      <a
        href="#ecossistema"
        aria-label="Descer para o ecossistema"
        className="absolute bottom-0 right-0 z-20 hidden h-16 w-16 items-center justify-center bg-gold text-navy-900 transition hover:bg-gold-400 md:inline-flex"
      >
        <ArrowDown className="h-5 w-5" strokeWidth={2.5} />
      </a>
    </section>
  );
}

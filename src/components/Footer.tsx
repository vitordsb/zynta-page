import Logo from "./Logo";
import { CONTACT, whatsappLink } from "@/lib/contact";

const COLS = [
  {
    title: "Ecossistema",
    links: [
      { label: "Sobre", href: "#ecossistema" },
      { label: "Processo", href: "#processo" },
      { label: "Diferenciais", href: "#diferenciais" },
    ],
  },
  {
    title: "Resultados",
    links: [
      { label: "Cases", href: "#cases" },
      { label: "Clientes", href: "#clientes" },
      { label: "Mídia & TV", href: "#midia" },
    ],
  },
  {
    title: "Time",
    links: [
      { label: "Equipe", href: "#equipe" },
      { label: "Bastidores", href: "#bastidores" },
      { label: "Contato", href: "#contato" },
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-cream/10 bg-[#08091F] py-14">
      <div className="container-x grid gap-12 md:grid-cols-[1.4fr_2fr]">
        <div>
          <Logo className="text-3xl" />
          <p className="mt-4 max-w-xs text-sm text-cream/55">
            Ecossistema completo de marketing e crescimento digital. Conteúdo, autoridade
            e estratégia em um só lugar.
          </p>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
            className="btn-primary mt-6 inline-flex text-sm"
          >
            WhatsApp · {CONTACT.whatsappDisplay}
          </a>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {COLS.map((col) => (
            <div key={col.title}>
              <h4 className="text-eyebrow--muted">{col.title}</h4>
              <ul className="mt-4 space-y-2 text-sm text-cream/75">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="hover:text-gold">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="container-x mt-10 flex flex-col items-start gap-3 border-t border-cream/10 pt-8 text-xs text-cream/45 md:flex-row md:items-center md:justify-between">
        <span>© {year} Zynta — Todos os direitos reservados.</span>
        <span>Conteúdo · Autoridade · Estratégia</span>
      </div>
    </footer>
  );
}

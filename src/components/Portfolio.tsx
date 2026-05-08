const NAMES = [
  "Ellen Ganzarolli",
  "Fabíola Gadelha",
  "Negritude Jr.",
  "Claudinho Negritude",
  "Sheila Mello",
  "Henri Castelli",
  "Solange Frazão",
  "Neguinho da Beija-Flor",
  "Simony Bennelli",
  "Alexandre Frota",
];

const MEDICAL = [
  { name: "Dr. Ronan Araujo", role: "Médico" },
  { name: "Dr. Francisco Saracuza Jr", role: "Médico" },
  { name: "Dr. Luiz Antônio Wanna", role: "Cirurgião plástico" },
  { name: "Dr. Derek Camargo", role: "Médico" },
  { name: "Dra. Renata Castilho", role: "Dermatologista" },
  { name: "Dr. Cláudio Nutti", role: "Nutrólogo" },
  { name: "Dra. Renata de Nóbrega", role: "Médica" },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="relative bg-navy-900 py-28 md:py-36">
      <div className="container-x">
        <div className="mb-14 max-w-3xl">
          <span className="text-eyebrow">Portfólio</span>
          <h2 className="h-display mt-3 text-4xl text-cream md:text-6xl">
            Validados por <span className="text-gold">grandes nomes</span>.
          </h2>
          <p className="mt-5 max-w-xl text-cream/70">
            Marcas pessoais, profissionais da saúde e empresas que confiaram à Zynta a
            construção da sua presença digital.
          </p>
        </div>

        <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-5">
          {NAMES.map((n, i) => (
            <div
              key={n}
              className={`flex items-center gap-3 rounded-xl border border-cream/10 px-5 py-5 ${
                i % 3 === 1 ? "bg-gold text-navy-900" : "bg-navy-800 text-cream"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  i % 3 === 1 ? "bg-navy-900" : "bg-gold"
                }`}
              />
              <span className="font-display text-lg leading-tight">{n}</span>
            </div>
          ))}
        </div>

        <div className="mt-20">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h3 className="h-display text-3xl text-cream md:text-4xl">
              Marketing <span className="text-gold">médico</span>
            </h3>
            <span className="text-eyebrow hidden md:inline-block">
              Especialistas que já passaram em emissoras nacionais
            </span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {MEDICAL.map((m) => (
              <div
                key={m.name}
                className="card-glass flex items-center gap-4 rounded-xl px-5 py-4"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/15 font-display text-gold">
                  {m.name.split(" ")[1]?.[0] ?? "Z"}
                </div>
                <div>
                  <div className="font-medium text-cream">{m.name}</div>
                  <div className="text-xs uppercase tracking-[0.18em] text-cream/55">
                    {m.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

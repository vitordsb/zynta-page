const COL_A = [
  "Maria Brasileira",
  "Marba",
  "Unikka Pharma",
  "BioAthos",
  "Imecap Hair",
  "Aetus Médico",
];

const COL_B = [
  "Portal Leo Dias",
  "Sheila Mello",
  "Negritude Jr.",
  "Solange Frazão",
  "Alexandre Frota",
  "Henri Castelli",
];

function LogoCard({ name }: { name: string }) {
  return (
    <div className="my-3 flex h-24 items-center justify-center rounded-xl border border-cream/10 bg-cream/[0.04] px-6 transition-colors hover:border-gold/40 hover:bg-cream/[0.08]">
      <span className="text-center font-display text-base font-semibold tracking-tight text-cream/85">
        {name}
      </span>
    </div>
  );
}

function Column({
  items,
  duration,
  reverse = false,
}: {
  items: string[];
  duration: string;
  reverse?: boolean;
}) {
  const loop = [...items, ...items];
  return (
    <div className="relative h-[560px] overflow-hidden">
      <div
        className="flex flex-col animate-marquee-y"
        style={{
          animationDuration: duration,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {loop.map((name, i) => (
          <LogoCard key={`${name}-${i}`} name={name} />
        ))}
      </div>
    </div>
  );
}

export default function Brands() {
  return (
    <section id="clientes" className="relative bg-navy-900 py-24 md:py-32">
      <div className="container-x">
        <div className="grid items-center gap-12 md:grid-cols-[1fr_1.1fr]">
          <div className="relative grid grid-cols-2 gap-4 overflow-hidden">
            <Column items={COL_A} duration="32s" />
            <Column items={COL_B} duration="40s" reverse />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-navy-900 to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-navy-900 to-transparent" />
          </div>

          <div className="md:pl-6">
            <h2 className="h-display text-5xl text-cream md:text-7xl lg:text-[6.5rem]">
              <span className="text-gold">Marcas</span>
              <br />
              que já <br className="hidden md:block" />
              trabalhamos.
            </h2>
            <p className="mt-8 max-w-md text-lg text-cream/65 md:text-xl">
              De clínicas e e-commerces a personalidades nacionais — mais de 200 negócios
              já passaram pelo ecossistema Zynta.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";

const TEAM = [
  { name: "Thauany", role: "Estratégia & Conteúdo", img: "/team/thauany.png" },
  { name: "Kauan", role: "Audiovisual & Direção", img: "/team/kauan.jpeg" },
  { name: "Alex", role: "Tráfego & Performance", img: "/team/alex.jpeg" },
];

export default function Team() {
  return (
    <section id="equipe" className="relative bg-navy-900 py-24 md:py-32">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="h-display mt-4 text-4xl text-cream md:text-6xl">
            Rostos reais por trás do <span className="text-gold">crescimento</span>.
          </h2>
          <p className="mt-6 text-cream/70">
            A Zynta é um time. Você fala com gente, não com formulário. Cada cliente tem
            rosto e cada entrega tem nome.
          </p>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {TEAM.map((m) => (
            <article
              key={m.name}
              className="card group border-cream/10 bg-navy-800/40"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <Image
                  src={m.img}
                  alt={m.name}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/30 to-transparent"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6">
                <span className="text-eyebrow">{m.role}</span>
                <h3 className="mt-1 font-display text-2xl font-semibold text-cream">
                  {m.name}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

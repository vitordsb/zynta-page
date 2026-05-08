import { Camera, Clapperboard, Mic2, Users2 } from "lucide-react";

const TILES = [
  { icon: Clapperboard, label: "Filmagem", span: "md:col-span-2 md:row-span-2", grad: "from-amber-500/40 to-amber-800/30" },
  { icon: Mic2, label: "Podcast", span: "", grad: "from-rose-500/40 to-rose-800/30" },
  { icon: Users2, label: "Reunião", span: "", grad: "from-sky-500/40 to-sky-800/30" },
  { icon: Camera, label: "Ensaio", span: "md:col-span-2", grad: "from-emerald-500/40 to-emerald-800/30" },
];

export default function Backstage() {
  return (
    <section id="bastidores" className="relative surface-light py-24 md:py-32">
      <div className="container-x">
        <div className="mb-14 grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-end">
          <div>
            <span className="text-eyebrow">Bastidores</span>
            <h2 className="section-title--dark mt-4">
              A Zynta é um <span className="text-gold">estúdio vivo</span>.
            </h2>
          </div>
          <p className="text-navy-900/65">
            Filmagem, podcast, edição, ensaio, reunião de planejamento.
            Tudo acontece no mesmo lugar — e isso vira ritmo de produção pra sua marca.
          </p>
        </div>

        <div className="grid auto-rows-[160px] grid-cols-2 gap-3 md:grid-cols-4">
          {TILES.map(({ icon: Icon, label, span, grad }) => (
            <div
              key={label}
              className={`relative overflow-hidden rounded-2xl border border-navy-900/10 bg-navy-900 p-5 ${span}`}
            >
              <div
                aria-hidden
                className={`absolute inset-0 bg-gradient-to-br ${grad}`}
              />
              <div className="relative flex h-full flex-col justify-end gap-2 text-cream">
                <Icon className="h-7 w-7 text-gold" strokeWidth={1.5} />
                <span className="font-display text-lg font-semibold">{label}</span>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-navy-900/45">
          Quando os assets reais chegarem, esses tiles viram fotos e vídeos de bastidor.
        </p>
      </div>
    </section>
  );
}

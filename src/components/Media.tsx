"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

type Channel = {
  id: string;
  name: string;
  color: string;
  textColor: string;
  logo?: string;
  programs: string[];
  image?: string;
};

const CHANNELS: Channel[] = [
  {
    id: "globo",
    name: "Globo",
    color: "#1B7BC2",
    textColor: "#FFFFFF",
    logo: "/midia-logos/globo.png",
    programs: ["Altas Horas", "Mais Você", "Encontro", "Fantástico"],
    image: "/bastidores/cliente-zynta-encontro-manoel-soares-globo.jpg",
  },
  {
    id: "sbt",
    name: "SBT",
    color: "#E62E2D",
    textColor: "#FFFFFF",
    logo: "/midia-logos/sbt.png",
    programs: ["Programa do Ratinho", "Programa da Eliana", "Aqui Agora"],
    image: "/bastidores/cliente-zynta-encontro-manoel-soares-2.jpg",
  },
  {
    id: "record",
    name: "Record",
    color: "#0E294B",
    textColor: "#FFFFFF",
    logo: "/midia-logos/record.png",
    programs: ["Programa da Sabrina", "Hoje em Dia", "Domingo Espetacular"],
    image: "/bastidores/cliente-zynta-programa-tv-bouni-bessa.jpg",
  },
  {
    id: "band",
    name: "Band",
    color: "#E11D24",
    textColor: "#FFD400",
    logo: "/midia-logos/band.svg",
    programs: ["Os Donos da Bola", "Brasil Urgente", "Faustão na Band"],
    image: "/bastidores/cliente-zynta-programa-tv-costa-marfim.jpg",
  },
  {
    id: "redevida",
    name: "RedeVida",
    color: "#F58220",
    textColor: "#FFFFFF",
    logo: "/midia-logos/redevida.png",
    programs: ["Direto ao Assunto", "Vida Melhor", "Programa Vida"],
  },
  {
    id: "redebrasil",
    name: "Rede Brasil",
    color: "#1F3F77",
    textColor: "#FFFFFF",
    logo: "/midia-logos/redebrasil.png",
    programs: ["Boa Noite Brasil", "Manhã do Ronnie", "Brasil Caminhoneiro"],
  },
];

const ROTATE_MS = 3000;

function CornerBrackets() {
  const base =
    "absolute h-7 w-7 border-gold/70 transition-opacity duration-500";
  return (
    <>
      <span aria-hidden className={`${base} top-4 left-4 border-t-2 border-l-2`} />
      <span aria-hidden className={`${base} top-4 right-4 border-t-2 border-r-2`} />
      <span aria-hidden className={`${base} bottom-4 left-4 border-b-2 border-l-2`} />
      <span aria-hidden className={`${base} bottom-4 right-4 border-b-2 border-r-2`} />
    </>
  );
}

export default function Media() {
  const [activeId, setActiveId] = useState(CHANNELS[0].id);
  const active = CHANNELS.find((c) => c.id === activeId) ?? CHANNELS[0];

  // Rotação automática — reinicia quando o usuário troca manualmente
  useEffect(() => {
    const id = setInterval(() => {
      setActiveId((current) => {
        const idx = CHANNELS.findIndex((c) => c.id === current);
        return CHANNELS[(idx + 1) % CHANNELS.length].id;
      });
    }, ROTATE_MS);
    return () => clearInterval(id);
  }, [activeId]);

  return (
    <section className="relative surface-light py-24 md:py-32">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="section-title--dark mt-4">
            Nossos clientes nas <span className="text-gold">grandes emissoras</span>.
          </h2>
        </div>

        {/* Linha horizontal de canais (single line + scroll horizontal no mobile) */}
        <div className="mx-auto mt-12 flex max-w-5xl items-center justify-center gap-2 overflow-x-auto px-2 pb-2 sm:gap-3 md:justify-center md:overflow-visible">
          {CHANNELS.map((c) => {
            const isActive = c.id === active.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setActiveId(c.id)}
                aria-pressed={isActive}
                aria-label={c.name}
                title={c.name}
                className={`group flex h-16 w-28 shrink-0 items-center justify-center rounded-lg border bg-white px-4 transition-all duration-300 sm:h-20 sm:w-32 ${
                  isActive
                    ? "border-gold shadow-[0_10px_24px_-12px_rgba(11,15,44,0.35)] -translate-y-0.5"
                    : "border-navy-900/15 hover:border-gold hover:-translate-y-0.5"
                }`}
              >
                {c.logo ? (
                  <Image
                    src={c.logo}
                    alt={c.name}
                    width={120}
                    height={48}
                    className={`max-h-11 w-auto object-contain transition sm:max-h-14 ${
                      isActive ? "opacity-100" : "opacity-70 group-hover:opacity-100"
                    }`}
                  />
                ) : (
                  <span
                    className="font-display text-xs font-bold"
                    style={{ color: c.color }}
                  >
                    {c.name}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* VIEW DO CANAL ATIVO (abaixo, menor, lado a lado) */}
        <div className="mx-auto mt-10 max-w-3xl">
          <div className="grid overflow-hidden rounded-2xl md:grid-cols-2">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-navy-900/95 md:aspect-auto md:min-h-[360px]">
              {active.image ? (
                <Image
                  src={active.image}
                  alt={active.name}
                  fill
                  sizes="(min-width: 768px) 60vw, 100vw"
                  className="object-cover"
                />
              ) : (
                <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
                  {/* Glow radial com a cor do canal */}
                  <div
                    aria-hidden
                    className="absolute inset-0"
                    style={{
                      background: `radial-gradient(circle at 50% 50%, ${active.color}55 0%, transparent 60%), linear-gradient(180deg, #08091F 0%, #0B0F2C 60%, #141A40 100%)`,
                    }}
                  />
                  {/* Grain */}
                  <div
                    aria-hidden
                    className="absolute inset-0 opacity-30 mix-blend-overlay"
                    style={{
                      backgroundImage:
                        "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.06 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")",
                    }}
                  />

                  {/* Corner brackets dourados */}
                  <CornerBrackets />

                  {/* Conteúdo */}
                  <div className="relative flex flex-col items-center justify-center gap-5 p-10 text-center">
                    {active.logo ? (
                      <div className="relative flex h-24 w-52 items-center justify-center rounded-xl border border-gold/40 bg-cream/95 px-6 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.55)] backdrop-blur-sm">
                        <Image
                          src={active.logo}
                          alt={active.name}
                          width={160}
                          height={80}
                          className="h-full w-auto object-contain"
                        />
                      </div>
                    ) : (
                      <div
                        className="flex h-20 w-20 items-center justify-center rounded-2xl text-2xl font-display font-bold"
                        style={{ background: active.color, color: active.textColor }}
                      >
                        {active.name[0]}
                      </div>
                    )}

                    <div className="flex items-center gap-3 font-display text-xs font-semibold uppercase tracking-[0.32em] text-gold">
                      <span className="h-px w-6 bg-gold/60" />
                      Zynta × {active.name}
                      <span className="h-px w-6 bg-gold/60" />
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-5 p-6 md:p-8">
              <h3 className="font-display text-3xl font-semibold leading-tight text-navy-900 md:text-4xl">
                Programas onde estivemos
              </h3>
              <p className="text-sm text-navy-900/65">
                Posicionamos profissionais e marcas em programas de alcance nacional na{" "}
                <strong className="text-navy-900">{active.name}</strong>.
              </p>
              <ul key={active.id} className="grid gap-2">
                {active.programs.map((p, i) => (
                  <li
                    key={p}
                    className="flex items-center gap-3 rounded-lg border border-navy-900/10 bg-navy-900/[0.03] px-3.5 py-2.5 text-sm text-navy-900 transition hover:border-gold hover:bg-gold/10 animate-fade-up"
                    style={{ animationDelay: `${i * 70}ms` }}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ background: active.color }}
                    />
                    <span className="font-semibold">{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import Script from "next/script";
import { ChevronDown } from "lucide-react";

type Tile = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
};

const SITE_URL = "https://zynta.com.br";

// As 6 primeiras formam o mosaico bento principal (4 cols × 3 rows)
// Spans pensados para preencher exatamente 12 células sem buracos
const HERO_TILES: { tile: Tile; span: string }[] = [
  {
    tile: {
      src: "/bastidores/cliente-zynta-encontro-manoel-soares-globo.jpg",
      alt: "Cliente da Zynta com Manoel Soares no cenário do programa Encontro da Globo",
      width: 1275,
      height: 1422,
      caption: "Encontro · Globo",
    },
    span: "md:col-span-2 md:row-span-2", // big hero 2x2
  },
  {
    tile: {
      src: "/bastidores/bastidor-camera-canon-eos-77d-zynta.jpg",
      alt: "Operador da Zynta capturando bastidor com câmera Canon EOS 77D",
      width: 1290,
      height: 2126,
      caption: "Captação",
    },
    span: "md:row-span-2", // tall 1x2
  },
  {
    tile: {
      src: "/bastidores/bastidor-filmagem-monitor-4k-zynta.jpg",
      alt: "Bastidor de filmagem com câmera profissional e monitor 4K em produção audiovisual da Zynta",
      width: 1290,
      height: 1313,
      caption: "Direção",
    },
    span: "md:row-span-2", // tall 1x2
  },
  {
    tile: {
      src: "/bastidores/bastidor-podcast-o-pod-e-nosso-saude.jpg",
      alt: "Gravação do podcast O Pod É Nosso Saúde no estúdio da Zynta",
      width: 1290,
      height: 1689,
      caption: "O Pod É Nosso · Saúde",
    },
    span: "md:col-span-2", // wide 2x1
  },
  {
    tile: {
      src: "/bastidores/cliente-zynta-encontro-manoel-soares-2.jpg",
      alt: "Cliente da Zynta posando ao lado do apresentador Manoel Soares no programa Encontro da Globo",
      width: 1290,
      height: 1475,
      caption: "Encontro · Globo",
    },
    span: "", // 1x1
  },
  {
    tile: {
      src: "/bastidores/cliente-zynta-programa-tv-bouni-bessa.jpg",
      alt: "Cliente da Zynta com elenco do programa Bouni Bessa em emissora de TV nacional",
      width: 1290,
      height: 1514,
      caption: "TV Nacional",
    },
    span: "", // 1x1
  },
];

// Demais fotos aparecem após "Mostrar mais"
const EXTRA_TILES: Tile[] = [
  {
    src: "/bastidores/bastidor-podcast-o-pod-e-nosso-saude-2.jpg",
    alt: "Bastidor da gravação do podcast O Pod É Nosso Saúde com convidados",
    width: 1290,
    height: 1699,
    caption: "Estúdio próprio",
  },
  {
    src: "/bastidores/cliente-zynta-podcast-entrevista.jpg",
    alt: "Cliente médico da Zynta sendo entrevistado em podcast profissional",
    width: 1290,
    height: 1537,
    caption: "Podcast · Entrevista",
  },
  {
    src: "/bastidores/cliente-zynta-programa-tv-costa-marfim.jpg",
    alt: "Cliente da Zynta com apresentadora em programa de TV nacional, cenário Costa do Marfim",
    width: 1290,
    height: 1467,
    caption: "TV · Costa do Marfim",
  },
  {
    src: "/bastidores/cliente-zynta-bastidor-clinica-estetica.jpg",
    alt: "Cliente da Zynta em bastidor de produção em clínica de estética",
    width: 1290,
    height: 1710,
    caption: "Clínica · Estética",
  },
  {
    src: "/bastidores/cliente-zynta-bastidor-loja-moda.jpg",
    alt: "Cliente da Zynta em produção de conteúdo em loja de moda",
    width: 1290,
    height: 1620,
    caption: "Moda · Conteúdo",
  },
  {
    src: "/bastidores/cliente-zynta-bastidor-rooftop-sp.jpg",
    alt: "Equipe Zynta com cliente em rooftop em São Paulo durante captação",
    width: 1290,
    height: 1597,
    caption: "Captação SP",
  },
  {
    src: "/bastidores/bastidor-gravacao-entrevista-cliente-zynta.jpg",
    alt: "Bastidor de gravação de entrevista com câmera DSLR e tripé profissional Zynta",
    width: 1290,
    height: 1936,
    caption: "Entrevista on-location",
  },
  {
    src: "/bastidores/cliente-zynta-evento-networking.jpg",
    alt: "Cliente da Zynta em evento de networking em São Paulo",
    width: 1272,
    height: 865,
    caption: "Networking",
  },
];

const ALL_TILES = [...HERO_TILES.map((h) => h.tile), ...EXTRA_TILES];

function TileFigure({
  tile,
  eager = false,
  className = "",
}: {
  tile: Tile;
  eager?: boolean;
  className?: string;
}) {
  return (
    <figure
      className={`group relative overflow-hidden rounded-2xl bg-navy-900 ${className}`}
    >
      <Image
        src={tile.src}
        alt={tile.alt}
        width={tile.width}
        height={tile.height}
        sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw"
        quality={80}
        loading={eager ? "eager" : "lazy"}
        priority={eager}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-navy-900/85 via-navy-900/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
      <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 p-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
        <span className="font-display text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-gold">
          {tile.caption}
        </span>
      </figcaption>
    </figure>
  );
}

export default function Backstage() {
  const [expanded, setExpanded] = useState(false);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: "Bastidores Zynta — Produção audiovisual, podcasts e clientes em programas de TV",
    description:
      "Galeria de bastidores da Zynta: produção audiovisual, gravações de podcast em estúdio próprio e clientes posicionados em programas de TV nacional.",
    url: `${SITE_URL}/#bastidores`,
    image: ALL_TILES.map((t) => ({
      "@type": "ImageObject",
      contentUrl: `${SITE_URL}${t.src}`,
      name: t.alt,
      description: t.alt,
      width: t.width,
      height: t.height,
    })),
  };

  return (
    <section id="bastidores" className="relative surface-light py-24 md:py-32">
      <Script
        id="bastidores-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="container-x">
        <div className="mb-12 grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-end">
          <div>
            <span className="text-eyebrow">Bastidores</span>
            <h2 className="section-title--dark mt-4">
              A Zynta é um <span className="text-gold">estúdio vivo</span>.
            </h2>
          </div>
          <p className="text-navy-900/70">
            Filmagem, podcast, edição, ensaio, reunião. Tudo acontece no mesmo lugar —
            por isso conseguimos imprimir o ritmo de produção que a sua marca precisa.
          </p>
        </div>

        {/* Bento mosaico: 6 fotos preenchendo 12 células sem buracos */}
        <div className="grid auto-rows-[180px] grid-cols-2 gap-3 md:auto-rows-[220px] md:grid-cols-4 md:gap-4">
          {HERO_TILES.map(({ tile, span }, i) => (
            <TileFigure
              key={tile.src}
              tile={tile}
              eager={i < 2}
              className={span}
            />
          ))}
        </div>

        {/* Galeria extra revelada com "Mostrar mais" */}
        <div
          className={`overflow-hidden transition-all duration-700 ease-out ${
            expanded ? "mt-4 max-h-[3000px] opacity-100 md:mt-4" : "max-h-0 opacity-0"
          }`}
          aria-hidden={!expanded}
        >
          <div className="grid auto-rows-[180px] grid-cols-2 gap-3 md:auto-rows-[220px] md:grid-cols-4 md:gap-4">
            {EXTRA_TILES.map((tile) => (
              <TileFigure key={tile.src} tile={tile} />
            ))}
          </div>
        </div>

        {/* Botão "Mostrar mais / menos" */}
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            aria-controls="bastidores"
            className="group inline-flex items-center gap-2 rounded-full border border-navy-900/15 bg-white/60 px-6 py-3 font-display text-sm font-semibold text-navy-900 transition hover:border-gold hover:bg-white hover:-translate-y-0.5"
          >
            {expanded ? "Mostrar menos" : `Mostrar mais (+${EXTRA_TILES.length})`}
            <ChevronDown
              className={`h-4 w-4 text-gold transition-transform duration-500 ${
                expanded ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>
      </div>
    </section>
  );
}

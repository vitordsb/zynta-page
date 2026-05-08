export default function About() {
  return (
    <section className="relative bg-navy-900 py-24 md:py-32">
      <div className="container-x">
        <div className="grid gap-12 md:grid-cols-[1fr_1.4fr] md:items-end">
          <div>
            <h2 className="h-display mt-4 text-4xl text-cream md:text-6xl">
              Não somos agência.
              <br />
              Somos um <span className="text-gold">ecossistema</span>.
            </h2>
          </div>
          <div className="space-y-5 text-cream/75 md:text-lg">
            <p>
              Há mais de 5 anos a Zynta conecta{" "}
              <strong className="text-cream">estratégia, conteúdo e autoridade</strong> para
              impulsionar negócios em ritmo de quem precisa escalar.
            </p>
            <p>
              Aqui dentro tem tráfego, branding, audiovisual, sites, design, conteúdo,
              assessoria de imprensa — tudo conectado, tudo conversando, com gente que se
              importa com o resultado da sua marca como se fosse a própria.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {["Conteúdo", "Autoridade", "Estratégia"].map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-gold/30 bg-gold/5 px-4 py-1.5 text-xs font-medium text-gold"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { TileGrid } from "@/components/ui/tile-grid";
import { ProseSection } from "@/components/ui/prose-section";
import { CtaBand } from "@/components/sections/cta-band";
import { experienciasContent } from "@/content/pages/experiencias";
import { coverOf, find } from "@/content/images";
import { whatsappReservaHref } from "@/content/site";

export const metadata: Metadata = {
  title: "Experiências",
  description:
    "Piscina aquecida, spa, trilhas, mirantes e cachoeiras: descubra tudo o que você pode viver no Hotel Serra do Gandarela e na região de Rio Acima.",
};

export default function ExperienciasPage() {
  const heroImage = find("experiencias", "cascata-capa") ?? coverOf("experiencias");

  return (
    <>
      <PageHero
        eyebrow={experienciasContent.hero.eyebrow}
        title={experienciasContent.hero.title}
        subtitle={experienciasContent.hero.subtitle}
        image={heroImage.src}
        imageAlt={heroImage.alt}
      />

      <section className="bg-stone-50 py-20 md:py-28">
        <Container className="max-w-3xl">
          <Reveal className="space-y-4">
            {experienciasContent.intro.paragraphs.map((p, i) => (
              <p key={i} className="pretty text-base leading-relaxed text-stone-600 md:text-lg">
                {p}
              </p>
            ))}
          </Reveal>
        </Container>
      </section>

      {experienciasContent.groups.map((group, gi) => (
        <section key={group.title} className={gi % 2 === 1 ? "bg-stone-100/60 py-16 md:py-20" : "bg-stone-50 py-16 md:py-20"}>
          <Container>
            <Reveal className="mb-8 max-w-xl">
              <h2 className="font-display text-2xl tracking-tight text-stone-900 md:text-3xl">{group.title}</h2>
              <p className="pretty mt-2 text-sm text-stone-600 md:text-base">{group.description}</p>
            </Reveal>
            <TileGrid
              tiles={group.items.map((item) => ({
                label: item.label,
                image: find("experiencias", item.fragment),
              }))}
            />
          </Container>
        </section>
      ))}

      {/* Turismo regional */}
      <section className="bg-brand-950 py-20 md:py-28">
        <Container>
          <SectionHeading
            eyebrow={experienciasContent.turismo.eyebrow}
            title={experienciasContent.turismo.title}
            tone="light"
            className="mb-14"
          />
        </Container>
      </section>

      {experienciasContent.turismo.destinations.map((dest, di) => (
        <ProseSection
          key={dest.title}
          title={dest.title}
          paragraphs={dest.paragraphs}
          image={dest.imageFragment ? find("turismo", dest.imageFragment) : undefined}
          imageSide={di % 2 === 0 ? "right" : "left"}
          tone="dark"
        />
      ))}

      <section className="bg-brand-950 py-16 md:py-20">
        <Container>
          <Reveal className="mb-10 max-w-xl">
            <h3 className="font-display text-2xl text-stone-50 md:text-3xl">Cachoeiras a poucos minutos</h3>
            <p className="pretty mt-2 text-sm text-stone-300 md:text-base">
              Distâncias e tempos aproximados a partir do hotel — consulte nossa equipe para indicação de guias e acesso.
            </p>
          </Reveal>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {experienciasContent.turismo.cachoeiras.map((c, i) => {
              const image = find("turismo", c.fragment);
              return (
                <Reveal as="li" key={c.name} delay={(i % 6) * 0.05} className="overflow-hidden rounded-2xl bg-white/[0.04]">
                  {image ? (
                    <div className="relative aspect-[4/3] w-full">
                      <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />
                    </div>
                  ) : null}
                  <div className="p-5">
                    <h4 className="font-display text-lg text-stone-50">{c.name}</h4>
                    <dl className="mt-3 grid grid-cols-2 gap-2 text-xs text-stone-300">
                      <div>
                        <dt className="text-stone-500">Distância</dt>
                        <dd>{c.distance}</dd>
                      </div>
                      <div>
                        <dt className="text-stone-500">Tempo</dt>
                        <dd>{c.time}</dd>
                      </div>
                      <div className="col-span-2">
                        <dt className="text-stone-500">Acesso</dt>
                        <dd>{c.access}</dd>
                      </div>
                    </dl>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </Container>
      </section>

      <section className="bg-stone-50 py-20 md:py-28">
        <Container>
          <ul className="grid gap-10 md:grid-cols-2">
            {experienciasContent.turismo.tips.map((tip, i) => (
              <Reveal as="li" key={tip.title} delay={i * 0.08}>
                <h3 className="font-display text-xl text-stone-900">{tip.title}</h3>
                <p className="pretty mt-3 text-sm leading-relaxed text-stone-600 md:text-base">{tip.body}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand
        title={experienciasContent.cta.title}
        cta={experienciasContent.cta.cta}
        href={whatsappReservaHref}
        external
        image={find("experiencias", "piscina-2")}
      />
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { CtaBand } from "@/components/sections/cta-band";
import { eventosContent } from "@/content/pages/eventos";
import { coverOf, find } from "@/content/images";
import { whatsappEventosHref } from "@/content/site";

export const metadata: Metadata = {
  title: "Eventos",
  description:
    "Casamentos, confraternizações e reuniões corporativas em meio à natureza da Serra do Gandarela. Espaços versáteis, gastronomia e equipe dedicada.",
};

export default function EventosPage() {
  const heroImage = coverOf("eventos");

  return (
    <>
      <PageHero
        eyebrow={eventosContent.hero.eyebrow}
        title={eventosContent.hero.title}
        subtitle={eventosContent.hero.subtitle}
        image={heroImage.src}
        imageAlt={heroImage.alt}
      />

      <section className="bg-stone-50 py-20 md:py-28">
        <Container className="max-w-3xl">
          <Reveal className="space-y-4">
            {eventosContent.intro.paragraphs.map((p, i) => (
              <p key={i} className="pretty text-base leading-relaxed text-stone-600 md:text-lg">
                {p}
              </p>
            ))}
          </Reveal>
        </Container>
      </section>

      <section className="bg-stone-100/60 py-20 md:py-28">
        <Container>
          <SectionHeading eyebrow="Espaços" title="Um espaço para cada tipo de evento" className="mb-14" />
          <ul className="grid gap-8 md:grid-cols-3">
            {eventosContent.spaces.map((space, i) => {
              const image = find("eventos", space.imageFragment) ?? coverOf("eventos");
              return (
                <Reveal as="li" key={space.name} delay={i * 0.08}>
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl shadow-soft">
                    <Image src={image.src} alt={image.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                  </div>
                  <h3 className="mt-4 font-display text-xl text-stone-900">{space.name}</h3>
                  <p className="pretty mt-1 text-sm leading-relaxed text-stone-600">{space.description}</p>
                </Reveal>
              );
            })}
          </ul>
        </Container>
      </section>

      <section className="bg-stone-50 py-20 md:py-28">
        <Container>
          <SectionHeading eyebrow="Por que celebrar aqui" title="Feito para tornar o seu evento inesquecível" className="mb-14" />
          <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {eventosContent.differentiators.map((item, i) => (
              <Reveal as="li" key={item.title} delay={i * 0.06}>
                <span className="font-display text-2xl text-brand-600">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 text-base font-semibold text-stone-900">{item.title}</h3>
                <p className="pretty mt-1 text-sm leading-relaxed text-stone-600">{item.description}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand
        title={eventosContent.cta.title}
        subtitle={eventosContent.cta.subtitle}
        cta={eventosContent.cta.cta}
        href={whatsappEventosHref}
        external
        image={find("eventos", "ao-ar-livre-1")}
      />
    </>
  );
}

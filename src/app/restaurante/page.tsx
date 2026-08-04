import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { CtaBand } from "@/components/sections/cta-band";
import { restauranteContent } from "@/content/pages/restaurante";
import { coverOf, filterBy, find, pick } from "@/content/images";
import { whatsappReservaHref } from "@/content/site";

export const metadata: Metadata = {
  title: "Restaurante Sabores da Serra",
  description:
    "Pratos à la carte, café da manhã farto e bar com drinks exclusivos no restaurante Sabores da Serra, dentro do Hotel Serra do Gandarela.",
};

export default function RestaurantePage() {
  const heroImage = coverOf("restaurante");

  return (
    <>
      <PageHero
        eyebrow={restauranteContent.hero.eyebrow}
        title={restauranteContent.hero.title}
        subtitle={restauranteContent.hero.subtitle}
        image={heroImage.src}
        imageAlt={heroImage.alt}
      />

      <section className="bg-stone-50 py-20 md:py-28">
        <Container className="max-w-3xl">
          <Reveal className="space-y-4">
            {restauranteContent.intro.paragraphs.map((p, i) => (
              <p key={i} className="pretty text-base leading-relaxed text-stone-600 md:text-lg">
                {p}
              </p>
            ))}
          </Reveal>
        </Container>
      </section>

      {restauranteContent.sections.map((section, si) => {
        const sectionImages = filterBy(section.imageCategory, section.imageFilter).slice(0, 4);
        const gallery = sectionImages.length > 0 ? sectionImages : pick(section.imageCategory, 4);

        return (
          <section key={section.title} className={si % 2 === 1 ? "bg-stone-100/60 py-20 md:py-28" : "bg-stone-50 py-20 md:py-28"}>
            <Container>
              <Reveal className="mb-10 max-w-xl">
                <h2 className="font-display text-3xl tracking-tight text-stone-900 md:text-4xl">{section.title}</h2>
                <p className="pretty mt-3 text-base text-stone-600 md:text-lg">{section.description}</p>
              </Reveal>
              <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {gallery.map((image, i) => (
                  <Reveal
                    as="li"
                    key={image.src}
                    delay={i * 0.06}
                    className="relative aspect-[4/5] overflow-hidden rounded-xl shadow-soft"
                  >
                    <Image src={image.src} alt={image.alt} fill sizes="(min-width: 768px) 22vw, 45vw" className="object-cover" />
                  </Reveal>
                ))}
              </ul>
            </Container>
          </section>
        );
      })}

      <CtaBand
        title={restauranteContent.cta.title}
        cta={restauranteContent.cta.cta}
        href={whatsappReservaHref}
        external
        image={find("restaurante", "restaurante-2-1")}
      />
    </>
  );
}

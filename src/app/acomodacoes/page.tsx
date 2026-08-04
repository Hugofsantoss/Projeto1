import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { CtaBand } from "@/components/sections/cta-band";
import { acomodacoesContent } from "@/content/pages/acomodacoes";
import { coverOf, find, pick } from "@/content/images";
import { whatsappReservaHref } from "@/content/site";

export const metadata: Metadata = {
  title: "Acomodações",
  description:
    "52 quartos privativos e bangalôs imersos na natureza da Serra do Gandarela — conforto, decoração elegante e vista para as montanhas.",
};

export default function AcomodacoesPage() {
  const heroImage = find("acomodacoes", "quartos-capa-1") ?? coverOf("acomodacoes");

  return (
    <>
      <PageHero
        eyebrow={acomodacoesContent.hero.eyebrow}
        title={acomodacoesContent.hero.title}
        subtitle={acomodacoesContent.hero.subtitle}
        image={heroImage.src}
        imageAlt={heroImage.alt}
      />

      <section className="bg-stone-50 py-20 md:py-28">
        <Container className="max-w-3xl">
          <Reveal>
            <h2 className="font-display balance text-3xl leading-tight tracking-tight text-stone-900 md:text-4xl">
              {acomodacoesContent.intro.title}
            </h2>
            <div className="mt-6 space-y-4">
              {acomodacoesContent.intro.paragraphs.map((p, i) => (
                <p key={i} className="pretty text-base leading-relaxed text-stone-600 md:text-lg">
                  {p}
                </p>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      {acomodacoesContent.categories.map((category, ci) => (
        <section key={category.name} className={ci % 2 === 1 ? "bg-stone-100/60 py-20 md:py-28" : "bg-stone-50 py-20 md:py-28"}>
          <Container>
            <SectionHeading title={category.name} subtitle={category.description} className="mb-12" />

            {category.variants.length > 0 ? (
              <ul className="grid gap-6 md:grid-cols-3">
                {category.variants.map((variant, i) => {
                  const image = find("acomodacoes", variant.imageFragment) ?? pick("acomodacoes")[0];
                  return (
                    <Reveal as="li" key={variant.name} delay={i * 0.08}>
                      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl shadow-soft">
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          sizes="(min-width: 768px) 33vw, 100vw"
                          className="object-cover"
                        />
                      </div>
                      <h3 className="mt-4 font-display text-xl text-stone-900">{variant.name}</h3>
                      <p className="pretty mt-1 text-sm text-stone-600">{variant.description}</p>
                    </Reveal>
                  );
                })}
              </ul>
            ) : (
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {pick("acomodacoes", 4).map((image, i) => (
                  <Reveal as="li" key={image.src} delay={i * 0.06} className="relative aspect-square overflow-hidden rounded-xl shadow-soft">
                    <Image src={image.src} alt={image.alt} fill sizes="25vw" className="object-cover" />
                  </Reveal>
                ))}
              </ul>
            )}
          </Container>
        </section>
      ))}

      <section className="bg-brand-950 py-16">
        <Container className="max-w-2xl text-center">
          <Reveal>
            <p className="pretty text-sm leading-relaxed text-stone-300 md:text-base">{acomodacoesContent.amenitiesNote}</p>
          </Reveal>
        </Container>
      </section>

      <CtaBand
        title={acomodacoesContent.cta.title}
        subtitle={acomodacoesContent.cta.subtitle}
        cta={acomodacoesContent.cta.cta}
        href={whatsappReservaHref}
        external
        image={find("acomodacoes", "rodeado-pela-natureza-2")}
      />
    </>
  );
}

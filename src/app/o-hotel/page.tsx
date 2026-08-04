import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { ProseSection } from "@/components/ui/prose-section";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { LinkCards, type LinkCardItem } from "@/components/ui/link-cards";
import { CtaBand } from "@/components/sections/cta-band";
import { oHotelContent } from "@/content/pages/o-hotel";
import { coverOf, find } from "@/content/images";
import { whatsappReservaHref } from "@/content/site";

export const metadata: Metadata = {
  title: "O Hotel",
  description:
    "Conheça a história, a missão e o compromisso com a natureza do Hotel Serra do Gandarela, em Rio Acima - MG.",
};

export default function OHotelPage() {
  const heroImage = coverOf("acomodacoes");
  const historiaImage = find("experiencias", "mirante-das-aguas-capa") ?? coverOf("experiencias");
  const naturezaImage = find("experiencias", "flora-capa") ?? coverOf("experiencias");

  const teaserItems: LinkCardItem[] = oHotelContent.teasers.map((t) => ({
    ...t,
    image:
      t.href === "/restaurante"
        ? coverOf("restaurante")
        : t.href === "/acomodacoes"
          ? find("acomodacoes", "bangalos-capa")
          : find("experiencias", "spa-capa"),
  }));

  return (
    <>
      <PageHero
        eyebrow={oHotelContent.hero.eyebrow}
        title={oHotelContent.hero.title}
        subtitle={oHotelContent.hero.subtitle}
        image={heroImage.src}
        imageAlt={heroImage.alt}
      />

      <ProseSection
        eyebrow={oHotelContent.historia.eyebrow}
        title={oHotelContent.historia.title}
        paragraphs={oHotelContent.historia.paragraphs}
        image={historiaImage}
      />

      <ProseSection
        eyebrow={oHotelContent.natureza.eyebrow}
        title={oHotelContent.natureza.title}
        paragraphs={oHotelContent.natureza.paragraphs}
        image={naturezaImage}
        imageSide="left"
        tone="dark"
      />

      <section className="bg-stone-50 py-24 md:py-32">
        <Container>
          <SectionHeading
            eyebrow="Explore mais"
            title="Cada canto do hotel tem uma experiência esperando por você"
            align="center"
            className="mx-auto mb-14"
          />
          <LinkCards items={teaserItems} />
        </Container>
      </section>

      <CtaBand
        title="Faça a sua reserva"
        subtitle="Estamos ansiosos para recebê-lo e criar lembranças inesquecíveis em sua viagem."
        cta="Fazer reserva"
        href={whatsappReservaHref}
        external
        image={find("experiencias", "trilha-topo-do-mundo-capa")}
      />
    </>
  );
}

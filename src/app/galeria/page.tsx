import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { GalleryTabs, type GalleryCategory } from "@/components/sections/gallery-tabs";
import { coverOf, images } from "@/content/images";

export const metadata: Metadata = {
  title: "Galeria",
  description:
    "Veja fotos reais das acomodações, do restaurante, dos espaços de eventos e das experiências do Hotel Serra do Gandarela.",
};

const categories: GalleryCategory[] = [
  { key: "acomodacoes", label: "Acomodações", items: images.acomodacoes },
  { key: "restaurante", label: "Restaurante", items: images.restaurante },
  { key: "experiencias", label: "Experiências", items: images.experiencias },
  { key: "eventos", label: "Eventos", items: images.eventos },
  { key: "turismo", label: "Região", items: images.turismo },
];

export default function GaleriaPage() {
  const heroImage = coverOf("experiencias");

  return (
    <>
      <PageHero
        eyebrow="Galeria"
        title="Cada canto contado em imagens"
        subtitle="Fotos reais do hotel — sem estoque, sem retoque de estúdio."
        image={heroImage.src}
        imageAlt={heroImage.alt}
        height="medium"
      />

      <section className="bg-stone-50 py-16 md:py-24">
        <Container>
          <GalleryTabs categories={categories} />
        </Container>
      </section>
    </>
  );
}

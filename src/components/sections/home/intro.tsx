import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { homeContent } from "@/content/pages/home";
import { images } from "@/content/images";

export function HomeIntro() {
  const { intro } = homeContent;
  const image = images.home[0];

  return (
    <section className="bg-stone-50 py-24 md:py-32">
      <Container className="grid items-center gap-14 md:grid-cols-2 md:gap-20">
        <Reveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-brand-600">{intro.eyebrow}</p>
          <h2 className="font-display balance text-3xl leading-tight tracking-tight text-stone-900 md:text-4xl lg:text-5xl">
            {intro.title}
          </h2>
          <p className="font-display mt-6 text-xl italic text-brand-700">{intro.lead}</p>
          <p className="pretty mt-5 max-w-lg text-base leading-relaxed text-stone-600 md:text-lg">{intro.body}</p>
        </Reveal>
        <Reveal delay={0.1} className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl shadow-elevated">
          <Image src={image.src} alt={image.alt} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
        </Reveal>
      </Container>
    </section>
  );
}

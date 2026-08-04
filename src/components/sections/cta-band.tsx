import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import type { HotelImage } from "@/content/images";

export function CtaBand({
  title,
  subtitle,
  cta,
  href,
  external,
  image,
}: {
  title: string;
  subtitle?: string;
  cta: string;
  href: string;
  external?: boolean;
  image?: HotelImage;
}) {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      {image ? (
        <Image src={image.src} alt={image.alt} fill sizes="100vw" className="object-cover" />
      ) : (
        <div className="absolute inset-0 bg-brand-900" />
      )}
      <div className="absolute inset-0 bg-brand-950/80" />
      <Container className="relative z-10 text-center">
        <Reveal className="mx-auto max-w-2xl">
          <h2 className="font-display balance text-3xl leading-tight tracking-tight text-stone-50 md:text-5xl">{title}</h2>
          {subtitle ? <p className="pretty mt-4 text-base text-stone-200 md:text-lg">{subtitle}</p> : null}
          <div className="mt-9 flex justify-center">
            <Button href={href} external={external} size="lg">
              {cta}
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

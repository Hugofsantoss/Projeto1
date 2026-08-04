import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import type { HotelImage } from "@/content/images";
import { cn } from "@/lib/utils";

export function ProseSection({
  eyebrow,
  title,
  paragraphs,
  image,
  imageSide = "right",
  tone = "light",
}: {
  eyebrow?: string;
  title: string;
  paragraphs: string[];
  image?: HotelImage;
  imageSide?: "left" | "right";
  tone?: "light" | "dark";
}) {
  return (
    <section className={cn("py-20 md:py-28", tone === "dark" ? "bg-brand-950" : "bg-stone-50")}>
      <Container
        className={cn(
          "grid items-center gap-14 md:gap-20",
          image && "md:grid-cols-2",
          image && imageSide === "left" && "md:[&>*:first-child]:order-2"
        )}
      >
        <Reveal>
          {eyebrow ? (
            <p className={cn("mb-3 text-xs font-semibold uppercase tracking-[0.14em]", tone === "dark" ? "text-brand-300" : "text-brand-600")}>
              {eyebrow}
            </p>
          ) : null}
          <h2 className={cn("font-display balance text-3xl leading-tight tracking-tight md:text-4xl", tone === "dark" ? "text-stone-50" : "text-stone-900")}>
            {title}
          </h2>
          <div className="mt-6 space-y-4">
            {paragraphs.map((p, i) => (
              <p key={i} className={cn("pretty text-base leading-relaxed md:text-lg", tone === "dark" ? "text-stone-300" : "text-stone-600")}>
                {p}
              </p>
            ))}
          </div>
        </Reveal>
        {image ? (
          <Reveal delay={0.1} className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl shadow-elevated">
            <Image src={image.src} alt={image.alt} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
          </Reveal>
        ) : null}
      </Container>
    </section>
  );
}

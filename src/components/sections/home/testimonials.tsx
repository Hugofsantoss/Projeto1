import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { homeContent } from "@/content/pages/home";

export function HomeTestimonials() {
  return (
    <section className="bg-brand-950 py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Depoimentos"
          title="Nossos hóspedes podem falar por nós"
          tone="light"
          align="center"
        />
      </Container>

      <div
        role="region"
        aria-label="Depoimentos de hóspedes — role para o lado para ver mais"
        tabIndex={0}
        className="mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-300 md:px-10 lg:px-16 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {homeContent.testimonials.map((t, i) => (
          <Reveal
            key={t.name}
            delay={i * 0.05}
            className="w-[85%] shrink-0 snap-start rounded-2xl border border-white/10 bg-white/[0.04] p-8 sm:w-[420px]"
          >
            <div className="mb-4 flex gap-1 text-amber-400" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, star) => (
                <svg key={star} width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 .8l2.12 4.6 4.98.55-3.7 3.44.98 4.93L8 11.9l-4.38 2.42.98-4.93L.9 5.95l4.98-.55L8 .8z" />
                </svg>
              ))}
            </div>
            <p className="pretty text-sm leading-relaxed text-stone-200 md:text-base">&ldquo;{t.quote}&rdquo;</p>
            <p className="mt-6 text-sm font-medium text-stone-50">{t.name}</p>
            <p className="text-xs text-stone-400">Avaliação verificada via Google</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

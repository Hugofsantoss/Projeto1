import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { homeContent } from "@/content/pages/home";

export function HomeDifferentiators() {
  return (
    <section className="border-y border-stone-200 bg-stone-100/60 py-16">
      <Container>
        <ul className="grid grid-cols-2 gap-10 md:grid-cols-4">
          {homeContent.differentiators.map((item, i) => (
            <Reveal as="li" key={item.label} delay={i * 0.06} className="text-center md:text-left">
              <p className="font-display text-4xl tracking-tight text-brand-700 md:text-5xl">{item.value}</p>
              <p className="mt-2 text-sm text-stone-600">{item.label}</p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}

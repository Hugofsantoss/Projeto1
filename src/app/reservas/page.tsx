import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { BookingWidget } from "@/components/sections/booking-widget";
import { reservasContent } from "@/content/pages/reservas";
import { site } from "@/content/site";
import { coverOf } from "@/content/images";

export const metadata: Metadata = {
  title: "Reservas",
  description:
    "Consulte disponibilidade e faça a sua reserva no Hotel Serra do Gandarela pelo WhatsApp ou pelo nosso sistema oficial de reservas.",
};

export default function ReservasPage() {
  const heroImage = coverOf("acomodacoes");

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20">
      <Image src={heroImage.src} alt={heroImage.alt} fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-stone-950/70" />

      <Container className="relative z-10 grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <Reveal>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-amber-300">
            {reservasContent.hero.eyebrow}
          </p>
          <h1 className="font-display balance text-4xl leading-[1.05] tracking-tight text-stone-50 md:text-5xl">
            {reservasContent.hero.title}
          </h1>
          <p className="pretty mt-5 max-w-md text-base leading-relaxed text-stone-200 md:text-lg">
            {reservasContent.hero.subtitle}
          </p>

          <ol className="mt-10 space-y-5">
            {reservasContent.steps.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span className="font-display flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-stone-50/30 text-sm text-stone-50">
                  {i + 1}
                </span>
                <div>
                  <p className="text-sm font-semibold text-stone-50">{step.title}</p>
                  <p className="pretty mt-0.5 text-sm text-stone-300">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-10 rounded-2xl border border-stone-50/15 bg-white/5 p-5">
            <p className="text-sm font-medium text-stone-50">{reservasContent.alternative.title}</p>
            <p className="pretty mt-1 text-sm text-stone-300">{reservasContent.alternative.description}</p>
            <a href={site.contact.phones.reservas.href} className="mt-3 inline-block text-sm font-semibold text-amber-300 hover:text-amber-200">
              {site.contact.phones.reservas.number}
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <BookingWidget />
        </Reveal>
      </Container>
    </section>
  );
}

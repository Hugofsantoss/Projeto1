import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { ContactForm } from "@/components/sections/contact-form";
import { contatoContent } from "@/content/pages/contato";
import { coverOf } from "@/content/images";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Fale com o Hotel Serra do Gandarela: telefones de reservas, recepção e eventos, e-mail, endereço em Rio Acima - MG e formulário de contato.",
};

export default function ContatoPage() {
  const heroImage = coverOf("turismo");
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(site.contact.address.mapsQuery)}&output=embed`;

  return (
    <>
      <PageHero
        eyebrow={contatoContent.hero.eyebrow}
        title={contatoContent.hero.title}
        subtitle={contatoContent.hero.subtitle}
        image={heroImage.src}
        imageAlt={heroImage.alt}
        height="medium"
      />

      <section className="bg-stone-50 py-16 md:py-20">
        <Container>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {contatoContent.channels.map((channel, i) => {
              const phone = site.contact.phones[channel.key];
              return (
                <Reveal
                  as="li"
                  key={channel.key}
                  delay={i * 0.06}
                  className="rounded-2xl border border-stone-200 bg-white p-6 shadow-soft"
                >
                  <h3 className="text-base font-semibold text-stone-900">{channel.title}</h3>
                  <p className="mt-1 text-sm text-stone-600">{channel.description}</p>
                  <a href={phone.href} className="mt-4 inline-block text-sm font-medium text-brand-700 hover:text-brand-600">
                    {phone.number}
                  </a>
                </Reveal>
              );
            })}
          </ul>
        </Container>
      </section>

      <section className="bg-stone-100/60 py-20 md:py-28">
        <Container className="grid gap-16 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-3xl tracking-tight text-stone-900 md:text-4xl">Envie uma mensagem</h2>
            <p className="pretty mt-3 max-w-md text-base text-stone-600">{contatoContent.formNote}</p>
            <div className="mt-8 max-w-md">
              <ContactForm />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="space-y-8">
            <div className="overflow-hidden rounded-2xl bg-stone-200 shadow-soft">
              <iframe
                title="Localização do Hotel Serra do Gandarela no mapa"
                src={mapSrc}
                className="h-72 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.contact.address.mapsQuery)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border-t border-stone-300/60 bg-white px-5 py-3 text-sm font-medium text-brand-700 hover:text-brand-600"
              >
                Abrir no Google Maps
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M4 12L12 4M12 4H6M12 4V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-600">Endereço</h3>
              <p className="pretty mt-2 text-base leading-relaxed text-stone-700">
                {site.contact.address.line1}
                <br />
                {site.contact.address.line2}
                <br />
                CEP {site.contact.address.zip} — {site.contact.address.country}
              </p>
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-600">Horário</h3>
              <p className="mt-2 text-base text-stone-700">{site.contact.hours}</p>
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-600">E-mail</h3>
              <a href={`mailto:${site.contact.email}`} className="mt-2 block text-base text-brand-700 hover:text-brand-600">
                {site.contact.email}
              </a>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}

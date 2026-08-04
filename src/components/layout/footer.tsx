import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { primaryNav, site } from "@/content/site";
import { logo } from "@/content/images";

const social = [
  { label: "Instagram", href: site.social.instagram },
  { label: "YouTube", href: site.social.youtube },
  { label: "TikTok", href: site.social.tiktok },
];

export function Footer() {
  return (
    <footer className="bg-brand-950 text-stone-200">
      <Container className="grid gap-12 py-20 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" className="mb-5 flex items-center gap-3">
            <Image src={logo.src} alt={site.name} width={40} height={26} className="h-7 w-auto brightness-0 invert" />
            <span className="font-display text-base text-stone-50">Serra do Gandarela</span>
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-stone-400">{site.description}</p>
          <ul className="mt-6 flex gap-5">
            {social.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-stone-400 transition-colors hover:text-stone-50"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">Navegação</h3>
          <ul className="space-y-3">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-stone-300 transition-colors hover:text-stone-50">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">Contato</h3>
          <ul className="space-y-3 text-sm text-stone-300">
            {Object.values(site.contact.phones).map((phone) => (
              <li key={phone.label}>
                <a href={phone.href} className="transition-colors hover:text-stone-50">
                  {phone.label}: {phone.number}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${site.contact.email}`} className="transition-colors hover:text-stone-50">
                {site.contact.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">Endereço</h3>
          <p className="text-sm leading-relaxed text-stone-300">
            {site.contact.address.line1}
            <br />
            {site.contact.address.line2}
            <br />
            CEP {site.contact.address.zip}
          </p>
          <p className="mt-4 text-sm text-stone-400">{site.contact.hours}</p>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-2 py-6 text-xs text-stone-500 md:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. Todos os direitos reservados.</p>
          <p>Rio Acima, Minas Gerais</p>
        </Container>
      </div>
    </footer>
  );
}

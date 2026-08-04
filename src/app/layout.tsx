import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { site } from "@/content/site";
import { hotelStructuredData } from "@/lib/structured-data";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["opsz", "SOFT", "WONK"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  keywords: [
    "Hotel Serra do Gandarela",
    "hotel Rio Acima",
    "hotel fazenda perto de Belo Horizonte",
    "day use Rio Acima",
    "hotel natureza Minas Gerais",
    "eventos e casamentos Rio Acima",
  ],
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    url: site.url,
    images: [{ url: "/images/home/foto.jpg", width: 1200, height: 800, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    images: ["/images/home/foto.jpg"],
  },
  alternates: { canonical: "/" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(hotelStructuredData()) }}
        />
        <a
          href="#conteudo-principal"
          className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-lg bg-brand-700 px-4 py-2 text-sm font-medium text-stone-50 transition-transform focus-visible:translate-y-0"
        >
          Pular para o conteúdo
        </a>
        <SmoothScrollProvider>
          <Navbar />
          <main id="conteudo-principal">{children}</main>
          <Footer />
          <WhatsAppButton />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}

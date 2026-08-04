import { site } from "@/content/site";

/** JSON-LD schema.org/Hotel — usado no <head> para SEO e rich results. */
export function hotelStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: site.name,
    description: site.description,
    url: site.url,
    image: `${site.url}/images/home/foto.jpg`,
    telephone: site.contact.phones.reservas.href.replace("tel:", ""),
    email: site.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.contact.address.line1}, ${site.contact.address.line2}`,
      addressLocality: "Rio Acima",
      addressRegion: "MG",
      postalCode: site.contact.address.zip,
      addressCountry: "BR",
    },
    sameAs: [site.social.instagram, site.social.youtube, site.social.tiktok],
  };
}

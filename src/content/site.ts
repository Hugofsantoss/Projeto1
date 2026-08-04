/**
 * Fonte única de conteúdo institucional do Hotel Serra do Gandarela.
 *
 * Todo o texto abaixo é derivado do conteúdo real publicado em
 * hotelserradogandarela.com.br (extraído em 2026), reorganizado para a nova
 * arquitetura de informação e, em alguns trechos, reescrito para corrigir
 * problemas do conteúdo original (ex.: "Capacidade para XX pessoas") — sem
 * alterar fatos, números ou promessas feitas pelo hotel.
 */

export const site = {
  name: "Hotel Serra do Gandarela",
  shortName: "Serra do Gandarela",
  tagline: "O melhor hotel de lazer de Rio Acima, bem pertinho de Belo Horizonte",
  description:
    "Refúgio de natureza e conforto na Serra do Gandarela, a poucos minutos de Belo Horizonte. Acomodações, piscina aquecida, spa, trilhas, gastronomia e espaços para eventos em meio à Mata Atlântica.",
  url: "https://hotelserradogandarela.com.br",
  locale: "pt_BR",
  contact: {
    phones: {
      reservas: { label: "Reservas", number: "31 9 9842-6850", href: "tel:+553199842685" },
      recepcao: { label: "Recepção", number: "31 9 9581-3270", href: "tel:+553199581327" },
      eventos: { label: "Eventos", number: "31 9 9722-5684", href: "tel:+553199722568" },
      orcamentos: { label: "Orçamentos", number: "31 9 9702-4293", href: "tel:+553199702429" },
    },
    email: "suporte@hotelserradogandarela.com.br",
    address: {
      line1: "Estrada Principal de Cocho D'Água, km 5",
      line2: "Cocho D'Água, Rio Acima - MG",
      zip: "34300-000",
      country: "Brasil",
      mapsQuery: "Hotel Serra do Gandarela, Rio Acima, MG",
    },
    hours: "Vendas: seg. a dom., das 8h às 17h30",
  },
  whatsapp: {
    // Número usado pelo próprio site oficial para o botão de reserva
    reservas: { number: "5531998426850", prefilled: "Olá, gostaria de fazer uma reserva." },
    // Número usado nos ícones de rede social/contato geral do site oficial
    geral: { number: "5531972322438", prefilled: "Olá! Encontrei o site do Hotel Serra do Gandarela." },
  },
  social: {
    instagram: "https://www.instagram.com/hotelgandarela/",
    youtube: "https://www.youtube.com/channel/UCb4IfHHJIJbYk58A9FhCe6w",
    tiktok: "https://www.tiktok.com/@hotelgandarela",
  },
  bookingEngineUrl: "https://book.omnibees.com/hotel/18562",
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export const primaryNav: NavItem[] = [
  { label: "O Hotel", href: "/o-hotel" },
  { label: "Acomodações", href: "/acomodacoes" },
  { label: "Restaurante", href: "/restaurante" },
  { label: "Experiências", href: "/experiencias" },
  { label: "Eventos", href: "/eventos" },
  { label: "Galeria", href: "/galeria" },
  { label: "Contato", href: "/contato" },
];

export const footerNav: NavItem[] = [
  ...primaryNav,
  { label: "Reservas", href: "/reservas" },
];

export function waLink(number: string, prefilled: string) {
  return `https://wa.me/${number}?text=${encodeURIComponent(prefilled)}`;
}

export const whatsappReservaHref = waLink(site.whatsapp.reservas.number, site.whatsapp.reservas.prefilled);
export const whatsappGeralHref = waLink(site.whatsapp.geral.number, site.whatsapp.geral.prefilled);
export const whatsappEventosHref = waLink(
  site.whatsapp.geral.number,
  "Olá! Gostaria de solicitar uma cotação para um evento no Hotel Serra do Gandarela."
);

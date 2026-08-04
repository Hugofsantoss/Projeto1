import { CtaBand } from "@/components/sections/cta-band";
import { homeContent } from "@/content/pages/home";
import { find } from "@/content/images";
import { whatsappReservaHref } from "@/content/site";

export function HomeFinalCta() {
  const image = find("experiencias", "mirante-2") ?? find("experiencias", "mirante-capa");

  return (
    <CtaBand
      title={homeContent.finalCta.title}
      subtitle={homeContent.finalCta.subtitle}
      cta={homeContent.finalCta.cta}
      href={whatsappReservaHref}
      external
      image={image}
    />
  );
}

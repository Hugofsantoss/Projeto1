import { Container } from "@/components/ui/container";
import { LinkCards, type LinkCardItem } from "@/components/ui/link-cards";
import { homeContent } from "@/content/pages/home";
import { find } from "@/content/images";

export function HomeFeatureLinks() {
  const items: LinkCardItem[] = homeContent.featureLinks.map((feature) => ({
    title: feature.title,
    description: feature.description,
    cta: feature.cta,
    href: feature.href,
    image: find(feature.imageCategory, feature.imageFragment),
  }));

  return (
    <section className="bg-stone-50 pb-24 md:pb-32">
      <Container>
        <LinkCards items={items} />
      </Container>
    </section>
  );
}

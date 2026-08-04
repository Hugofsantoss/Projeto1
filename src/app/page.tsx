import { HomeHero } from "@/components/sections/home/hero";
import { HomeIntro } from "@/components/sections/home/intro";
import { HomeDifferentiators } from "@/components/sections/home/differentiators";
import { HomeFeatureLinks } from "@/components/sections/home/feature-links";
import { HomeTestimonials } from "@/components/sections/home/testimonials";
import { HomeFinalCta } from "@/components/sections/home/final-cta";

export default function Home() {
  return (
    <>
      <HomeHero />
      <HomeIntro />
      <HomeDifferentiators />
      <HomeFeatureLinks />
      <HomeTestimonials />
      <HomeFinalCta />
    </>
  );
}

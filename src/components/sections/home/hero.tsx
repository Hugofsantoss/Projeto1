"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { homeContent } from "@/content/pages/home";
import { images } from "@/content/images";
import { whatsappReservaHref } from "@/content/site";

const slideImages = [images.home[1], images.home[2]]; // slide-1.jpg, slide-2.jpg
const SLIDE_DURATION = 7000;

export function HomeHero() {
  const [index, setIndex] = useState(0);
  const slides = homeContent.hero.slides;

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), SLIDE_DURATION);
    return () => clearInterval(id);
  }, [slides.length]);

  return (
    <section className="relative flex h-[100svh] min-h-[640px] items-center overflow-hidden bg-stone-950">
      <AnimatePresence mode="sync">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 1.2, ease: [0.16, 1, 0.3, 1] }, scale: { duration: SLIDE_DURATION / 1000, ease: "linear" } }}
          className="absolute inset-0"
        >
          <Image
            src={slideImages[index].src}
            alt={slideImages[index].alt}
            fill
            priority={index === 0}
            sizes="100vw"
            quality={90}
            className="object-cover [filter:contrast(1.05)_saturate(1.08)]"
          />
        </motion.div>
      </AnimatePresence>
      <div className="film-grain" aria-hidden="true" />
      <div className="hero-vignette" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/35 to-stone-950/40" />

      <Container className="relative z-10">
        <div className="max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">
                {slides[index].eyebrow}
              </p>
              <h1 className="font-display balance text-4xl leading-[1.05] tracking-tight text-stone-50 md:text-6xl lg:text-7xl">
                {slides[index].title}
              </h1>
              <p className="pretty mt-6 max-w-lg text-base leading-relaxed text-stone-200 md:text-lg">
                {slides[index].subtitle}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button href={whatsappReservaHref} external size="lg">
              {homeContent.hero.cta}
            </Button>
            <Button href="/galeria" variant="secondary" size="lg" className="border-stone-50/40 text-stone-50 hover:border-stone-50">
              Ver galeria
            </Button>
          </div>
          <p className="mt-5 text-sm text-stone-300">{homeContent.hero.note}</p>
        </div>
      </Container>

      <div className="absolute bottom-8 left-0 right-0 z-10 flex justify-center gap-2">
        {slides.map((slide, i) => (
          <button
            key={slide.title}
            onClick={() => setIndex(i)}
            aria-label={`Ir para o slide ${i + 1}`}
            aria-current={i === index}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === index ? "w-8 bg-stone-50" : "w-4 bg-stone-50/40 hover:bg-stone-50/70"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

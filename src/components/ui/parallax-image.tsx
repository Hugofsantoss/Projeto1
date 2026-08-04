"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Imagem de fundo com parallax sutil via GSAP + ScrollTrigger (10-16% de
 * deslocamento vertical, dentro da faixa recomendada em motion.md seção 6).
 * A camada de imagem é levemente maior que o container para nunca revelar
 * bordas vazias durante o scroll. Respeita `prefers-reduced-motion`.
 */
export function ParallaxImage({
  src,
  alt,
  priority,
  sizes = "100vw",
}: {
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        layerRef.current,
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden">
      <div ref={layerRef} className="absolute inset-x-0 -inset-y-[10%]">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          quality={90}
          className="object-cover [filter:contrast(1.05)_saturate(1.08)]"
        />
      </div>
      <div className="film-grain" aria-hidden="true" />
      <div className="hero-vignette" aria-hidden="true" />
    </div>
  );
}

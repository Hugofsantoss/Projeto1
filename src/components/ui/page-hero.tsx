"use client";

import { motion } from "framer-motion";
import { Container } from "./container";
import { ParallaxImage } from "./parallax-image";
import { fadeUp } from "@/lib/motion";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt,
  height = "large",
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  image: string;
  imageAlt: string;
  height?: "large" | "medium";
}) {
  return (
    <section
      className={`relative flex items-end overflow-hidden ${
        height === "large" ? "h-[86vh] min-h-[560px]" : "h-[58vh] min-h-[420px]"
      }`}
    >
      <ParallaxImage src={image} alt={imageAlt} priority sizes="100vw" />
      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-950/30 to-stone-950/10" />
      <Container className="relative z-10 pb-16 md:pb-20">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-amber-300"
        >
          {eyebrow}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="font-display balance max-w-3xl text-4xl leading-[1.05] tracking-tight text-stone-50 md:text-6xl"
        >
          {title}
        </motion.h1>
        {subtitle ? (
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={{ delay: 0.15 }}
            className="pretty mt-5 max-w-xl text-base leading-relaxed text-stone-200 md:text-lg"
          >
            {subtitle}
          </motion.p>
        ) : null}
      </Container>
    </section>
  );
}

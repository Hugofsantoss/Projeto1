"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { fadeUp, viewportOnce } from "@/lib/motion";

/**
 * Revela o conteúdo com fade + leve translate ao entrar na viewport.
 * Motion com propósito (hierarquia/atenção) — nunca decorativo. Roda uma
 * única vez por elemento para não cansar quem já viu a página.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li";
}) {
  const MotionTag = Tag === "li" ? motion.li : motion.div;
  return (
    <MotionTag
      className={cn(className)}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      transition={{ delay }}
    >
      {children}
    </MotionTag>
  );
}

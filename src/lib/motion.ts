import type { Variants } from "framer-motion";

/**
 * Variants de motion reutilizáveis — ver .claude/skills/premium-ui-architect/motion.md.
 * Toda animação aqui responde a "hierarquia/atenção" ou "continuidade de
 * contexto": elementos entram com fade + leve translate (nunca decorativo
 * sem função), com stagger em grupos para criar cadência.
 */

export const EASE_OUT = [0.16, 1, 0.3, 1] as const;
export const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_OUT },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.5, ease: EASE_OUT } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, ease: EASE_OUT },
  },
};

/** Container que orquestra a entrada em cascata dos filhos (máx. ~8 itens visíveis por vez). */
export function staggerContainer(stagger = 0.08, delayChildren = 0): Variants {
  return {
    hidden: {},
    show: {
      transition: {
        staggerChildren: stagger,
        delayChildren,
      },
    },
  };
}

export const viewportOnce = { once: true, margin: "-80px" } as const;

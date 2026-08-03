# Animations — Receitas de Implementação

Este arquivo cobre o **como** em código. Para o **porquê** (quando animar, duração, easing), ver
`motion.md` primeiro — nunca implemente uma animação sem antes decidir sua função. Todos os exemplos
assumem React + Tailwind. Ajuste imports/sintaxe conforme o framework do projeto.

## 1. Setup base

```bash
npm install framer-motion gsap lenis
```

```tsx
// lib/motion.ts — tokens de motion reutilizáveis (ler de design-tokens.json)
export const EASE_OUT = [0, 0, 0.2, 1] as const;
export const EASE_IN = [0.4, 0, 1, 1] as const;
export const SPRING_SOFT = { type: "spring", stiffness: 220, damping: 24 } as const;
export const SPRING_SNAPPY = { type: "spring", stiffness: 400, damping: 28 } as const;
```

## 2. Fade + reveal (Framer Motion)

```tsx
import { motion } from "framer-motion";

export function FadeUp({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay, ease: [0, 0, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}
```

`viewport={{ once: true }}` evita reanimar toda vez que o elemento reentra na tela (comportamento
que rapidamente parece "amador" em produção). `margin: "-80px"` dispara a animação um pouco antes do
elemento entrar totalmente na viewport, evitando sensação de atraso.

## 3. Stagger de lista/grid (Framer Motion)

```tsx
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0, 0, 0.2, 1] } },
};

export function StaggerGrid({ items }: { items: React.ReactNode[] }) {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="grid grid-cols-3 gap-6"
    >
      {items.map((child, i) => (
        <motion.div key={i} variants={item}>
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
}
```

## 4. Scale + blur reveal (hero cinematográfico)

```tsx
<motion.div
  initial={{ opacity: 0, scale: 0.96, filter: "blur(8px)" }}
  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
  transition={{ duration: 0.8, ease: [0.2, 0, 0, 1] }}
>
  <h1 className="text-7xl font-bold tracking-tight">Headline</h1>
</motion.div>
```

Combinar `scale` + `blur` produz uma sensação de "foco entrando" muito mais sofisticada que apenas
fade — é um padrão comum em heros estilo Apple/Linear.

## 5. ClipPath reveal (texto/imagem "cortando" para revelar)

```tsx
<motion.div
  initial={{ clipPath: "inset(0 100% 0 0)" }}
  whileInView={{ clipPath: "inset(0 0% 0 0)" }}
  viewport={{ once: true }}
  transition={{ duration: 0.7, ease: [0.2, 0, 0, 1] }}
  className="overflow-hidden"
>
  <img src="/product-shot.png" alt="" className="w-full" />
</motion.div>
```

## 6. Shared layout animation (transição entre lista e detalhe)

```tsx
// Lista
<motion.div layoutId={`card-${item.id}`} onClick={() => setSelected(item.id)}>
  <motion.h3 layoutId={`title-${item.id}`}>{item.title}</motion.h3>
</motion.div>

// Detalhe (renderizado condicionalmente, mesmo layoutId)
<AnimatePresence>
  {selected && (
    <motion.div layoutId={`card-${selected}`} className="fixed inset-0 z-50">
      <motion.h1 layoutId={`title-${selected}`}>{item.title}</motion.h1>
    </motion.div>
  )}
</AnimatePresence>
```

O `layoutId` compartilhado entre os dois estados faz o Framer Motion interpolar automaticamente
posição, tamanho e forma — é a técnica por trás de transições "mágicas" tipo Linear/Things 3.

## 7. Page transitions (Next.js App Router)

```tsx
// app/template.tsx
"use client";
import { motion } from "framer-motion";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0, 0, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}
```

Use `template.tsx` (não `layout.tsx`) no App Router — `template` remonta a cada navegação, o que é
necessário para a transição disparar; `layout` persiste entre rotas.

## 8. Loading skeleton shimmer

```tsx
// Tailwind: adicionar ao tailwind.config
// keyframes: { shimmer: { '100%': { transform: 'translateX(100%)' } } }
// animation: { shimmer: 'shimmer 1.6s infinite' }

export function Skeleton({ className }: { className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-md bg-neutral-100 dark:bg-neutral-800 ${className}`}>
      <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/40 dark:via-white/10 to-transparent" />
    </div>
  );
}
```

## 9. Smooth scroll global (Lenis)

```tsx
// components/SmoothScroll.tsx
"use client";
import { useEffect } from "react";
import Lenis from "lenis";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.1, easing: (t) => 1 - Math.pow(1 - t, 3) });
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);
  return <>{children}</>;
}
```

**Sempre** respeite `prefers-reduced-motion` — desative Lenis (fallback para scroll nativo) e reduza
durações de animação quando o usuário tiver essa preferência ativada (ver `accessibility.md`).

## 10. ScrollTrigger (GSAP) — reveal + pin de seção

```tsx
"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function PinnedFeatureSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".feature-step").forEach((step, i) => {
        gsap.fromTo(
          step,
          { opacity: 0.2 },
          {
            opacity: 1,
            scrollTrigger: {
              trigger: step,
              start: "top center",
              end: "bottom center",
              scrub: true,
            },
          }
        );
      });
    }, sectionRef);
    return () => ctx.revert(); // limpeza obrigatória — evita leaks entre navegações
  }, []);

  return (
    <div ref={sectionRef} className="relative">
      {/* steps com className="feature-step" */}
    </div>
  );
}
```

Sempre use `gsap.context()` + `ctx.revert()` em componentes React — sem isso, animações e
ScrollTriggers de componentes desmontados continuam registrados e causam bugs difíceis de rastrear em
apps com navegação client-side (Next.js).

## 11. Parallax sutil (GSAP)

```tsx
useEffect(() => {
  const ctx = gsap.context(() => {
    gsap.to(".parallax-bg", {
      yPercent: 15, // sutil — 10-30% é o range recomendado, ver motion.md
      ease: "none",
      scrollTrigger: { trigger: ".parallax-section", scrub: true },
    });
  });
  return () => ctx.revert();
}, []);
```

## 12. Mouse-follow (cursor customizado, apenas desktop)

```tsx
"use client";
import { useEffect, useRef } from "react";
import { useMotionValue, useSpring, motion } from "framer-motion";

export function CustomCursor() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 30 });
  const springY = useSpring(y, { stiffness: 300, damping: 30 });

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return; // sem cursor customizado em touch
    const move = (e: MouseEvent) => { x.set(e.clientX); y.set(e.clientY); };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  return (
    <motion.div
      style={{ x: springX, y: springY }}
      className="pointer-events-none fixed left-0 top-0 z-[9999] h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500 mix-blend-difference hidden md:block"
    />
  );
}
```

## 13. Respeitar `prefers-reduced-motion` globalmente

```tsx
// hooks/useReducedMotion.ts
import { useEffect, useState } from "react";

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = () => setReduced(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return reduced;
}
```

Use esse hook para reduzir/desabilitar `scale`, `parallax`, `stagger` amplo e Lenis quando `reduced`
for `true` — mantenha apenas fades curtos e essenciais.

## 14. Regras obrigatórias

1. Sempre limpar contexto GSAP (`ctx.revert()`) e listeners no `useEffect` de retorno — evita leaks.
2. Sempre usar `viewport={{ once: true }}` em reveals de scroll de produto (não landing "mágica"
   intencional) para não reanimar repetidamente.
3. Sempre checar `prefers-reduced-motion` antes de aplicar parallax, scale ou motion contínuo amplo.
4. Sempre desabilitar cursor customizado e mouse-follow em dispositivos com `pointer: coarse`.
5. Nunca aplicar `scrub` do ScrollTrigger sem testar performance em dispositivo de gama média (scrub
   mal otimizado é a causa nº1 de jank em landing pages "cinematográficas").
6. Sempre preferir CSS transform/opacity para animação (não `width`/`height`/`top`/`left` diretos) —
   apenas essas propriedades são compositadas pela GPU sem forçar reflow.
7. Sempre usar os tokens de duração/easing de `motion.md` e `design-tokens.json`, nunca valores
   inventados por componente.

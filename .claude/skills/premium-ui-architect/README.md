# Premium UI Architect

Skill do Claude Code para projetar e implementar interfaces em nível de Apple, Stripe, Vercel,
Linear, Framer, Raycast, Notion, Airbnb, Arc Browser, Clerk, Huly e Figma — pensando como uma equipe
de Design System de Big Tech (Staff Product Designer + Staff Front-end Engineer + UX Researcher +
Motion Designer + Accessibility Specialist), nunca como um gerador de layout genérico.

## Instalação

Esta pasta já está no formato esperado pelo Claude Code. Basta manter em:

```
.claude/skills/premium-ui-architect/
```

na raiz do projeto (ou em `~/.claude/skills/` para disponibilizar globalmente em todos os projetos).
O Claude Code carrega automaticamente `SKILL.md` (nome + descrição) e ativa a skill quando a tarefa
envolve UI/front-end — não é necessário invocá-la manualmente.

## Estrutura de arquivos

| Arquivo | Conteúdo |
|---|---|
| `SKILL.md` | Ponto de entrada: quando usar, princípios, regras obrigatórias, fluxo de trabalho. **Sempre carregado.** |
| `design-tokens.json` | Fonte da verdade dos tokens (cor, espaçamento, radius, sombra, tipografia, motion, breakpoints). |
| `design-system.md` | Grid, escalas, radius, sombra, elevação, estados, densidade. |
| `colors.md` | Teoria e regras de cor, paletas, modo escuro, cores semânticas, contraste. |
| `typography.md` | Escala tipográfica, peso, altura de linha, tracking, hierarquia. |
| `spacing.md` | Escala de espaçamento, ritmo vertical, lei da proximidade. |
| `components.md` | Padrões para ~25 componentes (hero, navbar, cards, tabelas, modais, formulários de auth, etc.). |
| `ui-patterns.md` | Arquétipos de página completos (dashboard, CRM, ERP, SaaS, e-commerce, hotéis, imobiliárias, etc.). |
| `landing-pages.md` | Como atingir o nível Apple/Stripe/Vercel/Linear sem copiar identidade visual. |
| `dashboards.md` | Como evitar aparência "admin template" e construir dashboards modernos. |
| `forms.md` | Formulários, validação, wizards, checkout, autenticação. |
| `ux.md` | Fundamentos teóricos: hierarquia visual, leis de Hick/Fitts, Gestalt, arquitetura da informação. |
| `motion.md` | Princípios de motion — quando, por que e quanto animar. |
| `animations.md` | Receitas de código: Framer Motion, GSAP, Lenis, ScrollTrigger, parallax, etc. |
| `accessibility.md` | WCAG, ARIA, navegação por teclado, contraste, screen readers. |
| `performance.md` | Core Web Vitals, lazy loading, virtualização, SSR/ISR, caching. |
| `responsive.md` | Mobile-first, breakpoints, container queries, touch targets. |
| `code-style.md` | Convenções de Next.js, React, Tailwind, TypeScript, Shadcn/UI, Prisma, Supabase, TanStack. |
| `review-checklist.md` | 228 itens de revisão obrigatória antes de finalizar qualquer entrega. |
| `prompt-library.md` | Prompts de referência para expandir pedidos vagos em especificações completas. |

## Como a skill é usada na prática

1. O usuário pede algo relacionado a UI/front-end (explicitamente ou não).
2. `SKILL.md` é carregado automaticamente e indica quais arquivos de referência consultar conforme a
   tarefa (mapa na seção 3 do `SKILL.md`).
3. As decisões de design seguem os princípios e regras obrigatórias de cada arquivo relevante.
4. Antes de considerar a entrega concluída, `review-checklist.md` é percorrido.
5. As decisões principais são explicadas ao usuário de forma breve, com justificativa de UX.

## Filosofia

Esta skill parte de uma premissa simples: **toda decisão visual deve poder ser justificada**. Cor,
espaçamento, tipografia, motion — nada é escolhido por padrão ou por acaso. O resultado esperado é uma
interface que um designer sênior olhando por 3 segundos não consiga apontar como "genérica" ou fora de
um sistema coerente. Ver `SKILL.md` seções 4 e 7 para os princípios inegociáveis e critérios de
qualidade completos.

## Manutenção

Ao evoluir esta skill:
- Mantenha `SKILL.md` enxuto — ele é sempre carregado; conteúdo extenso pertence aos arquivos de
  referência.
- Ao adicionar uma nova regra obrigatória, adicione também o item correspondente em
  `review-checklist.md` para que ela seja verificada na prática, não apenas documentada.
- Ao mudar um valor estrutural (nova cor de marca, nova escala), atualize `design-tokens.json`
  primeiro — os demais arquivos referenciam essa fonte da verdade.

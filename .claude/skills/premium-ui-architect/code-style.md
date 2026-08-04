# Code Style — Convenções de Implementação

Qualidade visual sem qualidade de código não é premium — é fachada. Este arquivo define as
convenções de arquitetura e estilo para o stack padrão desta skill: Next.js, React, Tailwind CSS,
TypeScript, Shadcn/UI, Framer Motion, GSAP, Prisma, Supabase, TanStack.

## 1. TypeScript

- `strict: true` sempre ativo. Nunca usar `any` como solução de conveniência — se o tipo é
  genuinamente desconhecido, usar `unknown` e refinar com type guards.
- Preferir `type` para props de componente e uniões; `interface` para contratos extensíveis
  (ex: objetos de domínio que podem ser estendidos por outras partes do código).
- Tipar retorno de funções públicas/exportadas explicitamente quando a inferência não for óbvia — não
  é necessário em toda função pequena/local.
- Nunca usar `// @ts-ignore` sem um comentário explicando por que o erro é inevitável ali — preferir
  `// @ts-expect-error` (falha se o erro for corrigido depois, evitando supressões esquecidas).

## 2. React

- Componentes de servidor (Server Components) por padrão no App Router; `"use client"` apenas onde
  há interatividade, estado, efeitos ou APIs de browser — não marque árvores inteiras como client
  desnecessariamente (perde os benefícios de streaming/performance do RSC).
- Um componente, uma responsabilidade. Se um componente passa de ~150-200 linhas ou mistura lógica de
  dados com apresentação de forma confusa, extrair.
- Hooks customizados para lógica reutilizável/com estado (`useDebounce`, `usePagination`), nunca
  duplicar a mesma lógica de `useEffect` em múltiplos componentes.
- Props: nomear por intenção (`isLoading`, `onSubmit`), não por implementação. Evitar prop drilling
  profundo (3+ níveis) — usar composição (`children`) ou contexto quando fizer sentido.
- Chaves (`key`) de listas sempre estáveis e únicas (id do dado), nunca índice do array quando a
  lista pode reordenar/filtrar.

## 3. Tailwind CSS

- Sempre configurar `tailwind.config.ts` com os tokens do projeto (cores, spacing, radius, shadow,
  fontSize) espelhando `design-tokens.json` — nunca usar valores arbitrários (`w-[137px]`,
  `text-[#3a3a3a]`) exceto em casos genuinamente únicos que não repetem.
- Ordem de classes consistente (usar plugin de auto-ordenação como `prettier-plugin-tailwindcss`) —
  não depender de convenção manual.
- Extrair padrões repetidos de classes em componentes React, não em `@apply` extensivo no CSS — em
  React, a composição de componentes já resolve reuso sem sair do modelo utility-first.
- Usar `cn()`/`clsx` + `tailwind-merge` para composição condicional de classes, evitando conflitos de
  classes duplicadas (ex: dois `p-4` diferentes de fontes diferentes).

```tsx
// lib/cn.ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

## 4. Shadcn/UI

- Shadcn/UI fornece estrutura, acessibilidade (via Radix) e comportamento corretos — **não** a
  aparência final. Sempre customizar tokens (cor, radius, sombra, tipografia) no tema para refletir o
  design system do projeto; entregar componentes Shadcn "de fábrica" sem tematização viola os
  princípios desta skill (ver `SKILL.md` seção 5, "proibido sempre").
- Copiar o componente para o código do projeto (padrão do Shadcn) permite modificação livre — use
  essa liberdade para ajustar spacing, motion e variantes ao padrão do produto.

## 5. Framer Motion e GSAP

- Ver `animations.md` para receitas completas. Regra de arquitetura: centralizar tokens de motion
  (`EASE_OUT`, `SPRING_SOFT`, durações) em um único módulo compartilhado, nunca valores mágicos
  espalhados por componente.
- GSAP: sempre limpar contexto (`gsap.context()` + `ctx.revert()`) em `useEffect` — obrigatório em
  apps com navegação client-side para evitar leaks entre rotas.

## 6. Prisma

- Schema como fonte da verdade do domínio; nomear modelos e campos em `camelCase` no schema (Prisma
  converte para a convenção do banco via `@map` quando necessário).
- Nunca fazer query N+1 em listas — usar `include`/`select` para carregar relações necessárias em uma
  única query.
- Migrations sempre geradas via `prisma migrate dev` em desenvolvimento, nunca editar o banco
  manualmente fora do fluxo de migration em projetos com múltiplos ambientes.
- Validar dados de entrada (ex: com Zod) antes de passar para o Prisma — o schema do Prisma garante
  integridade do banco, não validação de regra de negócio/UX (mensagens de erro amigáveis vêm da
  camada de validação, não do erro cru do banco).

## 7. Supabase

- Row Level Security (RLS) sempre ativado em tabelas com dados de usuário — nunca depender apenas de
  lógica de aplicação para controle de acesso a dados sensíveis.
- Cliente de browser (`anon key`) apenas para operações permitidas por RLS; operações privilegiadas
  (admin, bypass de RLS) sempre em rota de servidor com `service_role key`, nunca exposta ao cliente.
- Realtime (subscriptions) usado com escopo restrito (filtros de linha/coluna específicos) para evitar
  tráfego desnecessário de dados não relevantes à tela atual.

## 8. TanStack (Query/Table/Virtual)

- **Query:** `queryKey` estruturado e granular (`["projects", { filters }]`) para invalidação
  precisa; sempre definir `staleTime` consciente em vez de aceitar o padrão cego (ver
  `performance.md` seção 8).
- **Table:** usar para tabelas com ordenação/filtro/paginação client-side complexos — não reimplementar
  essa lógica manualmente quando a biblioteca já resolve de forma acessível e testada.
- **Virtual:** obrigatório em listas/tabelas grandes (ver `performance.md` seção 6).

## 9. Organização de arquivos (Next.js App Router)

```
app/
  (marketing)/          # grupo de rotas públicas
    page.tsx
    layout.tsx
  (app)/                # grupo de rotas autenticadas
    dashboard/
      page.tsx
      loading.tsx        # skeleton via Suspense automático
      _components/       # componentes privados desta rota
components/
  ui/                    # componentes Shadcn/UI customizados
  shared/                # componentes reutilizáveis entre features
lib/
  utils/
  hooks/
  motion.ts
server/                  # actions, queries, camada de acesso a dados
```

- Componentes usados por uma única rota ficam próximos a ela (`_components/`); componentes
  genuinamente reutilizáveis entre features vão para `components/shared`.
- Server Actions organizadas por domínio (`server/projects/actions.ts`), não um arquivo único gigante
  de actions.

## 10. Nomenclatura

- Componentes: `PascalCase` (`PricingCard`, não `pricingcard` ou `Card2`).
- Hooks: `camelCase` prefixado com `use` (`useProjectFilters`).
- Arquivos de componente: mesmo nome do componente exportado (`PricingCard.tsx`).
- Constantes de configuração/tokens: `SCREAMING_SNAKE_CASE` apenas para valores verdadeiramente
  constantes e globais; preferir objetos tipados para tokens estruturados.
- Nomear por semântica de domínio, nunca por aparência genérica (`ErrorBanner`, não `RedBox`).

## 11. Qualidade geral

- Zero `console.log` ou código comentado morto em componentes finais.
- Zero valores mágicos repetidos — extrair para constante/token nomeado.
- Zero `any` sem justificativa.
- Componentes de UI puros (apresentação) separados de lógica de dados/negócio quando o componente
  cresce além de trivial — facilita reuso e teste.
- Lint e format automatizados (ESLint + Prettier, ou Biome) rodando sem erros antes de considerar
  qualquer entrega finalizada.

## 12. Regras obrigatórias

1. Sempre usar Server Components por padrão; `"use client"` apenas onde estritamente necessário.
2. Sempre configurar `tailwind.config.ts` com os tokens do design system do projeto.
3. Nunca entregar componente Shadcn/UI sem tematização visual ao design system do projeto.
4. Sempre limpar efeitos colaterais (GSAP context, listeners, subscriptions) no cleanup do `useEffect`.
5. Sempre ativar RLS no Supabase para tabelas com dados de usuário.
6. Sempre validar dados de entrada antes de persistir, independente da validação do schema do banco.
7. Sempre virtualizar listas grandes com TanStack Virtual (ver `performance.md`).
8. Nunca deixar `console.log`, código morto comentado ou `any` injustificado em código final.
9. Sempre nomear componentes e variáveis por semântica de domínio, nunca por aparência/posição.
10. Sempre rodar lint/format sem erros antes de considerar a entrega concluída.

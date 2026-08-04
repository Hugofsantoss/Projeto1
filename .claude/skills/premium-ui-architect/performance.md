# Performance

Uma interface linda que demora para carregar ou trava ao interagir não é premium — performance é
parte visível do design, sentida pelo usuário tão diretamente quanto a estética.

## 1. Core Web Vitals — metas

| Métrica | O que mede | Meta |
|---|---|---|
| **LCP** (Largest Contentful Paint) | tempo até o maior elemento visível renderizar | < 2.5s |
| **INP** (Interaction to Next Paint) | responsividade a interações | < 200ms |
| **CLS** (Cumulative Layout Shift) | estabilidade visual (elementos "pulando") | < 0.1 |
| **TTFB** (Time to First Byte) | latência do servidor | < 600ms (ideal < 200ms com edge/cache) |
| **FCP** (First Contentful Paint) | primeiro pixel de conteúdo | < 1.8s |

## 2. Evitar Layout Shift (CLS)

- Sempre reservar espaço para imagens/vídeos com `width`/`height` (ou `aspect-ratio`) definidos antes
  de carregar — nunca deixar o layout "pular" quando a mídia termina de carregar.
- Fontes web: usar `font-display: swap` combinado com fontes de fallback com métricas similares
  (Next.js `next/font` já resolve isso automaticamente ajustando o fallback).
- Reservar espaço para conteúdo assíncrono (banners, anúncios, embeds) com um placeholder do tamanho
  final esperado, nunca inserir sem espaço reservado.
- Skeletons devem ter exatamente as dimensões do conteúdo real que vão substituir (ver
  `components.md` seção 21).

## 3. Lazy loading e code splitting

- Componentes pesados fora da viewport inicial (modais, gráficos complexos, editores ricos, seções
  abaixo da dobra) devem ser carregados via `next/dynamic`/`React.lazy`, nunca no bundle inicial.
- Imagens abaixo da dobra usam `loading="lazy"` nativo (ou o padrão do componente `<Image>` do
  framework, que já lida com isso); imagens acima da dobra (hero) usam `priority`/`loading="eager"`.
- Rotas: aproveitar code splitting automático por rota do Next.js — nunca importar bibliotecas
  pesadas (editores, gráficos, mapas) globalmente em um layout compartilhado se só uma rota as usa.

```tsx
import dynamic from "next/dynamic";

const HeavyChart = dynamic(() => import("@/components/HeavyChart"), {
  loading: () => <ChartSkeleton />,
  ssr: false, // se a lib depende de APIs do browser (canvas, window)
});
```

## 4. Otimização de imagens

- Sempre usar o componente de imagem otimizada do framework (`next/image`) em vez de `<img>` cru —
  ele resolve automaticamente: formato moderno (AVIF/WebP com fallback), tamanhos responsivos
  (`srcset`), lazy loading e prevenção de CLS.
- Servir a imagem no tamanho real de exibição (nunca uma imagem de 4000px de largura para um card de
  300px) — configurar `sizes` corretamente para geração de `srcset` eficiente.
- Comprimir todas as imagens de origem antes de subir ao projeto; para fotografia, AVIF/WebP com
  qualidade 70-85% raramente é distinguível do original a olho nu.

## 5. Memoization e re-renders

- `React.memo` em componentes que recebem as mesmas props com frequência e têm renderização custosa
  (listas grandes, gráficos, tabelas) — mas não aplique preventivamente em tudo; memoization tem
  custo próprio e componentes simples raramente se beneficiam.
- `useMemo`/`useCallback` para cálculos custosos ou referências passadas a componentes memoizados
  filhos — não para todo cálculo trivial (overhead desnecessário).
- Evite criar objetos/arrays/funções inline em props de componentes memoizados (`<Child config={{...}} />`
  gera uma nova referência a cada render, invalidando o `memo`).
- Prefira dividir estado: um componente que só usa parte de um estado global grande deve selecionar
  apenas essa fatia (seletores) em vez de re-renderizar a cada mudança de qualquer campo do estado.

## 6. Virtualização

- Listas e tabelas com centenas/milhares de itens **sempre** usam virtualização (`@tanstack/react-virtual`,
  `react-window`) — renderizar todos os itens no DOM simultaneamente é a causa mais comum de UI
  travada em telas de dados densos.
- Regra prática: acima de ~100-150 itens visíveis potencialmente simultâneos, considere virtualização;
  acima de ~500, é obrigatório.
- Combine virtualização com paginação/infinite scroll no fetch de dados quando o dataset total for
  muito grande para carregar de uma vez (não é só sobre render, é sobre payload de rede também).

## 7. SSR, ISR e Streaming (Next.js App Router)

- **SSR (Server-Side Rendering):** para conteúdo que precisa estar sempre atualizado no primeiro load
  e é sensível a SEO (páginas de produto, artigos).
- **ISR (Incremental Static Regeneration):** para conteúdo que muda com pouca frequência (catálogos,
  páginas institucionais) — combina a velocidade do estático com atualização periódica via
  `revalidate`, sem precisar rebuild manual do site inteiro.
- **Streaming (`loading.tsx`, `<Suspense>`):** para páginas com partes rápidas (shell/navegação) e
  partes lentas (dados de API externa) — renderize o shell imediatamente e faça stream do conteúdo
  lento, mostrando skeleton no meio tempo, em vez de bloquear a página inteira esperando tudo.

```tsx
// app/dashboard/page.tsx
export default function DashboardPage() {
  return (
    <>
      <DashboardHeader /> {/* renderiza imediatamente */}
      <Suspense fallback={<WidgetsSkeleton />}>
        <SlowWidgets /> {/* streamed quando pronto */}
      </Suspense>
    </>
  );
}
```

## 8. Caching

- Cache de dados no servidor (`fetch` com `next: { revalidate }`, ou camada de cache como Redis) para
  endpoints custosos/repetidos.
- Cache de assets estáticos com headers de cache longo (`Cache-Control: immutable`) — hashing de nome
  de arquivo no build já garante invalidação correta quando o conteúdo muda.
- Client-side: usar TanStack Query (React Query) para cache de dados de API no cliente, evitando
  refetch desnecessário ao navegar entre telas que compartilham os mesmos dados.

```tsx
const { data } = useQuery({
  queryKey: ["projects", filters],
  queryFn: () => fetchProjects(filters),
  staleTime: 60_000, // dados considerados "frescos" por 1 min — evita refetch em toda navegação
});
```

## 9. Bundle size

- Auditar dependências pesadas antes de adicionar (`import` de uma biblioteca inteira para usar uma
  função — prefira imports nomeados que permitem tree-shaking, ou uma alternativa mais leve).
- Ícones: importar individualmente (`import { Check } from "lucide-react"`), nunca o pacote inteiro
  como namespace.
- Analisar o bundle periodicamente (`@next/bundle-analyzer`) em projetos de produção para identificar
  dependências inesperadamente grandes.

## 10. SEO (quando aplicável — marketing, e-commerce, conteúdo)

- Metadata correta por página (`title`, `description`, Open Graph, Twitter Card) — usar a API de
  Metadata do Next.js (`generateMetadata`) para conteúdo dinâmico.
- HTML semântico (ver `accessibility.md` seção 7) beneficia SEO tanto quanto acessibilidade.
- Um único `<h1>` por página, hierarquia de headings correta.
- URLs limpas e descritivas; sitemap.xml e robots.txt configurados em produção.
- Core Web Vitals são fator de ranqueamento — performance e SEO não são preocupações separadas.

## 11. Regras obrigatórias

1. Sempre reservar dimensões para mídia e conteúdo assíncrono para evitar CLS.
2. Sempre usar o componente de imagem otimizado do framework, nunca `<img>` cru para conteúdo real.
3. Sempre aplicar lazy loading/code splitting em componentes pesados fora da viewport inicial.
4. Sempre virtualizar listas/tabelas acima de algumas centenas de itens potenciais.
5. Sempre usar Suspense/streaming para separar shell rápido de dados lentos em páginas compostas.
6. Nunca importar bibliotecas/pacotes inteiros quando um import nomeado tree-shakeable resolve.
7. Sempre definir `staleTime`/estratégia de cache ao buscar dados que não mudam a cada render.
8. Sempre medir Core Web Vitals reais (Lighthouse/CrUX) antes de considerar uma entrega de produção
   finalizada — não assumir performance apenas pela aparência do código.
9. Nunca aplicar `React.memo`/`useMemo` indiscriminadamente sem medir se há ganho real.
10. Sempre configurar metadata e HTML semântico correto em páginas voltadas a SEO.

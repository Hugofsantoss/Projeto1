# Responsividade

## 1. Filosofia

Responsivo não significa "funciona sem quebrar em mobile" — significa que a experiência é **desenhada
para cada contexto**, não apenas encolhida. Um dashboard denso em desktop pode precisar reorganizar a
prioridade de informação inteira em mobile, não só empilhar colunas.

## 2. Mobile-first

- Escreva os estilos base para mobile e adicione complexidade progressivamente com `min-width` media
  queries (`sm:`, `md:`, `lg:` no Tailwind) — nunca o inverso (estilos base para desktop e "consertos"
  para mobile com `max-width`), que tende a gerar CSS mais pesado e inconsistente.
- Pense primeiro no que é essencial: em uma tela pequena, o que **precisa** estar visível sem scroll
  nem interação extra? Isso frequentemente revela a verdadeira prioridade de informação, que também
  melhora o design desktop.

## 3. Breakpoints

Ver valores em `design-tokens.json → breakpoints`. Uso recomendado:

| Breakpoint | Largura | Contexto típico |
|---|---|---|
| `xs` (base) | 375px+ | celulares |
| `sm` | 640px+ | celulares grandes / mini-tablets em paisagem |
| `md` | 768px+ | tablets |
| `lg` | 1024px+ | laptops pequenos, início do layout "desktop completo" |
| `xl` | 1280px+ | desktops — largura de container máxima típica |
| `2xl` | 1536px+ | monitores grandes — geralmente só aumenta padding/gutter, não densidade de conteúdo |

- Não desenhe apenas para "mobile" e "desktop" — sempre valide o intervalo intermediário (tablet,
  768-1024px), onde layouts de duas colunas frequentemente quebram de forma não óbvia (sidebar +
  conteúdo espremidos, cards com proporção estranha).
- Acima de `2xl`, normalmente não se adiciona mais conteúdo/colunas — apenas se aumenta o espaço em
  branco ao redor de um container de largura máxima (`max-width` do conteúdo, ver `design-system.md`).

## 4. Padrões de reorganização por tamanho de tela

- **Navegação:** navbar horizontal completa (desktop) → menu hambúrguer full-screen ou drawer
  (mobile). Sidebar fixa (desktop) → drawer temporário acionado por botão, ou bottom navigation bar
  (mobile, para até 4-5 destinos principais).
- **Grids:** `grid-cols-4` (desktop) → `grid-cols-2` (tablet) → `grid-cols-1` (mobile) — nunca force
  uma grade de 3+ colunas em telas abaixo de 480px de largura.
- **Tabelas densas:** em mobile, converter linhas em "cards" empilhados (cada linha vira um mini-card
  com label + valor) em vez de forçar scroll horizontal de uma tabela inteira — scroll horizontal só
  é aceitável quando comparação entre colunas é essencial (planilhas, calendários).
- **Modais:** em mobile, frequentemente é melhor virar tela cheia ou bottom sheet (desliza de baixo)
  em vez de um modal centralizado pequeno — mais fácil de tocar e ler.
- **Multi-coluna de conteúdo → single column:** conteúdo secundário (sidebar de filtros, painel de
  detalhes) move para depois do conteúdo principal ou para um drawer acionável, nunca fica espremido
  ao lado em telas estreitas.

## 5. Tipografia fluida

- Para headlines de landing pages, considere `clamp()` para escalar suavemente entre breakpoints em
  vez de saltos abruptos por media query:
  ```css
  font-size: clamp(2.25rem, 4vw + 1rem, 4.5rem);
  ```
- Corpo de texto (14-16px) geralmente **não** precisa de escala fluida — mantenha tamanho fixo por
  breakpoint para previsibilidade de leitura.

## 6. Container queries

- Para componentes que se repetem em contextos de largura variável (um card que aparece tanto numa
  sidebar estreita quanto numa área principal larga), prefira `@container` queries a media queries
  globais — o componente se adapta ao espaço real disponível, não à largura da viewport inteira.
  ```css
  .card-container { container-type: inline-size; }
  @container (min-width: 400px) { .card { grid-template-columns: 120px 1fr; } }
  ```
- Use quando o mesmo componente precisa de layouts diferentes dependendo de onde é renderizado, não
  apenas do tamanho da tela.

## 7. Touch targets e interação mobile

- Alvos de toque mínimo 44×44px (ver `accessibility.md` seção 10) — botões e links que parecem
  suficientemente grandes no desktop com mouse frequentemente são pequenos demais para dedo.
- Nunca dependa de `hover` para revelar informação ou ações essenciais em contextos que incluem touch
  — hover não existe em touch devices. Ações reveladas por hover no desktop precisam de um
  equivalente sempre visível ou acionado por toque em mobile (ex: menu de "..." sempre visível em
  vez de aparecer só ao passar o mouse sobre a linha).
- Gestos (swipe para deletar, pull-to-refresh) são bem-vindos em contextos mobile-nativos mas sempre
  precisam de uma alternativa acessível por botão/toque simples também.

## 8. Imagens e mídia responsivas

- Sempre usar `sizes` correto no componente de imagem para que o navegador baixe a resolução
  apropriada por breakpoint, não a maior versão sempre (ver `performance.md` seção 4).
- Vídeos de fundo/hero: considerar não carregar/reproduzir automaticamente em conexões lentas ou
  mobile (usar poster estático como fallback), tanto por performance quanto por consumo de dados do
  usuário.

## 9. Teste real

- Nunca considere responsividade validada apenas redimensionando a janela do navegador desktop —
  teste em pelo menos um dispositivo/emulador mobile real (iOS Safari e Chrome Android têm
  comportamentos de viewport, teclado virtual e scroll diferentes entre si e do desktop).
- Preste atenção especial a: teclado virtual cobrindo inputs/CTAs em formulários mobile, safe areas
  de notch/ilha dinâmica (`env(safe-area-inset-*)`), e barras de navegação do sistema operacional
  sobrepondo conteúdo fixo no rodapé.

## 10. Regras obrigatórias

1. Sempre desenhar mobile-first, adicionando complexidade progressivamente via `min-width`.
2. Sempre validar o breakpoint intermediário (tablet), não só mobile e desktop extremos.
3. Nunca forçar grade de 3+ colunas abaixo de ~480px de largura.
4. Sempre converter tabelas densas em formato de card empilhado em mobile quando fizer sentido.
5. Nunca depender exclusivamente de `hover` para ações/informação essencial em contexto touch.
6. Sempre garantir alvos de toque com no mínimo 44×44px em contextos mobile.
7. Sempre testar em dispositivo/emulador real, nunca apenas redimensionando o navegador desktop.
8. Sempre considerar teclado virtual e safe areas em fluxos mobile críticos (formulários, checkout).
9. Sempre usar `sizes` correto em imagens responsivas para evitar download desnecessário de alta
   resolução em telas pequenas.
10. Sempre limitar `max-width` de conteúdo em telas muito largas (2xl+) em vez de esticar tudo
    indefinidamente.

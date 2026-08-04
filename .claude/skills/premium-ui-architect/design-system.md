# Design System

Este arquivo define a espinha dorsal estrutural de qualquer interface construída com esta skill:
grid, escalas, radius, sombra, camadas/elevação e estados. Para cores, tipografia e espaçamento em
detalhe, ver `colors.md`, `typography.md` e `spacing.md`. Os valores canônicos vivem em
`design-tokens.json` — este arquivo explica *como usá-los* e *por quê*.

## 1. Filosofia de sistema

Um design system premium não é uma coleção de componentes bonitos — é um conjunto pequeno de decisões
estruturais aplicadas com disciplina absoluta. Quanto menos "tipos diferentes de coisas" existirem
(menos radius diferentes, menos sombras diferentes, menos tons de cinza), mais coeso o produto parece.

**Regra de ouro:** se você está prestes a escrever um valor numérico "solto" no CSS/Tailwind
(`padding: 13px`, `border-radius: 7px`, `#f3f3f3`), pare — isso quase sempre significa que um token
já deveria cobrir esse caso, ou que o token precisa ser adicionado ao sistema (não inventado ad-hoc).

## 2. Grid

### 2.1 Grid de layout (macro)
- Container central com `max-width` por breakpoint (ver `design-tokens.json` → `breakpoints`).
  Máximo de conteúdo em telas grandes: **1280px** para produto (dashboards/SaaS), até **1440px** para
  landing pages editoriais com muita respiração.
- Gutter (margem lateral do container): 16px em mobile, 24px em tablet, 32px+ em desktop.
- Grid de colunas: 4 colunas em mobile, 8 em tablet, 12 em desktop. Use `grid-template-columns` ou
  utilitários Tailwind (`grid-cols-4 md:grid-cols-8 lg:grid-cols-12`).
- Gap padrão de grid: 16px (mobile) → 24px (desktop). Não misture gaps diferentes na mesma grade.

### 2.2 Grid de composição (micro)
- Alinhe elementos a um "eixo" comum: se um ícone de 20px está ao lado de um texto de 16px, o
  alinhamento vertical deve ser ótico (centralizado no x-height do texto, não na caixa do glifo).
- Baseline grid opcional para conteúdo denso (dashboards, tabelas): todo texto cai em múltiplos de 4px
  de altura de linha para manter ritmo vertical consistente entre colunas.

## 3. Escalas

Todo valor de dimensão no sistema pertence a uma escala nomeada — nunca um valor arbitrário isolado.

| Escala | Uso | Fonte |
|---|---|---|
| Spacing scale | padding, margin, gap | `spacing.md` / `design-tokens.json → spacing` |
| Type scale | tamanhos de fonte | `typography.md` / `design-tokens.json → typography.scale` |
| Radius scale | border-radius | `design-tokens.json → radius` |
| Shadow scale | box-shadow | `design-tokens.json → shadow` |
| Icon scale | tamanho de ícones | 16 / 20 / 24 / 32 / 48px — nunca tamanhos intermediários |
| Avatar scale | tamanho de avatares | 24 / 32 / 40 / 48 / 64 / 96px |
| Breakpoint scale | media queries | `design-tokens.json → breakpoints` |

## 4. Radius

- **xs (4px):** chips pequenos, checkboxes, tags densas.
- **sm (6px):** inputs pequenos, badges retangulares.
- **md (8px):** botões, inputs padrão — o radius "de trabalho" da maior parte da UI.
- **lg (12px):** cards de conteúdo denso (linhas de tabela em card, list items).
- **xl (16px):** cards principais, painéis, containers de seção.
- **2xl (20px):** modais, painéis destacados, hero cards.
- **3xl (28px):** elementos hero grandes, superfícies de marketing.
- **full:** pills, badges, avatares, toggle switches.

**Regra:** um elemento aninhado deve ter radius igual ou menor que o pai, nunca maior — senão os
cantos "brigam" visualmente. Se um card tem `radius-xl` (16px) e contém uma imagem de topo, a imagem
deve usar o mesmo raio nos cantos superiores (ou um valor levemente menor, nunca maior).

## 5. Sombras (shadow)

Sombras premium são **compostas** (duas camadas: uma sombra de contato próxima e sutil + uma sombra
de projeção mais distante e suave), nunca um único `box-shadow` genérico do tipo
`0 0 10px rgba(0,0,0,.1)` — esse é o assinante clássico de UI "template".

- Use sombras para comunicar **elevação relativa**, não decoração. Um elemento mais "alto" na pilha
  (modal > drawer > dropdown > card elevado > conteúdo em fluxo) tem sombra mais difusa e escura.
- Em modo escuro, sombra pura quase não se vê sobre fundo escuro — combine sombra sutil com uma borda
  de 1px levemente mais clara que o fundo (`border-subtle`) para dar definição de contorno.
- Nunca aplique sombra em elementos que estão no mesmo plano do fundo (ex: uma seção de texto simples).
- Ver escalas prontas em `design-tokens.json → shadow`.

## 6. Camadas e Elevação (z-index / hierarquia de superfícies)

Trate elevação como um sistema fechado de 8 níveis (0–7), nunca `z-index` arbitrário espalhado pelo
código (`z-index: 9999` em um componente aleatório é proibido).

```
0 — Conteúdo em fluxo (texto, cards planos)
1 — Cards elevados / itens arrastáveis
2 — Dropdowns, popovers, menus de contexto
3 — Headers sticky, toolbars flutuantes
4 — Drawers, painéis laterais
5 — Modais, dialogs
6 — Toasts, notificações
7 — Tooltips (sempre no topo absoluto)
```

Centralize esses valores em um único lugar (CSS vars ou constante TS) e referencie por nome
(`z-modal`, não `50`), para que a hierarquia nunca seja quebrada acidentalmente por um componente novo.

## 7. Estados de componente

Todo componente interativo precisa definir explicitamente, no mínimo, estes estados — a ausência de
qualquer um deles é considerada um defeito de UI, não um "nice to have":

1. **Default** — estado de repouso.
2. **Hover** — feedback ao passar o mouse (desktop apenas; não simule hover em touch).
3. **Focus-visible** — anel de foco claramente visível para navegação por teclado (nunca `outline: none`
   sem substituto).
4. **Active/Pressed** — feedback imediato ao clique/toque (leve escala ou escurecimento).
5. **Disabled** — opacidade reduzida (~45%) + `cursor: not-allowed` + sem interação.
6. **Loading** — spinner/skeleton no lugar do conteúdo, nunca a tela "congela" sem feedback.
7. **Error** — borda/cor semântica de erro + mensagem associada (inputs, formulários).
8. **Selected/Active (navegação)** — indicador visual persistente de item atual (tabs, sidebar, nav).
9. **Empty** — estado vazio desenhado, não apenas ausência de conteúdo (ver `ui-patterns.md`).

## 8. Feedback visual

- Toda ação do usuário produz uma resposta visual em **menos de 100ms** (mesmo que seja apenas o
  início de uma animação/loading state) — a percepção de "travado" começa ali.
- Ações destrutivas (deletar, cancelar assinatura) sempre pedem confirmação com contexto claro do que
  será perdido, nunca um `confirm()` nativo do navegador.
- Toasts/notificações usam cor semântica correspondente (`success`/`danger`/`warning`/`info`) e somem
  automaticamente entre 3–6s, exceto erros críticos que exigem dispensa manual.
- Mudanças de estado assíncronas (salvar, enviar) mostram os três estágios: **idle → pending → settled
  (success/error)** — nunca pulam direto de idle para success sem indicar que algo aconteceu.

## 9. Densidade

Densidade é uma decisão consciente, não um acidente de espaçamento:

- **Baixa densidade** (landing pages, onboarding, telas de conversão): mais espaço em branco, tipografia
  maior, poucos elementos por tela — o objetivo é foco e emoção.
  Padding: mínimo 6 (24px) entre blocos, tipicamente 16-24 (64-96px) entre seções.
- **Densidade média** (apps de produtividade, perfis, configurações): equilíbrio entre respiração e
  quantidade de informação.
- **Alta densidade** (dashboards financeiros, tabelas de dados, painéis admin): menos espaço, mais
  informação visível por vez, mas **organizada** com alinhamento rígido — alta densidade não é bagunça.
  Padding interno de célula: 8-12px; altura de linha de tabela: 40-48px.

Nunca aplique densidade baixa a um contexto que exige alta densidade (dashboard com cards gigantes e
muito espaço em branco desperdiça a tela e força scroll excessivo) nem o oposto (landing page
apertada como planilha).

## 10. Regras obrigatórias desta camada

1. Nunca introduzir um novo valor de radius, sombra ou espaçamento fora da escala definida sem
   atualizar o token correspondente — inconsistência aqui é o erro nº1 de UIs "quase boas".
2. Sempre usar CSS variables ou tokens do Tailwind config, nunca valores hardcoded repetidos em
   múltiplos componentes.
3. Sempre respeitar a hierarquia de z-index de 8 níveis.
4. Sempre definir os 9 estados de componente listados na seção 7 para elementos interativos.
5. Sempre escolher a densidade de acordo com o contexto de uso (ver seção 9), nunca por padrão fixo.
6. Sempre compor sombras com pelo menos duas camadas em elementos de elevação alta (modal, popover).
7. Nunca deixar radius do filho maior que radius do pai em elementos aninhados.
8. Sempre validar que o sistema funciona igualmente bem em modo claro e escuro antes de finalizar.

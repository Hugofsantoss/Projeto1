# Acessibilidade

Acessibilidade não é uma camada extra opcional — é parte da definição de "pronto" de qualquer
componente ou tela produzida por esta skill. Interfaces premium reais (Apple, Stripe, Linear) são
extremamente rigorosas em acessibilidade; ignorá-la é o oposto de "nível mundial".

## 1. WCAG — nível alvo

- **Alvo mínimo: WCAG 2.1 nível AA** em todo projeto, mesmo sem pedido explícito do usuário.
- Nível AAA quando o produto é institucional/governamental/saúde ou o usuário pedir explicitamente.
- Os 4 princípios do WCAG (POUR) guiam toda decisão: **Perceptível, Operável, Compreensível, Robusto.**

## 2. Contraste de cor

- Texto normal: mínimo 4.5:1. Texto grande (18px+/14px+ bold): mínimo 3:1.
- Componentes de UI e ícones com significado funcional (borda de input, ícone de status): mínimo 3:1
  contra o fundo adjacente.
- Nunca aprovar uma combinação de cor "no olho" — validar com ferramenta de contraste real (ver
  `colors.md` seção 7).

## 3. ARIA — uso correto

- **Regra número 1 do ARIA: não use ARIA se um elemento HTML nativo já resolve o problema.** Um
  `<button>` já tem role, estado de foco e comportamento de teclado corretos — não recrie isso com
  `<div role="button">` a menos que seja tecnicamente impossível usar o elemento nativo.
- `aria-label` para elementos sem texto visível (botão de ícone só): descreva a ação, não o ícone
  (`aria-label="Fechar modal"`, não `aria-label="ícone X"`).
- `aria-expanded` em elementos que abrem/fecham (accordion, dropdown, menu mobile).
- `aria-current="page"` em item de navegação ativo.
- `aria-live="polite"` para regiões que atualizam dinamicamente e devem ser anunciadas sem interromper
  o usuário (contador de resultados, mensagens de status); `aria-live="assertive"` apenas para erros
  críticos que exigem atenção imediata.
- `aria-hidden="true"` em ícones puramente decorativos (que já têm texto ao lado explicando a mesma
  coisa) para não duplicar leitura em screen readers.
- `role="alert"` em mensagens de erro de formulário que aparecem dinamicamente.

## 4. Navegação por teclado

Toda interface deve ser 100% operável sem mouse. Checklist de comportamento esperado:

- **Tab** avança para o próximo elemento focável na ordem lógica (que deve seguir a ordem visual/DOM,
  nunca uma ordem de `tabIndex` manual bagunçada).
- **Shift+Tab** volta para o elemento anterior.
- **Enter/Space** ativa botões e links (nativamente, se forem elementos corretos).
- **Esc** fecha modais, drawers, dropdowns e popovers.
- **Setas (↑↓←→)** navegam entre itens de listas relacionadas: tabs, menus, itens de rádio, opções de
  select customizado, células de tabela em grids editáveis.
- **Focus trap** obrigatório em modais e drawers: o foco não pode "escapar" para elementos atrás do
  overlay enquanto ele está aberto; ao fechar, o foco retorna ao elemento que abriu o modal.
- Nunca desabilite o comportamento padrão de teclado do navegador sem substituir por um equivalente
  funcional.

## 5. Foco visível

- **Nunca** usar `outline: none` sem um substituto visualmente equivalente ou superior (anel de foco
  customizado com `box-shadow`/`ring`, ver `design-tokens.json → shadow.focus-ring`).
- O indicador de foco deve ter contraste mínimo de 3:1 contra o fundo adjacente e ser claramente
  visível em ambos os modos claro e escuro.
- Prefira `:focus-visible` a `:focus` puro para não mostrar o anel em cliques de mouse (onde a
  posição já é óbvia) mas sempre mostrá-lo em navegação por teclado.

## 6. Screen readers

- Toda imagem informativa tem `alt` descritivo; imagens puramente decorativas têm `alt=""` (vazio,
  não omitido) para serem puladas pelo leitor de tela.
- Formulários: todo `<input>` tem um `<label>` associado (via `htmlFor`/`id`, ou envolvendo o input) —
  placeholder nunca substitui label.
- Estrutura de headings (`h1`-`h6`) segue hierarquia lógica sem pular níveis (não usar `h4` só porque
  o tamanho de fonte parece certo) — headings são a forma como usuários de screen reader navegam
  rapidamente pela estrutura da página.
- Botões de ícone sem texto sempre têm `aria-label`. Links que abrem em nova aba avisam isso
  (visualmente com ícone + no `aria-label`, ex: "Abre em nova aba").
- Conteúdo dinâmico relevante (toasts, contadores, resultados de busca) usa `aria-live` para ser
  anunciado sem exigir que o usuário navegue até lá manualmente.

## 7. Semântica HTML

- Use elementos nativos pelo que eles significam, não pela aparência: `<button>` para ações,
  `<a href>` para navegação (nunca `<div onClick>` para nenhum dos dois casos).
- Estrutura de página com landmarks: `<header>`, `<nav>`, `<main>`, `<footer>`, `<aside>` — permite
  navegação rápida por região em screen readers.
- Listas de itens reais usam `<ul>`/`<ol>`/`<li>`, não divs empilhadas.
- Tabelas de dados reais usam `<table>` com `<th scope="col">`/`<th scope="row">` corretos — grids
  visuais que não são dados tabulares (ex: grid de cards) não devem usar `<table>`.

## 8. Formulários acessíveis

- Todo campo obrigatório é marcado visualmente E programaticamente (`aria-required` ou `required`,
  mais um indicador visual como `*` com legenda explicando o que significa).
- Mensagens de erro são associadas ao campo via `aria-describedby`, não apenas posicionadas
  visualmente perto dele.
- Erros de validação de formulário inteiro (ao submeter) movem o foco para o primeiro campo com erro
  e/ou anunciam um resumo via `aria-live`.
- Nunca dependa apenas de cor para indicar campo com erro (ver `colors.md` seção 7) — sempre com
  ícone/texto também.

## 9. Motion e acessibilidade

- Sempre respeitar `prefers-reduced-motion: reduce` — reduzir ou remover parallax, autoplay de vídeo,
  animações de scroll amplas e transições de página longas quando essa preferência está ativa (ver
  `animations.md` seção 13).
- Conteúdo que pisca (`blink`) mais de 3 vezes por segundo é proibido (risco de convulsão fotossensível
  — critério WCAG 2.3.1, sem exceção).
- Carrosséis/autoplay sempre têm controle de pausa acessível por teclado.

## 10. Alvos de toque

- Tamanho mínimo de área clicável/tocável: 44×44px (iOS HIG) / 48×48px (Material) — mesmo que o
  elemento visual seja menor, a área de toque real deve atingir esse mínimo (via padding).
- Espaçamento mínimo entre alvos tocáveis adjacentes: 8px, para evitar toques acidentais em elementos
  vizinhos.

## 11. Testes práticos antes de finalizar

- Navegar a tela inteira usando apenas `Tab`/`Shift+Tab`/`Enter`/`Esc`/setas — sem tocar no mouse.
- Verificar que a ordem de foco corresponde à ordem visual lógica.
- Rodar um auditor automatizado (axe DevTools, Lighthouse Accessibility) como triagem inicial —
  **nunca como único critério**, pois ferramentas automatizadas capturam apenas ~30-40% dos problemas
  reais de acessibilidade.
- Testar com zoom de página em 200% sem quebra de layout ou perda de conteúdo.
- Testar com um leitor de tela real (VoiceOver no Mac, NVDA no Windows) em pelo menos os fluxos
  críticos (login, checkout, ação principal do produto).

## 12. Regras obrigatórias

1. Sempre atingir contraste mínimo AA em todo texto e elemento de UI funcional.
2. Nunca usar `outline: none` sem substituto de foco visível equivalente.
3. Sempre usar elementos HTML semânticos nativos antes de recorrer a ARIA.
4. Sempre implementar focus trap e retorno de foco em modais/drawers.
5. Sempre associar labels a inputs de formulário — nunca depender só de placeholder.
6. Sempre garantir operabilidade 100% via teclado em qualquer fluxo interativo.
7. Sempre respeitar `prefers-reduced-motion`.
8. Nunca comunicar erro, status ou dado exclusivamente por cor.
9. Sempre manter alvos de toque com no mínimo 44×44px de área clicável.
10. Sempre testar navegação por teclado e revisar com auditor automatizado antes de finalizar
    qualquer entrega — este é um item obrigatório do `review-checklist.md`.

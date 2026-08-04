# Motion — Princípios

Este arquivo cobre a **teoria e a intenção** por trás de qualquer animação: quando animar, por quanto
tempo, com qual curva, e por quê. Para a implementação em código (Framer Motion, GSAP, Lenis), ver
`animations.md`.

## 1. Motion tem que significar algo

Toda animação em uma interface premium responde a uma destas perguntas:

1. **Relação espacial** — de onde este elemento veio, para onde vai (ex: um modal que expande a partir
   do botão que o abriu comunica continuidade espacial).
2. **Feedback** — algo aconteceu por causa da minha ação (hover, clique, submit).
3. **Hierarquia/atenção** — isto é novo/importante e merece que seu olho note agora.
4. **Continuidade de contexto** — a transição entre dois estados/telas mantém o usuário orientado
   (shared layout animation entre uma lista e o detalhe de um item).
5. **Personalidade de marca** — em doses pequenas e controladas, em pontos de destaque (hero de
   landing page), não espalhada por toda a UI de produto.

Se uma animação não responde a nenhuma dessas 5 perguntas, ela é ruído e deve ser removida.

## 2. Duração

Regra geral: **quanto menor e mais frequente a interação, mais curta a animação.**

| Tipo de interação | Duração |
|---|---|
| Hover, feedback de clique | 80-150ms |
| Toggle, troca de estado pequeno (checkbox, switch) | 150-220ms |
| Abertura de dropdown/popover/tooltip | 150-200ms |
| Modal/drawer abrindo | 220-320ms |
| Transição de página/rota | 320-480ms |
| Hero cinematográfico, reveal de scroll | 480-800ms (elementos individuais); sequência total pode
  passar de 1s com stagger |

Animações acima de ~500ms em interações frequentes (hover, clique de botão) são percebidas como
lentidão, não como elegância. Elegância em produtos rápidos vem de **easing bem escolhido em duração
curta**, não de duração longa.

## 3. Easing (curvas de aceleração)

Nunca use `linear` para movimento de UI (parece mecânico/artificial) exceto para animações contínuas
literais (spinners, barras de progresso indeterminadas).

- **Ease-out (decelerate)** — objeto entra na tela rápido e desacelera ao chegar. Use para elementos
  **entrando** (modal abrindo, item aparecendo). É a curva mais usada em UI porque parece responsiva.
- **Ease-in (accelerate)** — objeto acelera ao sair. Use para elementos **saindo** (fechar modal,
  dismiss de toast).
- **Ease-in-out (standard)** — para elementos que se movem de um ponto a outro permanecendo na tela
  (drag, reordenação, transição de tab).
- **Spring physics** (massa/rigidez/amortecimento em vez de duração/curva) — a escolha mais premium
  para a maioria das microinterações modernas (Framer Motion, iOS). Produz movimento que "assenta"
  organicamente em vez de parar abruptamente. Prefira spring sutil (`stiffness` alto, `damping` alto)
  para UI de produto; spring mais solto/bouncy apenas em contextos lúdicos/de marca.

## 4. Coreografia (múltiplos elementos)

- **Stagger:** quando vários elementos entram juntos (itens de uma lista, cards de um grid), anime-os
  em sequência com um pequeno delay entre cada um (30-80ms), não todos simultaneamente — cria
  sensação de "cascata" controlada em vez de um "flash" único.
- **Orquestração pai-filho:** o container pode ter uma transição de entrada, e seus filhos internos
  animam em seguida (não simultaneamente) — reforça hierarquia mesmo em movimento.
- Nunca faça mais de ~8-10 elementos com stagger visível de uma vez em contexto de produto (fica
  lento na percepção de quem já viu a tela antes) — reserve stagger amplo para primeiras impressões
  (landing pages, onboarding).

## 5. Motion e hierarquia de atenção

- Apenas **um** elemento por vez deve ter motion "chamativo" (grande escala, movimento amplo) numa
  tela — se tudo se move, nada se destaca.
- Elementos secundários usam motion sutil (fade + leve translate de 4-8px), reservando movimento mais
  expressivo (scale, rotate, path complexo) para o elemento hero da interação.

## 6. Scroll-driven storytelling

- Scroll-linked animation (a animação progride conforme o usuário rola, não com duração fixa de
  tempo) é a técnica que diferencia landing pages "cinematográficas" (Apple, Framer) de landing pages
  estáticas com fade-ins genéricos.
- Estruture a narrativa de scroll em beats: cada seção principal é um "capítulo" com uma revelação
  visual própria — não anime tudo com o mesmo fade-up genérico do topo ao fim da página.
- Sticky sections (conteúdo que "gruda" enquanto outro elemento muda ao lado/atrás durante o scroll)
  são eficazes para explicar features complexas passo a passo sem sair da mesma viewport.
- Parallax deve ser sutil (diferenças de velocidade de 10-30% entre camadas) — parallax exagerado
  (usado em excesso em 2012-2015) hoje lê como datado, não premium.

## 7. Cursor e mouse-follow

- Efeitos de cursor customizado (cursor que muda de forma sobre elementos interativos, ou elementos
  que seguem o mouse com leve delay/lag) são um toque de marca de alto nível, mas **apenas em desktop
  e apenas em contextos de marketing/portfólio** — nunca em produto/dashboard, onde atrapalham a
  produtividade.
- Sempre com fallback gracioso: desabilitar completamente em touch devices (não existe hover/cursor
  lá).

## 8. Page transitions e shared layout

- Transições de página devem manter pelo menos um elemento visualmente ancorado entre as duas telas
  quando possível (ex: um card que vira o header da página de detalhe) — isso é o que faz a navegação
  parecer "uma coisa só" em vez de "telas diferentes carregando".
- Quando não há elemento compartilhado óbvio, prefira transições simples (fade + leve translate) a
  transições genéricas de slide de página inteira, que competem com a navegação do próprio navegador.

## 9. Loading e estados de espera

- Loading states usam motion contínuo e sutil (shimmer, pulse) — nunca abruptos ou distrativos, já
  que o usuário vai olhar para eles por tempo indeterminado.
- Barras de progresso determinadas (quando se sabe o %) devem refletir progresso real; progresso
  indeterminado usa animação cíclica suave, nunca uma barra que "trava" em 90% de forma óbvia e falsa.

## 10. Regras obrigatórias

1. Toda animação precisa responder a uma das 5 funções da seção 1 — nunca decorativa sem propósito.
2. Nunca usar `linear` easing para movimento de entrada/saída de elementos de UI.
3. Sempre manter microinterações abaixo de ~250ms de duração.
4. Sempre usar ease-out para elementos entrando e ease-in para elementos saindo.
5. Sempre aplicar stagger em listas/grids que aparecem simultaneamente, com delay de 30-80ms entre
   itens.
6. Nunca animar mais de um elemento com destaque "amplo" simultaneamente na mesma tela.
7. Sempre desabilitar cursor customizado e efeitos hover-dependentes em dispositivos touch.
8. Sempre respeitar `prefers-reduced-motion` do sistema operacional do usuário (ver `accessibility.md`).
9. Sempre estruturar scroll storytelling em beats/capítulos deliberados, nunca em fade genérico
   repetido em toda seção.
10. Sempre preferir spring physics a curvas de duração fixa para microinterações de produto modernas.

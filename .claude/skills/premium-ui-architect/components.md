# Componentes

Padrões de referência para os componentes mais comuns de produto. Cada seção descreve: anatomia,
regras de layout, estados obrigatórios e erros comuns a evitar. Use como guia de qualidade, não como
código a copiar literalmente — adapte ao contexto e ao design system do projeto (`design-system.md`,
`design-tokens.json`).

## Índice
1. Hero · 2. Navbar · 3. Sidebar · 4. Footer · 5. Cards · 6. Tables · 7. Charts · 8. Inputs ·
9. Buttons · 10. Badges · 11. Dialogs/Modals · 12. Drawer · 13. Tabs · 14. Timeline · 15. Accordions ·
16. FAQ · 17. Testimonials · 18. Pricing · 19. Kanban · 20. Empty States · 21. Loading/Skeletons ·
22. Error Pages/404 · 23. Login · 24. Cadastro · 25. Perfil

---

## 1. Hero

- Um hero tem **uma** mensagem central (headline), não três. Se há três frases competindo pela
  atenção, nenhuma vence.
- Estrutura recomendada: eyebrow curto (opcional, tracking positivo, cor de marca) → headline (1-2
  linhas, nunca 3+) → subheadline (1 frase de suporte, cor secundária) → 1-2 CTAs (primário +
  secundário/ghost) → prova social ou visual de produto abaixo.
- CTA primário sempre com verbo de ação específico ("Começar agora", "Ver planos") — nunca "Saiba
  mais" sozinho como única opção.
- Nunca mais de 2 CTAs no hero, e eles devem ter hierarquia visual clara (um sólido, um outline/ghost).
- Visual de suporte (screenshot de produto, ilustração, vídeo) deve reforçar a proposta de valor, não
  ser decoração genérica de estoque.

## 2. Navbar

- Altura padrão: 64-72px. Sticky com leve sombra ou borda inferior sutil ao rolar (nunca sombra pesada
  do início).
- Ordem de prioridade da esquerda para direita: logo → navegação principal (máx. 5-6 itens) → ações
  (busca, notificações) → CTA/conta do usuário à direita.
- Item ativo indicado por peso de fonte + cor, nunca só sublinhado fino demais para perceber.
- Em produto (não marketing), inclua sempre um caminho claro de volta ao "home" via logo.
- Mobile: colapsar em menu hambúrguer com transição suave (nunca aparecer/desaparecer abruptamente);
  o menu mobile ocupa a tela inteira ou um drawer, nunca um dropdown minúsculo.

## 3. Sidebar

- Largura padrão: 240-280px expandida, 64-72px colapsada (apenas ícones). Sempre com transição suave
  ao expandir/colapsar.
- Agrupar itens de navegação por seção com labels de grupo discretos (uppercase, `xs`, cor terciária),
  nunca uma lista plana de 15 itens sem hierarquia.
- Item ativo: fundo sutil (cor de marca 50-100) + texto/ícone na cor de marca 600-700 + indicador de
  borda lateral opcional.
- Rodapé da sidebar reservado para conta do usuário/configurações/logout — nunca misturado com
  navegação principal.
- Em dashboards densos, considere sidebar colapsável com atalho de teclado.

## 4. Footer

- Footer de produto (SaaS/app) é minimalista: links legais, redes sociais, copyright — não repita a
  navegação inteira.
- Footer de marketing (landing page institucional) é organizado em colunas temáticas (Produto,
  Empresa, Recursos, Legal) com no máximo 4-6 links por coluna, nunca uma parede de links.
- Sempre incluir: copyright com ano dinâmico, links legais (privacidade/termos), e um caminho de
  contato/suporte.

## 5. Cards

- Anatomia: container com radius `xl` (16px) + sombra `sm`/`md` + padding interno 16-24px.
- Card clicável inteiro (não só um link dentro dele) precisa de `cursor: pointer` + hover state no
  container inteiro (leve elevação de sombra ou leve translate-y), não só no texto.
- Nunca empilhar mais de 3 níveis de hierarquia dentro de um card (título + descrição + meta é o
  limite prático antes de precisar de um layout diferente).
- Cards em grid: altura consistente na mesma linha (usar `align-items: stretch` ou grid), nunca alturas
  desiguais que quebram o alinhamento visual.
- Imagem de topo de card: `object-fit: cover`, proporção fixa (ex: 16:9 ou 4:3), radius só nos cantos
  superiores igual ao radius do card.

## 6. Tables

- Cabeçalho sticky ao rolar em tabelas longas. Peso `medium`/`semibold`, cor secundária, `sm`.
- Linhas com altura consistente (40-48px), hover sutil de fundo em toda a linha (não só na célula).
- Números alinhados à direita com `tabular-nums`; texto alinhado à esquerda; ações (ícones/botões)
  alinhadas à direita na última coluna.
- Ordenação de coluna: indicador visual claro (seta) no cabeçalho clicável, com estado ativo distinto.
- Linhas selecionáveis: checkbox à esquerda, linha inteira destaca ao selecionar.
- Paginação ou scroll virtual para tabelas de mais de ~100 linhas (ver `performance.md`).
- Nunca usar apenas bordas horizontais finas cinza-claro genéricas sem nenhum outro tratamento — considere
  zebra striping muito sutil ou hover forte para tabelas muito densas.

## 7. Charts

- Escolha o tipo de gráfico pela pergunta que ele responde: comparação (barras), tendência (linha),
  composição (área empilhada/donut com moderação), distribuição (histograma/box plot) — nunca escolha
  por estética.
- Eixos com labels legíveis, grid lines discretas (cor neutro 100-200), nunca linhas de grid mais
  fortes que os próprios dados.
- Tooltip ao hover sempre presente para gráficos com dados precisos — o usuário não deve precisar
  adivinhar o valor exato.
- Paleta de cor consistente com `colors.md` seção 8 (cor em dados).
- Evite gráficos 3D, excesso de gradiente ou sombra em barras/linhas — achatado e limpo é o padrão
  premium atual (Linear, Vercel Analytics, Stripe Dashboard).
- Estado vazio de gráfico (sem dados ainda) precisa de tratamento visual próprio, nunca um gráfico em
  branco confuso.

## 8. Inputs

- Altura padrão: 40-44px (alvo de toque confortável). Padding horizontal 12-16px.
- Borda 1-1.5px cor neutro 300 (light)/700 (dark) em repouso; cor de marca + leve `box-shadow` de foco
  ao focar (nunca remover outline sem substituto visível).
- Label sempre visível acima do input (nunca só placeholder como label — placeholder some ao digitar
  e o usuário perde contexto).
- Estado de erro: borda semântica `danger` + mensagem de erro abaixo do campo, curta e acionável
  ("E-mail inválido", não "Erro").
- Ícones dentro do input (busca, senha visível/oculta) alinhados verticalmente ao centro, com área de
  toque mínima de 32px mesmo que o ícone visual seja menor.
- Campos desabilitados: fundo levemente diferenciado + opacidade reduzida + cursor `not-allowed`.

## 9. Buttons

- Hierarquia de 3-4 variantes: **primary** (sólido, cor de marca, para a ação principal da tela —
  apenas um por contexto visível), **secondary** (outline ou fundo neutro sutil), **ghost/tertiary**
  (sem fundo, só texto/hover sutil), **destructive** (cor `danger`, para ações irreversíveis).
- Altura consistente por tamanho: `sm` 32px, `md` 40px, `lg` 48px. Padding horizontal proporcional
  (~1.25× a altura em relação ao texto).
- Nunca mais de um botão `primary` visível simultaneamente na mesma área de decisão (ex: dentro de um
  mesmo card ou modal).
- Estado de loading: substituir texto por spinner (mantendo a largura do botão estável, evitando
  "pulo" de layout) ou manter texto com spinner ao lado, nunca travar sem feedback.
- Ícone + texto: ícone à esquerda para ações de navegação/criação, à direita para indicar avanço
  (próximo, continuar, seta de submenu).

## 10. Badges

- Uso: status (ativo/pendente/erro), contagem, categoria/tag. Radius `full` (pill), `xs`-`sm`, peso
  `medium`.
- Cor sempre semântica quando representa status (ver `colors.md`); cor neutra quando é só categórica.
- Nunca usar badge para texto longo — se não cabe em 1-3 palavras, não é um badge, é outra coisa
  (label, tag de texto livre).

## 11. Dialogs / Modals

- Overlay de fundo com `backdrop` semi-transparente (opacidade ~50%) + leve blur opcional.
- Modal centralizado, largura máxima proporcional ao conteúdo (nunca full-width em desktop, exceto
  fluxos deliberadamente imersivos).
- Título claro no topo + botão de fechar (X) no canto superior direito + ações no rodapé alinhadas à
  direita, ordem: ação secundária (cancelar) à esquerda da ação primária.
- Fechar com `Esc`, clique fora (exceto em modais de confirmação destrutiva/dados não salvos, onde
  clique fora não deve fechar sem confirmação) e foco preso dentro do modal (focus trap) — ver
  `accessibility.md`.
- Nunca empilhar mais de 2 modais simultâneos.

## 12. Drawer

- Desliza da lateral (direita mais comum para detalhes/edição, esquerda para navegação). Largura
  fixa ou proporcional (320-480px em desktop, full-width em mobile).
- Mesmas regras de overlay, foco e fechamento do modal.
- Ideal para tarefas que precisam manter contexto da tela de fundo visível (ex: editar um item de uma
  lista sem perder a lista de vista) — se o conteúdo não precisa desse contexto, prefira modal.

## 13. Tabs

- Indicador de aba ativa: sublinhado animado (transição suave ao trocar) ou fundo sólido/pill — escolha
  um padrão e mantenha consistente no produto inteiro.
- Nunca mais de 6-7 tabs visíveis sem scroll horizontal ou dropdown de "mais".
- Conteúdo de tab troca sem reload de página nem perda de scroll desnecessária.

## 14. Timeline

- Linha vertical conectando eventos, com marcador (dot/ícone) por evento. Eventos mais recentes no
  topo (contexto de atividade) ou em ordem cronológica (contexto de processo/histórico) — escolher
  conforme o caso de uso.
- Cada evento: timestamp relativo ("há 2h") com timestamp absoluto disponível em tooltip/hover.
- Estado atual/em progresso visualmente distinto (cor de marca ou pulso sutil) dos eventos já
  concluídos (neutro).

## 15. Accordions

- Um item expandido por vez é o padrão mais comum (evita listas gigantes), mas permita múltiplos
  abertos se o conteúdo se beneficiar de comparação lado a lado.
- Ícone de chevron rotaciona suavemente (180°) ao expandir. Altura anima com `height: auto` via
  técnica de medição (Framer Motion `AnimatePresence` + `layout`, ou GSAP), nunca `display: none`
  abrupto.
- Área clicável é o cabeçalho inteiro, não só o texto ou só o ícone.

## 16. FAQ

- Use accordion como base estrutural. Agrupe perguntas por categoria se houver mais de 8-10 perguntas.
- Perguntas escritas na linguagem real do usuário (como ele pesquisaria), não em "português de
  documentação legal".

## 17. Testimonials

- Prefira depoimentos com atribuição real (nome, cargo, empresa, foto) — depoimentos anônimos ou
  genéricos ("Cliente satisfeito") reduzem credibilidade em vez de aumentar.
- Layout em grid ou carrossel controlado (nunca autoplay agressivo sem controle de pausa).
- Se houver métricas de resultado no depoimento (ex: "+40% conversão"), destaque o número
  tipograficamente (maior, peso bold, cor de marca).

## 18. Pricing

- Máximo 3-4 planos visíveis simultaneamente (paradoxo da escolha — mais que isso reduz conversão).
- Plano recomendado visualmente destacado (borda de marca, badge "Mais popular", leve elevação) —
  nunca mais de um plano destacado por vez.
- Lista de features com ícone de check consistente; diferenças entre planos devem ser escaneáveis em
  segundos, não exigir leitura linha a linha.
- Toggle mensal/anual sempre visível quando aplicável, com indicação clara do desconto anual.

## 19. Kanban

- Colunas de largura fixa (280-320px) com scroll horizontal se necessário, nunca colunas que espremem
  até ficarem ilegíveis.
- Cards de kanban compactos mas com hierarquia (título, meta info, avatar de responsável, badges de
  prioridade/tag).
- Drag-and-drop com feedback visual claro: card "levantado" (sombra aumentada + leve rotação/escala)
  durante o arraste, placeholder mostrando onde vai soltar.
- Contagem de itens por coluna visível no cabeçalho da coluna.

## 20. Empty States

- Nunca deixe uma área de conteúdo simplesmente em branco quando não há dados — sempre desenhe o
  estado vazio: ilustração/ícone discreto + mensagem curta explicando o porquê + ação clara para
  resolver (ex: "Nenhum projeto ainda" + botão "Criar primeiro projeto").
- Diferencie "vazio porque é novo" (tom convidativo, incentiva ação) de "vazio porque filtros não
  retornaram nada" (tom neutro, com ação de "Limpar filtros").

## 21. Loading States / Skeletons

- Skeletons devem espelhar a estrutura real do conteúdo final (mesma quantidade aproximada de linhas,
  mesmo layout de card) — nunca um skeleton genérico desconectado do que vai carregar.
- Animação sutil de shimmer/pulse, nunca estática (spinner genérico centralizado é aceitável só para
  carregamentos de página inteira, não para conteúdo parcial).
- Nunca mostrar skeleton por menos de ~200ms (causa "flash" perceptível) nem deixar mais de alguns
  segundos sem indicar progresso real se possível.

## 22. Error Pages / 404

- Mensagem clara e humana (nunca só código de erro técnico como único conteúdo), com ação de retorno
  óbvia (botão para home ou página anterior, busca).
- Pode ter personalidade visual leve (ilustração), mas nunca comprometer a clareza da mensagem em
  favor de humor.
- Erros 500/técnicos: nunca expor stack trace ou detalhes internos ao usuário final em produção.

## 23. Login

- Formulário mínimo: email + senha + CTA primário. Opções de SSO/social acima ou abaixo do formulário
  com divisor claro ("ou continue com e-mail").
- Link "Esqueci minha senha" sempre visível e próximo ao campo de senha, nunca escondido.
- Erros de autenticação: mensagem genérica o suficiente para não vazar se o e-mail existe ou não
  (segurança), mas clara o suficiente para o usuário agir ("E-mail ou senha incorretos").
- Sem distrações: sem navbar completa, sem links de marketing competindo com o formulário.

## 24. Cadastro

- Peça o mínimo de informação necessária para criar a conta; capture dados adicionais depois
  (onboarding progressivo), não tudo de uma vez em um formulário de 10 campos.
- Indicador de força de senha em tempo real, se aplicável, com critérios visíveis (não só uma barra
  colorida sem explicação).
- Checkbox de termos/política nunca pré-marcado; texto claro com links reais para os documentos.

## 25. Perfil

- Separar claramente: informações pessoais, segurança (senha/2FA), preferências, faturamento (se
  aplicável) — em seções ou tabs distintas, nunca um formulário único gigante.
- Ações destrutivas (deletar conta) sempre isoladas visualmente no final, com confirmação explícita.
- Avatar editável com preview imediato antes de salvar.

## Regras obrigatórias transversais a todos os componentes

1. Todo componente interativo implementa os 9 estados definidos em `design-system.md` seção 7.
2. Todo componente usa exclusivamente tokens do sistema (radius, cor, espaçamento, sombra) — nunca
   valores ad-hoc.
3. Todo componente é acessível por teclado e tem foco visível (ver `accessibility.md`).
4. Todo componente que lista/busca dados tem estado vazio, de erro e de carregamento definidos.
5. Nenhum componente reutiliza um padrão visual "genérico de biblioteca" sem adaptação ao design
   system do projeto — Shadcn/UI e similares são pontos de partida de estrutura/acessibilidade, não a
   aparência final.

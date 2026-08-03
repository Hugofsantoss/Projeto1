# Dashboards

## 1. O problema do "dashboard Bootstrap"

O padrão genérico que esta skill proíbe: sidebar cinza com ícones de biblioteca padrão, cards brancos
com `box-shadow` idêntico e uniforme, KPIs em cards quadrados idênticos com um número e uma seta,
tabela com listras zebra genéricas, paleta de cor "azul Bootstrap #007bff + cinza claro". Esse
resultado é reconhecível instantaneamente como "admin template gratuito" e é exatamente o oposto do
que esta skill produz.

Dashboards modernos (Linear, Vercel Analytics, Stripe Dashboard, Notion) se diferenciam por:
tipografia com hierarquia real (não tudo no mesmo peso/tamanho), densidade de informação alta mas
organizada por agrupamento visual claro, cor usada com extrema moderação (quase monocromático +
acentos pontuais), e componentes de dado (gráficos, tabelas) desenhados especificamente para o
contexto, não genéricos de biblioteca sem ajuste.

## 2. Anatomia de um dashboard premium

```
┌─────────────────────────────────────────────────┐
│ Sidebar │ Header (busca, período, ações, conta)  │
│         ├─────────────────────────────────────────┤
│ Nav     │ KPIs em destaque (3-4, sempre visíveis) │
│ agrupada│─────────────────────────────────────────┤
│ por     │ Gráfico principal (tendência do período) │
│ seção   │─────────────────────────────────────────┤
│         │ Widgets secundários (grid 2-3 colunas)  │
│         │─────────────────────────────────────────┤
│         │ Tabela detalhada (dados granulares)      │
└─────────────────────────────────────────────────┘
```

- Sidebar: ver `components.md` seção 3.
- Header: filtros globais de contexto (período, segmento) sempre visíveis e persistentes — não
  escondidos atrás de um botão "Filtros" se forem usados com frequência.

## 3. KPIs de destaque

- Número principal grande (`3xl`-`4xl`, `tabular-nums`, peso `semibold`/`bold`), label pequeno acima
  (`xs`-`sm`, cor secundária), variação percentual abaixo/ao lado com cor semântica sutil e seta
  direcional.
- Nunca mais de 4-5 KPIs "acima da dobra" — se há 10 métricas importantes, elas vão para seções
  secundárias com hierarquia menor, não competem todas pelo mesmo destaque.
- Micro-gráfico de contexto (sparkline) ao lado do número é opcional mas eleva significativamente a
  percepção de sofisticação — mostra tendência sem exigir interação.
- Card de KPI: fundo quase idêntico ao canvas (não um branco puro chapado com sombra pesada) — a
  diferenciação vem de borda sutil + leve elevação, não de contraste forte de fundo.

## 4. Gráficos em dashboard

Ver `components.md` seção 7 para regras de tipo de gráfico e estilo visual. Adicional para contexto
de dashboard:

- O gráfico principal (geralmente tendência temporal da métrica mais importante) ocupa a maior área
  de destaque, logo abaixo dos KPIs.
- Comparação de período (linha atual vs. linha do período anterior, mais clara/tracejada) é um padrão
  de alto valor percebido com baixo custo de implementação.
- Interatividade: hover mostra tooltip com valor exato; clique em legenda pode ocultar/mostrar séries.

## 5. Tabelas de dados em dashboard

Ver `components.md` seção 6. Em contexto de dashboard, adicionalmente:

- Tabela é o componente onde o usuário passa mais tempo — priorizar densidade de informação
  escaneável sobre decoração.
- Ações em linha (editar, excluir, ver detalhe) aparecem ao hover da linha em desktop (ícones sutis à
  direita) — mas sempre visíveis (não só em hover) em contexto touch/mobile.
- Colunas configuráveis (mostrar/ocultar, reordenar) são um sinal de produto maduro em dashboards
  complexos (ERP, CRM, financeiro).

## 6. Navegação e organização de módulos

- Produtos com múltiplos módulos (ERP, CRM complexo): sidebar com grupos claramente rotulados, ordem
  de prioridade de uso real do usuário (não ordem alfabética arbitrária).
- Breadcrumbs quando a profundidade de navegação passa de 2 níveis, para o usuário sempre saber onde
  está e como voltar.

## 7. Modo escuro em dashboards

- Dashboards são usados por longos períodos (trabalho) — modo escuro bem executado (ver `colors.md`
  seção 5) é especialmente valorizado nesse contexto. Se o produto suporta ambos os modos, o modo
  escuro não pode ser um "ajuste automático de cor" malfeito — precisa da mesma atenção de contraste
  e hierarquia que o modo claro.

## 8. Personalização e estado do usuário

- Preferências de visualização (filtros salvos, colunas visíveis, ordenação) devem persistir entre
  sessões quando fizer sentido para o fluxo de trabalho do usuário.
- Estados vazios de widgets (sem dados ainda no período selecionado) são tratados individualmente —
  nunca deixar um gráfico "quebrado" ou em branco sem explicação (ver `components.md` seção 20).

## 9. O que NUNCA fazer em um dashboard premium

- Usar o mesmo `box-shadow` genérico em todo card sem composição (ver `design-system.md` seção 5).
- Cards de KPI todos com a mesma cor de destaque (perde a hierarquia entre métricas mais e menos
  importantes).
- Ícones de bibliotecas diferentes misturados na mesma tela (inconsistência de peso de traço/estilo).
- Sidebar com todos os itens no mesmo nível, sem agrupamento, quando há mais de ~7-8 itens.
- Tabelas sem estado de carregamento/vazio tratado — mostrando "undefined" ou tela em branco.
- Gráficos com paleta arco-íris sem relação com significado semântico dos dados.
- Texto de dados sem alinhamento numérico (`tabular-nums`) fazendo colunas de número "dançarem".

## 10. Regras obrigatórias

1. Nunca produzir a assinatura visual de "admin template genérico" descrita na seção 1.
2. Sempre limitar KPIs de destaque principal a 4-5 métricas simultâneas.
3. Sempre usar `tabular-nums` em qualquer número que apareça em coluna/comparação.
4. Sempre agrupar itens de navegação por seção quando houver mais de 7-8 itens.
5. Sempre tratar estados vazio/erro/carregando individualmente por widget, nunca deixar em branco.
6. Sempre priorizar densidade organizada sobre espaço decorativo em telas de dados.
7. Sempre validar modo escuro com o mesmo rigor de contraste do modo claro em dashboards de uso
   prolongado.
8. Sempre escolher tipo de gráfico pela pergunta que ele responde, nunca por preferência estética.
9. Sempre persistir preferências de visualização do usuário quando o fluxo de trabalho se beneficiar.
10. Nunca misturar estilos de ícone de bibliotecas diferentes na mesma tela.

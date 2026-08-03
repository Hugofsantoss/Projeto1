# UX — Pensar como Product Designer

Este arquivo ensina os fundamentos teóricos que devem informar toda decisão de layout antes de
escrever qualquer CSS. Design visual sem esses fundamentos é decoração; com eles, é comunicação.

## 1. Hierarquia visual

Hierarquia é a ordem em que os olhos do usuário percorrem a tela. Ela é construída por (em ordem de
força de sinal):

1. **Tamanho** — elementos maiores são vistos primeiro.
2. **Contraste** — maior diferença de luminosidade/cor contra o fundo chama mais atenção.
3. **Posição** — topo-esquerda (em culturas de leitura ocidental) e centro têm prioridade natural.
4. **Espaço em branco ao redor** — um elemento isolado por espaço se destaca mesmo sem ser maior.
5. **Peso tipográfico/cor** — bold e cor de marca sinalizam importância.

Toda tela deve ter **um** ponto de entrada visual claro (o que o olho vê primeiro). Se dois elementos
competem pelo primeiro lugar, a hierarquia falhou.

## 2. Escaneabilidade

Usuários não leem interfaces, eles escaneiam. Projete para escaneamento:

- Use headings, bullets, ícones e negrito para criar "âncoras" que o olho pode pousar rapidamente.
- Quebre blocos de texto longos com sub-hierarquias (subtítulos a cada 3-4 parágrafos).
- Coloque a informação mais importante no início de frases/labels/linhas de tabela (não enterre o
  dado crítico no meio de uma frase longa).

## 3. Padrões de leitura: F-Pattern e Z-Pattern

- **F-Pattern:** comum em páginas com muito texto/conteúdo denso (dashboards, listagens, artigos). O
  olho varre horizontalmente no topo, depois novamente um pouco mais abaixo (mais curto), depois desce
  verticalmente pela lateral esquerda escaneando o início das linhas. Implicação: coloque a informação
  mais importante nas primeiras palavras de cada linha/label, e nos primeiros elementos do topo.
- **Z-Pattern:** comum em páginas com pouco conteúdo e objetivo único de conversão (landing pages,
  heros). O olho vai do canto superior esquerdo (logo) ao superior direito (CTA/nav), depois
  diagonalmente até o canto inferior esquerdo, e finalmente ao inferior direito (CTA final).
  Implicação: posicione elementos-chave (logo, CTA) nesses quatro pontos de ancoragem.
- Escolha o padrão de acordo com a densidade de conteúdo da tela, não aplique um só por hábito.

## 4. Lei de Hick

**O tempo para tomar uma decisão aumenta com o número e complexidade das opções apresentadas.**

Implicações práticas:
- Reduza o número de CTAs simultâneos com o mesmo peso visual (um primário claro por contexto).
- Em menus/navegação, agrupe itens relacionados em vez de listar tudo linearmente (categorias
  reduzem a carga de decisão, mesmo aumentando o número de cliques).
- Em formulários, mostre campos progressivamente (wizards) em vez de tudo de uma vez, quando o
  formulário é longo/complexo.
- Pricing pages: 3-4 planos, não 8 — cada opção extra tem custo cognitivo real, mensurável em queda
  de conversão.

## 5. Lei de Fitts

**O tempo para atingir um alvo depende da distância até ele e do seu tamanho — alvos maiores e mais
próximos são mais rápidos e fáceis de acertar.**

Implicações práticas:
- Alvos de toque em mobile: mínimo 44×44px (Apple HIG) / 48×48px (Material) de área clicável, mesmo
  que o elemento visual seja menor.
- Ações frequentes/importantes ficam grandes e próximas do fluxo natural do usuário (ex: CTA
  principal maior que ações secundárias).
- Cantos e bordas da tela são "infinitos" em termos de Fitts (o cursor não pode passar do limite) —
  por isso menus em cantos (ex: menu de conta no canto superior direito) são rápidos de acessar.
- Evite colocar ações destrutivas (deletar) fisicamente próximas e do mesmo tamanho que ações comuns
  (editar) — o custo de um erro de mira ali é alto.

## 6. Princípios de Gestalt aplicados a UI

- **Proximidade:** elementos próximos são percebidos como relacionados (base de todo o sistema de
  espaçamento — ver `spacing.md`).
- **Similaridade:** elementos com aparência similar (cor, forma, tamanho) são percebidos como do mesmo
  grupo/tipo — use isso para indicar categorias sem precisar de rótulos extras.
- **Continuidade:** o olho segue linhas e curvas; alinhamentos consistentes (grid) criam uma sensação
  de fluxo mesmo entre elementos não conectados fisicamente.
- **Fechamento (closure):** o cérebro completa formas incompletas — permite simplificar ícones/layouts
  sem desenhar cada detalhe (ex: um card com borda parcial ainda é lido como "card").
- **Figura-fundo:** o que é "conteúdo" (figura) vs. "container" (fundo) precisa ser inequívoco — evite
  contrastes ambíguos onde não fica claro o que está na frente.
- **Uniformidade conectiva (common region):** agrupar elementos dentro de uma borda/fundo compartilhado
  (um card) é o sinal de agrupamento mais forte que existe — mais forte até que proximidade.

## 7. Ritmo, contraste e peso visual

- **Ritmo:** repetição consistente de padrões (espaçamento, tamanho de card, alinhamento) cria uma
  cadência que o olho reconhece como "ordem" mesmo sem processar conscientemente. Quebras de ritmo
  devem ser deliberadas (para chamar atenção a algo específico), nunca acidentais.
- **Contraste:** não é só cor — é a diferença perceptível entre elementos (tamanho, peso, espaço,
  textura). Contraste insuficiente entre elementos de importância diferente é a causa mais comum de
  "essa tela parece toda igual, não sei o que olhar primeiro".
- **Peso visual:** todo elemento tem um "peso" percebido (grande + escuro + saturado = pesado; pequeno
  + claro + neutro = leve). Composições equilibradas distribuem peso de forma intencional — não
  necessariamente simétrica, mas balanceada (como uma balança com pesos diferentes em braços de
  tamanhos diferentes).

## 8. Composição

- Regra dos terços para posicionamento de elementos-chave em heros/imagens (evitar centralização
  excessiva quando um posicionamento assimétrico cria mais dinamismo).
- Alinhamento é a ferramenta mais subestimada de composição: uma tela onde tudo alinha a um eixo
  comum parece ordenada mesmo com elementos de tamanhos muito diferentes.
- Equilíbrio entre densidade e respiro: nenhuma área da tela deve estar "sobrecarregada" enquanto
  outra está vazia sem propósito — a menos que seja intencional (usar vazio para dar destaque a algo).

## 9. Arquitetura da informação

- Antes de desenhar qualquer tela, defina a **árvore de conteúdo**: o que existe, em que hierarquia,
  como se relaciona. Layout visual é a última etapa, não a primeira.
- Nomeação de categorias/menus deve usar a linguagem do usuário, não jargão interno da empresa
  ("Meus Pedidos", não "Gestão de Transações de Fulfillment").
- Teste mental do "3-click rule" com bom senso: informações/ações frequentes devem estar a no máximo
  2-3 interações de distância do ponto de entrada mais comum — mas não sacrifique clareza só para
  reduzir cliques (menos cliques com mais confusão é pior que mais cliques com clareza).

## 10. Fluxos e jornadas

- Mapeie o fluxo completo (não só a tela isolada) antes de desenhar: de onde o usuário vem, o que ele
  sabe/não sabe nesse ponto, para onde vai depois.
- Todo fluxo de múltiplas etapas mostra progresso (steps, barra de progresso) — usuários abandonam
  fluxos onde não sabem quanto falta.
- Sempre existe um caminho de saída/voltar claro — usuários travados sem saber como recuar abandonam a
  tarefa.
- Erros dentro de um fluxo nunca devem "resetar" o progresso do usuário sem necessidade real — preserve
  o que já foi preenchido.

## 11. Microinterações

Uma microinteração tem 4 partes: **gatilho** (ação do usuário) → **regras** (o que acontece) →
**feedback** (o que o usuário vê/sente) → **loop/modo** (o que muda depois).

- Toda ação relevante do usuário merece um feedback proporcional: um clique em um coração/like anima
  levemente (escala + cor), um envio de formulário mostra confirmação clara, um erro vibra/destaca o
  campo problemático.
- Microinterações devem ser **rápidas** (100-300ms) — são confirmações, não performances.
- A ausência de microinteração em pontos-chave (ex: adicionar ao carrinho sem nenhuma resposta visual)
  é percebida, mesmo que o usuário não saiba articular o motivo, como "esse produto parece quebrado".

## 12. Feedback ao usuário

- Todo sistema precisa comunicar 4 estados possíveis de qualquer ação: **disponível, em progresso,
  sucesso, erro** — nunca deixe o usuário sem saber em qual desses estados ele está.
- Erros devem ser específicos e acionáveis ("O CEP informado não foi encontrado", não "Erro ao
  processar").
- Sucesso silencioso é aceitável apenas para ações triviais e frequentes (ex: autosave); ações
  significativas (enviar, publicar, excluir) sempre têm confirmação visível.

## 13. Regras obrigatórias

1. Sempre desenhar a árvore de informação antes do layout visual.
2. Sempre garantir um único ponto de entrada visual claro por tela.
3. Sempre escolher F-Pattern ou Z-Pattern conscientemente de acordo com a densidade de conteúdo.
4. Sempre aplicar a Lei de Hick reduzindo opções simultâneas em decisões críticas (CTA, pricing).
5. Sempre respeitar a Lei de Fitts em tamanho e posição de alvos clicáveis/tocáveis.
6. Sempre usar agrupamento (common region/proximidade) em vez de depender só de espaçamento sutil
   quando a relação entre elementos precisa ser inequívoca.
7. Sempre mapear o fluxo completo antes de desenhar uma tela isolada dentro dele.
8. Sempre fornecer feedback proporcional a toda ação relevante do usuário.
9. Nunca resetar progresso do usuário em um fluxo por causa de um erro recuperável.
10. Sempre justificar decisões de UX ao apresentar o resultado, referenciando o princípio aplicado.

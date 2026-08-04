# UI Patterns — Arquétipos de Página

Enquanto `components.md` documenta peças individuais, este arquivo documenta como compor essas peças
em telas e produtos inteiros, por tipo de negócio. Cada arquétipo tem prioridades de UX diferentes —
aplicar o padrão errado (ex: densidade de landing page em um ERP) é um erro comum a evitar.

## 1. Dashboard / Painel Administrativo (genérico)

**Prioridade:** velocidade de leitura de informação, não estética decorativa.

- Estrutura padrão: sidebar de navegação fixa + header com busca/notificações/conta + área de
  conteúdo com grid de widgets/KPIs no topo e tabelas/gráficos detalhados abaixo.
- Os 3-4 KPIs mais importantes sempre visíveis "acima da dobra", sem scroll, com variação percentual
  (↑/↓) e cor semântica sutil.
- Filtros de período/segmento persistentes no topo da área de conteúdo, afetando todos os widgets
  abaixo simultaneamente (nunca filtros desconectados por widget, exceto quando intencional).
- Ver `dashboards.md` para o guia completo e detalhado deste arquétipo.

## 2. CRM

- Foco em **pessoas e relacionamentos**: listas de contatos/empresas com preview rápido (avatar,
  nome, empresa, status), pipeline visual (kanban) para negociações/deals, timeline de interações por
  contato.
- Tela de detalhe de contato/negócio centralizada com atividades recentes, próximos passos e dados
  estruturados lado a lado (layout de 2 colunas: dados fixos à esquerda/topo, atividade cronológica à
  direita/abaixo).
- Ações rápidas (ligar, e-mail, agendar) sempre acessíveis sem navegar para outra tela.

## 3. ERP

- Foco em **densidade e precisão de dados**: tabelas são o componente central, não cards.
- Navegação por módulos (Financeiro, Estoque, Compras, RH) em sidebar com sub-navegação clara.
- Formulários longos (ex: cadastro de nota fiscal) organizados em seções colapsáveis ou wizard por
  etapas — nunca uma única tela com 40 campos simultâneos sem agrupamento.
- Tabelas com edição inline quando possível (reduz troca de contexto entre listar e editar).
- Tolerância zero para ambiguidade: rótulos de campo explícitos, unidades sempre visíveis (R$, kg,
  un), nunca ícones sem texto em ações críticas.

## 4. Financeiro (painéis, fintech)

- Números são o herói visual: KPIs grandes, `tabular-nums`, cor semântica para positivo/negativo
  (verde/vermelho aplicados com consistência absoluta em todo o produto).
- Gráficos de série temporal como componente central (ver `components.md` seção 7), com comparação de
  período (vs. mês anterior, vs. ano anterior) sempre disponível.
- Extremo cuidado com hierarquia de confiança visual: dados sensíveis (saldo, transações) nunca devem
  parecer "brincalhões" — tipografia mais sóbria, menos motion decorativo, mais precisão.
- Estados de carregamento e erro são especialmente críticos aqui — nunca mostrar um número
  potencialmente desatualizado sem indicar claramente que está carregando/desatualizado.

## 5. SaaS (produto B2B genérico)

- Onboarding guiado nos primeiros acessos (checklist de progresso, tooltips contextuais) — não jogue
  o usuário numa tela vazia sem direção.
- Empty states bem desenhados são especialmente importantes aqui (primeira impressão do produto).
- Hierarquia de planos e limites de uso (quota) visível quando relevante, sem ser invasiva.
- Configurações/settings organizadas por categoria em navegação lateral secundária dentro da própria
  tela de settings.

## 6. Landing Page

Ver `landing-pages.md` para o guia completo. Resumo estrutural:

Hero → prova social (logos de clientes) → problema/solução ou features principais → prova social
detalhada (depoimentos/casos) → pricing (se aplicável) → FAQ → CTA final → footer.

Cada seção existe para mover o visitante um passo adiante na decisão — nunca inclua uma seção "porque
sites costumam ter".

## 7. Portfólio

- O trabalho é o protagonista absoluto — tipografia e UI ficam discretas, quase invisíveis, para não
  competir com as peças exibidas.
- Grid de projetos com imagens de alta qualidade e proporção consistente; hover revela contexto
  (nome do projeto, categoria) sem poluir a visualização em repouso.
- Página de projeto individual conta uma história (contexto → processo → resultado), não é só uma
  galeria de imagens soltas.
- Sobre/contato simples e direto — portfólio não é o lugar para formulários longos.

## 8. Hotéis

- Hero imersivo com imagem/vídeo de altíssima qualidade — a primeira impressão vende a experiência,
  não a lista de comodidades.
- Motor de busca/reserva (datas, hóspedes) sempre acessível, idealmente fixo/sticky após o hero.
- Galeria de quartos com informação clara de preço, capacidade e comodidades, comparável lado a lado.
- Prova social (avaliações, selos) e localização (mapa) próximas à decisão de reserva, não enterradas
  no rodapé.
- Confiança visual é crítica: fotos reais de alta qualidade (nunca stock genérico perceptível),
  políticas de cancelamento claras antes do checkout.

## 9. Imobiliárias

- Busca/filtro é o componente mais usado da experiência inteira: deve ser rápido, com filtros
  relevantes (preço, quartos, localização, tipo) sempre visíveis, não escondidos em um modal extra.
- Card de imóvel: foto de destaque, preço em destaque tipográfico, metadados essenciais (m², quartos,
  vagas) escaneáveis em ícones + número, nunca texto corrido.
- Mapa interativo sincronizado com a lista (hover em um imóvel destaca no mapa e vice-versa) eleva
  significativamente a percepção de qualidade.
- Página de detalhe do imóvel: galeria grande, informações estruturadas, CTA de contato/agendamento
  sempre visível (sticky) durante o scroll.

## 10. Construtoras

- Tom institucional e aspiracional — landing/site foca em confiança, solidez e no empreendimento em
  si (renders, plantas, localização) mais do que em conversão imediata.
- Apresentação de empreendimentos como "produtos" individuais com sua própria mini-landing (plantas,
  metragens, diferenciais, galeria, localização, formulário de interesse).
- Formulário de contato/interesse curto e sempre acessível, mas não agressivo (sem pop-ups
  interruptivos logo na entrada).
- Timeline de obra/entrega quando relevante, comunicando transparência e progresso.

## 11. Restaurantes

- Fotografia de comida é o ativo mais importante — alta qualidade, consistência de estilo/iluminação
  entre todas as fotos do cardápio.
- Cardápio digital organizado por categoria, com preços claros e alérgenos/informações dietéticas
  quando aplicável.
- CTA de reserva/pedido sempre visível e de fácil acesso (sticky em mobile).
- Localização, horário de funcionamento e contato imediatamente visíveis, sem exigir scroll ou busca.
- Tom visual reflete o posicionamento (casual vs. fine dining) através de tipografia, paleta e
  densidade — um restaurante fine dining usa mais espaço em branco e tipografia mais refinada que um
  fast-casual.

## 12. E-commerce

- Grid de produtos com imagem consistente (mesma proporção/fundo), preço, nome e indicador de
  desconto/promoção quando aplicável — informação suficiente para decidir clicar sem excesso.
- Filtros e ordenação sempre visíveis e rápidos de aplicar (idealmente sem reload de página).
- Página de produto: galeria de imagens com zoom, informações de variação (tamanho/cor) claras,
  CTA de compra fixo/sticky ao rolar, prova social (avaliações) próxima à decisão.
- Carrinho e checkout são a parte mais crítica de conversão de todo o produto: minimizar campos,
  mostrar progresso claro (etapas do checkout), nunca surpreender o usuário com custos extras só na
  última etapa.
- Estados de estoque (disponível, últimas unidades, esgotado) sempre visíveis antes da tentativa de
  compra.

## Regras obrigatórias transversais

1. Identificar o arquétipo correto antes de desenhar — a prioridade de UX muda completamente entre
   eles (velocidade de dado vs. emoção vs. confiança vs. conversão).
2. Nunca aplicar padrão de densidade de um arquétipo a outro sem justificativa deliberada.
3. Sempre desenhar a jornada principal do arquétipo (a ação que 80% dos usuários vêm fazer) antes de
   detalhar funcionalidades secundárias.
4. Sempre incluir os estados de sistema (vazio, erro, carregando) específicos de cada tela do
   arquétipo, não só a tela em seu estado "feliz" com dados perfeitos.

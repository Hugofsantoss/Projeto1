# Prompt Library

Biblioteca de prompts de referência — use-os para interpretar pedidos vagos do usuário, expandindo-os
mentalmente para o nível de detalhe abaixo antes de começar a implementar. Também sirva-se deles como
inspiração de perguntas a fazer quando o contexto de negócio estiver realmente ambíguo (ver `SKILL.md`
seção 8). Não são templates para copiar literalmente — são estruturas de raciocínio.

## Como usar esta biblioteca

Quando o usuário pedir algo como "cria uma landing page para minha empresa", trate o pedido como uma
versão comprimida de um dos prompts abaixo. Preencha as lacunas com suposições razoáveis e explícitas
(e pergunte apenas o que for de negócio, não de estética — ver `SKILL.md`), então proceda direto para
a implementação seguindo os arquivos de referência apropriados.

---

## Landing Pages

**1. SaaS B2B genérico**
"Crie uma landing page para um SaaS B2B de [categoria]. Hero com headline focada em resultado
mensurável, prova social de logos logo abaixo, 3 features principais cada uma com seu próprio bloco
visual, seção de 'como funciona' em 3 passos, depoimentos com atribuição real, pricing com 3 planos e
um destaque, FAQ com 6-8 perguntas, CTA final. Densidade média, motion sutil e funcional (nada de
espetáculo), tom de voz direto e confiante. Aplicar `landing-pages.md` e `dashboards.md` (se houver
preview de produto)."

**2. Produto B2C emocional/lifestyle**
"Crie uma landing page para [produto B2C]. Hero cinematográfico com imagem/vídeo de alta qualidade,
headline que vende a transformação/experiência (não a especificação técnica), scroll storytelling com
reveals progressivos, prova social com fotos reais, CTA emocional. Mais espaço em branco, motion mais
expressivo que o padrão B2B, paleta mais quente. Aplicar `landing-pages.md` seções 1, 3 e 6, e
`motion.md` seção 6."

**3. Ferramenta developer-first (estilo Raycast/Linear)**
"Crie uma landing page para uma ferramenta de desenvolvedores. Tom direto sem marketing-speak, modo
escuro como padrão, monoespaçada para elementos técnicos/código de exemplo, glow sutil em elementos de
destaque, motion rápido e preciso (nunca lento). CTA principal para começar a usar gratuitamente/via
CLI, não 'agendar demo'."

## Dashboards

**4. Dashboard financeiro/fintech**
"Crie um dashboard financeiro com 4 KPIs principais (saldo, receita do mês, despesas, variação),
gráfico de série temporal comparando período atual vs. anterior, tabela de transações recentes com
`tabular-nums`, filtro de período persistente no topo. Paleta sóbria, verde/vermelho aplicados
estritamente a positivo/negativo. Modo escuro com o mesmo rigor do claro. Aplicar `dashboards.md` e
`ui-patterns.md` seção 4."

**5. Dashboard de analytics/produto (estilo Vercel/Linear Insights)**
"Crie um dashboard de analytics com KPIs de destaque no topo (visitantes, conversão, tempo médio),
gráfico principal de tendência com comparação de período, tabela detalhada de eventos/páginas
abaixo, filtros de segmento (dispositivo, origem) no header. Densidade alta mas organizada, cor quase
monocromática com um único acento. Aplicar `dashboards.md`."

**6. Painel administrativo genérico (admin panel)**
"Crie um painel administrativo para gerenciar [entidade]. Sidebar com navegação agrupada por seção,
tabela principal com busca/filtro/paginação, ações em linha (editar/excluir), modal/drawer de
criação e edição. Nunca aparência de admin template gratuito — ver `SKILL.md` seção 5 e
`dashboards.md` seção 9 para o que evitar explicitamente."

## CRM

**7. Pipeline de vendas**
"Crie uma tela de CRM com pipeline de negociações em formato kanban (colunas por estágio), cards
compactos com nome do negócio, valor, empresa e avatar do responsável, drag-and-drop entre estágios
com feedback visual claro. Tela de detalhe de negócio com timeline de atividades e dados estruturados
lado a lado. Aplicar `ui-patterns.md` seção 2 e `components.md` seção 19 (Kanban)."

**8. Lista de contatos/empresas**
"Crie uma listagem de contatos com preview rápido (avatar, nome, empresa, status, última interação),
filtros por segmento/status, busca instantânea, e um painel de detalhe (drawer) ao clicar em um
contato mostrando histórico completo de interações."

## ERP

**9. Módulo de estoque**
"Crie uma tela de gestão de estoque com tabela densa de produtos (SKU, nome, quantidade, unidade,
status de reposição), edição inline de quantidade, alertas visuais de estoque baixo, filtros por
categoria/fornecedor. Aplicar `ui-patterns.md` seção 3 — precisão e densidade acima de tudo, unidades
sempre explícitas."

**10. Cadastro de nota fiscal/documento fiscal**
"Crie um formulário de emissão de nota fiscal organizado em seções colapsáveis (dados do destinatário,
itens, impostos, transporte), com adição dinâmica de itens em tabela editável e cálculo automático de
totais. Aplicar `forms.md` seções 3-4 e `ui-patterns.md` seção 3."

## Hotéis

**11. Site institucional de hotel/pousada**
"Crie um site para um hotel com hero imersivo em vídeo/foto de altíssima qualidade, motor de busca de
reserva (datas, hóspedes) sticky após o hero, galeria de tipos de quarto com preço e comodidades
comparáveis, seção de amenidades, avaliações de hóspedes, localização com mapa, CTA de reserva sempre
acessível. Aplicar `ui-patterns.md` seção 8."

## Imobiliárias

**12. Portal de busca de imóveis**
"Crie uma tela de busca de imóveis com filtros sempre visíveis (preço, quartos, tipo, localização),
grid de cards de imóvel com foto, preço em destaque e metadados em ícone+número, mapa interativo
sincronizado com a lista (hover destaca no mapa). Página de detalhe com galeria, informações
estruturadas e CTA de contato sticky. Aplicar `ui-patterns.md` seção 9."

## Construtoras

**13. Site institucional com empreendimentos**
"Crie um site institucional para construtora com hero aspiracional, seção de empreendimentos em
destaque (cards com render, nome, status, região), mini-landing por empreendimento (plantas,
metragens, diferenciais, galeria, formulário de interesse), timeline de obra quando aplicável.
Aplicar `ui-patterns.md` seção 10."

## Restaurantes

**14. Site/cardápio digital de restaurante**
"Crie um site para restaurante com hero de fotografia de comida de alta qualidade, cardápio digital
organizado por categoria com preços e informações dietéticas, CTA de reserva/pedido sempre acessível
(sticky em mobile), localização e horário imediatamente visíveis. Tom visual reflete o posicionamento
(casual vs. fine dining). Aplicar `ui-patterns.md` seção 11."

## Painéis Financeiros

**15. Extrato/relatório financeiro pessoal ou empresarial**
"Crie uma tela de extrato financeiro com saldo em destaque no topo, gráfico de fluxo de
entradas/saídas por período, lista/tabela de transações com categoria, ícone e valor colorido
semanticamente, filtro de período e categoria. `tabular-nums` obrigatório em todos os valores.
Aplicar `ui-patterns.md` seção 4."

## Portfólios

**16. Portfólio de designer/desenvolvedor**
"Crie um portfólio com grid de projetos de imagem consistente, hover revelando nome/categoria sem
poluir a visualização em repouso, página de projeto individual contando uma história (contexto →
processo → resultado), seção sobre/contato simples e direta. UI discreta — o trabalho é o
protagonista. Aplicar `ui-patterns.md` seção 7."

## Formulários e Fluxos

**17. Onboarding de novo usuário (SaaS)**
"Crie um fluxo de onboarding em wizard de 3-4 etapas com progresso visível, cada etapa pedindo apenas
o essencial para aquele momento, possibilidade de pular etapas não críticas, tela final de sucesso com
próximo passo claro (ex: criar primeiro item). Aplicar `forms.md` seção 4."

**18. Checkout de e-commerce**
"Crie um checkout de 3 etapas (entrega, pagamento, confirmação) com resumo do pedido sempre visível
(sticky em desktop), progresso claro, frete calculado o quanto antes (nunca só na etapa final),
campos de pagamento com formatação visual reconhecível. Aplicar `forms.md` seção 7."

## Empresas / Institucional

**19. Site institucional corporativo**
"Crie um site institucional com hero de posicionamento de marca, seção 'sobre' com missão/valores,
áreas de atuação/serviços em grid claro, cases ou clientes em destaque, equipe (se aplicável), contato
com formulário curto. Tom sóbrio e confiável, motion discreto. Aplicar `landing-pages.md` princípios
de Apple/Stripe adaptados a contexto institucional (menos vendas diretas, mais credibilidade)."

## Regras de uso desta biblioteca

1. Trate pedidos vagos do usuário como versões comprimidas destes prompts — expanda mentalmente antes
   de implementar, não peça ao usuário para reescrever o pedido no formato acima.
2. Sempre adapte o prompt de referência à identidade de marca e ao contexto de negócio reais informados
   pelo usuário — nunca aplique o exemplo literalmente sem personalização.
3. Combine múltiplos prompts quando a tarefa cruzar categorias (ex: um SaaS financeiro combina os
   prompts de "SaaS B2B" e "Dashboard financeiro").
4. Sempre finalize consultando `review-checklist.md`, independente de qual prompt guiou a construção.

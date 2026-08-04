# Landing Pages — Nível Apple / Stripe / Vercel / Framer / Linear / Raycast

Este arquivo explica como atingir o **nível de qualidade** dessas empresas através de princípios de
design, nunca copiando sua identidade visual (cores, logotipos, fontes proprietárias, layouts
exatos). O que se extrai de cada referência é um conjunto de comportamentos de design, aplicáveis à
identidade visual própria de cada projeto.

## 1. O que cada referência ensina (princípios, não estilo)

- **Apple:** restrição extrema — um produto, uma mensagem, um herói visual por seção. Espaço em
  branco generoso. Tipografia grande e confiante. Scroll como narrativa cinematográfica (cada seção é
  uma "cena"). Nunca mostra tudo de uma vez.
- **Stripe:** clareza técnica sem perder sofisticação visual. Gradientes sutis e formas geométricas
  abstratas como textura de fundo (nunca fotografia genérica). Densidade de informação alta mas
  organizada — cada seção justifica sua existência com dados/detalhes reais, não promessas vagas.
- **Vercel:** contraste alto (preto/branco puro com uma cor de destaque), monoespaçada para elementos
  técnicos, grid muito visível e geométrico, sensação de "engenharia" — precisão, não enfeite.
- **Linear:** escuro por padrão, gradientes sutis e glow discretos, motion muito refinado e rápido
  (nunca lento/pesado), copy extremamente direta e confiante ("Linear is a better way to build
  products" — uma frase, zero enrolação).
- **Framer:** interatividade como prova de produto — a própria landing page demonstra a capacidade da
  ferramenta através de suas animações e transições, não apenas descreve.
- **Raycast:** minimalismo funcional com personalidade através de detalhes pequenos (ícones
  customizados, micro-ilustrações consistentes), tom de voz "para desenvolvedores por desenvolvedores".

**Como aplicar sem copiar:** escolha 2-3 desses princípios que fazem sentido para o produto do
usuário (nem todo produto deve ser "escuro com glow" só porque Linear é) e aplique-os com a
identidade visual (cores, tipografia, tom) definida para aquele projeto específico.

## 2. Estrutura narrativa (o "roteiro" de scroll)

Uma landing page premium é contada como uma história com começo, meio e fim — não é uma lista de
seções desconexas. Estrutura de referência (adaptar, não seguir cegamente):

1. **Hero** — a promessa central em uma frase. O visitante decide em 3 segundos se continua.
2. **Prova social imediata** (opcional mas poderoso) — logos de clientes/imprensa logo após o hero,
   antes mesmo de explicar o produto, para estabelecer credibilidade cedo.
3. **O problema** (opcional, para produtos que precisam educar o mercado) — nomeie a dor que o
   visitante já sente, para que ele se reconheça.
4. **A solução / features principais** — 3-4 capacidades centrais, cada uma com sua própria "cena"
   (não uma grade genérica de 6 ícones com uma frase cada — dê espaço e visual de verdade para cada
   uma das mais importantes).
5. **Como funciona** (se o produto precisar de explicação) — passo a passo visual, idealmente com
   scroll-driven storytelling (ver `motion.md` seção 6).
6. **Prova social aprofundada** — depoimentos com atribuição real, cases com métricas.
7. **Pricing** (se aplicável) — ver `components.md` seção 18.
8. **FAQ** — objeções finais antes da decisão.
9. **CTA final** — repetição da promessa central + ação, geralmente com menos fricção visual ao redor
   (seção limpa, foco total na conversão).
10. **Footer** — ver `components.md` seção 4.

Nem toda landing page precisa de todas essas seções — a estrutura serve à narrativa do produto
específico, corte o que não agregar.

## 3. O hero como decisão mais importante da página

- A headline deve comunicar o **resultado/benefício**, não a lista de features ("Feche negócios 3x
  mais rápido", não "CRM com automação, pipeline e relatórios").
- Subheadline de uma frase esclarece **para quem** é e **como** funciona, sem repetir a headline.
- O visual de suporte (produto real, não ilustração genérica de estoque) prova a promessa
  imediatamente — mostrar é sempre mais forte que descrever.
- Evite headlines genéricas que serviriam para qualquer produto do mesmo setor ("A melhor solução
  para o seu negócio") — teste: se a frase pudesse estar no site de 5 concorrentes sem mudar nada,
  está fraca demais.

## 4. Copy de landing page

- Cada seção tem um único objetivo de comunicação — não misture 3 mensagens em um bloco de texto.
- Prefira frases curtas e diretas a parágrafos longos explicativos — a landing page vende, não
  documenta (documentação vive em outro lugar).
- CTAs específicos por contexto: "Começar gratuitamente" no topo (baixa fricção), "Falar com vendas"
  perto do pricing enterprise (alta consideração) — nunca o mesmo texto de botão genérico em todo
  lugar.
- Números e especificidade constroem confiança mais que adjetivos ("Processамos 2M+ transações por
  mês" vence "Processamos muitas transações com segurança").

## 5. Uso de motion em landing pages

- Reserve o motion mais expressivo (scale grande, parallax, scroll storytelling elaborado) para o
  hero e para 1-2 seções de destaque — não aplique a mesma intensidade em toda a página, ou a página
  toda parece "ocupada" e cansa antes do fim.
- Ver `motion.md` seções 6-8 para storytelling de scroll, sticky sections e shared layout.
- Elementos de prova social (logos, depoimentos) usam motion discreto (fade simples) — eles existem
  para dar credibilidade rápida, não para competir visualmente com o herói da página.

## 6. Densidade e respiração

- Landing pages premium usam **muito mais espaço em branco** do que a intuição de "preencher a tela"
  sugere. Seções com 96-160px de espaço vertical entre si (ver `spacing.md` seção 2) são comuns em
  Apple/Linear — parece "vazio" no editor, mas lê como confiante e caro no navegador real.
- Nunca comprima uma landing page institucional (hotéis, imobiliárias, construtoras) na mesma
  densidade de um dashboard — são contextos emocionais/de decisão, não de trabalho produtivo (ver
  `ui-patterns.md` para as diferenças por setor).

## 7. Performance em landing pages

- LCP é especialmente crítico aqui (primeira impressão = hero) — otimizar a imagem/vídeo do hero
  agressivamente (ver `performance.md`), nunca deixar o elemento mais importante da página ser também
  o mais lento a aparecer.
- Vídeos de fundo de hero: comprimidos, sem áudio, com poster estático de fallback, e pausados quando
  fora da viewport.

## 8. Regras obrigatórias

1. Nunca copiar cor, fonte proprietária ou layout exato de uma marca de referência — extrair apenas
   princípios e reaplicar com identidade própria.
2. Sempre estruturar a página como narrativa de scroll com propósito por seção, nunca uma lista
   arbitrária de blocos.
3. Sempre fazer a headline do hero comunicar resultado/benefício, nunca apenas a categoria do produto.
4. Sempre variar a intensidade de motion pela importância da seção — não uniformizar tudo no mesmo
   nível de espetáculo.
5. Sempre usar espaço em branco generoso entre seções de landing page (ver escala em `spacing.md`).
6. Sempre priorizar performance do hero (LCP) como se fosse parte da qualidade visual, porque é.
7. Sempre variar o CTA de acordo com o nível de consideração da seção onde ele aparece.
8. Nunca usar fotografia de banco de imagens genérica e reconhecível como visual de produto real.

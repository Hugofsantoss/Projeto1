# Tipografia

## 1. Filosofia

Tipografia é 80% do trabalho visual de qualquer interface de produto — mais do que cor, mais do que
ilustração. Produtos como Linear, Stripe e Vercel parecem "premium" antes de qualquer outra coisa por
causa da disciplina tipográfica: poucas famílias, hierarquia clara, espaçamento entre linhas correto,
peso usado com intenção.

## 2. Escolha de fonte

- **Uma família sans-serif de alta qualidade** para 95% da interface (Inter, Geist, General Sans,
  Söhne, ou equivalente — fontes variáveis são preferíveis por permitirem pesos intermediários e
  ajuste fino de tracking).
- **Uma família monoespaçada** para dados técnicos: código, números tabulares em dashboards
  financeiros, IDs, hashes (JetBrains Mono, IBM Plex Mono, Geist Mono).
- Evite misturar mais de 2 famílias em um produto. Um terceiro tipo "de destaque" (serifada para
  headlines editoriais, por exemplo) só se o produto tiver uma razão editorial clara (blog, revista,
  marca com personalidade forte) — nunca em dashboards/SaaS puro.
- Prefira fontes com suporte nativo a múltiplos pesos (300-700) e itálico verdadeiro, não sintético.

## 3. Escala tipográfica

Use uma escala modular (razão ~1.2–1.25 entre passos), nunca tamanhos arbitrários. Ver escala
completa em `design-tokens.json → typography.scale`. Resumo de uso:

| Token | Tamanho | Uso |
|---|---|---|
| `xs` | 12px | legendas, labels de badge, metadados de tabela |
| `sm` | 14px | texto secundário, inputs, itens de menu |
| `base` | 16px | corpo de texto padrão — nunca vá abaixo disso para parágrafos longos |
| `lg` | 18px | corpo destacado, subtítulos de card |
| `xl`–`2xl` | 20-24px | títulos de seção, títulos de card |
| `3xl`–`4xl` | 30-36px | títulos de página |
| `5xl`–`6xl` | 48-60px | headlines de landing page |
| `7xl`–`8xl` | 72-96px | hero cinematográfico, declaração de marca |

**Regra:** nunca use mais de 5-6 tamanhos distintos numa única tela. Excesso de tamanhos diferentes é
o sintoma nº1 de hierarquia mal pensada.

## 4. Peso (font-weight)

- `400 (regular)` — corpo de texto, parágrafos.
- `500 (medium)` — labels, itens de navegação, texto de botão secundário, ênfase leve.
- `600 (semibold)` — títulos de card, subtítulos, texto de botão primário.
- `700 (bold)` — títulos de página, headlines, números de destaque (KPIs).
- Evite `300 (light)` para texto pequeno (perde legibilidade em telas de baixa densidade de pixel) —
  reserve light apenas para headlines muito grandes (48px+) onde o peso visual do glifo grande já
  compensa.
- Nunca use `bold` (700) em blocos de texto corrido longos — cansa a leitura. Bold é para pontos de
  ênfase, não parágrafos inteiros.

## 5. Altura de linha (line-height)

- Corpo de texto (14-16px): `1.5` a `1.6` × o tamanho da fonte — essencial para legibilidade de
  parágrafos.
- Títulos grandes (30px+): `1.1` a `1.2` — títulos grandes com line-height de parágrafo parecem
  "soltos" e sem coesão.
- UI compacta (labels, botões, itens de tabela): `1.2` a `1.4`.
- Regra geral: quanto maior a fonte, menor a razão de line-height necessária (glifos grandes já têm
  espaço interno suficiente).

## 6. Tracking (letter-spacing)

- Títulos grandes (30px+): tracking levemente negativo (`-0.02em` a `-0.03em`) — aproxima as letras e
  dá sensação de peso/confiança tipográfica (padrão em Linear, Vercel, Stripe).
- Corpo de texto (14-16px): tracking neutro (`0em`) a levemente positivo.
- Texto todo em maiúsculas (labels, eyebrows, badges): sempre tracking positivo (`0.05em` a `0.1em`) —
  maiúsculas sem tracking extra parecem apertadas e difíceis de escanear.

## 7. Hierarquia tipográfica

Uma página bem tipografada tem no máximo 4 níveis de hierarquia de texto claramente distinguíveis:

1. **Título da página/seção** — maior tamanho, peso semibold/bold.
2. **Subtítulo/descrição** — tamanho médio, peso regular, cor secundária (neutro 600).
3. **Corpo/label** — tamanho base, peso regular ou medium.
4. **Metadado/legenda** — menor tamanho, cor terciária (neutro 400-500).

Cada nível deve ser distinguível por **pelo menos duas** variáveis (tamanho + peso, ou tamanho + cor)
— nunca dependa só de um pixel de diferença de tamanho para separar níveis.

## 8. Largura de linha (measure)

- Parágrafos de leitura longa: 60-75 caracteres por linha (`max-width: 65ch` é um bom padrão).
- Textos muito largos (>90ch) cansam o olho ao pular de linha; textos muito estreitos (<45ch) quebram
  o ritmo de leitura com quebras excessivas.
- Headlines curtas (hero, títulos) não seguem essa regra — podem ocupar a largura do container.

## 9. Números e dados

- Em dashboards e tabelas financeiras, use `font-variant-numeric: tabular-nums` para que números
  alinhem verticalmente em colunas (essencial para comparação visual rápida de valores).
- KPIs de destaque (métricas grandes) usam peso bold/semibold e, se possível, a fonte mono ou uma
  variante com números "old-style" desabilitados (números todos na mesma altura de caixa).
- Sempre formate números grandes com separador de milhar apropriado ao locale do usuário.

## 10. Texto em componentes

- **Botões:** `sm`-`base`, peso `medium`-`semibold`, nunca `regular` (peso leve em botão reduz a
  percepção de "clicável").
- **Labels de formulário:** `sm`, peso `medium`, cor de texto secundária ou primária (nunca terciária
  — precisa ser legível de imediato).
- **Placeholder:** cor terciária, nunca peso diferente do texto real do input (evitar itálico em
  placeholder — parece datado).
- **Links inline:** cor de marca ou sublinhado, nunca só uma leve diferença de cor sem outro indicador
  — precisa ser obviamente clicável.

## 11. Regras obrigatórias

1. Nunca usar mais de 2 famílias tipográficas (+1 opcional editorial) em um produto.
2. Sempre usar uma escala modular definida — nunca tamanhos de fonte arbitrários fora da escala.
3. Nunca usar mais de 5-6 tamanhos de fonte distintos em uma única tela.
4. Sempre aplicar tracking negativo em headlines grandes (30px+).
5. Sempre usar `tabular-nums` em números que aparecem em colunas/comparação.
6. Nunca usar peso bold (700) em blocos de parágrafo longos.
7. Sempre limitar parágrafos de leitura a 60-75 caracteres de largura.
8. Sempre distinguir níveis de hierarquia por no mínimo duas variáveis tipográficas simultâneas.
9. Nunca usar itálico sintético (fake) — apenas itálico real da família tipográfica, se disponível.
10. Sempre testar a legibilidade do corpo de texto em 16px real antes de considerar aceitável menor.

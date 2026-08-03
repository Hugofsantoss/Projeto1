# Cores

## 1. Filosofia

Interfaces premium usam cor com **restrição**. A regra prática: uma cor de marca, uma escala de
neutros (9-11 tons), e 4 cores semânticas (success/warning/danger/info) — e é isso. Se uma tela
parece "colorida demais", ela quase sempre está errada, não "vibrante".

Cor no nível Apple/Stripe/Linear serve para:
1. Guiar atenção (uma CTA, um estado ativo) — nunca decorar.
2. Comunicar significado (erro é vermelho, sucesso é verde) — consistentemente.
3. Estabelecer hierarquia (texto primário mais escuro/contrastado que secundário).

## 2. Anatomia de uma escala de cor

Toda cor usada no sistema (marca e neutros) deve existir como uma **escala de 10-11 tons**, não como
um valor único. Isso permite compor: fundo sutil, borda, texto, hover, active, tudo com a mesma
"família" de cor.

```
50   — fundo muito sutil (chips, alertas leves)
100  — fundo sutil
200  — borda sutil / hover de fundo sutil
300  — borda default
400  — ícones secundários, placeholder
500  — cor "base" da marca — usar com moderação, é a mais saturada
600  — texto sobre fundo claro / estado hover de botão sólido
700  — estado active/pressed
800  — texto de alto contraste em fundo claro
900  — texto quase preto
950  — quase preto puro (só para casos extremos)
```

Gere escalas com uma ferramenta perceptualmente uniforme (OKLCH/HSL ajustado), não interpolação RGB
ingênua — interpolação RGB cria tons "sujos"/dessaturados no meio da escala.

## 3. Cor de marca (brand)

- Escolha **uma** cor de marca (500 como base) e derive a escala inteira a partir dela.
- Use a cor de marca no máximo em: CTA primário, links, estado ativo/selecionado, ícones de destaque,
  gráficos de dado principal. Não pinte fundos grandes inteiros com a cor 500 (cansa visualmente) —
  reserve fundos amplos para tons 50/100 da escala, ou para neutros.
- Em produtos B2B/SaaS sérios, prefira tons de marca mais frios e contidos (azuis, roxos escuros,
  verde-petróleo). Em produtos B2C emocionais, há mais liberdade para calor e saturação.

## 4. Neutros

- A escala de neutros é o que você mais vai usar (80%+ da interface é neutro: fundo, texto, bordas).
- Neutros **nunca são cinza puro** (`#808080`) — devem ter uma leve temperatura (levemente azulada
  para produtos "tech/frios", levemente quente/warm para produtos editoriais/humanos). Isso é o que
  faz uma paleta parecer "desenhada" em vez de "padrão do sistema operacional".
- Regra prática de contraste de texto sobre fundo claro:
  - Texto primário: neutro 900 sobre fundo 0/50.
  - Texto secundário: neutro 600.
  - Texto terciário/placeholder: neutro 400 (nunca abaixo disso para texto legível).
  - Bordas: neutro 200 (sutil) a 300 (default) — nunca neutro 400+ para borda (fica pesado demais).

## 5. Modo escuro

Modo escuro **não é** a paleta clara invertida bit a bit. Regras específicas:

- Fundo base não é preto puro (`#000000`) — use um neutro muito escuro com leve tom (`#0a0a0b` a
  `#18181b`). Preto puro em telas OLED cria contraste excessivo e "vibra" contra elementos claros.
- Superfícies elevadas (cards, modais) em modo escuro ficam **mais claras** que o fundo (o oposto da
  lógica de sombra do modo claro) — elevação em dark mode se comunica por *luminosidade*, não sombra.
- Reduza a saturação de cores de marca/semânticas em ~10-15% em modo escuro — cores muito saturadas
  "brilham" desconfortavelmente sobre fundo escuro.
- Sombras quase não funcionam em modo escuro (baixo contraste contra fundo escuro) — substitua ou
  complemente por bordas sutis de 1px (`border-subtle`).
- Sempre teste os dois modos lado a lado antes de finalizar — nunca projete só em claro e "inverta"
  depois.

## 6. Cores semânticas

| Papel | Uso | Regra |
|---|---|---|
| `success` | confirmações, estados positivos, métricas em alta | verde — nunca reutilizar para "ativo" genérico |
| `warning` | atenção, ações reversíveis com risco, métricas neutras-negativas | âmbar/laranja — nunca vermelho |
| `danger` | erros, ações destrutivas, métricas em queda | vermelho — reservar exclusivamente para isso |
| `info` | dicas, novidades, estados neutros informativos | azul distinto do azul de marca (se a marca for azul) |

- Nunca reaproveite a cor de marca como cor de "sucesso" só porque ambas são "positivas" — usuários
  associam a cor de marca a ações da marca, não a status do sistema.
- Cada cor semântica também precisa de sua mini-escala (subtle/default/strong) para compor fundo de
  alerta + borda + texto com a mesma família tonal (ver `design-tokens.json → color.semantic`).

## 7. Contraste e acessibilidade de cor

- Texto normal (abaixo de 18px ou 14px bold): contraste mínimo **4.5:1** contra o fundo (WCAG AA).
- Texto grande (18px+ ou 14px+ bold): mínimo **3:1**.
- Elementos de UI não-textuais que carregam significado (borda de input, ícone de estado): mínimo
  **3:1** contra o fundo adjacente.
- **Nunca comunique informação apenas por cor.** Erro precisa de ícone + texto, não só borda vermelha;
  gráficos precisam de padrão/label além de cor para diferenciar séries (daltonismo afeta ~8% dos
  homens).
- Valide contraste real com ferramenta (não "no olho") sempre que definir uma nova combinação
  cor-de-texto/cor-de-fundo.

## 8. Cor em dados (gráficos e visualizações)

- Use uma paleta categórica de no máximo 6-8 cores distintas e testadas para diferenciação (evitar
  vermelho/verde adjacentes sem outro diferenciador, por daltonismo).
- Para dados sequenciais (ex: intensidade, quantidade), use uma escala de um único matiz variando em
  luminosidade — não um arco-íris.
- Para dados divergentes (ex: variação negativa/positiva), use duas escalas opostas convergindo para
  um neutro no centro (ex: vermelho → cinza → verde).
- Mantenha as cores de gráfico consistentes entre telas: se "Receita" é azul em um dashboard, é azul
  em todos os outros gráficos do mesmo produto.

## 9. Regras obrigatórias

1. Nunca usar mais de 1 cor de marca + neutros + 4 semânticas como paleta funcional de um produto.
2. Sempre derivar cada cor como escala de 10-11 tons, nunca como valor único isolado.
3. Sempre validar contraste mínimo AA antes de finalizar qualquer combinação texto/fundo.
4. Nunca usar preto puro/branco puro para texto ou fundo — sempre tons ajustados da escala de neutros.
5. Sempre projetar e testar modo claro e escuro juntos, nunca um só e "inverter" depois.
6. Nunca comunicar estado ou dado exclusivamente por cor sem redundância (ícone, texto, padrão).
7. Sempre reduzir saturação de cores fortes em ~10-15% quando adaptadas para modo escuro.
8. Sempre manter cores de dado (gráficos) consistentes entre todas as telas do mesmo produto.
9. Nunca usar cor de marca como fundo sólido em áreas grandes (>30% da viewport) sem necessidade forte.
10. Sempre reservar vermelho exclusivamente para erro/perigo — nunca usar para outro propósito.

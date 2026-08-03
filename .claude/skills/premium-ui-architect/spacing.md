# Espaçamento

## 1. Filosofia

Espaço em branco não é "espaço vazio desperdiçado" — é o elemento de design mais barato e mais
poderoso para criar hierarquia, agrupamento e sensação de qualidade. Produtos premium usam mais
espaço, não menos, e usam esse espaço com um sistema rígido, não aleatoriamente.

## 2. Escala base

Escala em múltiplos de 4px (com 2px disponível para ajustes finos pontuais). Nunca usar valores fora
da escala (`padding: 13px`, `margin: 22px`). Ver escala completa em `design-tokens.json → spacing`.

```
2px  — ajuste óptico fino (ex: alinhar ícone com texto)
4px  — espaço mínimo entre elementos muito relacionados (ícone + label)
8px  — espaço entre elementos relacionados (itens de uma lista compacta)
12px — padding interno de componentes pequenos (badge, chip)
16px — padding padrão de componentes (botão, input, card compacto)
24px — espaço entre blocos relacionados dentro de uma seção
32px — espaço entre subseções
48px — espaço entre seções principais (mobile)
64px — espaço entre seções principais (desktop)
96px — espaço entre grandes blocos de landing page
128px+ — respiração entre seções hero/narrativas em landing pages
```

## 3. Lei da proximidade aplicada a espaçamento

Este é o princípio mais importante de todo o arquivo: **a distância entre dois elementos comunica o
grau de relação entre eles.** Se o espaço entre um label e seu input é igual ao espaço entre esse
input e o próximo campo do formulário, o usuário não consegue distinguir visualmente onde um campo
termina e o outro começa.

Regra prática: espaçamento entre elementos relacionados deve ser **visivelmente menor** (idealmente
metade ou menos) que o espaçamento entre grupos não relacionados.

```
Exemplo correto (formulário):
Label            ← 4px
Input                     
                 ← 24px (espaço entre campos)
Label
Input
                 ← 48px (espaço entre seções do formulário)
Título da próxima seção
```

## 4. Ritmo vertical

- Escolha uma unidade de ritmo (geralmente a altura de linha do corpo de texto, ex: 24px) e alinhe
  blocos de conteúdo a múltiplos dessa unidade sempre que possível — cria uma sensação subliminar de
  ordem, mesmo que o usuário não consiga articular por quê.
- Em páginas de conteúdo longo (blog, documentação), isso é especialmente perceptível: títulos,
  parágrafos e imagens que "batem" num grid vertical parecem editorialmente cuidados.
- Em dashboards, ritmo vertical consistente entre linhas de tabela/lista é o que faz uma tabela densa
  parecer organizada em vez de esmagada.

## 5. Espaçamento e densidade por contexto

| Contexto | Padding interno de card | Gap entre itens | Espaço entre seções |
|---|---|---|---|
| Landing page | 32-48px | 24-32px | 96-160px |
| Dashboard/produto | 16-24px | 12-16px | 32-48px |
| Tabela densa | 8-12px (célula) | — | 24-32px |
| Formulário | 16-24px | 16-24px (entre campos) | 32-48px (entre seções) |
| Modal/dialog | 24px | 16px | — |

## 6. Espaçamento negativo e sobreposição

- Sobreposição intencional (avatares empilhados, cards com leve overlap, elementos que "vazam" do
  container) é uma técnica premium quando usada com propósito — comunica agrupamento ou dinamismo.
- Nunca sobreponha elementos de forma acidental (texto colado em borda de card por falta de padding)
  — isso é erro, não estilo.

## 7. Padding assimétrico

- Nem todo padding precisa ser igual nos 4 lados. Um card com imagem de topo "sangrando" até a borda
  (padding-top: 0) mas com padding lateral/inferior de 24px é um padrão comum e intencional.
  Confirme que a assimetria é proposital e não um esquecimento.
- Texto dentro de botões costuma ter padding horizontal maior que vertical (ex: `py-2.5 px-5`) — a
  proporção áurea aproximada entre os dois eixos faz o botão parecer bem proporcionado, não "quadrado".

## 8. Espaço em branco como ferramenta de foco

- Ao querer destacar um elemento (CTA principal, número de KPI), aumentar o espaço vazio ao redor dele
  é frequentemente mais eficaz que aumentar seu tamanho ou mudar sua cor.
- Isso é especialmente verdadeiro em landing pages de produtos premium (Apple, Linear): o hero
  raramente está "cheio" — ele tem uma âncora central cercada de espaço generoso.

## 9. Regras obrigatórias

1. Sempre usar a escala de espaçamento de múltiplos de 4px — nunca valores arbitrários.
2. Sempre garantir que o espaçamento entre elementos relacionados seja visivelmente menor que entre
   grupos não relacionados (lei da proximidade).
3. Sempre ajustar densidade de espaçamento ao contexto (landing vs. dashboard vs. tabela).
4. Nunca deixar espaçamento vertical entre seções aleatório — usar sempre os mesmos valores para o
   mesmo tipo de transição de seção.
5. Sempre revisar padding interno de componentes (especialmente botões e cards) para garantir
   proporção equilibrada entre eixo horizontal e vertical.
6. Sempre considerar espaço em branco como primeira ferramenta de destaque antes de recorrer a cor ou
   tamanho.
7. Nunca deixar texto colado em bordas de container por ausência de padding.

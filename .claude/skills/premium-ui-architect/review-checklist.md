# Review Checklist

Checklist obrigatório de revisão final. Antes de considerar qualquer entrega de UI concluída, percorra
as seções aplicáveis à tarefa (nem toda tarefa toca todas as seções — mas os itens que se aplicam são
inegociáveis). Este checklist contém mais de 200 itens organizados por área. Use-o como uma lista real,
não como leitura passiva.

## A. Design System e Tokens (1-15)
1. Todos os valores de cor usados vêm da paleta de tokens do projeto — nenhum hex solto no código.
2. Todos os espaçamentos usam a escala de 4px — nenhum valor arbitrário.
3. Todos os `border-radius` vêm da escala de radius definida.
4. Todas as sombras vêm da escala de sombra definida — nenhum `box-shadow` inventado ad-hoc.
5. Radius de elementos filhos nunca é maior que o radius do elemento pai.
6. Hierarquia de z-index respeita os 8 níveis definidos — nenhum `z-index` mágico solto.
7. Não há mistura de mais de uma cor de marca funcionando como "principal" na mesma tela.
8. Cores semânticas (success/warning/danger/info) são usadas apenas para seu propósito correto.
9. Densidade de espaçamento é apropriada ao contexto (landing vs. dashboard vs. tabela).
10. Modo claro e escuro foram ambos verificados, não só um deles.
11. Nenhum elemento tem aparência de template genérico (sombra padrão, azul #007bff, cinza cru).
12. Tokens de tipografia (tamanho/peso/altura de linha) seguem a escala definida.
13. Nenhum valor mágico repetido em múltiplos lugares sem virar token/constante.
14. O design system aplicado é consistente com o restante do projeto (não um sistema paralelo novo).
15. Ícones pertencem todos à mesma biblioteca/estilo visual.

## B. Hierarquia Visual e UX (16-35)
16. Existe um único ponto de entrada visual claro por tela.
17. A informação mais importante está posicionada de acordo com F-Pattern ou Z-Pattern conforme o
    contexto (denso vs. conversão).
18. Não há mais de um elemento com "destaque máximo" competindo por atenção simultaneamente.
19. O agrupamento por proximidade/common region está correto (relacionados perto, não-relacionados
    distantes).
20. Alinhamento consistente a um grid/eixo em toda a tela.
21. A árvore de informação foi pensada antes do layout visual (não um layout ad-hoc).
22. O fluxo completo (de onde vem, para onde vai) foi considerado, não só a tela isolada.
23. Toda ação relevante do usuário tem feedback visual proporcional.
24. Erros são específicos e acionáveis, nunca genéricos.
25. Fluxos multi-etapa mostram progresso claro.
26. Existe sempre um caminho de saída/voltar visível em fluxos.
27. Nenhum progresso do usuário é perdido por erro recuperável.
28. Decisões de UX podem ser justificadas por um princípio (Hick, Fitts, Gestalt, etc.).
29. Alvos clicáveis seguem a Lei de Fitts (tamanho e proximidade adequados à frequência de uso).
30. Número de opções simultâneas em decisões críticas foi reduzido (Lei de Hick).
31. Densidade de informação é apropriada ao arquétipo de página (ver `ui-patterns.md`).
32. O texto usa a linguagem do usuário, não jargão interno.
33. A nomeação de menus/categorias é clara e sem ambiguidade.
34. Não há seção "porque sites costumam ter" sem propósito real na página.
35. A tela foi validada mentalmente do ponto de vista de um usuário novo, sem contexto prévio.

## C. Tipografia (36-50)
36. No máximo 2 famílias tipográficas (+1 opcional editorial) em uso.
37. No máximo 5-6 tamanhos de fonte distintos na tela.
38. Hierarquia de texto usa no mínimo duas variáveis distintas por nível (tamanho+peso ou
    tamanho+cor).
39. Line-height apropriado ao contexto (maior em corpo de texto, menor em headlines grandes).
40. Tracking negativo aplicado a headlines grandes (30px+).
41. `tabular-nums` aplicado a números em colunas/comparação.
42. Nenhum bloco de parágrafo longo em peso bold.
43. Parágrafos de leitura limitados a 60-75 caracteres de largura.
44. Nenhum itálico sintético — apenas itálico real da família.
45. Placeholder nunca substitui label.
46. Texto em maiúsculas sempre com tracking positivo.
47. Contraste de texto validado (não só "no olho").
48. Textos longos têm tratamento de overflow (truncamento com tooltip, wrap correto).
49. Números formatados com separador de milhar apropriado ao locale.
50. Legibilidade do corpo de texto testada em tamanho real (16px), não só reduzida no design.

## D. Cores (51-65)
51. Contraste mínimo AA (4.5:1 texto normal, 3:1 texto grande/UI) validado com ferramenta real.
52. Nenhuma informação comunicada exclusivamente por cor.
53. Preto/branco puro evitados para texto/fundo — tons ajustados usados.
54. Escala de cor de marca e neutros com 10-11 tons, não valores únicos isolados.
55. Vermelho reservado exclusivamente para erro/perigo.
56. Cores de gráfico consistentes entre todas as telas do mesmo produto.
57. Paleta categórica de gráfico testada para diferenciação por daltonismo.
58. Cor de marca não ocupa fundos grandes (>30% da viewport) sem necessidade forte.
59. Saturação de cores reduzida apropriadamente em modo escuro.
60. Elevação em modo escuro comunicada por luminosidade, não só sombra.
61. Bordas sutis usadas em modo escuro onde sombra não é suficiente.
62. Estados de erro/sucesso/aviso usam a mini-escala semântica correta (subtle/default/strong).
63. Nenhuma cor "solta" fora da paleta definida do projeto.
64. Paleta é restrita (marca + neutros + 4 semânticas), não "arco-íris".
65. Cor de texto secundário/terciário segue a hierarquia de neutros definida.

## E. Espaçamento e Layout (66-78)
66. Espaçamento entre elementos relacionados é visivelmente menor que entre grupos não relacionados.
67. Ritmo vertical consistente em conteúdo denso/editorial.
68. Padding interno de componentes (especialmente botões) tem proporção equilibrada.
69. Nenhum texto colado em borda de container por ausência de padding.
70. Grid de layout consistente (mesmo número de colunas/gap ao longo da mesma seção).
71. `max-width` de conteúdo definido para telas muito largas (2xl+).
72. Sobreposições de elementos são intencionais, não acidentais.
73. Espaço em branco usado como ferramenta de destaque antes de recorrer só a cor/tamanho.
74. Densidade de espaçamento setorial (landing vs. produto vs. tabela) respeitada.
75. Alturas de card consistentes dentro da mesma linha de grid.
76. Nenhuma quebra de layout entre 375px e 1920px de largura.
77. Gutter lateral do container apropriado ao breakpoint.
78. Alinhamento óptico correto entre ícones e texto adjacente.

## F. Componentes (79-105)
79. Todo componente interativo tem os 9 estados obrigatórios definidos (default, hover, focus,
    active, disabled, loading, error, selected, empty).
80. Botões seguem a hierarquia correta (máx. 1 primary visível por contexto de decisão).
81. Inputs têm label visível, não dependem só de placeholder.
82. Modais têm focus trap e retorno de foco ao fechar.
83. Modais fecham com Esc e clique fora (exceto confirmação destrutiva).
84. Dropdowns/menus fecham ao clicar fora e com Esc.
85. Tabelas têm cabeçalho sticky em listas longas.
86. Tabelas têm estado vazio, de erro e de carregamento tratados.
87. Cards clicáveis têm cursor pointer e hover no container inteiro, não só no texto.
88. Badges usadas apenas para texto curto (1-3 palavras).
89. Gráficos têm tooltip ao hover com valor exato.
90. Gráficos têm estado vazio tratado (sem dados) com mensagem clara.
91. Skeletons espelham a estrutura real do conteúdo que vão substituir.
92. Empty states têm ilustração/ícone + mensagem + ação clara.
93. Empty state diferencia "novo" de "filtro sem resultado".
94. Páginas de erro/404 têm ação de retorno clara.
95. Erros técnicos (500) não expõem stack trace ao usuário final.
96. Tela de login tem link "esqueci senha" visível.
97. Cadastro pede o mínimo de informação necessária no momento.
98. Kanban tem feedback visual claro de drag-and-drop.
99. Accordion anima altura suavemente, não com `display: none` abrupto.
100. Tabs têm indicador de aba ativa claro e consistente.
101. Timeline diferencia visualmente eventos concluídos de eventos em progresso.
102. Pricing tem no máximo 3-4 planos visíveis com um único destaque.
103. Testimonials usam atribuição real (nome, cargo, foto), não genérica.
104. Drawer usado quando contexto da tela de fundo precisa ser mantido; modal caso contrário.
105. Nenhum componente usa aparência "de fábrica" de biblioteca sem tematização ao design system.

## G. Motion e Animação (106-120)
106. Toda animação responde a uma função clara (relação espacial, feedback, hierarquia, continuidade,
     marca).
107. Microinterações têm duração abaixo de ~250ms.
108. Easing correto por direção (ease-out entrando, ease-in saindo).
109. Nenhuma curva `linear` usada em movimento de entrada/saída de UI.
110. Stagger aplicado em listas/grids que aparecem simultaneamente (30-80ms de delay).
111. Nenhum elemento com motion "amplo" competindo com outro na mesma tela.
112. `prefers-reduced-motion` respeitado — motion reduzido/removido quando ativo.
113. Cursor customizado e mouse-follow desabilitados em touch devices.
114. Parallax é sutil (10-30% de diferença de velocidade), não exagerado.
115. GSAP usa `gsap.context()` + `ctx.revert()` para limpeza em componentes React.
116. Scroll storytelling estruturado em beats deliberados, não fade genérico repetido.
117. Transições de página mantêm ao menos um elemento ancorado quando possível.
118. Loading states usam motion contínuo sutil (shimmer/pulse), nunca abrupto.
119. Nenhum conteúdo pisca mais de 3 vezes por segundo.
120. Animações usam `transform`/`opacity` (compositadas), não `width`/`top`/`left` diretos.

## H. Acessibilidade (121-140)
121. Contraste mínimo AA validado em todo texto e elemento funcional.
122. Nenhum `outline: none` sem substituto de foco visível equivalente.
123. Elementos semânticos nativos usados antes de recorrer a ARIA.
124. `aria-label` presente em botões de ícone sem texto visível.
125. `aria-expanded` presente em elementos que abrem/fecham.
126. `aria-live` usado em regiões que atualizam dinamicamente.
127. Navegação 100% possível apenas por teclado (Tab, Shift+Tab, Enter, Esc, setas).
128. Ordem de foco corresponde à ordem visual/lógica.
129. Focus trap implementado corretamente em modais/drawers.
130. Foco retorna ao elemento de origem ao fechar modal/drawer.
131. Toda imagem informativa tem `alt` descritivo; decorativas têm `alt=""`.
132. Todo input de formulário tem label associado corretamente.
133. Hierarquia de headings (h1-h6) sem pular níveis.
134. Landmarks HTML (`header`, `nav`, `main`, `footer`) usados corretamente.
135. Erros de formulário associados ao campo via `aria-describedby`.
136. Nenhuma informação comunicada exclusivamente por cor (reforço redundante com ícone/texto).
137. Alvos de toque com no mínimo 44×44px de área clicável.
138. Espaçamento mínimo de 8px entre alvos tocáveis adjacentes.
139. Testado com navegação exclusiva por teclado, sem mouse.
140. Testado com auditor automatizado (axe/Lighthouse) como triagem inicial.

## I. Performance (141-158)
141. LCP estimado abaixo de 2.5s.
142. CLS controlado — dimensões reservadas para mídia/conteúdo assíncrono.
143. Imagens usam componente otimizado do framework, não `<img>` cru.
144. Imagens servidas no tamanho real de exibição, com `sizes` correto.
145. Componentes pesados fora da viewport inicial usam lazy loading/code splitting.
146. Listas/tabelas grandes (100+ itens) são virtualizadas.
147. `React.memo`/`useMemo` aplicados com medição real de ganho, não preventivamente em tudo.
148. Nenhum objeto/array/função inline recriado desnecessariamente em props de componentes memoizados.
149. Streaming/Suspense usado para separar shell rápido de dados lentos quando aplicável.
150. Estratégia de cache (`staleTime`, `revalidate`) definida conscientemente, não no padrão cego.
151. Nenhuma biblioteca pesada importada por inteiro quando import nomeado tree-shakeable resolve.
152. Ícones importados individualmente, não como namespace completo.
153. Bundle analisado em busca de dependências inesperadamente grandes (projetos de produção).
154. Fontes web usam `font-display: swap` e fallback com métricas ajustadas.
155. Vídeos de fundo comprimidos, sem áudio, com poster de fallback.
156. Nenhum `console.log` ou código morto afetando performance de produção.
157. Metadata de SEO configurada corretamente quando a página é indexável.
158. Core Web Vitals medidos com ferramenta real antes de considerar produção pronta.

## J. Responsividade (159-172)
159. Estilos escritos mobile-first, complexidade adicionada via `min-width`.
160. Breakpoint intermediário (tablet, 768-1024px) validado, não só extremos.
161. Nenhuma grade forçada de 3+ colunas abaixo de ~480px.
162. Navegação reorganiza corretamente entre desktop e mobile (navbar → hambúrguer/drawer).
163. Tabelas densas convertem para formato de card em mobile quando aplicável.
164. Nenhuma dependência exclusiva de `hover` para ação/informação essencial em contexto touch.
165. Modais consideram virar tela cheia/bottom sheet em mobile quando apropriado.
166. Tipografia fluida (`clamp()`) usada em headlines de landing quando aplicável.
167. Testado em dispositivo/emulador mobile real, não só redimensionando o navegador desktop.
168. Teclado virtual mobile não cobre inputs/CTAs críticos.
169. Safe areas de notch/ilha dinâmica consideradas em elementos fixos.
170. Container queries usadas quando o componente precisa se adaptar ao espaço, não à viewport.
171. Imagens responsivas não baixam resolução desnecessariamente alta em telas pequenas.
172. Layout testado tanto em orientação retrato quanto paisagem quando relevante.

## K. Formulários (173-185)
173. Apenas informação estritamente necessária pedida no momento.
174. Validação em `blur` na primeira tentativa, tempo real após primeiro erro do campo.
175. Mensagens de erro específicas e acionáveis, nunca genéricas.
176. Formulários longos (7+ campos) divididos em etapas com progresso visível.
177. `autocomplete`/`type` corretos configurados para autofill do navegador.
178. Foco move para o primeiro campo com erro após submissão falha.
179. Campo de senha tem toggle de mostrar/ocultar.
180. Máscaras aplicadas corretamente a telefone, moeda e data conforme locale.
181. Checkout mostra resumo do pedido sempre visível durante o fluxo.
182. Nenhum custo/requisito surpresa introduzido apenas na etapa final.
183. Ações destrutivas em formulários pedem confirmação explícita com contexto do que será perdido.
184. Select com 10+ opções usa combobox pesquisável, não dropdown nativo longo.
185. Upload de arquivo tem preview, progresso e tratamento de erro claros.

## L. Dashboards e Dados (186-197)
186. No máximo 4-5 KPIs em destaque principal simultâneo.
187. Todo número em coluna/comparação usa `tabular-nums`.
188. Widgets/gráficos têm estado vazio, erro e carregamento tratados individualmente.
189. Sidebar com itens agrupados por seção quando há mais de 7-8 itens.
190. Tipo de gráfico escolhido pela pergunta que responde, não por estética.
191. Modo escuro validado com o mesmo rigor de contraste do modo claro.
192. Filtros globais de contexto (período/segmento) persistentes e visíveis.
193. Preferências de visualização do usuário persistidas quando o fluxo se beneficia disso.
194. Nenhum ícone de biblioteca diferente misturado na mesma tela.
195. Ações de linha de tabela sempre visíveis em mobile (não dependentes de hover).
196. Breadcrumbs presentes quando a profundidade de navegação passa de 2 níveis.
197. Nenhuma aparência de "admin template genérico" (sombra padrão, azul #007bff, cinza cru).

## M. Landing Pages e Marketing (198-208)
198. Headline do hero comunica resultado/benefício, não apenas categoria do produto.
199. Página estruturada como narrativa de scroll com propósito por seção.
200. Nenhuma identidade visual de marca de referência copiada literalmente.
201. CTA varia de acordo com o nível de consideração da seção (baixa fricção vs. alta consideração).
202. Motion mais expressivo reservado para hero e seções de destaque, não uniformizado em toda página.
203. Espaço em branco generoso entre seções (não comprimido como produto denso).
204. Performance do hero (LCP) tratada como prioridade máxima.
205. Nenhuma fotografia de banco de imagens genérica e reconhecível usada como visual de produto real.
206. Prova social (logos, depoimentos) presente e com atribuição real quando aplicável.
207. FAQ cobre objeções reais antes da decisão final.
208. Footer institucional organizado por categoria temática, sem parede de links desorganizada.

## N. Código e Arquitetura (209-220)
209. Server Components usados por padrão; `"use client"` apenas onde necessário.
210. Zero `console.log` ou código morto comentado em componentes finais.
211. Zero uso de `any` sem justificativa explícita.
212. Componentes nomeados por semântica de domínio, não por aparência/posição genérica.
213. Efeitos colaterais (listeners, GSAP context, subscriptions) limpos corretamente no cleanup.
214. RLS ativado no Supabase para tabelas com dados de usuário.
215. Dados de entrada validados antes de persistir, independente do schema do banco.
216. `tailwind.config.ts` configurado com os tokens reais do projeto.
217. Nenhum componente Shadcn/UI entregue sem tematização ao design system do projeto.
218. Lint e format rodando sem erros.
219. Nenhuma query N+1 em listas com relações (Prisma/ORM).
220. Chaves de lista (`key`) estáveis e únicas, nunca índice de array em listas que reordenam/filtram.

## O. Revisão Final de Entrega (221-228)
221. O resultado foi comparado mentalmente ao nível de qualidade de Apple/Stripe/Vercel/Linear —
     nenhum elemento parece "template gratuito" a um olhar de 3 segundos.
222. As decisões de design mais importantes foram explicadas ao usuário em poucas frases.
223. O código está limpo o suficiente para outro engenheiro sênior continuar sem reescrever.
224. Todos os arquivos de referência relevantes desta skill foram consultados para a tarefa em questão.
225. A tarefa foi validada nos dois modos (claro/escuro) quando aplicável.
226. A tarefa foi validada em pelo menos três larguras de tela (mobile, tablet, desktop).
227. Nenhum item "proibido sempre" de `SKILL.md` seção 5 está presente no resultado final.
228. Este checklist foi percorrido item a item antes de declarar a tarefa concluída — não apenas lido
     por cima.

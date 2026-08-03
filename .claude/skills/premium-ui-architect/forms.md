# Forms

Formulários são onde a maioria dos produtos perde usuários silenciosamente — cada campo extra, cada
erro confuso, cada estado ambíguo é uma oportunidade de abandono. Este arquivo cobre os padrões que
reduzem essa fricção.

## 1. Princípios gerais

- Peça apenas o que é estritamente necessário no momento. Dados opcionais/complementares podem ser
  coletados depois (onboarding progressivo), especialmente em cadastro.
- Um campo por linha em formulários simples (melhor legibilidade e menor chance de erro de leitura);
  campos relacionados curtos (nome/sobrenome, cidade/estado) podem dividir a linha em 2 colunas.
- Ordem dos campos segue expectativa natural do usuário (nome antes de e-mail antes de senha; endereço
  na ordem cultural do país — no Brasil: CEP → rua → número → complemento → bairro → cidade → UF).
- Preenchimento automático: usar `autocomplete` e `name`/`type` corretos em todo input para habilitar
  autofill do navegador/gerenciador de senhas — reduz fricção real de forma invisível.

## 2. Labels e instruções

- Label sempre visível acima do campo (nunca só placeholder, ver `components.md` seção 8 e
  `accessibility.md` seção 8).
- Texto de ajuda (hint) abaixo do campo apenas quando necessário para esclarecer formato esperado
  (ex: "Formato: DD/MM/AAAA") — não repita informação óbvia.
- Campos opcionais marcados como "(opcional)" — é mais comum e menos poluído visualmente marcar a
  exceção (opcional) do que marcar todo campo obrigatório com asterisco quando quase tudo é
  obrigatório; se a maioria for opcional, inverta e marque os obrigatórios.

## 3. Validação

- **Validação em tempo real (inline), mas não agressiva:** valide um campo ao perder o foco (`blur`),
  não a cada tecla digitada (exceto força de senha e contadores de caracteres, que se beneficiam de
  feedback imediato). Validar a cada tecla antes do usuário terminar de digitar gera erros
  prematuros e frustrantes (ex: mostrar "e-mail inválido" enquanto o usuário ainda está digitando).
- Após o primeiro erro em um campo, aí sim revalidar em tempo real conforme o usuário corrige — para
  dar feedback positivo imediato de que o problema foi resolvido.
- Mensagens de erro específicas e acionáveis, nunca genéricas ("Campo obrigatório" é aceitável para
  ausência, mas "Formato de e-mail inválido — verifique se há um @ e um domínio" é melhor que só
  "Inválido").
- Erros de submissão (validação de servidor) fazem o foco ir para o primeiro campo com problema.

## 4. Formulários longos e wizards

- Acima de ~7-8 campos, considere dividir em etapas (wizard) com indicador de progresso claro (steps
  numerados ou barra de progresso) — reduz a carga cognitiva percebida (Lei de Hick, ver `ux.md`).
- Cada etapa do wizard deve ser um agrupamento lógico coerente (ex: "Dados pessoais" → "Endereço" →
  "Pagamento"), nunca uma divisão arbitrária só para reduzir a contagem de campos por tela.
- Permitir voltar sem perder o que já foi preenchido em etapas seguintes.
- Botão de avançar desabilitado (ou validando ao clicar, com feedback claro) até que os campos
  obrigatórios da etapa atual estejam válidos.

## 5. Estados de campo

Ver `design-system.md` seção 7 para a lista completa de estados obrigatórios. Específico de forms:

- **Foco:** anel de foco visível + label pode elevar-se sutilmente se usar padrão de "floating label"
  (opcional, não obrigatório — label estática acima é igualmente válida e mais simples).
- **Erro:** borda semântica `danger` + ícone de alerta + mensagem abaixo, associada via
  `aria-describedby`.
- **Sucesso/validado:** opcional, ícone de check discreto quando a validação positiva é útil de
  confirmar explicitamente (ex: disponibilidade de nome de usuário).
- **Desabilitado:** claramente diferenciado, nunca parecendo apenas "cinza por acidente".

## 6. Campos especiais

- **Senha:** botão de mostrar/ocultar sempre presente; indicador de força quando a política de senha
  for relevante (critérios visíveis, não apenas uma barra colorida sem explicação).
- **Telefone:** máscara de formatação aplicada durante a digitação, respeitando o formato do
  país/DDI selecionado.
- **Moeda:** formatação automática com separador de milhar/decimal correto ao locale, símbolo da
  moeda sempre visível.
- **Data:** date picker acessível por teclado, com opção de digitação direta no formato local além do
  calendário visual — nunca forçar exclusivamente o calendário clicável.
- **Upload de arquivo:** área de drop clara + botão alternativo de seleção, preview do arquivo
  selecionado, barra de progresso durante upload, e tratamento de erro (tipo/tamanho inválido) claro.
- **Select com muitas opções (10+):** usar combobox pesquisável em vez de dropdown nativo longo.

## 7. Formulários de autenticação e checkout

Ver `components.md` seções 23-24 para login/cadastro. Específico de checkout/pagamento:

- Mostrar progresso claro das etapas (carrinho → entrega → pagamento → confirmação).
- Resumo do pedido sempre visível (sticky em desktop, expansível em mobile) durante todo o checkout —
  o usuário nunca deve perder de vista o que está comprando e por quanto.
- Nunca surpreender com custos adicionais só na etapa final — mostrar frete/taxas o quanto antes.
- Campos de pagamento seguem padrões visuais reconhecíveis (ícones de bandeira de cartão, formatação
  de número em grupos) para reduzir ansiedade em uma etapa sensível.

## 8. Autosave vs. submissão explícita

- Formulários de configuração/preferências frequentes se beneficiam de autosave silencioso (com
  indicador discreto de "Salvo" após a mudança) — reduz fricção de um botão "Salvar" extra.
- Formulários de consequência significativa (pagamento, envio de dados sensíveis, exclusão) sempre
  exigem submissão explícita com confirmação clara do que vai acontecer.

## 9. Regras obrigatórias

1. Sempre pedir o mínimo de informação necessária no momento — adiar o resto para depois.
2. Sempre usar label visível acima do campo, nunca só placeholder.
3. Sempre validar em `blur` na primeira tentativa, e em tempo real após o primeiro erro do campo.
4. Sempre escrever mensagens de erro específicas e acionáveis.
5. Sempre dividir formulários de mais de ~7-8 campos em etapas com progresso visível.
6. Sempre aplicar `autocomplete`/`type` corretos para habilitar autofill do navegador.
7. Sempre manter resumo de pedido visível durante checkouts de e-commerce.
8. Nunca introduzir custos ou requisitos novos apenas na etapa final de um fluxo.
9. Sempre mover o foco para o primeiro campo com erro após uma tentativa de submissão falha.
10. Sempre usar máscaras/formatação apropriada para telefone, moeda e data conforme o locale.

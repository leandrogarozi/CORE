# Briefing — Painel FARO

Documento vivo de decisões de produto e backlog do Leandro. Complementa o
`README.md` (que é técnico/setup) — este aqui é sobre **o quê** e **por quê**.
Atualizar sempre que uma decisão de produto for tomada ou o backlog mudar.

## ▶ Próximos passos e revisões (atualizado em 03/11/2026)

**Padrão a seguir daqui para frente:** `DESIGN.md`, seção "Padrão do celular e dos controles" (letra de 14 px como em Projetos, linha de item em três partes, sino e WhatsApp redondos, segmentos roxos, Salvar/Cancelar no meio, adicionar em cima da lista etc.). Tudo o que foi ajustado de 30/10 a 01/11 está registrado nas entradas abaixo e já está no ar (branch `claude/new-session-7uftof`, Vercel `core-app`).

**Estado em 01/11:** teste fechado liberado para 3 pessoas (convite enviado); só existe a conta do Leandro no banco (a de teste vazia foi apagada); WhatsApp dos testadores ainda **desligado** até a verificação na Meta.

| # | O que | Quem | Estado | Observação |
|---|---|---|---|---|
| 1 | **Conferir no iPhone** as telas ajustadas na madrugada de 01/11 e mandar print do que ainda estiver torto: Lembretes (botão "Abrir"), Medicamentos, Manutenção, Aniversários, Livros, partes do Estudo, Dispensa, Home (topo e saudação), Dashboard (número de atrasadas), Como usar (lista de assuntos) | Leandro | Revisar | Só foram testadas em página estática a 390 px, não em aparelho |
| 2 | Confirmar que, depois de "Atualizar o aplicativo", o app **abre já no flutuante (roxo)** e que **não amplia a tela** ao abrir tarefa ou lembrete | Leandro | Revisar | Se não: dizer qual navegador/app; ver o console do celular. Plano B do zoom: 16 px só nos campos que ampliarem |
| 3 | **Telas ainda não conferidas** com o padrão novo: Checklists, Compras, Reuniões (lista), Dieta no escuro, Configurações, Perfil, Conhecendo você no celular, Metanoia, Semana, Calendário, Anotações, Clientes e Cadastros (dono) | Leandro + Claude | A revisar | Mandar print das que estiverem feias; corrigir seguindo o `DESIGN.md` |
| 4 | **Verificar os 3 números dos testadores na Meta** (Developers > FARO > WhatsApp > Step 1 > "Recipient" > gerenciar lista), um por vez, com o código que chega no WhatsApp de cada pessoa | Leandro | Aguardando | Os números ficam só com o Leandro (não entram no repositório) |
| 5 | Confirmar **qual número de teste a Meta mostra** (+1 555-203-8776 na tela) e se é o mesmo que o app usa (+1 555-401-5473, ID `1251734794700019`) | Leandro | Dúvida | Se forem diferentes, os destinatários cadastrados não valem para o app |
| 6 | Depois da verificação: cada testador coloca o número no Perfil, aceita em Configurações > Custo do WhatsApp e aperta **Testar WhatsApp**; se falhar, Claude consulta `whatsapp_sends` | Testadores + Claude | Depois do 4 | |
| 7 | **Número de produção do WhatsApp** (Step 2 da Meta): chip dedicado, forma de pagamento, modelos de mensagem aprovados; pedir o nome de exibição "FARO" e a foto do ícone novo | Leandro + Claude | Futuro | Business verification já aprovada. Hoje o limite é o número de teste (destinatários cadastrados, uns 5) |
| 8 | **E-mail de confirmação** só chega a quem não é do time do Supabase se o SMTP próprio (Resend, `mail.soufaro.app.br`) estiver ligado | Leandro | Conferir | Testar com uma conta nova `+alias` antes do próximo convite |
| 9 | **Metanoia:** cada pessoa marca a frase como "particular" ou "tornar público"; só o público vai para o Leandro aprovar (aba Para revisar); escolher a fonte (todas, só as do FARO, só as minhas); texto de consentimento nos Termos | Claude | Depois do teste | Tarefa #28 |
| 10 | **Anotações:** o FARO anotar direto em Manutenção, Checklist, Projeto e Livros; "Mover para…" e "Virar lembrete" na caixa de Anotações | Claude | Depois do teste | |
| 11 | **Dispensa, extras:** baixa automática pela Manutenção, aviso de validade, cadastro por voz | Claude | Depois do teste | Validade do "Preservativo natural Stain": já ajustada pelo Leandro (01/11). |
| 12 | **Plano de Estudo:** módulos em sequência gerando sessões por módulo e a mesma barra de % em Projetos | Claude | Depois do teste | Tela já liberada aos testadores (01/11), sem selo |
| 13 | **FARO ler os medicamentos:** só com opção ligada pela própria pessoa (desligada por padrão) e texto de privacidade atualizado | Leandro decide | Aguardando sim/não | Hoje saúde e remédios nunca vão para a IA |
| 14 | **Dieta e criação de reunião** usam círculos e pílula próprios: unificar com o padrão dos Lembretes? | Leandro decide | Dúvida | Hoje a Dieta tem círculos aprovados e a Reunião, a pílula "Avisar no WhatsApp" |
| 15 | **Causa do possível erro de hidratação** (o `<html>` perdendo `data-estilo`) não foi achada; a trava `GuardaDoEstilo` cobre o efeito | Claude | Observar | Se o visual antigo voltar, ver o console do celular |
| 16 | **Rascunhos pendentes:** "Retrato de abril" e "Base Estratégica de abril" | Claude | Pendente | |
| 17 | **Permissão do microfone** pedida a cada vez no celular: melhorar por aparelho | Claude | Pendente | |
| 18 | **Google Agenda** em produção (o app precisa estar publicado, ou o testador na lista de teste); mensagem "o Google não verificou este app" (Avançado > continuar) | Leandro | Conferir | Ver trilha B acima |
| 19 | Pendências antigas do Leandro: instalador do backup no Mac Mini, proteção contra senha vazada no Supabase, liberar o acesso da Vercel | Leandro | Antigas | Ver "▶ RETOMAR AQUI" |
| 20 | Ideia futura (só registrada): app barato de frases motivacionais (~R$ 5/mês) | Leandro | Sem decisão | |

**Como retomar uma conversa nova:** ler este quadro, o `DESIGN.md` (padrão do celular) e as últimas entradas do `BRIEFING.md` (procurar "01/11"). Os pedidos do Leandro costumam chegar por **print do iPhone**; responder mostrando o resultado numa página de teste a 390 px e subir.

## 28/12/2026 — Anotações viram aprendizado (Conhecendo você)

- **Pedido do Leandro:** o que ele anota e é aprendizado (ex.: como tirar a mancha da piscina) ir para Conhecendo você, subir no backup, e a anotação mostrar uma etiqueta "Adicionado como aprendizado". Desenho aprovado antes (390 px).
- **Tela (`AnotacoesView.tsx`):** no cartão aberto, botão **"Virar aprendizado"** → quadro com o título (sugerido pelo começo do texto, editável) → **Adicionar**. A anotação fica; ganha a etiqueta verde e o botão vira "Ver em Conhecendo você". Anotação "Só minha" ou de Saúde não mostra o botão (o aprendizado é lido pelo FARO/conector; saúde nunca vai à IA).
- **Dados:** coluna nova `quick_notes.virou_aprendizado_id uuid` (`docs/sql/faro_anotacao_virou_aprendizado.sql`, já aplicada no Supabase; só adiciona, não mexe em dado existente). Cria um `knowledge_items` com tipo `aprendizado`, status `aprovado` (foi escolha da pessoa), fonte `manual`, origem "Anotações", tag = categoria da anotação (`virarAprendizado` em `use-board.ts`). Título repetido entre aprendizados é recusado.
- **Backup:** como o item é aprovado, entra na cópia "Aprendizado" do Drive (área Conhecendo você) e no JSON diário, e o FARO/conector o encontram.
- **Não feito:** comando de voz ("coloca essa anotação em aprendizados"), porque o Leandro só aprovou o botão.
- **Docs:** Como usar (Anotações) e novidades.

## 28/12/2026 — Lista de desejos: botão "Comprado"

- **Pedido do Leandro:** em cada item da lista de desejos, um botão "Comprado". O item continua na lista e aparece como já comprado (ex.: caixinha de som portátil). Desenho aprovado antes (390 px, claro e escuro).
- **Tela (`ComprasView.tsx`, `ItemCard`):** o produto de desejo ganhou a linha em três partes do padrão do celular: título que quebra em linhas, etiqueta no meio, botões embaixo (**"✓ Comprado"** à esquerda; seta de detalhes, sino, WhatsApp e lixeira à direita). Comprado: coração vira bolinha verde com ✓, nome em cinza, "Comprado em dd/mm" em verde, botão vira **"Desfazer"**, sino e WhatsApp somem. Os comprados descem para baixo do separador **"Já comprados (n)"**; o cabeçalho da lista mostra "n para comprar · n comprado(s)"; o contador da aba "Listas de desejos" conta só os que faltam. O "Enviar a lista pro WhatsApp" não leva os comprados.
- **Dados:** sem coluna nova. Reaproveita `shopping_items.done` e `done_on` (já existiam para a compra do mercado). Ao marcar, o lembrete avulso do produto é limpo (`aoMarcarComprado`); ao desfazer, volta para "para comprar" sem o lembrete antigo.
- **FARO:** nova ação `marcar_desejo_comprado` ("comprei a caixinha de som portátil", e `desfazer`). O resumo do dia ganhou a seção **LISTAS DE DESEJOS** (nomes exatos, com os já comprados marcados); o nome é achado por igual, contido ou todas as palavras, e com mais de um parecido o FARO pergunta qual (`acharDesejoPeloNome` em `src/lib/board/compras.ts`). Instrução 14 em `conversa.ts`.
- **Docs:** Como usar (Compras) e "Comandos que o FARO entende" atualizados; `docs/comunicacao/06-NOVIDADES-DO-PRODUTO.md` e `docs/MAPA-IA-E-FARO.md`.

## 07/12/2026 — Checklists: duração em dias, gasto por dia e total geral

- Campo `duration_days` em `checklists` (`docs/sql/faro_checklist_duracao.sql`). Aba Gastos: "Durou quantos dias"; gasto por dia embaixo do total e no topo de cada checklist; vai no texto dos gastos pelo WhatsApp; duplicar não copia.
- Barra "Total gasto nos checklists" no fim da lista: soma os que têm Gastos ligado; a média por dia usa só os com duração.
- Marcação por checklist (`tag`, `docs/sql/faro_checklist_marcacao.sql`): Curso, Pessoal e Workshop de fábrica, mais as criadas pela pessoa; a barra do total separa por marcação. Duplicar mantém a marcação.
- Visto na prova e não mexido: no iPhone o campo "No que gastou" do lançamento fica espremido (conferir no aparelho).

## 03/12/2026 — Mapa de Propósito dentro do FARO (só a conta do dono)

- Tela aprovada e publicada, com o verde do painel só dentro do caderno. Entrada também no menu (grupo Aprender). Botão **Propósito** ao lado de Dashboard, visível só com `modo_dono`. Mesmas abas do painel online; dados no mesmo formato (coleção + id + dados) na tabela `proposito_docs` (`docs/sql/faro_proposito.sql`).
- Dados do painel entram por **Dados e IA > Trazer os dados do painel** (colar o backup JSON). Não sobrescreve o que já existe.
- Cada mudança pede a cópia no Drive: pasta `Mapa de Propósito/` com `mapa-dados.json`, `O que mudou.md`, `Estrutura e layout.md`, cadernos em Markdown e as instruções para a IA atualizar o painel. `DESTINO_MAPA` no `config` do script do Mac grava direto numa pasta escolhida.
- A pergunta "atualizar no Mapa de Propósito?" aparece no assistente (cartão), no conector (`faro_ler_mapa`, `faro_gravar_no_mapa`) e ao aprovar item em Conhecendo você.
- Mudou tela ou campo do caderno: registrar em `MUDANCAS_DE_LAYOUT` (`src/lib/proposito.ts`).
- Setas nas abas e bloco **Propósito** na tela do dia (`PropositoNoDia.tsx`), aprovados em 03/12/2026. Gratidão fica fora do bloco. Ajuste do mesmo dia: o bloco vai na coluna da direita, abaixo do Dia a Dia, dentro do cartão `.habit-strip`. Imagem de aprovação deve usar os componentes reais ao redor, não um desenho aproximado.
- **Desenho final aprovado do bloco da tela do dia (03/12/2026):** área própria abaixo de Hábitos e Dia a Dia (substitui a ideia da coluna da direita). Verde só com a largura do texto (~376 px), caixa branca com o resto, canto curvo e sombra sobre o verde, sem contorno nem bola de brilho recortada. Ideia para depois: tarefa recorrente "revisitar o propósito".
- Estudo do caderno ligado aos hábitos Estudos e Leitura (`estudo-do-proposito.ts`, `EstudoDoDia.tsx`); `diario.estudoAuto` marca o que veio dos hábitos. Pergunta da noite opcional. Nome da linha abre e fecha o editor.
- Lugar atual do bloco (aprovado em 03/12/2026): abaixo de Agenda, Horas e Seu dia, numa linha que abre e fecha; vem aberto e, se fechar, a escolha fica em `localStorage` (`faro-proposito-fechado`). Observação do dono: a linha branca pode se perder no fundo; se incomodar, reforçar com verde.
- **Ainda não liberar para as pessoas** (decisão do dono). Quando estiver alinhado: liberar o módulo, escrever no Como usar e nas Novidades, e tornar genéricos os textos das abas. Falta depois: painel online lendo direto do FARO; visão positiva de futuro.

## 03/12/2026 — "Tipo" da tarefa: tarefa ou evento soma no hábito

- Pedido do Leandro: marcar a tarefa ou evento como lazer, estudo etc. e o tempo ir para o hábito do dia.
- Na tela o campo se chama **Tipo** (ele não gostou de "Conta em"): é um **campo separado das Categorias** (pedido dele, depois de testar dentro do menu): coluna própria depois de Categoria, um por tarefa, com a opção Nenhum.
- Colunas `habit_id` / `block_id` em `tasks` e `task_series` (`docs/sql/faro_tarefa_conta_em.sql`). Aplicado no banco em 03/12.
- O tempo **não é copiado** para os registros do hábito: `src/lib/board/conta-em.ts` soma na hora (cronômetro por dia; senão duração; senão início-término no mesmo dia). Total e categoria do Dashboard contam uma vez só, pela tarefa.

## 03/12/2026 — Painel de Horas: abrir cada linha

- Pedido do Leandro (um dia somando mais que o previsto, sem saber de onde): cada linha do painel Horas abre a lista do que a compõe (`partes` em `task-time.ts`); tocar na tarefa vai para o dia e abre a edição.
- Tarefa concluída com 9h que não aparecia no dia: o painel ganhou "Concluídas fora da conta" com o motivo, e o campo Tempo da tarefa passou a sugerir a **data da tarefa** (antes, sempre hoje). A regra de contagem não mudou (horário de início e término sem duração só conta em tarefa com Tipo): decisão em aberto.

## 04/11/2026 — Backup do Mac parado de 31/10 a 04/11 (corrigido) e código agora também no Mac

- **O que houve:** a cópia automática no Mac (`br.app.faro.backup`, a cada 15 min, script em `~/Library/Application Support/FARO-Backup/`) não guardou nada de 31/10 a 04/11. O servidor (`/api/backup/auto`) devolvia `x-faro-completo: nao` porque o papel `service_role` não tinha `SELECT` em `pantry_items`, `pantry_usage` e `quick_notes` (tabelas novas). O script não grava backup incompleto e só avisa por notificação do Mac. O backup interno (`faro_backups_internos`, 06:30) rodou todos os dias.
- **Correção aplicada em 04/11:** migração `backup_permissao_service_role_dispensa_anotacoes` (`grant select, insert, update ... to service_role`). Backup forçado no Mac: `faro-backup-2026-11-04-0903.json`, 3.279 linhas.
- **Causa raiz:** a regra padrão de tabelas novas do schema `public` (criadas por `postgres`) dá ao `service_role` só `Dxtm` (sem leitura). **Regra daqui para frente:** toda migração que cria tabela já termina com `grant select, insert, update on public.<tabela> to service_role;`, e a tabela entra em `TABELAS` de `src/lib/backup/montar.ts`. Opcional no banco: `alter default privileges for role postgres in schema public grant select, insert, update on tables to service_role;` (aguarda o OK do Leandro; ainda não aplicado).
- **Alerta feito (04/11):** em Configurações, o bloco "Backup automático no meu computador" fica vermelho, mesmo fechado, quando `ultimo_backup_em` tem mais de 30 h (`alerta` em `CollapsibleBox`, `SettingsView.tsx`). O push das 18h (`avisarBackupAtrasado`) já existia.
- **Onde está o código:** repositório GitHub `leandrogarozi/CORE` (público), branch `claude/new-session-7uftof`, publicado pela Vercel (`core-app`). Cópia de trabalho no Mac: `/Volumes/TRABALHO/CLAUDE_COWORK/Apps Claude/FARO` (disco exFAT: cria arquivos `._*`, já ignorados em `.git/info/exclude`; não rodar `npm install` ali, copiar para o disco interno se for ver o app rodando).

## 15/11/2026 — Gastos de viagem pelo FARO

- Pedido do Leandro (viajando uma semana a Vitória): falar "acabei de passar no restaurante X, viagem Vitória, joga no checklist" e o gasto entrar no checklist. A ação `anotar_gasto` já existia; faltava robustez: (1) `procurarChecklistDeGastos` em `executar.ts` acha a lista por nome inteiro, trecho ou pelas palavras faladas (só aceita se UMA combina; se várias, devolve as opções); (2) o resumo lista os checklists do mais novo para o mais antigo e traz **GASTOS JÁ LANÇADOS** (total, orçamento e últimos lançamentos) para evitar duplicar e responder "quanto gastei?"; (3) item 13 da instrução (`conversa.ts`): perguntar só o valor quando faltar, usar o checklist com Gastos mais novo quando não houver nome, uma chamada por gasto; (4) a mensagem de confirmação mostra o total da lista. Como usar e comandos atualizados.
- **Observações do checklist por voz:** nova ação `anotar_em_checklist` (`ferramentas.ts`, `executar.ts`): soma um parágrafo ao fim de `checklists.notes` (nunca apaga). Acha o checklist pelo mesmo critério dos gastos, mas sem exigir a aba Gastos. O resumo traz **OBSERVAÇÕES DOS CHECKLISTS** (começo e fim) para o FARO não repetir. Linha adicionada em `docs/MAPA-IA-E-FARO.md`.
- Conferido no banco: os 7 checklists do Leandro têm a aba Gastos ligada.

## 15/11/2026 — Campo de data no celular

- **Problema:** no celular, tocar no calendário do campo de data não abria nada (`DateField.tsx` chamava `showPicker()` num campo de data escondido, 1 px e sem toque, e o celular ignora isso).
- **Correção:** só em aparelho de toque (`@media (pointer:coarse)`), o campo de data nativo fica transparente por cima do ícone (44 px), e o toque cai direto nele. No computador continua o botão do calendário como antes. Digitar `dd/mm/aaaa` segue valendo. Não consegui testar o seletor real do iPhone neste ambiente; conferir no aparelho.

## 03/11/2026 — Pacote das conversas paradas (média de uso, Metanoia por voz, novo lembrete, estudos, Como usar)

- **Dispensa, média de uso:** tabela `pantry_usage` (histórico de cada mudança de quantidade: uso, compra ou ajuste) alimentada em `updatePantryItem`; cálculo em `src/lib/board/dispensa-uso.ts` (precisa de 2+ usos em 7+ dias; o primeiro uso não entra no numerador). Tela `MediaDeUso` em `DispensaView.tsx` (quatro números, gráfico, "foi correção"/"contar de novo") e previsão na linha da lista. Entra no backup JSON e no resumo que o FARO lê (nunca remédios).
- **FARO adiciona frase na Metanoia:** ação `adicionar_frase_metanoia` (texto, autor, fonte), aprovada na hora, nunca em Anotações.
- **Metanoia, perguntas com autor:** `MetanoiaView.tsx` (novo e editor) e `ImportarFrases.tsx` passaram a guardar `autor` também em perguntas; o crédito aparece embaixo (em branco, não mostra nada).
- **Novo lembrete:** data estreita (128 px), descrição larga e caixinha de anotações abaixo do "Avisar" (grava em `note`).
- **Estudos:** coluna `synapse_parts.source` ("De onde veio") por conhecimento, na linha fechada, no formulário de novo conhecimento, no backup e no conector. Coluna `synapse_parts.dicas` para as dicas práticas.
- **Perguntas poderosas sem repetir:** a rota `/api/ia/perguntas` ganhou `foco` (texto livre) e `angulo` (gira em `ANGULOS_DAS_PERGUNTAS`) e o modo `dicas` (`INSTRUCAO_DAS_DICAS`, `lerDicas`). Tela `PerguntasDaIA.tsx` com campo de foco e dois blocos no conhecimento: Perguntas e Dicas práticas. O estudo "Estudos sobre IA" (entrevista com o professor de Harvard) serviu de base: pede "dicas práticas e comandos", que não são perguntas.
- **Como usar:** blocos Lembretes, Metanoia, Ideias e Estudos, Dispensa, Manutenção e Configurações atualizados; nova seção **"Comandos que o FARO entende"**.
- **Regra permanente** (CLAUDE.md e DESIGN.md): mudou algo, atualiza o Como usar e os comandos no mesmo trabalho.
- **Metanoia "não listadas" sincronizada (aplicada em 03/11 com o "pode aplicar" do Leandro):** migração `metanoia_sincroniza_nao_listadas_do_dono`. Gatilho `faro_metanoia_sincroniza_nao_listada`: quando a conta do dono (`modo_dono`) marca uma frase/pergunta como não listada, ela sai de `metanoia_modelo` (contas novas) e é arquivada nas contas dos convidados que a receberam do FARO (origem `faro`, aprovada, não favoritada por eles). Na aplicação saíram 2 frases do modelo (153 restam) e 7 foram arquivadas nos convidados.
- **Aguardando o Leandro:** respostas sobre o app do iPhone pedir senha de novo (quando acontece, ícone ou Safari, ajuste de Authentication > Sessions no Supabase); quinto número de teste na Meta.

## Ajustes de 16/10 (noite): bolinho de aniversário e Plano de Estudo que não polui a agenda

- **Aniversários saíram da linha da home** e viraram um **bolinho na barra de cima, ao lado de Avisos** (`AniversariosButton.tsx`). Apagado quando ninguém faz aniversário nos próximos **3 dias**; aceso (cor de destaque) quando há; com um **número** quando alguém faz aniversário **hoje**. Passar o mouse mostra "Em 3 dias: aniversário de Fulano" (uma linha por pessoa); clicar abre Aniversários. Na lista, a linha de quem faz de 1 a 3 dias muda de cor (`.bday-card.perto`); hoje mantém o contorno forte. **Ordem na barra de cima: Avisos primeiro, bolinho depois.** A barra de pesquisa voltou a ocupar todo o espaço até os ícones (ele não quis que encurtasse). O ícone do aniversário é o **presente do pacote de ícones** (`design/icon-pack/Interface/Gift.svg`, escolhido por ele entre 8 opções; o cupcake parecia balde de pipoca), contorno simples como o do sino/Avisos, e vale também no menu lateral e na tela de Aniversários (`GiftIcon`).
- **Plano de Estudo** (`StudyPlansView.tsx`; testado por ele em 16/10: o plano "Neurociências" ficou `pausado` mas as sessões 3 a 17 continuaram na agenda, provavelmente porque o app ainda era a versão antiga com o botão que só trocava a etiqueta; limpei as sessões em aberto desse plano direto no banco, vão para a Lixeira e voltam com "Retomar"): antes só havia o ícone de lixeira para excluir e o "Pausar" apenas trocava a etiqueta, deixando as sessões atrasadas na agenda. Agora:
  - **Cancelar plano** (botão por extenso): o plano some e as sessões não feitas saem da agenda (Lixeira); as feitas ficam no histórico.
  - **Pausar**: tira da agenda as sessões em aberto (menos as que já têm tempo cronometrado) e guarda o plano com a etiqueta "pausado". **Retomar** refaz o calendário a partir de hoje.
  - **Estratégia contra a poluição:** quando há sessões atrasadas aparece uma faixa vermelha no cartão com **"Refazer a partir de hoje"** (descarta as atrasadas e remonta) e **"Pausar plano"**. Ideia futura, se ele quiser: replanejar sozinho quando passar de N dias atrasado, ou a IA do app pausar o estudo por comando de voz.

## Revisão de layout dos formulários: Aniversários, Manutenção e base para o resto (16/10, noite)

**Pedido do Leandro (voz, viajando):** campos desorganizados (frases em volta de bolinhas/caixas, texto atropelado, nome em cima e data embaixo quando poderiam ficar lado a lado), o item aberto da Manutenção com informação demais embolando a vista, botões difíceis de acertar no celular. Quer uma revisão **geral e profunda**: pegar o que já funciona e nunca foi reclamado (a lista de propriedades da tarefa, a Manutenção fechada) e adaptar aos lugares que estão fora do padrão; também para web e celular.

**Padrão adotado (para toda tela nova e para as que ainda faltam revisar):**
1. **Lista de propriedades (`.prop-list` / `.prop-row`):** rótulo à esquerda (124 px, pode quebrar em duas linhas, nunca invade o campo), valor à direita; em grade de 2 colunas quando cabe. **Todo tipo de campo** (texto, número, data, hora, tel, e-mail, select) dentro de `.prop-value` fica "fantasma": sem caixa até passar o mouse/focar. Número é curto (110 px), data tem largura de data.
2. **Várias peças na mesma linha** (dia + mês + ano) usam `.prop-value.prop-multi`: ficam lado a lado e quebram juntas, nunca empilham em coluna.
3. **Interruptor com frase:** usar `ToggleSwitch` (nunca checkbox solto); a frase ao lado quebra de linha em vez de ser cortada.
4. **Seções com título** (`.maint-secao` + `.maint-secao-titulo`, caixa-alta pequena com linha embaixo) para separar blocos de um mesmo item.
5. **Celular (até 520 px):** o rótulo vai **em cima** do campo, ocupando a linha toda; cabeçalhos de linha com muitos controles **quebram em linhas** (nome na primeira, etiquetas/botões na segunda); alvos de toque de 36 a 40 px nos sininhos, zaps e botões das linhas.

**Feito:**
- **Aniversários:** o cartão aberto agora tem Nome | Dia/mês/ano na mesma linha, "Quem é" e Telefone, e a "Mensagem automática" virou interruptor com explicação ao lado (antes: caixinha por cima do texto). Rodapé com a dica à esquerda e "Excluir" à direita.
- **Manutenção (item aberto):** dividido em **Prazo** (a cada, aguardando começar, início do ciclo), **Anotações**, **Quando o FARO avisa** (Comprar, Fazer, Venceu e não fiz, mais a mensagem do WhatsApp) e **Histórico**. Cada "momento" é uma linha com título, a frase curta ("[7] dias antes do vencimento", sem repetir "Comprar") e, do outro lado, "Comprei" + sininho + zap; sem a palavra duplicada. No celular o item e o cabeçalho do grupo deixaram de estourar a tela.
- **Plano de Estudo e Projetos** pegam o mesmo visual dos campos pela regra global.

**Como foi testado:** uma maquete que empacota as **telas reais** (Aniversários, Manutenção, Plano de Estudo) com o CSS real e dados de mentira, em 1280 e 390 px (sem nenhum elemento passando da borda no celular). **Não foi testado no app de verdade nem em iPhone.**

**Ainda NÃO revisado tela a tela (próxima rodada, pedir prints dele):** Configurações, Projetos (linha das etapas), Lembretes, Checklists, Compras, Livros, Dieta, Medicamentos, Dashboard. Todos ganharam o visual base dos campos, mas ninguém conferiu a composição. Método: rodar a maquete (`esboço em /tmp`, esbuild + Playwright; recriar se a sessão for nova) mais um print dele do que estiver estranho.

## Revisão geral dos campos de formulário: fim do "quadradinho de contorno preto" (pedido em 16/10)

**Pedido do Leandro (print de Aniversários, Plano de Estudo, Projetos e Manutenção como referência boa):** vários campos estavam com a caixa quadrada de contorno preto do navegador, fora do layout; queria tudo limpo como a Manutenção.

**Causa:** campos (`input`, `select`, `textarea`) sem classe própria usavam o visual padrão do navegador. Eram os campos de dia/ano do cadastro de aniversários, Total/Min por dia/Começa em/Prazo do Plano de Estudo, as "Tags padrão" das etapas de Projeto, e qualquer outro que ninguém tinha estilizado.

**Correção (uma regra só, em `globals.css`, logo depois do reset):** todo campo de formulário sem classe própria ganha o visual do FARO: fundo branco (`--surface`), contorno suave (`--linha`), cantos redondos (`--r-2`), texto 12,5 px, dica em cinza e contorno de destaque ao focar. É escrita com `:where()` (especificidade zero), então **qualquer classe do app continua mandando** (campo de busca, `.quickadd-input`, `.budget-input`, TimePicker...). Checkbox, radio, slider, cor e arquivo ficam como estão. Vale também para telas novas: **campo novo nasce certo sem precisar de classe.**
- Ajustes de largura no cadastro de aniversários (o mês "outubro" e "ano (opcional)" estavam cortados).
- Testado só numa maquete com o CSS real (antes e depois), não nas telas de verdade: **conferir no app** e me mandar print de qualquer lugar que ainda esteja estranho (o mais provável é um campo com classe própria que tenha ficado diferente do resto).

## Editor de texto: blocos Citação e Pensamento (17/10)

- Dois botões novos na barra do editor (`RichTextEditor.tsx`), depois do grupo de checklist e antes do alinhamento. Clicar de novo no botão tira o formato.
- **Citação** = `blockquote` do Tiptap (barra de destaque à esquerda, itálico, fundo suave). Ícone `RtQuoteIcon` (pacote `Double_Quotes_L`).
- **Pensamento** = nó próprio `pensamento` (`<div data-tipo="pensamento" class="rte-pensamento">`), balão tracejado com 💭 decorativo. Ícone `RtThoughtIcon` (pacote `Cloud`). Exportado para Markdown como `> 💭 texto` (`html-para-markdown.ts`).
- **Ajuste de 17/10:** Citação sem fundo (só o filete colorido), com aspas grandes + rótulo "citação" minúsculo no topo; Pensamento sem nuvem, com rótulo "pensamento" minúsculo no topo (ambos via `::before/::after`, não entram no texto).
- **Tempo gasto na tarefa** (`TaskRow.tsx`, `TaskTimeButton`): os campos de minutos viraram o seletor roleta `MinutesPicker` (h:min), na linha de cada dia e no lançamento novo.
- Estilo em `globals.css` (`.rte-content blockquote`, `.rte-content .rte-pensamento`). Testado no harness (liga/desliga, round-trip do HTML); não verificado no app real.

## Ideias e Estudos: anexar documento (17/10)

- Menu e título da tela "Ideias" agora se chamam **Ideias e Estudos** (`Sidebar.tsx`, `IdeasView.tsx`; o id interno continua `ideias`).
- Cada cartão de ideia/sinapse ganhou o botão de anexo (`AttachmentsButton`, `entityType="synapse"`). Migração `attachments_entity_type_synapse` liberou `synapse` na regra da tabela `attachments` (o armazenamento já valia por pasta do usuário).

- **Tag IDEIA / ESTUDO (17/10):** coluna `synapses.tag` (`ideia` padrão, `estudo`; migração `synapses_tag_ideia_estudo`), só vale para `kind = "ideia"`. No cartão: etiqueta no cabeçalho e campo "Tag" com dois botões; na tela: filtro Todas/Ideias/Estudos (item novo nasce com a tag filtrada). Vai para o arquivo exportado (`**Tag:**`) e para o rótulo no conector.

## Backup: lista de Aniversários (18/10)

- Nova área de backup **Aniversários** (`learning-export.ts`: `arquivosDosAniversarios`, entra em `AREAS_DE_BACKUP` e no padrão). Gera `Aniversários/Aniversários.md` (por mês, com categoria, ano, WhatsApp e anotação) e `Aniversários/Aniversários.csv` (planilha, UTF-8 com BOM, protegido contra fórmula).
- Vai no zip do botão "Baixar .zip" (Configurações) e no envio automático do Mac/Windows para a pasta do Drive (`/api/backup/aprendizado` agora lê `birthdays`). O backup completo em JSON (`montar.ts`) já tinha a tabela `birthdays` desde antes.
- A área aparece com checkbox nas Configurações; quem nunca configurou as áreas já recebe tudo marcado (Leandro está nesse caso). Testado com dados de mentira; o envio real para o Drive roda na próxima passada do Mac.

## Painel de links de cadastro: Cadastros, Clientes, não enviar, CSV e backup (18/10)

- **Banco:** `cadastro_links` (código único, RLS do dono), `clientes_cadastro.nao_enviar/nao_enviar_em`, política de UPDATE para o dono.
- **Servidor:** `GET /api/cadastro/config?c=` e `POST /api/cadastro` com `codigo` (regras e códigos de resposta em `docs/CADASTRO-DE-CLIENTES.md`). Testado com banco de mentira (inativo, inexistente, obrigatória faltando, grava, segundo envio 409, mesma pessoa em outro link sem desmarcar, chave de outro dono, páginas antigas). Não consegui chamar o endereço de produção a partir da sessão.
- **Telas:** menu **Cadastros** (criar/editar link com perguntas, ativar/desativar, copiar link, ver respostas) e **Clientes** (selo "Respondeu pelo site ✔", ficha com respostas, interruptor **Não enviar**, apagar pessoa). Código novo = cliente-pessoa sem acento (se repetir vira -2). Só testadas no ambiente de teste, não no app real.
- **Não enviar:** conferido no ponto único de saída de WhatsApp e no botão de parabéns; novo canal de envio precisa chamar `src/lib/cadastro/nao-enviar.ts`.
- **CSV:** baixar em Clientes e em Cadastros. **Backup:** área "CRM clientes" no zip do Drive + tabelas no JSON completo; restauração em `/api/backup/restaurar-crm` (testada com banco de mentira e, no banco real, por um teste desfeito no fim).
- **Layout estilo app de briefing (18/10, à noite):** o editor de link virou seções em cartão (nome privado, cabeçalho, dados solicitados, mensagem de abertura com P/M/G, perguntas com blocos de tipo: texto curto, texto longo, múltipla escolha com A/B/C + "Outros", links, nota 1-5 ou 0-10, "resposta obrigatória"). Peças reutilizáveis em `src/components/board/form-kit.tsx` + classes `.fm-*` em `globals.css`, para levar o mesmo visual a outros formulários do FARO. Colunas novas em `cadastro_links`: `tamanho_texto`, `pedir_whatsapp`, `pedir_aniversario`; tipos aceitos: `texto` e `longo`.
- **Mesmo visual em outras telas (18/10):** o estilo limpo (seção em cartão, nome do campo em cima, campo com caixa cinza clara) foi aplicado por CSS em Manutenção (item aberto e registro de serviço) e Aniversários (pessoa aberta); nenhuma lógica mudou. Próximas candidatas: Plano de Estudo, Projetos, Lembretes.
- **Bug das perguntas que "não salvavam" (19/10):** a pergunta sem o texto do título (só a observação preenchida) era descartada em silêncio ao salvar. Agora o editor avisa qual pergunta está sem texto e não grava até corrigir, mostra "Salvo ✔ N perguntas" ou o erro, o campo do título parece campo de escrever, e um UPDATE que o banco recusa calado (0 linhas) vira erro visível. O banco e a permissão estavam certos (testado como usuário autenticado).
- **Duplicar e apagar link (19/10):** em Cadastros, cada link tem **Duplicar link** (abre o formulário de novo link com cliente, textos e perguntas copiados e a pessoa em branco) e **Apagar link** (pede a senha do login; a senha é conferida com um cliente descartável do Supabase, sem mexer na sessão do app; as respostas já enviadas continuam em Clientes; o endereço do link deixa de funcionar).
- **Aniversário vindo do site agora espera confirmação (20/10):** a pessoa entra em Aniversários com o selo "Aguardando confirmação" (destaque, filtro "Aguardando", contador no menu), sem lembrete anual; o FARO cria uma tarefa "Conferir o cadastro de X" (lembrete de hoje, `source_stage = cadastro:<id>`). **Confirmar cliente** (`confirmarCliente` em `use-board.ts`) liga o lembrete das 9h e conclui a tarefa. Colunas novas: `birthdays.aguardando_confirmacao`, `settings.birthday_message`.
- **Ícone do presente na barra de cima acende com cadastro novo (20/10):** enquanto houver cadastro do site aguardando "Confirmar cliente", o presente (`AniversariosButton`) fica aceso com o número (soma com quem faz aniversário hoje) e a dica lista os nomes; some quando confirma, mesmo depois de o aviso ser lido. Ele busca os pendentes sozinho (ao voltar para a aba, e a cada 2 min), porque o app não recarrega quando alguém se cadastra; ao clicar, recarrega os dados antes de abrir a lista. O aviso da caixa Avisos e o push já existiam.
- **Mudança de fluxo (20/10, noite):** o cadastro NÃO lança mais o aniversário sozinho. Cliente que responde gera UM aviso ("Novo cadastro"); na ficha em Clientes o botão **Jogar para Aniversários** cria o aniversariante (pendente, vermelho), a tarefa de conferir e o aviso "Novo aniversariante". Se a confirmação virar etapa repetida, dá para tirar o "Confirmar cliente". Na ficha, respostas de links apagados não aparecem mais (continuam no banco e no backup); só links existentes e páginas antigas por produto.
- **Apagar link limpa as respostas dele (21/10):** `POST /api/cadastro/apagar-link` agora também tira de cada ficha em Clientes as respostas daquele link (chave = código do link), então duplicar e apagar link nos testes não deixa lixo; a limpeza do que já estava lá foi feita à mão no banco (3 links apagados do "Leandro Teste"). A tela continua escondendo blocos de link que não existe mais.
- **Clientes e Aniversários reorganizados (20/10):** (1) a ficha em Clientes mostra o **formulário de origem** (empresa do link, ex.: "Witt"; chip no cabeçalho) e "Respondeu em" (com "enviou N vezes" só se foi mais de uma); (2) o interruptor **Não enviar** saiu de Clientes e ficou só na pessoa em Aniversários (`birthdays.nao_enviar`, que também atualiza `clientes_cadastro.nao_enviar` e é conferido pelo envio de WhatsApp); (3) **bug do cliente que não ia para Aniversários:** o cadastro guardava o id de um aniversário que o Leandro tinha apagado e não lançava de novo; agora confere se o aniversário ainda existe, e a ficha ganhou **Lançar em Aniversários** (`POST /api/cadastro/lancar-aniversario`); (4) listas em **ordem alfabética**, com grupos no alto: **verde** (faz hoje), **amarelo** (próximos 3 dias), **vermelho** (aguardando confirmação, só em Aniversários); passou o dia, volta à fila normal; (5) **barra de pesquisa** em Aniversários e em Clientes. Código: `agruparPorProximidade` em `aniversarios.ts`, `formulariosDoCliente` em `links.ts`.
- **Senha ao excluir aniversário, cheque nos avisos vistos e "Limpar" (20/10):** "Excluir" na pessoa de Aniversários abre `ConfirmarComSenha` (a senha é conferida em `POST /api/senha/conferir`; só depois `deleteBirthday`). Na caixa Avisos, clicar num aviso (ou em "Marcar como lido") o marca como visto com um ✓ verde na frente; o botão discreto "Limpar" pergunta "Certeza que deseja limpar a lista?" e apaga todos os avisos (`faro_avisos`).
- **Dois avisos por cadastro, faixa vermelha e frases em rodízio (20/10):** cadastro novo gera **dois** avisos na caixa Avisos: "Novo cadastro: X" (abre Clientes) e "Novo aniversariante: X" (abre Aniversários, aguardando confirmação). A faixa do aniversário pendente é vermelha e nasce **fechada**. As **4 frases prontas** (as dele: afetiva, missão, Movimento do MPM, curta; ficam em Aniversários, editáveis) viram escolha por cartão em cada pessoa; ao usar **Mandar parabéns agora**, o FARO anota o envio (`last_sent_year/slot`) e a pessoa passa para a próxima frase da fila (`message_slot`); texto editado à mão não gira. Colunas novas: `birthdays.message_slot/last_sent_year/last_sent_slot`, `settings.birthday_messages` (a antiga `birthday_message` ficou sem uso: o DROP travou por lock, pode sair depois). Quando houver envio automático, ele deve chamar a mesma lógica (`marcarParabensEnviado`).
- **(substituído acima) Mensagem pronta de aniversário (20/10):** caixa "Mensagem pronta para todos" no alto de Aniversários (modelo com `{nome}`, com prévia, salvo em `settings.birthday_message`). Em cada pessoa, o interruptor **Mensagem de aniversário** (`auto_message`) preenche a mensagem com o modelo e o primeiro nome dela; dá para editar. Sem texto próprio, "Mandar parabéns agora" usa o modelo.
- **Apagar pede a senha também para cliente (20/10):** `POST /api/cadastro/apagar` e o novo `POST /api/cadastro/apagar-link` exigem `senha` e conferem no servidor (`src/lib/cadastro/senha.ts`); a janela é o componente `ConfirmarComSenha`.
- **Falta:** Leandro ligar `CONFIG_FARO=true` na página; primeira chamada real do `config`; avisar se a página usar `tipo` diferente de texto/longo/numero/sim_nao/data.

## Cadastro de clientes pelas LPs: endpoint, tabela e ponte com Aniversários (pedido em 16/10)

**Pedido:** várias LPs (uma por produto) em `cadastro.leandrogarozi.com.br` enviam clientes novos para uma tabela única; o aniversário deve aparecer no FARO. **Preocupação dele:** conectar muita coisa ao FARO está bem, mas tem que ser fácil **separar** quando outras pessoas usarem o app.

**Feito (tudo documentado em `docs/CADASTRO-DE-CLIENTES.md`, com URL, formato do JSON, respostas e exemplos):**
- Endpoint público `POST /api/cadastro` (rota no Vercel, não Edge Function): valida (nome, e-mail e consentimento obrigatórios), CORS só para `https://cadastro.leandrogarozi.com.br`, limite de 8 envios por IP em 10 min e 300/hora no total, campo-isca `website`, modo `teste:true` (valida e não grava), chave de serviço só no servidor.
- Tabelas com RLS e sem leitura pública: `clientes_cadastro`, `cadastro_dono` (dono + chave pública `faro_cad_...`), `cadastro_tentativas`. Consentimento guardado (valor, hora carimbada pelo servidor e texto aceito). Cliente repetido (mesmo e-mail ou WhatsApp) **atualiza o mesmo registro** (soma `produtos`, guarda `respostas_extras` por produto, conta `envios`) e **não sobrescreve** nome/WhatsApp/aniversário já guardados, para ninguém trocar o telefone de outra pessoa só sabendo o e-mail.
- **Aniversário:** entra sozinho na lista (categoria cliente, lembrete anual às 9h, nota "Veio do cadastro…"), sem pedir confirmação na prévia: vem de quem consentiu, e cada cadastro gera um **aviso na caixa Avisos + push** para ele conferir e apagar se quiser. Nome igual a um que já está na lista: não mexe.
- **Apagar uma pessoa (LGPD):** `POST /api/cadastro/apagar` (só o dono logado) por e-mail, WhatsApp ou id; apaga de verdade e leva junto o aniversário e o lembrete que ela gerou. Ainda sem botão na tela.
- **Separável:** pacote isolado em `src/lib/cadastro/` e `src/app/api/cadastro/`; a única ponte com o FARO é `sincronizar.ts` (aniversário); cada usuário futuro tem a própria linha em `cadastro_dono` e a própria chave. Para tirar tudo: apagar as duas pastas e as 3 tabelas.
- **Teste:** lógica inteira (validação, gravação, repetido por e-mail e por WhatsApp, nome já na lista, isca, chave errada, limite por IP, IP nunca guardado puro) passou com um banco de mentira; a tabela e a regra de duplicidade foram provadas no banco real. **Não foi possível chamar o endereço de produção a partir da sessão do Claude (rede bloqueada)**: a primeira chamada de verdade é o `curl` com `teste:true` do documento.

**Falta / decisões dele:**
1. Rodar o `curl` de teste do documento (ou testar pela LP-molde) e depois um envio real para ver a linha na tabela.
2. Decidir onde as LPs ficam (Hostinger ou Vercel) para criar o subdomínio; passo a passo no documento.
3. Tela "Clientes" no FARO (listar cadastros, apagar com um botão, ver respostas por produto): ainda não existe.
4. Termos/política de privacidade das LPs (e o texto do consentimento) antes de divulgar.

## Quanto custa e quanto tempo leva para liberar o FARO a outras pessoas (registrado em 20/10/2026)

Quando o Leandro perguntar "quanto custa e quanto tempo leva", responder com isto (valores aproximados, de memória; confirmar preços atuais antes de contratar):

**Histórico até aqui:** 7 semanas (02/09 a 20/10), 227 commits em 24 dias de trabalho, ~48 mil linhas. Estimativa de mercado equivalente: 3 a 5 meses de um desenvolvedor pleno (R$ 60 a 120 mil). O gasto de IA do Claude não é visível daqui (ver página de uso da conta).

**Custo mensal para liberar (sem contar o Claude):** Supabase Pro ~US$ 25 + Vercel Pro ~US$ 20 + domínio ~R$ 50/ano = ~R$ 250 fixos. WhatsApp ~US$ 0,007 por mensagem (R$ 0,035) e IA ~R$ 5 a 20 por usuário ativo/mês. Começo com 10 a 20 pessoas: ~R$ 300/mês; uso pesado: R$ 400 a 600/mês. Teto de gasto por usuário (IA e WhatsApp) e a opção "IA com a chave do cliente" controlam o variável. Mensalidade cobrada dos usuários pode pagar quase tudo.

**Tempo de trabalho para deixar pronto:** 7 a 10 dias de trabalho do Claude (1 dia tirar o "Leandro" fixo + entrada/primeiro acesso; 1 dia termos, privacidade, exclusão e exportação; 1 a 2 dias limites por usuário e teste de isolamento; 1 a 2 dias WhatsApp para terceiros com crédito; 2 a 3 dias Google Agenda; meio dia alerta de falha e feedback; ensaio e teste fechado com 3 a 5 pessoas). No calendário: 3 a 4 semanas (verificação do Google leva 2 a 6 semanas). Sem o Google Agenda, dá para liberar em ~1 semana.

**Fora da conta:** revisão jurídica dos termos e da política de privacidade.

## Tag "Evento" para compromissos que não são reunião (22/10)

Nova tag **Evento** (`Category = "evento"`, cor ocre; liberada nas constraints `tasks_category_check` e `task_series_category_check`). Compromisso com hora marcada que tem a tag Reunião **ou** Evento não mostra mais o aviso; sem nenhuma das duas, a linha mostra "falta a tag: Reunião | Evento" (`faltaTagReuniao`, `tagsParaCompromisso` em `reunioes.ts`). Evento continua aparecendo na tela Reuniões como compromisso (`entraEmReunioes` não mudou): se ele preferir que Evento saia dessa tela, é uma linha em `types.ts`.

## Livros / Filmes e séries (22/10)

A tela **Livros** virou **Livros / Filmes e séries**: três abas (Livros, Filmes, Séries) na mesma tela, com os mesmos grupos de status, que mudam de nome por tipo (Para assistir / Assistindo / Assistido). Coluna nova `books.kind` (`livro` padrão, `filme`, `serie`); as listas de backup e do conector do Claude continuam só com livros (o backup completo em JSON leva tudo). As anotações de cada item usam o botão de comentário (editor com microfone). Quando o item está concluído e tem anotações, aparece **Enviar anotações** → **Para Estudos** (Ideias e Estudos, tag Estudo) ou **Para Nova Sinapse**, com a fonte "Série: nome" (não envia duas vezes para o mesmo destino). Já cadastradas em Séries: Arnold (2023), Beckham (2023) e Ted Lasso.

## Lembrete de manutenção também vira aviso (22/10)

Quando o push de um lembrete de **manutenção** (`source_kind='maintenance'`: comprar, antes, hoje, vencido 1/2/3) sai, o servidor grava também um aviso na caixa **Avisos** (`faro_avisos`, `tipo='manutencao'`, destino Manutenção) em `src/lib/push/dispatch.ts`, com o texto de `src/lib/push/aviso-manutencao.ts`. Nos de cobrança (vencido) o corpo pergunta "Você já fez?". Um aviso por momento (a marca `push_sent_for` já impede repetir). Sem aparelho inscrito o aviso vai igual. O título do push e do aviso sai sem as tags `<p>` da anotação. Se o item for marcado como feito, os próximos momentos somem sozinhos, então não há mais aviso. Obs.: existem dois itens de colchão na Manutenção ("Virar colchão Casal" e "Virar colchão casal").

## Desmarcar "Desafiadora" pede as mesmas respostas (22/10)

Antes dava para fugir da pergunta de adiar: cancelar a caixinha, desmarcar "Desafiadora" e mudar a data. Agora desligar o interruptor Desafiadora (editor da tarefa, `TaskRow.tsx`) abre o `PostponeModal` em `modo="desmarcar"` (as duas perguntas: motivo e historinha). "Manter desafiadora" cancela e deixa tudo como estava; "Tirar o desafio" desmarca e grava na **anotação da tarefa** a linha "Tirou o desafio em <data>. Motivo… · Historinha…" (não entra na contagem de adiamentos). Marcar como desafiadora continua direto.

## Layout e funcionalidades inspirados no Skip da Adapta: aprovações (22/10)

**Origem:** o Leandro mandou 4 imagens de painéis e pediu uma pesquisa do "Skip da Adapta". Resultado: o Skip (skip.it, comprado pela Adapta em março de 2026 por R$ 30 mi) é uma plataforma que **cria sistemas a partir de prompts** (tela, banco, login, hospedagem; "Skip Cloud" com tempo real, busca por significado, tarefas agendadas, e-mail próprio, modelos e exportação). As imagens são painéis de exemplo. O site e a documentação não abriram no ambiente (rede bloqueada); a pesquisa veio de resumos de busca.

**Telas de layout para aprovar (somente desenho, nada aplicado):** canvas "Layouts FARO" — https://claude.ai/artifact/ALhRbpDjZWPHZVMey1pr7q (privado, só o Leandro abre). Os números e letras abaixo são os mesmos das bolinhas pretas nas telas.

**Regra:** só entra no app o que o Leandro aprovar. Quando ele aprovar ou recusar, atualizar a coluna **Situação** desta tabela (e, ao implementar, trocar por "feito em dd/mm" e descrever em uma seção própria).

_Esta tabela é o histórico do que foi proposto em 22/10. **O status atual de cada item está em `docs/LAYOUT-FARO.md`.**_

| Item | O que é | Onde | Esforço | Situação |
|---|---|---|---|---|
| 1 | Números com variação (▲ 12% vs semana passada), mini gráfico e um cartão em destaque | Dashboard | Pequeno | Aguardando aprovação |
| 2 | Saudação com frase viva ("2 reuniões hoje e 3 atrasadas"), seletor Hoje/Semana/Mês e botão Nova tarefa | Tela do dia | Pequeno | Aguardando aprovação |
| 3 | Menu lateral agrupado: Hoje, Aprender, Pessoas, Saúde e casa | Menu | Pequeno | Aguardando aprovação |
| 4 | Fileira de ações rápidas (Nova tarefa, Lembrete, Reunião, Ideia) | Tela do dia | Pequeno | Aguardando aprovação |
| 5 | Coluna à direita com anel "concluídas × pendentes" e próximos compromissos | Tela do dia | Médio | Aguardando aprovação |
| 6 | Etiquetas de status com nome e cor (em vez de só bolinha) | Clientes, Lembretes, Livros, Cadastros | Pequeno | Aguardando aprovação |
| 7 | Barra "usado de" (teto do WhatsApp, meta de horas) | Dashboard | Pequeno | Aguardando aprovação |
| 8 | Linha de busca com atalho ⌘K e filtro "Todos ▾" acima das listas | Listas | Pequeno | Aguardando aprovação |
| 9 | Menu estreito só com ícones | Menu | Médio | Aguardando aprovação |
| 10 | Menu escuro | Tema | Médio | Aguardando aprovação |
| A | Busca por significado (acha pelo sentido, não pela palavra) | Busca | Grande | Aguardando aprovação |
| B | Resumo da manhã (push + aviso com reuniões, atrasadas, aniversários, manutenção) | Avisos/push | Pequeno a médio | Aguardando aprovação |
| C | Linha do tempo de atividade | Nova tela | Médio | Aguardando aprovação |
| D | Metas com barra de progresso | Dashboard | Médio | Aguardando aprovação |
| E | Quadro de etapas dos clientes (Novo, Em contato, Devolutiva marcada, Entregue) | Clientes | Médio | Aguardando aprovação |
| F | Cartões do Dashboard escolhidos e ordenados pelo usuário | Dashboard | Médio | Aguardando aprovação |
| G | Modelos de tarefa, projeto e formulário de cadastro | Geral | Médio | Aguardando aprovação |
| H | Regras "se acontecer isso, faça aquilo" | Configurações | Grande | Aguardando aprovação |
| I | Atualização ao vivo entre aparelhos (tira o aviso "tela desatualizada") | Geral | Médio | Aguardando aprovação |
| J | Importar clientes e aniversários de planilha (CSV) | Cadastros/Aniversários | Pequeno | Aguardando aprovação |

**Revisão da tela do dia (22/10, feedback do Leandro: "gostei; manter o que temos hoje"):** a tela do dia no canvas foi refeita mantendo o que o app já tem. Mantidos como hoje, só reorganizados: **faixa dos dias da semana** com ‹ › (11), em linha com **Hoje | Semana | Dashboard** e os atalhos Reuniões e Lembretes; **Registro do dia** com humor, sono, água e dieta (12); **Hábitos** e **Dia a Dia** com a grade da semana (13); **ícone de Aniversários** na barra de cima (14); **modo escuro** pelo botão de tema (15) com uma tela escura de exemplo; Horas, Agenda e Sem data recolhido. Novo na tela: saudação com frase viva (2), ações rápidas (4), anel "Seu dia" (5), etiquetas de status (6), busca ⌘K (8), menu agrupado (3) e uma linha discreta de aniversários sob a saudação (17). Observação: o canvas mostra o menu fixo à esquerda; hoje ele é uma gaveta aberta pelo botão de menu (decidir ao implementar).

**Regra do Leandro para a implementação (22/10): adaptar o que existe, não trocar.** O que está em uso hoje funciona e tem que continuar igual. Na linha de tarefa do desenho entram **todos** os controles atuais, na ordem de hoje: alça de arrastar, status (o mesmo menu, agora como etiqueta com o nome), raios de rapidez (⚡), título com os selos (evento, cliente, desafiadora com "2x", pautas, lembrete, WhatsApp, observação, anexo), horário, tag de categoria, bandeirinha de prioridade, play do cronômetro, copiar e excluir, mais a linha "Adicionar tarefa". Hábitos e Dia a Dia mantêm play, editar e excluir por linha. Ícones do menu e da barra de cima são os reais do FARO (Painel, Semana, Dashboard…; sino, presente de aniversário, lua/sol). Os avisos numéricos seguem o padrão vermelho com número branco. Antes de implementar cada tela, conferir contra o componente atual (`TaskRow.tsx`, `RecurringSection.tsx`, `DailyLogPanel.tsx`, `HoursPanel.tsx`, `DayAgendaPanel.tsx`) para não perder nenhuma função.

**Menos vermelho (22/10):** vermelho só na frase "3 tarefas atrasadas" da saudação e nas bolinhas de notificação (sino, aniversário, contador do Dashboard: vermelho com número branco). Cronômetro rodando, horário atrasado, bolinhas da Agenda e legenda do anel ficam neutros ou no roxo; no máximo uma bandeirinha de prioridade alta (a cor das bandeiras e das tags segue a configuração de cores das tags). O presente de aniversário sob a saudação é cinza, sem vermelho. As cores das tags continuam configuráveis em Configurações → Tags da tarefa.

**Configurações em blocos (22/10, primeira proposta no canvas):** o Leandro quer o painel de Configurações do FARO parecido com o do app financeiro dele (blocos que se abrem para configurar). Não há acesso a esse app: a proposta foi feita pelos blocos que o FARO já tem (Cor do fundo, Tags da tarefa, Status, Painel do dia, Painel de horas, Notificações push, Custo do WhatsApp e da IA, Backups, Conector, Módulos), agrupados em Aparência, Tarefas e dia, Avisos e custos, Dados e backup, Conexões e Módulos, com resumo em cada bloco. **Pendente:** o Leandro mandar um print do painel do app financeiro para ajustar o desenho.

**Dashboard completo no canvas (22/10):** o desenho anterior estava incompleto. Agora traz **todos** os cartões atuais (Concluídas, Atrasadas, Tópicos abertos, Tempo total, Horas trabalhadas, Estudo e dev. pessoal; Tarefas por status com Concluídas × pendentes e Prioridade das pendentes; Onde foi o tempo; Humor; Sono; Hábitos e Dia a Dia em resumo; Horas por cliente; Custo do WhatsApp; Custo da IA), mais o que é novo (variação vs período anterior e gráfico por dia).

**Regra final (22/10): cadastrar e ligar/desligar painéis só em Configurações.** A tela principal só PREENCHE (escolher a carinha, a emoção, somar água, marcar o hábito). Nada de "+ Novo" nem de "Não usar este painel" dentro dos painéis. Em Configurações, o grupo **Painéis da tela principal** tem um bloco por painel (Humor, Água, Sono, Dieta, Hábitos, Dia a Dia, Horas, Agenda, Sem data), cada um com o interruptor "Mostrar na tela / Não usar" na própria linha e, dentro, o cadastro: carinhas e emoções do Humor, meta e botões da Água, lista de Hábitos e de Dia a Dia (nome, minutos, categoria, editar, apagar, "+ Novo"). As ações que já existem em cada linha da tela principal (play, editar, excluir do hábito) continuam como hoje.

**Cadastrar e desligar painéis (pedido do Leandro, 22/10), detalhes — desenhado, ainda não implementado (a versão anterior colocava os "+ Novo" dentro da tela principal; foi corrigida):**
- **Configurações → Painel do dia:** interruptores de Água, Sono, Humor e Dieta (já existem), meta de água e **botões rápidos de água editáveis**, **carinhas de humor** (hoje 6 fixas em `src/lib/mood.ts`: Péssimo, Ruim, Neutro, Bom, Ótimo, Doente; precisa de lista editável por usuário, com nome e cor) e **emoções** (hoje fixas: Estressado, Ansioso, Nervoso, Desmotivado, Confiante, Em paz; precisa permitir cadastrar novas, ex.: Grato). Guardar em coluna nova de `settings` (jsonb) com os valores atuais como padrão; o histórico antigo continua valendo.
- **Configurações → Painéis da tela do dia:** "usar / não usar" para Horas, Agenda, Registro do dia, Hábitos, Dia a Dia e Sem data. Desligado = some da tela do dia e do Dashboard; os dados ficam guardados. Mesma ação no menu "⋯" de cada painel ("Não usar este painel").
- **Dentro dos painéis:** Hábitos e Dia a Dia ganham "+ Novo hábito / Novo item" com formulário curto (nome, minutos, categoria); no Humor, "+ Nova emoção" e "+ Nova carinha"; na água, "+ botão".

**Sugestão já dada ao Leandro:** layout 1, 2 e 6 juntas, depois 3 e 4; funcionalidades B, depois A e C. Opções 9 e 10 só se ele quiser mudar a cara do app inteira. As telas são exemplos: nomes, números e situações de cliente (E) são ilustrativos.

## Layout aprovado e aplicado em 22/10: ver `docs/LAYOUT-FARO.md`

O Leandro aprovou o layout do canvas ("aplicar todo o layout igual você fez, sem perder o que já está em uso") e ele foi aplicado em fases, todas no ar: menu agrupado, tela do dia (saudação, atalhos, status com nome, faixa Seu dia / Horas / Agenda, Registro do dia em colunas, Hábitos e Dia a Dia), Configurações em blocos com painéis que ligam e desligam, cadastro de hábitos e de emoções do humor e dos botões de água em Configurações (coluna nova `settings.day_options`), e Dashboard com variação e gráfico por dia. **A tabela de status completa e as regras de layout ficam em `docs/LAYOUT-FARO.md`; atualize lá a cada mudança.** Não foram aplicados: itens A a J (funcionalidades novas), etiquetas de status em Clientes/Lembretes/Livros/Cadastros, busca/filtro nas listas, menu estreito e menu escuro.

## Demais telas: layout aplicado em 22/10

O Leandro aprovou ("pode aplicar") os desenhos de Livros, Manutenção, Lembretes, Reuniões, Ideias e Estudos, Novas Sinapses, Conhecendo você, Aniversários, Cadastros, Plano de Estudo, Medicamentos, Dieta, Checklists, Projetos, Compras, Semana e Lixeira. Como as telas já eram quase iguais ao desenho, a aplicação foi transversal: cabeçalho à esquerda em todas, status com nome nos Livros e menos vermelho (Manutenção, Lembretes, Plano de Estudo). Detalhes e o que ficou como está em `docs/LAYOUT-FARO.md`.

## ▶ RETOMAR AQUI (atualizado em 16/10/2026, noite)

**Objetivo dele agora:** (A) **liberar o FARO para teste** com pessoas dele e (B) **sincronizar com o Google Agenda**.

### O que está no ar hoje (resumo)
- App completo em produção (https://core-app-seven-gamma.vercel.app, deploy automático a cada push na branch `claude/new-session-7uftof`), Supabase `dfrqgwpujodnwpbsgdrq`, projeto Vercel `core-app`.
- **IA de dentro do app (mascote, "Toque e fale"):** cria tarefa, lembrete, reunião; marca tarefa como feita; acrescenta texto na anotação de tarefa/reunião; anota gasto; adiciona aniversário e liga/desliga o lembrete e o WhatsApp dele; registra humor, sono, água, dieta; reajusta plano de estudo. Sempre com cartão de confirmação. Código em `src/lib/ia/`.
- **Conector FARO (MCP) para o Claude externo:** lê o cérebro (Conhecendo você, sinapses, ideias, livros), lê a **agenda** (`faro_ver_agenda`), cria aniversários, tarefas (reunião = tag `reuniao`) e lembretes, marca como feita, acrescenta anotação e **propõe aprendizados** para a aba "Para revisar". Toda escrita pede confirmação no servidor. Saúde fica de fora. Código em `src/lib/conector/`. Mapa explicado (também para vender): `docs/MAPA-IA-E-FARO.md`.
- **Avisos:** ícone na barra de cima (tabela `faro_avisos`), push e bolinha em "Conhecendo você". Aniversários: lista, lembrete anual às 9h com WhatsApp opcional, linha discreta na home.
- **Segurança verificada em 16/10:** RLS ligado em todas as tabelas e toda política é `auth.uid() = user_id`; alertas do Supabase tratados (funções de gatilho sem `execute` público; `search_path` fixado em `faro_task_code`). Sobrou: proteção contra senha vazada (é um interruptor no painel do Supabase) e `search_path` de `faro_jobs.rolar_tarefas_que_seguem` (função do agendador, mexer com cuidado).

### Minha parte (Leandro) — só ele consegue
1. **Testar a notificação do celular:** Configurações → "testar notificação". Só há **1 aparelho inscrito** (iPhone de 03/10). Se não chegar, religar as notificações naquele aparelho (app instalado na tela de início). Sem isso o push de avisos da IA e dos lembretes não chega.
2. **Mac Mini:** rodar o comando do instalador do backup (pendente desde 14/10).
3. **Reconectar o conector no claude.ai** para ver as ferramentas novas (agenda, concluir, anotar). O Claude recusa o mesmo endereço duas vezes: adicionar com `?v=3` no fim do endereço. Colar nas preferências do Claude a instrução de propor aprendizados (texto em `docs/MAPA-IA-E-FARO.md`).
4. **Painel do Supabase → Authentication → Passwords:** ligar "Leaked password protection" (1 clique).
5. **Liberar o acesso do Claude ao time da Vercel** (o conector Vercel do Claude está dando 403): sem isso eu não leio os registros do servidor.
6. **Decisões e materiais:** (a) onde está hospedado `leandrogarozi.com.br` (Hostinger?) e se o funil fica em `cadastro.leandrogarozi.com.br`; (b) trazer a landing page comercial (destrava o funil de cadastro de clientes, plano na seção "Funil de cadastro de clientes"); (c) **Google Agenda**: confirmar o caminho (abaixo) e, quando chegar a hora, fazer os ~10 min no Google Cloud.

### Próximos passos mais importantes (ordem sugerida)
**Trilha B — Google Agenda (leva dias de espera do Google, então começar cedo)**
1. **Termos de uso + política de privacidade** (páginas públicas simples, LGPD, dados de saúde, exportar e apagar conta). **É o primeiro item porque o Google exige a política de privacidade e o domínio verificado para liberar o escopo de calendário** e porque é pré-requisito do teste.
2. **Abrir o pedido de verificação do Google** (OAuth, escopo `calendar.events`, 3 a 5 dias úteis) em paralelo, para quando houver testadores. Precisa do item 1 e do domínio.
3. **Sync FARO → Google Agenda só para o Leandro, por conta de serviço** (decidido em 14/09, ver "Próximos passos confirmados" abaixo): sobe a tarefa marcada como **evento** (`tasks.is_event`) e as **reuniões**; mão única; guarda o id do evento na tarefa; atualiza e apaga junto. Faço o lado do FARO; ele faz o Google Cloud (~10 min) e cola a credencial na Vercel. Depois evoluir para o OAuth de cada cliente.
   - Em aberto: **mão dupla** (trazer eventos criados no Google para o FARO) fica para depois; e o conector já lê a agenda do FARO, então a IA externa enxerga os dois lados quando o Google estiver ligado.

**Trilha A — liberar para teste (do "Roteiro até o teste", 03/10; status em 16/10)**
4. **Isolamento dos dados:** RLS e advisors feitos (ver acima). **Falta:** prova com duas contas reais (uma não vê nada da outra) e conferir que as rotas do servidor (conector, backup, WhatsApp) só tocam o usuário certo.
5. **Conta nova limpa e sem "Leandro" fixo:** ainda há o nome dele no texto da IA do app (`INSTRUCAO_DO_FARO`), nas instruções do conector, em telas de Configurações ("Particular do Leandro") e no mascote; trocar por dados do perfil. O conector também é **de uma pessoa só** (token em `backup_status`); para testadores cada um gera o seu (já funciona por usuário, falta revisar os textos).
6. **Onboarding de primeira vez:** nome, fuso, WhatsApp com aceite, instalar o app e ligar o push (iPhone e Android).
7. **Alerta de falha do motor de lembretes** (e do push): avisar o Leandro quando o agendador errar; reaproveitar a caixa Avisos + push.
8. **Botão de feedback/reportar problema** dentro do app.
9. **WhatsApp para terceiros:** aceite (opt-in), saldo por usuário, **teto global** (hoje o teto é por usuário e cada um edita o seu), aviso de crédito acabando.
10. **IA com a chave do cliente** (botão para conectar a API e pôr crédito; alerta de crédito acabando).
11. **Ensaio geral:** duas contas novas, iPhone e Android reais (cadastro, lembrete, WhatsApp, push, backup, conector). Só convida depois de passar.
12. **Teste fechado:** 5 a 10 pessoas, 2 a 4 semanas, crédito de WhatsApp dado à mão; medir uso, entregas, falhas, pedidos.

### Coisas pequenas e limitações para não esquecer
- `MeetingButton.tsx` (play de reunião) saiu da barra de cima e ficou sem uso, caso ele queira de volta.
- Duas conexões do conector no claude.ai ("Faro" e "Faro 2"): tudo bem; usar a nova.
- Barra flutuante do editor ainda não testada em Safari/iPhone; tela desatualizada testada só no banco (não em dois computadores reais).
- Funil público de cadastro de clientes (`/cadastro/<token>`), envio automático de aniversário (modelo aprovado pela Meta) e importação de aniversários continuam para depois.
- Rotina semanal "a IA revisa as conversas e propõe aprendizados": ideia futura.
- Regra de ouro ao criar ação nova da IA: **ligar nos dois lugares** (`src/lib/ia/` e `src/lib/conector/`) e atualizar `docs/MAPA-IA-E-FARO.md`.

## Próximos passos confirmados (retomar aqui)

- [ ] **Sincronizar FARO → Google Agenda (decidido em 14/09, a fazer)**
      Caminho escolhido: **conta de serviço** (service account), não OAuth.

      **Por que não OAuth:** app em "teste" no Google tem a autorização
      expirando em poucos dias (reconectar toda semana), e publicar exige
      verificação porque o escopo de calendário é sensível. O Leandro
      recusou explicitamente esse caminho: "isso eu não quero, prefiro fazer
      de forma que já elimine isso".

      **Por que não .ics:** é o mais barato (nenhum cadastro, ~1 rodada de
      trabalho), mas a atualização depende de quando o Google resolve buscar
      o feed — costuma levar horas e não dá pra forçar. Fica como plano B se
      a conta de serviço travar.

      **Como funciona a conta de serviço:** em vez do FARO pedir permissão,
      cria-se uma identidade de robô no Google Cloud e o Leandro
      **compartilha a agenda dele com o e-mail dessa conta**, como faria com
      uma pessoa. Sem tela de consentimento, sem verificação, sem expiração,
      e o evento vai pro Google na hora.

      **Custo: zero** nos três caminhos. Calendar API é gratuita, e nem
      Vercel nem Supabase mudam de plano por isso.

      **O que vai pro calendário:** tarefa marcada como **evento**
      (`tasks.is_event`), que é justamente pra isso que a marcação foi
      criada em 11/09. Tarefa comum não sobe — senão a agenda dele viraria
      lixo com 112 itens.

      **Divisão do trabalho:**
      - Claude: lado do FARO (credencial em env var, criar/atualizar/apagar
        evento no Google, guardar o id do evento do Google na tarefa) +
        passo a passo curto do Google Cloud.
      - Leandro (~10 min, mecânico): criar projeto no Google Cloud, ativar
        Calendar API, criar a conta de serviço, baixar o JSON, compartilhar
        a agenda com o e-mail da conta (permissão de "fazer alterações"),
        colar a credencial na Vercel.

      **Limitações já combinadas:** é mão única (evento criado direto no
      Google não volta pro FARO) e os eventos aparecem como criados pelo
      robô, não por ele.

      **Status:** ele vai agendar pra 15 ou 16/09 e chamar. Não começar
      antes — foi pedido explícito, pra não gastar sessão pela metade.

- [ ] **Instinct (app.instinct.com) — avaliado em 24/09, NÃO integrar**
      O Leandro recebeu convite de um amigo ("app de WhatsApp que faz
      sucesso no Vale do Silício") e pediu avaliação. Conclusão: é um
      produto interessante **pra uso pessoal dele**, mas não serve como
      peça do FARO.

      **O que é:** assistente pessoal de IA da Spear Street Technology
      (São Francisco, aberta em abril/2026 por Noah Shinn, ex-Sierra).
      Convite fechado. Você manda mensagem ou liga (SMS, WhatsApp,
      telefone) e ele executa tarefas — marcar restaurante, limpar
      caixa de entrada, comprar passagem. Levantou ~US$ 250 mi (Série B)
      a US$ 2,5 bi com Index e Benchmark.

      **Como funciona:** cada usuário ganha um **computador na nuvem
      deles**, logado nas contas do usuário 24h por dia. O agente não
      usa API de ninguém — ele opera telas como um humano operaria.
      É justamente por isso que consegue mexer em sites sem API.

      **Por que não serve pro FARO:**
      1. **Não tem API pública nem webhook.** A arquitetura dele é o
         oposto de integrável: ele dirige telas, não expõe interface.
         Não existe caminho técnico pro FARO falar com ele.
      2. **Não é canal de envio.** A necessidade do FARO é *mandar*
         lembrete por WhatsApp a partir do nosso código (template
         utility, ~US$ 0,008/msg). Isso o Instinct não faz — ele é um
         assistente que age *no lugar* do Leandro, não um canal.
      3. **Privacidade.** Os termos dão licença ampla e perpétua pra
         usar o material do usuário em treino de modelo, e o agente
         captura tela e teclado. Há relatos de e-mail resumido depois
         de revogado o acesso, de phishing fácil no agente e de e-mail
         enviado sem consentimento. O Gmail do Leandro tem cliente e
         nota fiscal de MEI dentro.
      4. **Confiabilidade.** Ficou mudo pra vários usuários em 21 e
         22/09, sem página de status; gente sem saber quais e-mails
         tinham sido enviados.
      5. **Custo futuro.** Grátis hoje, com relatos de plano de
         US$ 200–500/mês (consumo de computador na nuvem). O caminho
         WhatsApp do FARO custa ~R$ 2–3/mês no volume dele.

      **Recomendação:** guardar o convite e testar como ferramenta
      pessoal, separada do FARO — e, se testar, com **conta de e-mail
      secundária**, nunca a principal. No FARO, seguir o caminho já
      montado.

      **Ressalva honesta:** o proxy desta sessão bloqueia o site deles e
      os sites de análise, então tudo acima vem de resumos de busca —
      não li os Termos de Uso com meus próprios olhos.

- [x] **Lembretes** — implementado seguindo o spec (ver seção própria
      abaixo, dentro de "Especificações capturadas").
- [x] **Pacote de ícones do Leandro** — recebido (442 SVGs do Figma,
      organizados em 14 pastas por categoria) e já aplicado. Guardado
      em `design/icon-pack/` no repo (fora do build, só como fonte pra
      próximos ícones). Todos os ~20 ícones do app foram trocados pelos
      equivalentes do pack (mesmo padrão de sempre: `stroke="currentColor"`,
      cor herdada de fora, não fixa no SVG). Duas exceções:
      - `PillIcon` (Medicamentos, ainda desabilitado no menu) ficou
        customizado — o pack não tem ícone de comprimido/medicação.
      - O ícone do grupo "Livros" (antes um retângulo sólido,
        `BookSolidIcon`) virou `BookOpenIcon` — um livro aberto em
        contorno (`Book_Open.svg` do pack), já que o pack é todo em
        estilo linha (sem preenchido). `BookIcon` (livro fechado, usado
        no menu lateral) continua separado.
      - Ponto de rollback se algo não ficar bom: commit `d1dbfcd`
        (estado anterior à troca de ícones).
      - **Regra fixa**: daqui pra frente, todo ícone novo do app vem
        desse pack (`design/icon-pack/`), nunca desenhado do zero.
        Procurar o SVG mais próximo lá, copiar o `path`, converter pro
        padrão do projeto (`viewBox="0 0 24 24"`, `stroke="currentColor"`).
        Só se não existir equivalente no pack (como aconteceu com
        `PillIcon`) é que se desenha um customizado.

## Mascote FARO (assistente de IA do app)

**Ideia do Leandro**: a IA do app se chama FARO (mesmo nome do app) e
tem uma identidade visual — um cachorrinho-robô — que fica sempre
visível no cantinho da tela. Dois níveis, propositalmente separados
por dificuldade:

- **Fase 1 — mascote + saudações contextuais (implementado)**: avatar
  fixo no canto inferior direito (`FaroMascot.tsx`), clicável, com um
  balão de fala. Sem IA nenhuma — é lógica local:
  - Se o dia estiver marcado como "Doente" (🤒) no humor, a mensagem é
    de melhoras em vez do "bom dia".
  - Senão, saudação por horário do dia (bom dia / boa tarde / boa
    noite).
  - O balão aparece automaticamente uma vez por dia (guardado em
    `localStorage`, chave `faro-greeted-<data>`); clicar no avatar
    reabre/fecha o balão manualmente a qualquer momento.
  - **Visual**: Leandro pediu um cachorro-robô, animado (a ideia é
    reforçar "isso é IA"). Passou por algumas iterações: emoji →
    SVG próprio com corpo inteiro + rabo → SVG só da cabeça (orelhas
    pontudas, olhos âmbar) tentando seguir fotos de referência de
    brinquedos robô que ele mandou. Nenhuma versão desenhada à mão
    ficou parecida o suficiente com a referência (render 3D metálico
    fotorrealista é fora do alcance de SVG feito à mão).
  - **Mascote e ícone novos (aprovados por print)**: robô-cão em traço
    fino: cabeça quadrada arredondada, dois traços de olho,
    orelhas-painel retas e pedestal. Sem nariz (testado: o oval funciona
    no mascote grande, mas devolve a "carinha"; decisão do Leandro:
    ficar sem). Mesma linha do app parceiro Meta Saúde (traço ~3,8% do
    ícone; duas versões). **A** = contorno branco no roxo (favicon e
    mascote); **B** = preenchido com o degradê do layout (ícone do
    celular: apple-touch e manifest, "por enquanto"). Fontes SVG/PNG em
    `design/icone-app/` e cópia no Drive (App faro > Icon do app). O 3D
    cromado antigo foi para `design/referencias/faro-dog-3d.png`.
    Mascote = `public/faro-mascote.svg`; ícones do app = PNG em
    `src/lib/icon-data.ts` (cache-bust `?v=2`, porque a rota serve
    `immutable` por 1 ano; o ícone já instalado na tela inicial só
    troca ao reinstalar o PWA).
  - **Versão atual**: Leandro gerou o render em outra IA (imagem, não
    código) e mandou o PNG com fundo transparente
    (`public/faro-dog.png`, recortado/otimizado de 2000×1750 pra
    294×320px). `FaroMascot.tsx` agora renderiza essa imagem via
    `next/image` no lugar do SVG; o círculo colorido de fundo do avatar
    saiu (a imagem já tem identidade visual própria), só ficou um
    drop-shadow. **Sem animação por enquanto** ("estático por
    enquanto", pedido explícito do Leandro) — as antigas animações CSS
    (flutuar/piscar/pulsar) foram removidas junto com o SVG. Dá pra
    reativar algo (float sutil, por exemplo) se ele quiser depois.
  - Envio de imagem: colar direto no chat não gera um arquivo que dá
    pra usar — só funciona como anexo de verdade (zip, ou Google
    Drive). Aconteceu nessa sessão: precisou pedir 2x até vir como zip.
- **Fase 2 — conversa de verdade (ainda não implementado)**: clicar no
  FARO permite perguntar/pedir coisas em linguagem natural, ex.:
  "Faro, cruza os dados pra mim, como tenho produzido esse mês?" ou
  "Faro, qual a indicação de livro pra mim agora, de acordo com meu
  momento?". Isso é a integração com a API da Claude já discutida
  (ver 🔴 "Relatório cruzando dados" / "IA de recomendação do próximo
  livro" abaixo) — só que em vez de um relatório fixo, o FARO precisa
  decidir dinamicamente qual dado buscar conforme a pergunta feita.
  Depende da chave de API da Anthropic estar configurada; entra como
  a "cara" (UI) desse assistente de IA maior, não como feature isolada.

### Fase 2 detalhada: o FARO que conversa e te conhece (alinhado em 02/10, NÃO iniciado)

**O que o Leandro descreveu (escopo fechado, "depois iremos começar a implementar")**:
1. **Ele fala, o FARO age**: toca no botão, pede "adiciona um lembrete" e o
   FARO cria. Conversa por texto e, se o teste do ditado no celular for bom,
   por voz.
2. **O FARO aparece sozinho**: o balão do mascote abre com avisos do tipo
   "você está trabalhando acima do esperado, precisa descansar", "faltou
   gratidão", "faltou lazer".
3. **Frases dos aprendizados e da crença dele** (sinapses, livros), e frases
   conforme o humor do dia.
4. **Ele vai conhecendo a jornada**: mapeia tudo o que há no app e traz
   insights; conversa cada vez mais ajustada.
5. **Medidor de custo da IA**, igual ao do WhatsApp, para ele ver quanto custa
   por mês, com **teto mensal** que bloqueia.

**Como fazer (desenho combinado)**:
- "Conhecer" = **resumo do Leandro mantido pelo FARO** (valores, rotina, o que
  o desgasta) + trechos relevantes por conversa. Não é treinar modelo, e
  barateia (não manda tudo a cada vez). Tela **"O que o FARO sabe sobre
  mim"**: ver, corrigir, apagar, exportar. Feedback "útil / não era isso" por
  fala; revisão semanal onde só o que ele aceita entra na memória.
- **Avisos espontâneos**: regras fixas decidem QUANDO (horas da semana acima
  da média, dias sem gratidão/lazer); a IA só escreve o texto no tom dele.
  Teto de avisos por dia (sugerido: no máximo 2).
- **Ações (criar lembrete/tarefa)** sempre mostram o que vão fazer e só
  executam depois do OK dele.
- **Custo**: cada chamada grava unidades de entrada/saída e valor estimado
  (tabela no Supabase, mesmo padrão do livro-caixa do WhatsApp); painel
  mensal no Dashboard; teto que bloqueia.

**Etapas e tempo estimado**: 1) conversa + medidor + teto (1 sessão);
2) lê os dados e executa pedidos com confirmação (1 a 2); 3) avisos
espontâneos, frases e humor (1 a 2); 4) resumo da jornada que evolui +
insights semanais (1 a 2). Total 4 a 7 sessões, cerca de 1 a 2 semanas
corridas contando os testes dele. Só a etapa 1 já deixa o mascote conversando.

**Custo estimado (chute dele aprovou, "acho ótimo")**: modelo Sonnet 5.5
(US$ 2 entrada / US$ 10 saída por milhão, tabela de 25/09/2026). Leve
~US$ 2/mês, médio ~US$ 6, pesado ~US$ 17; o raciocínio longo pode dobrar o
das conversas; cache da parte fixa e modelo menor nos avisos baixam. Chute
de partida: US$ 3 a 8/mês.

**Decisões que ainda dependem dele antes da etapa 1**:
1. Dados sensíveis (humor, hábitos, tratamento/medicação) vão para o serviço
   de IA? Sugestão: saúde e medicamentos de fora no começo.
2. Quantos avisos por dia aceita (sugestão: no máximo 2).
3. Teto mensal em dólar (ex.: US$ 10).
4. Passos dele (uns 10 min): criar a chave de API na Anthropic, pôr crédito,
   definir limite de gasto lá, colar a chave **direto na Vercel**
   (`ANTHROPIC_API_KEY`); eu nunca vejo o valor.

**Ordem geral combinada**: teste do celular, modo estudo, esta IA com teto,
depois Google Agenda.

## Humor (check-in diário)

- Escala 1–5 com emoji (Péssimo/Ruim/Neutro/Bom/Ótimo), rótulo discreto
  embaixo de cada carinha.
- **Carinha "Doente" (🤒)**: opção extra além da escala 1-5, pra não
  precisar escolher "Ruim/Péssimo" e explicar na nota que é doença
  física, não humor. Fica de fora da média/gráfico do dashboard (não é
  um nível de humor, é um estado físico à parte) mas aparece com cor
  própria na faixa de dias do termômetro. `v: 0` em `src/lib/mood.ts`.
- Ao selecionar uma carinha, um ícone de comentário aparece **sobre o
  cantinho da carinha selecionada** (estilo notificação de celular) —
  "Quer comentar por que está se sentindo assim?".
- A resposta fica salva (`mood_note`, campo livre) — **não é só um
  comentário solto**: é matéria-prima para relatórios/insights futuros
  sobre padrões de pensamento recorrentes, abalos, o que anima a pessoa,
  etc. Guardar o texto puro agora, mesmo sem nada consumindo ainda, é
  intencional.
- Dashboard: "termômetro do humor" — funciona com o mesmo seletor
  Semana/Mês do resto do dashboard. Mostra a média do período (número +
  emoji) e uma faixa de dias coloridos (vermelho→verde conforme o humor,
  cinza pros dias sem registro).
- **Pendente**: campo de observação no dashboard alimentado
  automaticamente por IA de acordo com o desempenho da pessoa no período.
  Isso não é só UI — precisa de uma rotina agendada que rode
  periodicamente e chame uma IA pra escrever o resumo. Tratar como item
  de backlog separado (ver 🔴 abaixo), não como parte do gráfico em si.

## Busca e Calendário (topbar)

- **Busca total (28/08)**: campo de busca na topbar, ao lado do nome
  FARO (`TaskSearch.tsx`). Virou busca de verdade "em tudo" — pedido
  do Leandro pra não ficar só em tarefas. Busca por título em Tarefas,
  Lembretes e Livros, e também pelo texto de observações (nota da
  tarefa, insights do livro) — se o termo só aparece na observação
  (não no título), o resultado mostra um trecho da observação como
  subtítulo em vez da data/status, pra ficar claro por que apareceu.
  - **Seletor de escopo**: `<select>` no topo do popover de resultados
    — "Busca total" (padrão, tudo junto), ou filtrar só Tarefas /
    Lembretes / Livros. Ideia do próprio Leandro ("um menu suspenso
    pra escolher").
  - Cada resultado mostra uma etiqueta pequena do tipo (Tarefa/
    Lembrete/Livro) antes do título, já que a lista agora mistura tipos
    diferentes. Até 10 resultados.
  - Clicar num resultado navega: tarefa → pro dia dela (ou Painel do
    dia, se for backlog sem data, igual antes); lembrete/livro → abre
    a tela de Lembretes/Livros (ainda não pula pro item específico
    dentro da lista, só abre a tela certa).
- **Botão "Hoje" na topbar**: ao lado da data, pula direto pro dia
  atual (mesma lógica do botão "Hoje" que já existia embaixo, na faixa
  de dias — os dois agora compartilham a mesma função `goToday`).
- **Ícone de calendário na topbar**: abre a view "Calendário"
  (`CalendarView.tsx`) — grade mensal (domingo a sábado, linhas
  variáveis conforme o mês) com navegação de mês (‹ ›), botão Hoje, e
  alternância "Mês"/"Semana" (Semana leva pra view de Semana já
  existente). Cada dia mostra um resumo compacto: um "chip" colorido
  por status de tarefa presente naquele dia (reaproveitando as cores
  dos status customizáveis em Configurações), com a contagem. Clicar
  num dia navega direto pra ele no Painel do dia.

## Incidente: perda de texto ao fechar o navegador (03/09)

O Leandro fechou o navegador e, ao voltar ~10min depois, notou que os
últimos lançamentos tinham sumido. Investigado direto no Supabase
(cruzando `created_at` de tasks/reminders com o horário real): o
último salvamento confirmado foi às 14:50 (horário de Brasília), e ele
fechou por volta das 14:59 — uma janela de ~9 minutos sem nenhum
salvamento. Ele lembrou o que tinha digitado nesse intervalo (uma nova
etapa em Projetos → Aplicativo FARO, um lembrete de sábado sobre
"acompanhar treinador Alberto", uma tarefa "subir demandas vídeos ads
Metalosa") e confirmei no banco: **nenhum dos três existe** — o texto
nunca chegou a sair do navegador, então não tinha como recuperar o
conteúdo exato, só a causa.

**Causa raiz**: os campos "+ adicionar" (tarefa, lembrete, etapa de
projeto) só confirmavam com **Enter** — sem `onBlur`, sem autosave, sem
aviso nenhum. Se o Leandro digitava e fechava a aba (ou clicava em
outra coisa) sem apertar Enter, o texto simplesmente sumia, sem deixar
rastro em lugar nenhum.

**Corrigido**: os 3 campos (`TaskListCard`, `RemindersView`,
`ProjectsView` — etapa) agora também confirmam no `onBlur` (clicar
fora), e um aviso do navegador (`beforeunload`) dispara se qualquer
campo `.quickadd-input` ainda tiver texto não confirmado ao tentar
fechar/recarregar a página — cobre de brinde os quick-add de Livros,
Checklists e Medicamentos também, sem precisar editar cada tela.

**Atualização (mesmo dia, horas depois) — a causa real era outra, mais grave**:
o Leandro voltou a perder lançamentos mesmo depois da correção acima
("toda vez que atualizo o navegador, some"). O diagnóstico do Enter/onBlur
estava incompleto — cobria só uma causa possível, não a que estava
acontecendo de verdade. Investigando os logs do Supabase na hora exata que
ele relançou algo e viu sumir: `POST /rest/v1/tasks` retornando **400**,
com o erro `new row for relation "tasks" violates check constraint
"tasks_category_check"`.

**Causa raiz de verdade**: 3 CHECK constraints no banco nunca foram
atualizadas quando o app ganhou valores novos, então o Postgres estava
**rejeitando o insert/update inteiro** — e como esses erros só iam pro
`console.error` (nunca apareciam na tela), o item sumia sem nenhum aviso.
Não era sobre apertar Enter ou não — mesmo confirmando certinho, o
salvamento falhava silenciosamente:
- `tasks_category_check` só permitia as 6 categorias antigas
  (trabalho/estudo/dev/saude/pessoal/familia) — faltavam `sem_categoria`
  (categoria padrão de task nova desde 02/09 13:53) e `reuniao`. Confirmado
  no banco: **zero** tasks com essas categorias existiam, ou seja, vinha
  falhando 100% das vezes desde então.
- `task_series_category_check` tinha a mesma lacuna (tarefas recorrentes).
- `projects_status_check` só permitia `active`/`done`, faltava `cancelled`
  — esse bug existe desde 29/08 (commit do status Cancelado em Projetos).

**Corrigido**: as 3 constraints atualizadas no Supabase pra aceitar todos
os valores que o app realmente usa. E, mais importante — **um aviso
visível na tela** (`SaveErrorToaster`) agora aparece sempre que um
salvamento falhar de verdade, em vez de sumir só no console: troquei os
73 `console.error` de `use-board.ts` por `reportSaveError`, que loga E
mostra um toast vermelho por 12s. Esse é o tipo de proteção que teria
avisado o Leandro na hora, em vez dele só descobrir no refresh.

**Lição pra próxima vez que um valor novo (categoria, status, etc.) for
adicionado no app**: sempre conferir se existe uma CHECK constraint no
banco pra esse campo, e atualizar ela junto — não só o tipo TypeScript.

**Levantamento do estrago real**: contei nos logs do Supabase todos os
`POST` que falharam por causa dessa constraint desde que o bug começou
(02/09 13:53) até a correção (03/09 ~18:30) — **13 tarefas** perdidas
(incluindo as 3 que o Leandro lembrou de cabeça) e mais alguns `POST` de
lembrete com erro 409 (conflito, causa ainda não investigada —
diferente da constraint, anotar pra olhar se acontecer de novo). Não
tem como recuperar o texto de nenhuma — nunca saiu do navegador.

**Camada extra de proteção (mesmo dia)**: `addTask`, `addReminder` e
`addTaskToProject` agora retornam se salvaram de verdade — os 3 campos
de "+ adicionar" só limpam o campo depois de confirmar sucesso; se
falhar, o texto volta pro campo (em vez de sumir junto com o item
otimista) e fica protegido pelo aviso de fechar a página também. Some
ao `SaveErrorToaster`: agora um erro real vem com aviso na tela E o
texto não perdido, sem o Leandro precisar fazer nada.

**Observação à parte, não corrigida ainda**: no mesmo dia, 3 tarefas
idênticas "Imersão Claude online" foram criadas em 33 segundos —
parece o Leandro apertando Enter várias vezes achando que não tinha
funcionado (falta de feedback visual claro de que o item foi
adicionado). Vale melhorar isso depois, mas não é urgente como a perda
de dado.

## Ícone de anexo nas tasks (03/09)

Pedido rápido: tasks com pelo menos um anexo ganham um ícone de clipe
de papel (`PaperclipIcon`, já usado no botão de Anexos) junto dos
outros indicadores da linha (pauta em aberto, lembrete, observação).
Como a lista de anexos de cada tarefa só era buscada sob demanda (ao
abrir o popover, uma consulta por vez), não dava pra saber de cara
quais tarefas têm anexo sem uma consulta por linha — resolvido com
`attachmentKeys`, um Set leve (`"task:<id>"` etc.) carregado uma vez no
load inicial do board e mantido sincronizado a cada upload/exclusão de
anexo, pra funcionar em Tarefas, Lembretes, Livros e Projetos.

## Destaque colorido + lista numerada, status Aguardando, largura de Projetos (03/09)

Leandro mandou 4 pedidos pra eu ir implementando enquanto ele estava no
Crossfit; dois vieram com print de referência que ele mandou logo em
seguida (fora de ordem, no meio da conversa) — implementados assim que
chegaram:

- **Destaque de texto no editor** (`RichTextEditor.tsx`): botão novo
  "Destaque" (ícone de marcador) abre uma paleta de 8 cores pastel
  (rosa, laranja, amarelo, azul, roxo, vermelho, verde, cinza) + opção
  de remover — usa `@tiptap/extension-highlight` com `multicolor:true`,
  igual ao "Destaques do texto" do ClickUp que ele mandou de exemplo.
  Não implementei "Cores de texto" nem "Selos" (as outras duas seções
  daquele mesmo print) — só o que foi pedido (destaque); se quiser
  aquilo também, é pedir.
- **Lista numerada no editor**: só tinha lista com bolinha até agora;
  adicionado o botão de lista numerada (1, 2, 3...) do lado, usando
  `toggleOrderedList` (já vinha disponível no `StarterKit`, só faltava
  o botão na toolbar).
- **Status "Aguardando" em Lembretes** (cor amarela): antes só existia
  Pendente/Concluído (um booleano `done`). Agora tem uma coluna
  `status` própria (`pending`/`waiting`/`done`) na tabela `reminders`
  (migração aplicada), mantendo `done` sincronizado pra não quebrar a
  lógica de lembrete recorrente/vencido que já dependia dele. Menu de
  status ganhou a 3ª opção "Aguardando".
- **Largura ajustável no bloco de Projeto**: botão novo ao lado do
  título "Projeto" (setas pra fora/pra dentro) alterna entre a largura
  padrão (900px) e uma expandida (1300px), preferência salva no
  navegador. Resolve o print que ele mandou da tabela de etapas cortada
  precisando rolar horizontal pra ver as tags e os ícones de ação —
  não achei nada literalmente "desalinhado" nas colunas em si (cada
  linha seguia a mesma grade), o problema era mesmo falta de espaço;
  se depois de usar o botão ainda achar que tem algo torto, mandar novo
  print apontando onde.

## Evento e Cliente em qualquer tarefa (11/09)

Pedido: "tenho uma visita ao cliente pra fazer, gostaria de deixar ela
identificada com o nome do cliente (acho que já tem uma função assim em
algum lugar — joga pra cá) e, como tem data definida, ela ficar marcada
como evento".

### Cliente: a função existia mesmo, estava trancada

O campo `client` já existia, mas o formulário só o mostrava quando a tarefa
era **reunião** (`isMeetingTask`). A memória dele estava certa. A trava caiu:
qualquer tarefa pode ter cliente, e a lista de sugestões passa a considerar
todas as tarefas com cliente, não só as reuniões.

### Evento: explícito, não automático — e os dados decidiram isso

Ele propôs "tem data definida = evento". Antes de implementar, contagem no
banco dele:

| | |
|---|---|
| tarefas | 124 |
| com data | **112** |
| com hora | **20** |
| com cliente | 2 |

"Tem data = evento" marcaria **90% de tudo** — uma marca que vale pra quase
todo mundo não distingue ninguém. O que separa evento de tarefa não é ter
data, é **ter hora marcada**: evento é compromisso (visita, consulta,
reunião) que não se move sozinho; tarefa é flexível e pode andar de dia.

Por isso `tasks.is_event` é **marcação explícita**, não derivada. O que já
tinha hora **e** cliente foi marcado como evento na migração — é exatamente
o caso da visita que motivou o pedido. Reunião aberta pelo cronômetro nasce
como evento (tem hora, tem cliente, está acontecendo).

- **Ícone**: `Calendar/Calendar_Event` do pacote, sozinho — **sem o
  horário**. A primeira versão mostrava `📅 15:00` e o Leandro pegou na
  hora: o horário já aparece do lado do sininho, e o mesmo 15:00 duas vezes
  na linha é ruído.
- **Escala**: os selos nasceram grandes porque herdaram o tamanho da linha.
  A escala já estava definida no app e é essa — `.row-time` 10px, `.chip` de
  categoria 9px. Evento virou indicador puro (ícone 11px, sem caixa, igual
  ao sininho); cliente e desafiadora viraram chips de 9px, do mesmo tamanho
  do chip de categoria. **Regra**: marcação nova na linha da tarefa segue
  essa escala, não inventa uma nova.
- Título do evento em negrito. Sem barra lateral de propósito: a barra já é
  da tarefa desafiadora, e uma tarefa pode ser as duas coisas ao mesmo tempo
  (a reunião de renegociação que ele foge de marcar).
- **Selo do cliente** com reticências quando o nome é longo. Detalhe de CSS
  que custou uma rodada: `text-overflow` não funciona direto num container
  flex — o nome precisa do próprio `<span>` interno.

Isso também é a base pra sincronizar com a agenda do Google depois: o que
vai pro calendário é **evento**, não tarefa.

## Leva de 10 ajustes e correções (24/09)

### Bugs que eram bugs de verdade

**Não dava pra excluir tarefa recorrente.** O app grava `repeat='none'` pra
parar a série (é um valor legítimo do tipo `Repeat`), mas a trava do banco só
aceitava `daily|weekly|monthly|yearly`. O `'none'` **nunca** foi permitido —
o mesmo erro derrubaria também editar uma recorrente para "Não repete".
Trava corrigida no banco.

**Negrito dos lembretes "saía sozinho".** O editor recarregava o próprio
conteúdo: a checagem era `value !== editor.getHTML()`, e como o HTML que o
Tiptap devolve é normalizado (nem sempre idêntico ao que veio guardado), o
`setContent` disparava a **cada renderização**, apagando seleção e marca
pendente. Agora o editor guarda o último HTML que ele mesmo emitiu e só
recarrega quando o texto vem de fora (trocou de item).

**Bolinha do checklist no meio do texto.** `align-items:center` no item da
lista — com duas linhas, a bolinha ia pro meio. Virou `flex-start` com altura
de uma linha no rótulo, pra acompanhar sempre a primeira linha.

**Status não aparecia na aba Projetos.** Não era o status que falhava: o
progresso do projeto só contava `done`, então mover uma etapa pra "Em
andamento" não mudava nada na tela. Agora a lista mostra "N em andamento" e a
barra do projeto ganhou uma faixa clara pro que já saiu do papel.

### Ajustes de tela

**Pizza do Dashboard ficou completa.** Ela só somava categoria de tarefa —
mas **Lazer é bloco fixo** e **Corrida/Crossfit são hábitos**, então o
gráfico mostrava metade da vida dele. Agora hábitos e blocos entram como
fatias próprias.
E a cor: a pizza tinha **paleta própria fixa no código** (`CAT_COLORS`), que
ignorava as cores que ele escolhe em Configurações — o magenta feio do
"Pessoal" vinha dali, embora o valor salvo dele já fosse ciano. Agora a fatia
usa a cor configurada. **Regra: gráfico não tem paleta própria; usa a cor que
o usuário já escolheu.**

**Ordem por bandeira.** Com "⚡ Rápidas primeiro" ligado: raios → bandeira
(vermelha, azul, verde) → ordem manual. **Média fica no meio e continua
arrastável de propósito** — é o padrão de toda tarefa nova, e se ela também
fosse posicionada pela regra quase nada na lista poderia ser movido.

**Fechar a tarefa pelo topo.** Só existia o Salvar lá embaixo; tarefa longa
exigia rolar a tela inteira só pra fechar.

**Bloco "Sem data" recolhido**, com resumo ("23 tarefas esperando uma data") e
preferência lembrada.

**Data e hora na criação do lembrete** — antes ele nascia sem data e era
preciso caçar a linha no fim da lista.

**Anexo no lembrete: já existia**, mas só como ícone no topo do painel, e ele
não achou. Ganhou rótulo no corpo, igual à edição da tarefa. E o que faltava
de verdade foi feito: **concluir um lembrete com anexo pergunta se o arquivo
pode ser descartado** — documento de consulta (resultado de exame,
comprovante) costuma ser descartável. Cancelar mantém: na dúvida, não apaga.

### O padrão que se repetiu

Três dos dez itens (#9 anexo, #1 cor, e o intervalo da manutenção na leva
anterior) eram **funções que já existiam e ele não achou**. O sintoma vem
como "não tem isso", mas a causa é a tela. Quando ele pedir algo que parece
já existir, **conferir onde está antes de construir de novo**.

## Módulo Manutenção (13/09)

Ideia do Leandro: "troca de óleo do carro e da moto — se troquei hoje,
cadastra a próxima, tipo quando vence, e aí ele alerta".

### O que faz esse módulo existir

Troca de óleo **não vence por tempo**: vence por **km OU tempo, o que chegar
primeiro** ("10.000 km ou 1 ano"). Se fosse só tempo, um lembrete recorrente
a cada 12 meses já resolveria e o módulo não precisaria existir. É a regra do
"o que vencer primeiro" que justifica tudo aqui.

### A sacada: km vira data

O app não sabe quanto ele rodou. Então: ele anota o odômetro de vez em
quando, e com **duas ou mais leituras** o app calcula o ritmo de rodagem
(km/dia) e **projeta a data** em que o km alvo será atingido. Aí o
vencimento por km vira data — e data o app já sabe avisar.

Com uma leitura só, `distancePerDay` devolve **null** em vez de chutar: um
ritmo inventado daria uma data errada com cara de certa.

Por isso o **lembrete de conferir o odômetro** (pedido dele, configurável em
dias por ativo) é parte do motor, não enfeite: sem leitura nova, a previsão
por km simplesmente não existe. A caixa do odômetro muda de cor quando está
na hora de conferir.

### Estrutura

- **Ativos** (`maintenance_assets`): Civic, moto, apartamento. Veículo
  acompanha odômetro; casa não.
- **Leituras** (`maintenance_odometer_readings`): uma por dia, regravar o
  mesmo dia substitui em vez de duplicar.
- **Itens** (`maintenance_items`): intervalo em meses e/ou em km, aviso
  configurável em dias e em km.
- **Histórico** (`maintenance_services`): cada serviço feito, com data e km.
  Registrar um serviço **também vira leitura do odômetro** — assim o ritmo se
  mantém atualizado sem pedir o número duas vezes.
- O próximo vencimento **não é gravado**, é calculado a partir do último
  serviço (ver `src/lib/board/maintenance.ts`). Duas verdades sobre a mesma
  coisa é como se cria inconsistência.

### Itens já sugeridos (ele pediu campos pré-descritos)

Veículo: óleo, filtros (óleo, ar, combustível, ar-condicionado), rodízio e
troca de pneus, alinhamento, pastilhas, revisão, IPVA, licenciamento,
seguro. Casa: ar-condicionado, purificador, caixa d'água, dedetização,
extintor, gás. Os intervalos são os usuais de mercado e servem de ponto de
partida — **quem manda é o manual do veículo**, e todo campo é editável.

### Custo ficou de fora — decisão dele

"Não quero nesse momento misturar esse app com app de contas, eu já tenho um
que estou construindo... ter essas duas funções misturadas acho que pode
embolar mais." O histórico guarda data e km, sem valor. Se um dia fizer
sentido, o caminho é **sincronizar com o app financeiro dele**, não duplicar
o controle de gastos aqui.

### Testes

22 verificações em `maintenance.ts`, incluindo o caso que prova o motor: o
**mesmo item de óleo** com ritmos de rodagem diferentes vence por motivos
diferentes (uso quando roda muito, tempo quando o carro fica parado). Os
testes pegaram de novo um erro **meu** de aritmética de calendário, não do
código.

### Ajustes depois do primeiro uso real (13/09)

O Leandro cadastrou a moto (scrambler 400x) e apareceram dois pontos:

**1. O intervalo estava escondido.** Os campos "a cada X meses" e "a cada X
km" só existiam dentro do item expandido, e ele não achou onde trocar os
10.000 km sugeridos pelos 16.000 que a moto dele pede — chegou a pedir um
recurso que já existia. **Falha de desenho, não de função.** Agora o
intervalo aparece como selo na própria linha ("a cada 1 ano ou 10.000 km"),
e clicar nele abre direto o lugar de editar. Item sem intervalo mostra
"definir intervalo" em âmbar, pedindo atenção.

Lição: **campo que o usuário precisa ajustar não pode morar atrás de um
chevron.** O que está configurado tem que estar à vista, senão ele pede de
novo o que já existe — e a culpa é da tela.

**3. Cards de ativo nascem recolhidos.** Com mais de um veículo, tudo aberto
"fica embolado" (palavra dele). Agora cada ativo é uma linha e abre no
clique — na setinha, no ícone ou no nome.

Conflito que isso criou e como foi resolvido: o nome virou campo editável no
ajuste anterior, então clicar nele pra recolher mataria a edição. Solução:
**recolhido o nome é botão (abre); aberto, volta a ser campo.** O mesmo
elemento muda de papel conforme o estado, em vez de disputar dois cliques.

Recolhido, o card ainda entrega o essencial sem abrir: quantos itens estão
vencidos (vermelho), quantos estão chegando (âmbar) ou "N em dia", se o
odômetro precisa ser conferido, e a leitura atual com o ritmo de rodagem. O
botão de excluir só aparece com o card aberto — evita clique errado numa
lista de linhas parecidas.

**2. Custo entrou, como registro.** Ele reviu a decisão anterior: "não é
para calcular o custo aqui nesse aplicativo, mas fica registro o valor
também". Então `maintenance_services.cost_cents` guarda quanto custou cada
serviço e o valor aparece no histórico — **sem ser somado ou consolidado em
lugar nenhum**. A separação do app de contas dele continua de pé: aqui é
memória ("quanto paguei da última vez"), não contabilidade.

### Ainda não feito

O aviso ainda mora dentro do módulo (estado "vencido"/"chegando" na lista).
Falta levar isso pro Dashboard e/ou gerar Lembrete automático quando um item
entra na janela — o plano é **reusar Lembretes**, que já tem sino, vencidos e
WhatsApp, em vez de criar um segundo sistema de alerta.

## Status "Agendado" (11/09)

Ideia do Leandro: "cadastrou evento, fica agendado — até mais fácil depois
de sincronizar com a agenda". Entra entre "A fazer" e "Em andamento":
**A fazer → Agendado → Em andamento → Aguardando... → Concluída**.

### Duas decisões que o recurso exigiu

**1. Qual status é o "agendado" é marcado por bandeira, não pelo rótulo.**
Nova coluna `task_statuses.is_scheduled`, no mesmo padrão do `is_done` que já
existia. Amarrar no texto "Agendado" quebraria no dia em que ele renomeasse
o status na tela de Configurações — e renomear status é coisa que a tela
permite.

**2. Marcar evento só mexe no status se ninguém começou a tarefa.**
Esse era o risco real: marcar como evento uma tarefa que já está "Em
andamento" e a marcação automática jogar ela de volta pra "Agendado" —
apagando onde a tarefa de fato está. A regra:

- marcar evento estando no **primeiro status** → vai pra Agendado
- marcar evento estando em andamento/aguardando/concluída → **não mexe**
- desmarcar evento estando em **Agendado** → volta pro primeiro status
- desmarcar evento em qualquer outro status → **não mexe**
- se o usuário apagar o status Agendado, nada acontece (degrada em silêncio)

Testado com 10 verificações, incluindo o ciclo "marca evento → começa a
trabalhar → desmarca evento", que tem que terminar em "Em andamento".

Detalhe: `defaultStatusId` passou a **pular** o status agendado ao escolher
onde a tarefa nova nasce — senão tarefa nova nasceria agendada.

## Tarefa Desafiadora e registro de adiamentos (11/09)

Ideia do Leandro, com as palavras dele: "aquela tarefa ou problema que você
quer resolver mas foge dela — uma marcação assim vai fazer o cérebro
perceber que não pode correr e tem que enfrentar". E o pedido que define o
recurso: **"a IA perguntar por que estamos fugindo dessa task, e também
quais historinhas estou contando para não executar"** — historinha, palavra
dele, é a justificativa que a pessoa conta a si mesma pra continuar adiando.

**Decisão de produto**: são **duas perguntas**, não uma. O motivo é o que a
pessoa diria em voz alta; a historinha é o que ela conta a si mesma. A
palavra "historinha" fica na tela justamente porque nomear a desculpa já
quebra metade dela. O texto não julga e **não bloqueia** — dá pra adiar de
qualquer jeito. O que não dá é adiar em silêncio.

- **Marca própria, separada de prioridade.** Prioridade alta é "isso é
  importante"; desafiadora é "disso eu estou fugindo". São informações
  diferentes e precisam de sinais diferentes.
- **Ícone**: `Warning/Shield_Warning` do pacote — escudo (enfrentar) com
  alerta (atenção), que foi exatamente o que ele pediu ("o que poderia
  simbolizar desafio com atenção").
- **Cor própria (âmbar, `--challenge`)**, não o vermelho. O vermelho já é
  "atrasada" e "prioridade alta"; um terceiro significado na mesma cor não
  se distingue. Barra âmbar na borda esquerda da linha + selo com o escudo.
- **Contador de adiamentos no próprio selo** ("4x"). Só isso já cria a
  pressão que ele descreveu, sem precisar de mais nada.
- **O que conta como adiamento**: empurrar a data pra frente **ou tirar a
  data** (mandar pro "sem data" é a fuga mais silenciosa que existe).
  Antecipar não conta. Testado, 11 verificações.
- **Tarefa comum também registra** o adiamento — mas calada, sem atrito. Só
  a desafiadora pede o texto. Assim o histórico cobre tudo e a fricção fica
  onde importa.

O valor está no acúmulo, não em cada registro: depois de algumas semanas a
tabela `task_postponements` mostra o padrão do que é adiado, com que
desculpa e em que dias — que é o material que a IA do FARO vai usar depois.

**Modo Foco: descartado** (11/09), decisão do Leandro. Fica anotado que um
app web não consegue bloquear a internet de qualquer forma; se voltar à
mesa um dia, o caminho viável é tela cheia + contagem de saídas da aba.

## Plano de Estudo (09/09)

Dor real do Leandro, nas palavras dele: "vou empurrando os estudos pra lá e
só executando... esse tipo de coisa vai acumulando e me causa ansiedade".
Tem 2 matérias da pós atrasadas e mentorias paradas.

**A tese do recurso**: o que resolve a ansiedade não é cadastrar o estudo —
é **a conta**. Estudo grande vira ansiedade porque não tem tamanho. Se o app
responde "pra terminar até 30/10 estudando seg/qua/sex são 53 min por dia",
a montanha vira uma fila finita. Por isso a resposta é o elemento de maior
destaque no card, acima de qualquer campo de cadastro.

**Duas direções, porque ele precisa das duas:**
1. Tenho prazo → **quanto por dia?**
2. Tenho 45 min/dia → **quando termino?** (e o selo "fora do prazo" quando as
   duas contas não fecham)

- **Tabela `study_plans`**: nome, tamanho total, minutos por sessão, dias da
  semana, início, prazo, status.
- **"Distribuir na agenda"** cria as sessões como **tarefas comuns** — com
  data, cronômetro, tempo por dia e tudo mais. Não é uma agenda paralela: a
  sessão de estudo compete com as outras tarefas do dia, que é justamente o
  ponto ("como fazer isso no meio das minhas task").
- Só cria o que falta: **rodar de novo não duplica**, e dia que já tem sessão
  desse plano é pulado.
- Tag **estudo + pessoal** por padrão, como ele pediu.
- **Sinergia com o tempo por dia**: o progresso do plano é medido pelas
  entradas de tempo das sessões — o mesmo número que o Painel de Horas conta,
  não uma contabilidade paralela. A mudança do tempo por dia (feita horas
  antes) é o que torna o plano mensurável.
- Excluir um plano manda as sessões **em aberto** pra Lixeira; as concluídas
  ficam, porque são histórico de estudo que aconteceu. Mesma regra do
  cancelar projeto.

A matemática mora em `src/lib/board/study-plan.ts`, separada da tela e
testada (16 verificações). O teste pegou **um erro meu de contagem de
calendário**, não do código: eu tinha calculado 22 dias de estudo entre
09/09 e 30/10 em seg/qua/sex, quando são 23 (10 em setembro + 13 em outubro).

### Ainda não feito dessa leva

- **Modo Foco (pomodoro)** e **tag Desafiadora**: as colunas de banco já
  existem (`tasks.challenging`, `task_postponements`), mas **não têm tela** —
  ou seja, não dá pra usar ainda.
- Sobre bloquear a internet no Modo Foco: **um app web não consegue**. O
  navegador não dá essa permissão pra nenhum site. O que dá pra fazer é tela
  cheia, o aviso de preparação que ele descreveu e **contar quantas vezes ele
  saiu da aba durante a sessão** — que, por sinal, é um dado melhor pra IA
  mapear distração do que o bloqueio seria.
- O **"plano da alma"** e "perder a noção do que é mais importante" ficaram
  de fora de propósito: é uma conversa de priorização, não uma tela — e
  merece ser desenhada separado.

## Entrada por voz (ditado) — custo zero (09/09)

Pedido do Leandro: mandar áudio em anotações, sinapses, lembretes,
ferramentas — "isso iria facilitar muito". A ideia veio do app financeiro
dele, onde falar "gastei 45 reais de mercado no crédito" preencheria o
formulário sozinho.

**Decisão de arquitetura**: usar o reconhecimento de voz **que o navegador
já tem** (Web Speech API — a mesma engine do microfone do teclado), e não
uma API paga de transcrição. Motivo: é de graça, não precisa de chave, não
precisa de cartão e não adiciona custo por uso num momento em que o
Leandro está justamente cortando custo. Uma API paga (Whisper e afins) só
se justifica quando o objetivo passar a ser **interpretar** a fala (extrair
valor, categoria e data de "gastei 45 no mercado"), que é um passo
diferente de só transcrever.

- **Hook `useDictation`**: liga o reconhecimento em `pt-BR`, escreve os
  trechos conforme a fala vai fechando (não espera terminar tudo) e mostra
  o trecho em andamento como prévia.
- **Religa sozinho depois do silêncio.** O navegador desliga o
  reconhecimento após uma pausa curta; sem religar, parar pra pensar no
  meio da frase mataria o ditado. Só o usuário encerra de verdade.
- **`MicButton` some quando o navegador não tem suporte** — melhor não
  existir do que existir quebrado. Nesses casos o microfone do teclado do
  celular escreve no campo do mesmo jeito.
- **`onMouseDown` com preventDefault**: sem isso, clicar no microfone tira o
  foco do campo — e nos campos de "+ adicionar", que salvam ao perder o
  foco, isso criaria o item antes da pessoa falar.
- **Onde aparece**: na barra do editor de texto (o que cobre observação da
  tarefa, sinapses, livros e a caixa grande de uma vez só, com uma
  integração) e nos campos de "+ adicionar" de tarefa, lembrete e sinapse.
  No editor, a fala entra **no ponto do cursor** — dá pra falar um trecho,
  corrigir na mão e voltar a falar.
- Erros de rotina (`no-speech`, `aborted`) não viram mensagem na tela; só
  os que pedem ação do usuário (permissão negada, sem microfone).

Testado com um reconhecimento falso (8 verificações): só o trecho fechado
é escrito, o em andamento fica como prévia, religa depois do silêncio e
**não** religa depois do stop. O caminho real (permissão + fala) depende de
teste com voz.

## WhatsApp: livro-caixa, trava de gasto e painel de custo (09/09)

Contexto: o caminho gratuito não funcionou (o número de teste da Meta não
aceita o template `lembrete_faro`, e a conta real está sem forma de
pagamento). Decisão do Leandro: partir pro pago, mas **sem ser
surpreendido pelo custo** — "não posso ter muito custo agora, mas preciso
testar".

### Simulação que embasou a decisão

> **Números desta seção foram refeitos em 29/09 — ver "Teto em reais e
> tarifa nova" mais abaixo.** A tarifa caiu pra US$ 0,0068 e a alavanca da
> janela de 24h **deixou de existir em 01/10/2026**.

Template **utility** no Brasil, na pesquisa de 09/09: **US$ 0,008 por
mensagem** (dólar a ~R$ 5,08 → **R$ 0,041/mensagem**).

| Volume | Mensagens/mês | Custo/mês |
|---|---|---|
| 5/dia | 150 | R$ 6,10 |
| 15/dia | 450 | R$ 18,29 |
| 30/dia | 900 | R$ 36,58 |

**Risco a vigiar**: se a Meta reclassificar o template como *marketing*, o
preço vai a US$ 0,0625 — quase **10x**. É o tipo de surpresa que o painel
existe pra pegar cedo.

### O que foi construído (nada disso depende do cartão)

- **`whatsapp_sends`** — uma linha por mensagem tentada, com sucesso ou
  falha. **Sem chave estrangeira pro lembrete de propósito**: apagar um
  lembrete não pode apagar o registro de um gasto que já aconteceu. Essa é
  a fonte confiável do custo, sem depender de nenhuma API da Meta.
- **Trava de gasto mensal** (`settings.whatsapp_monthly_cap_usd`, nasce em
  **US$ 5/mês ≈ 625 mensagens ≈ 20/dia**). A rota de disparo checa o teto
  **antes de reservar o lembrete**: estourou, a mensagem não sai.
  - Não vira enxurrada quando o mês virar, porque a janela de alerta é
    fechada (`nowMs >= alerta && nowMs < horário`): lembrete barrado hoje
    simplesmente não é avisado, em vez de ficar guardado.
- **Tarifa e câmbio configuráveis** (`whatsapp_msg_cost_usd`,
  `whatsapp_usd_brl`) — quando a primeira fatura chegar, calibra na tela
  sem deploy.
- **Painel "Custo do WhatsApp"** em Configurações: mensagens no mês, gasto
  em reais, últimos 4 dias (a cadência que ele pediu), barra do teto,
  projeção do mês no ritmo atual e aviso de envios que falharam.

### Dois detalhes de implementação que importam

- A virada do mês é calculada **no fuso do usuário** (via
  `zonedDateTimeToMs`), não em UTC: "dia 1 às 00:00" em São Paulo é 03:00
  UTC, e montar isso em UTC jogaria as três primeiras horas de todo dia 1º
  pro mês anterior.
- A contagem do mês roda **depois** do filtro de lembretes devidos. O cron
  bate de minuto em minuto; contar antes seriam 1.440 consultas por dia pra
  não usar o resultado.

### O que ainda depende do Leandro

Cadastrar a forma de pagamento na Meta (login + verificação em duas etapas
+ cartão dele) e confirmar que o template `lembrete_faro` está aprovado.
Em 29/09 ele foi cadastrar o cartão — **nada de código fica travado
esperando**.

Onde cadastra: `business.facebook.com/billing_hub/payment_settings`, ou
Configurações do negócio → Contas → Contas do WhatsApp → "Leandro Garozi"
→ Configurações de pagamento. Só Visa/Mastercard/Amex de **crédito**
habilitado pra compra internacional — **pré-pago e débito automático a
Meta não aceita** (foi a primeira ideia dele, "colocar um crédito pra
testar", e não dá). Se a tela oferecer escolher moeda, **real**: depois de
anexar o cartão não dá pra trocar.

## Motor do ícone do zap — FEITO pra Medicação (noite de 30/09)

**Migração aplicada:** `zap_vinculo_generico_e_medicacao`. Só aditivo —
`reminders.source_kind` + `reminders.source_id` (anuláveis, sem default) com
índice parcial, e `medications.whatsapp` (default `false`). Os 108 lembretes e
os 6 remédios ficaram intactos; nenhum dos lembretes antigos ganhou origem.

**Contagem de linhas antes e depois: 964 em 34 tabelas, idêntica.** Nenhuma
tabela mudou de tamanho.

**O que entrou:**

- `src/lib/board/zap-engine.ts` — o cálculo puro, sem banco e sem React.
  **32 testes passando** (`scratchpad/noite/teste-zap.mjs`).
- `sincronizarZapDaMedicacao` no store: olha o estado e decide criar, atualizar
  ou apagar o lembrete vinculado. Chamada depois de qualquer mudança no remédio
  ou no tratamento, então mudar o horário move o lembrete junto e apagar o
  remédio leva o lembrete embora.
- Ícone do zap na linha de cada remédio, desligado quando não há horário —
  **sem "quando" não há o que avisar**, e um botão que promete sem poder cumprir
  é o problema que a Dieta tem hoje.
- Virada de página no `dispatch-reminders`.

**Quatro decisões que valem registro:**

1. **A antecedência padrão é 10 min, não zero.** O motor de envio só olha
   lembretes com `alertMinutesBefore` preenchido, e zero é falso em JavaScript —
   com zero, nada sairia. Dez minutos também é mais útil: dá tempo de levantar, e
   a mensagem já diz a hora marcada.
2. **Horário compartilhado vem do grupo.** É o sentido de "compartilhado"; ler o
   horário do remédio nesse caso mostraria um valor que a tela nem deixa editar.
3. **Um lembrete recorrente dispararia uma vez só.** O motor marca
   `whatsapp_notified_at` e nunca mais olha pra ele. Faltava alguém virar a
   página do dia — é o passo novo no `dispatch-reminders`, que avança a data
   depois que a hora passa e limpa o `notified_at`.
4. **A virada só mexe em lembrete com origem** (`source_kind is not null`). Os
   que o Leandro escreveu à mão ficam exatamente como ele deixou: nenhuma rotina
   automática reescreve a data deles. Hoje são zero linhas com origem, então a
   regra nasce sem poder estragar nada.

**Um erro meu, corrigido antes de fechar:** a primeira versão da virada de
página consultava a lista de lembretes "a vencer", que exclui os já notificados
— ou seja, nunca encontraria justamente as linhas que ela existe pra tratar.
Achado relendo o próprio código, antes de qualquer teste.

**Falta da spec original (não feito esta noite):** Manutenção, Tarefa-evento,
Dieta + limpar a mentira do botão manual, e o Checklist em standby.

## (spec) Ícone do zap em tudo: um motor só (spec fechada em 30/09)

**A regra do app, decidida com o Leandro:**

> Onde o ícone do zap estiver aceso, chega no WhatsApp. Sem exceção.
> Sininho = aviso dentro do app. Zap = chega no celular.

Nasceu de ele perguntar se a Medicação mandava WhatsApp (não mandava, e nem
tinha campo pra isso) e de descobrirmos que a Dieta **promete e não cumpre**:
o checkbox "Notificação via WhatsApp" e o campo "confirme o número que vai
receber os avisos" não disparam nada — o que existe é um botão que abre o
WhatsApp com o texto pronto pra ele mandar na mão.

### Arquitetura escolhida: (B) tudo vira Lembrete por baixo

Acendeu o zap num remédio/manutenção/evento, o FARO **cria um lembrete
vinculado** àquela entidade. Um motor só envia, uma janela de alerta só, um
livro-caixa só.

**Por que não (A), cada módulo mandando o seu:** passamos 30/09 inteiro
caçando um bug de template que existia em UM lugar. Com quatro caminhos de
envio seriam quatro vezes o mesmo bug, quatro janelas pra acertar. Um motor
só significa que consertar uma vez conserta pra tudo.

Precisa de um vínculo genérico no lembrete (de onde ele veio) e sincronia:
mudou o horário na origem, o lembrete acompanha; apagou a origem, o lembrete
some junto. `reminders.task_id` já existe e mostra que o padrão de vínculo
está estabelecido.

### Nenhum template novo na Meta

Tudo cabe no `lembrete_faro` (`Lembrete do FARO: {{1}}. Abra o app para ver
os detalhes.`) — o texto composto entra no `{{1}}`. **Não abrir ciclo de
revisão de template pra isso.**

### O que cada módulo usa como "quando" (verificado no código)

| Módulo | Origem do horário | Situação |
|---|---|---|
| Lembretes | data + hora + aviso | já funciona; só falta o ícone explícito |
| Medicação | horário do grupo (`shared`) ou do remédio, + `weekDays` + `startDate`/`durationDays` | recorrente, tem tudo |
| Manutenção | vencimento calculado por `maintenanceStatus` | ver ressalva abaixo |
| Reuniões/eventos | **da tarefa** — não existe módulo de reunião, é `Task` com categoria `reuniao` ou `isEvent` | cobre reunião, visita a cliente, consulta |
| Checklist | só `createdAt` | **sem "quando" — em standby** |

### Textos pedidos pelo Leandro

- **Evento:** `<nome do evento> começa em <X>` — a unidade se adapta
  ("em 15 minutos", "em 1 hora", "amanhã"), nunca "em 1440 minutos".
- **Manutenção, dois disparos:**
  - `em 1 semana vence <nome da manutenção>`
  - `hoje vence <nome da manutenção>`
  - A antecipação **já existe**: `MaintenanceItem.alertDaysBefore`. Usar esse
    campo, não criar outro.

### Ressalva da manutenção: duas naturezas, só uma agenda

- Vence **por tempo** (12 meses) → tem data, o zap funciona direto.
- Vence **por uso** (16.000 km) → **não tem data** até haver leitura de
  odômetro suficiente. `distancePerDay` devolve `null` com menos de 2
  leituras, de propósito — não chuta. Enquanto isso, o que serve é o lembrete
  de conferir o odômetro.

### Checklist: standby, com a ideia melhor do Leandro guardada

Ele mesmo achou o desenho certo: não faz sentido no checklist inteiro, faz
sentido **no item marcado como "comprar"** (`ChecklistItem.toBuy`) — "lembrar
de comprar aquele item". Não fazer agora.

### Ordem de execução combinada

1. Motor + vínculo genérico (~2h)
2. Medicação (~40 min) — o caso concreto que originou tudo
3. Manutenção (~40 min) — fecha um item que estava parado no backlog
4. Tarefa-evento / reunião (~40 min)
5. Dieta (~40 min) + **limpar a mentira**: o botão manual vira "compartilhar",
   separado do zap de verdade (~20 min)

**À noite, junto com o webhook. Não começar antes de ele chamar.**

## Conhecimento do FARO exportado pro Drive (30/09)

Pedido do Leandro: além do backup técnico, ter os **aprendizados** como
documentos legíveis no Drive, pra alimentar o mapa de autoconhecimento dele
dentro do Claude. São **duas coisas diferentes, da mesma fonte** — e não
podem virar uma só:

| | Backup técnico | Exportação de conhecimento |
|---|---|---|
| Serve pra | não perder dado | alimentar o mapa |
| Quem lê | a máquina | ele e a IA |
| Formato | JSON bruto | documento de verdade |

### Onde mora, e por quê

`Drive > CLAUDE - IA > Apps Leandro Garozi > App faro`
(id `1sWddRthtW5CMtY_UaeKmI-tns6Q3JP4H`), com `Sinapses`
(`1nb1dqB3A2hrV9SBOup-Gp2iZsLDnq97c`), `Livros`
(`1p389Kmx55n6gedU9NQc-cInKSs58smVU`) e `Backups`
(`1-si9KDpYR2jIZ8DWYfaBz1lpNnMun9wG`, ainda vazia).

O lugar veio da skill `organizar-drive-leandro`, não de palpite: `Apps
Leandro Garozi` já guarda `App meta saude`, `App gestao financeira leandro` e
outros. O nome `App faro` segue a convenção dos irmãos (sentence case com
prefixo "App").

Perto dali existe o documento **"Mapa de Aprendizados — Base de Conteúdo e
Direção"** (`1kA9ucs4wIDc3je1l42RpqQl5hRuvmLVGzN2aZJIh60Y`), que é o "mapa"
que ele mencionou — o destino final desse material.

### O que foi exportado (30/09, manual)

7 Google Docs: as **5 sinapses** e os **2 livros com resumo de verdade**.

**Dos 47 livros, só 4 têm anotação — e 2 delas são recados de "preciso
comprar", não aprendizado.** Conferir isso antes evitou criar 43 documentos
vazios. Os 2 recados ficaram de fora, aguardando decisão dele.

### Regras do formato

- **Um documento por item**, decisão dele: "resumo livro x", "nova sinapse
  x". Nomes: `Nova sinapse — <título>` e `Resumo livro — <título>`.
- **O FARO é a fonte da verdade; o documento é espelho.** Ele edita no FARO e
  reexporta; editar no Drive se perde na próxima exportação.
- Criação via Drive `create_file` com `contentMimeType: "text/html"` — o
  Google converte `<h1>`, `<b>`, `<ul>` em formatação nativa.
  **Pegadinha que custou um arquivo:** escapar o HTML (`&lt;h1&gt;`) faz as
  tags entrarem como texto literal. Tem que ir HTML de verdade.

### O ID do Mapa muda — sempre conferir antes de usar

Em 30/09 o Mapa de Aprendizados foi recriado e **mudou de ID**: o antigo
(`1ibh78oEL3r3k8iBoHJVfYdLZ0anjzSH_x30rMM798JE`) foi arquivado, o atual é
`1kA9ucs4wIDc3je1l42RpqQl5hRuvmLVGzN2aZJIh60Y`.

**Atualização 03/10:** o Mapa mãe foi recriado de novo como Google Doc nativo e o **ID atual é `11Xn1es8O6ZwLSIEprX6txkMAmVtNiTfMYFjfpy9vfuk`** (pasta Claude - IA). Os dois anteriores (`1ibh78…` e `1kA9ucs4…`) estão arquivados como "[ANTIGO …]" em ARQUIVO PROVISORIO: **não usar**. O código do FARO não guarda nenhum desses IDs; só este documento os cita.

Isso não é acidente, é o padrão: atualizar um Google Doc pelo conteúdo exige
recriar o arquivo, e recriar gera um ID novo. A skill de organização do Drive
dele já registra o mesmo comportamento para o documento "ESTRUTURA DO DRIVE".

**Consequência prática:** nunca tratar o ID desse documento como fixo. Antes de
mandar material pra ele, **procurar pelo título** e confirmar o ID atual. Um ID
velho não dá erro — ele escreve num documento arquivado, em silêncio, e o
material some do mapa sem ninguém perceber. É a mesma família de falha dos 7
lembretes perdidos.

### Regra de reexportação (pedida em 30/09)

"Toda vez que eu criar ou modificar um ensinamento, refaz, para nada se
perder." Duas decisões, aprovadas por ele:

- **Reexportar TUDO, sempre** — não tentar detectar o que mudou. A tabela
  `books` **não tem campo de última edição**, então não existe como saber o
  que ele mexeu. Com pouca coisa pra exportar, ser esperto só criaria a chance
  de deixar um aprendizado pra trás. Ele gostou justamente por isso:
  substituir tudo elimina a pergunta "será que esse ficou de fora?".
- **Atualizar o documento existente, não criar outro** — o link nunca muda, e
  o que o Mapa de Aprendizados apontar continua valendo.
- Item apagado no FARO **não** apaga o documento do Drive: avisar e deixar ele
  decidir (Regra 1 da skill dele).
- **Efeito colateral avisado a ele:** como a exportação substitui, texto
  escrito direto no Doc se perde. O FARO é onde se edita.

**Limite honesto:** a regra vive na skill `organizar-drive-leandro`, então só
dispara quando o Claude está na conversa. Edição feita no FARO sem falar com o
Claude não exporta nada. A garantia real é o botão dentro do app — e quando
ele for construído, tem que nascer com exatamente esse comportamento.

### O botão dentro do app ainda não existe

Hoje isso só acontece se o Claude fizer na mão. Pro FARO exportar sozinho,
precisa de **OAuth com escopo `drive.file`** — conta de serviço **não serve**
pro Drive (cota de 0 GB; arquivo criado por ela conta contra ela e a subida
falha). Correção de rumo em relação ao que foi dito no Google Agenda: o
escopo `drive.file` é **não-sensível**, não exige verificação do Google, então
a objeção dele à reconexão semanal não se aplica a esse caso.

### Pendência de organização (regra da própria skill dele)

A skill `organizar-drive-leandro` manda registrar mudança estrutural no
documento "ESTRUTURA DO DRIVE" e na auditoria do projeto Cowork. **A pasta
`App faro` foi criada e isso ainda NÃO foi registrado lá** — são arquivos
fora deste repositório. Fazer quando ele pedir.

## Redesenho do layout — direção escolhida e camada de tokens (30/09)

Frente nova, conduzida pela metodologia dele (`lg-processo-de-projeto`):
pesquisa → validação → 3 direções → ele escolhe → só então executar.

### O diagnóstico do layout atual

Não é falta de gosto, são **cinco causas concretas**, levantadas comparando
os prints dele com as referências que mandou (Trakium, ClickUp, painel médico):

1. **Nada tem largura máxima.** Tudo estica até a borda — slider de tag vira
   trilho de 1.700px pra marcar 20%. Responde por metade da bagunça.
2. **Três barras de navegação empilhadas** antes de chegar no conteúdo.
3. **Sete cartões de número numa fileira só**, apertados e de larguras
   diferentes.
4. **Todo rótulo é MAIÚSCULA CINZA** — quando tudo grita baixinho ao mesmo
   tempo, nada tem hierarquia.
5. **Cor demais competindo** — 12 fatias com 12 cores, bolinha colorida,
   barras roxa e verde empilhadas.

**O que está certo e não se mexe:** a densidade. Ele enxerga o dia inteiro
numa tela e isso é qualidade. O problema nunca foi ter muita informação.
**Nenhuma proposta corta informação.**

### A pesquisa que embasou (validada por ele)

- **Denso voltou a ser bom** (Linear, Notion, Superhuman). O que separa denso
  de poluído é hierarquia — tamanho, contraste, posição, peso —, não
  quantidade.
- **Convenção de medida:** base 4px, altura de controle ~32px no desktop.
- **Tokens em 3 camadas** (primitivo → semântico → componente). A camada
  **semântica é onde os sistemas falham e é a que torna o sistema portável**
  pros outros apps dele. É o alicerce da skill que ele quer no fim.
- **Cor tem três funções distintas** — semântica (estado), acento (ação),
  categórica (distinguir itens). A paleta por contexto que ele propôs é
  categórica; as referências dele usam acento. Convivem, **desde que cada cor
  tenha um papel só**. Colisão detectada: roxo é ação nas referências e
  "Estudos" na paleta dele — uma das duas tem que ceder.
- **Degradê:** duas cores no máximo, fundo de área, **nunca sob texto**.

### Direção escolhida: "C + A"

Foram três direções renderizadas com o Dashboard e os números reais dele:
**A** (claro e sereno, linhagem Trakium), **B** (painel de vidro escuro,
linhagem do painel médico) e **C** (denso e preciso, linhagem Linear).

Ele escolheu a **combinação C + A**: o esqueleto da C — alinhamento rigoroso,
densidade, os 7 números numa faixa contínua dividida, hierarquia por peso —
com a pele da A — degradê lilás/rosa lavado no fundo, canto 13px, sombra
sutil, acento `#4A47D5` só na ação.

### Camada de tokens (feita, invisível)

Primeira etapa, aplicada em 30/09 no topo de `globals.css`. Acrescenta
primitivos (espaçamento base 4, raio, altura de controle, sombra em 3
degraus, tipografia, movimento) e os semânticos novos que a direção precisa
(`--fundo-degrade`, `--linha`, `--trilho`, `--segmento-fundo`), com variantes
de tema escuro.

**Nada consome esses tokens ainda, de propósito** — token que ninguém usa não
muda pixel nenhum. Verificado por grep: zero ocorrências de `var(--sp-*)`,
`var(--r-*)` e companhia no código. Os tokens antigos ficaram intactos com os
mesmos valores. É a etapa reversível por construção.

### Combinado sobre o ritmo

- Ele aprova **por print**, não por descrição: nada é aplicado sem ele ver
  antes. "Assim eu consigo fazer o papel de diretor criativo."
- **Escopo:** roupa nova, não cirurgia. Nada de mudar função ou reorganizar o
  que a tela faz. Se algo só melhorar mudando comportamento, ele decide.
- **Tema escuro nasce junto**, como versão escura desta mesma linguagem (não
  é inverter, e não é o vidro da direção B) — com print pra aprovar.
- **Banco de ícones continua** sendo o `design/icon-pack/`.
- **No fim vira skill** reutilizável nos outros apps dele. A skill documenta o
  que se provou, não o que a gente imagina que vai funcionar — por isso nasce
  no fim, não no começo.

### Dashboard — primeira tela com a linguagem nova (30/09)

Escolhido de propósito como primeira tela: é a mais difícil. Se o sistema
sobrevive a ela, sobrevive a qualquer outra.

**O que mudou, e por quê.** As cinco causas da poluição visual de hoje, cada
uma com a correção:

1. Sete cartões soltos pros sete números → **uma faixa única** dividida por
   linha de 1px. Os números são irmãos; em cartões separados cada um pedia
   atenção por conta própria.
2. Rótulo em CAIXA ALTA com ícone em cada número → **rótulo em caixa normal,
   sem ícone**. O número é o dado; o resto era moldura.
3. Oito caixas independentes em `column-count` → **três colunas fixas**, com
   os assuntos irmãos agrupados DENTRO do mesmo cartão, separados por linha.
   O `column-count` reordenava os blocos sozinho conforme a altura de cada
   um: a arrumação mudava a cada semana e nunca dava pra decorar onde as
   coisas ficam.
4. Hierarquia por cor → **hierarquia por peso e tamanho**.
5. Sombra em tudo → **espaço e linha fina** separam; a sombra (`--sh-1`) é
   quase imperceptível.

**Agrupamento novo:** *Tarefas* (status + concluídas×pendentes + prioridade),
*Humor + Onde foi o tempo*, *Hábitos + Dia a Dia*.

**Detalhes que são decisão, não acaso:**

- **Prefixo `dsh-`.** As classes `dash-*` são compartilhadas com
  Configurações, Perfil e outras 15 telas. Mexer nelas mudaria o app inteiro
  numa tacada, sem print e sem aprovação. O Dashboard estreia sozinho.
- **Divisória da faixa feita com `box-shadow`, não com `gap`.** O `gap` pinta
  o fundo do contêiner, e numa linha incompleta (7 números em 4 colunas)
  sobra um retângulo cinza no vazio.
- **Vermelho só com atrasada de verdade.** Zero em vermelho assusta à toa, e
  assustar à toa faz o alerta perder o valor.
- **Furo da rosca é máscara**, não um círculo branco por cima — funciona no
  tema escuro e sobre o degradê sem remendo. (Máscara em 58%/59%; a 70% o
  anel some.)
- **Traço de humor por dia é elástico** (`flex:1`, teto de 28px): o mesmo
  desenho precisa caber com 1 dia e com 31.
- **Faixa de rodapé "Sem data"** é nova e abre a lista — antes esse número
  não clicava em lugar nenhum.
- **Degradê do fundo no `body`.** É a única regra do redesenho que sai do
  Dashboard e aparece em todas as telas.

**Uma perda a registrar:** a segunda barra dos hábitos (dias ativos) saiu. O
dado continua, em texto (`1/7d`). Eram duas barras por linha pra dizer o que
uma barra e um número dizem.

**Como o print foi feito:** página de prova com o **CSS real** do app e o
**DOM real** que o componente emite, com os números reais dele — não um mock
paralelo. Se o CSS que vai pro ar estiver errado, o print mostra o erro.
Gerador em `scratchpad/red/gerar.py`. Conferidos cinco estados: claro,
escuro, dia vazio, nome comprido + número de 4 dígitos, e 390px de largura.
Inter embutida em base64 no arquivo de prova porque o Chromium desta máquina
não busca a folha do Google — sem isso o print mentiria sobre a tipografia.

### Faixa "Sem data" do Dashboard — retirada (30/09)

Durou uma publicação. O Leandro printou a tela do Dia e mostrou que aquela
faixa **já existia lá** — e lá ela é melhor: um toggle que abre a lista de
verdade, não um atalho pra um modal. Duas cópias da mesma coisa em telas
diferentes é pior que nenhuma. O número "Sem data" continua no painel, e
continua clicando.

### Etapa 2 — a casca e as classes compartilhadas (30/09)

Escolhida por alcance, não por tamanho: `.dash-box` e `.dash-nav` eram usadas
por **15 telas**. Deixá-las intactas na etapa 1 foi proposital (nada muda sem
print), mas isso queria dizer que o maior salto visual disponível não era uma
tela — eram essas duas classes mais a casca.

**O que mudou:**

- **Barra de cima:** tudo na MESMA altura (32px). Era isso que deixava a linha
  torta: botão de 26, ícone de 18 e "Hoje" de 30 lado a lado. O "Hoje" virou a
  ação principal (é a única coisa colorida da barra) e os ícones ganharam área
  de clique de verdade — só ali, porque fora da barra o `.icon-btn` mora
  dentro de linhas de lista apertadas.
- **Alternador (`.view-toggle`):** era um grupo de botões colados com
  divisória; virou o mesmo segmento do Dashboard (fundo cinza, ativo como
  pílula branca). Um alternador só no app inteiro.
- **`.dash-box-title`:** era 11px em CAIXA ALTA e cinza-claro — o título
  gritava e não se lia. Virou título de verdade: tamanho de corpo, peso alto,
  cor de texto.
- **Caixas grandes da tela do Dia** (`.task-list`, `.hours-panel`,
  `.daily-log-panel`) passaram pra linha fina e sombra `--sh-1`, sem encostar
  no conteúdo delas.
- **Selo vermelho de contagem** foi pro CANTO do botão: dentro do segmento
  novo ele caía em cima da palavra.
- O espaçador de 30px que equilibra o cabeçalho virou 32px nos 14 arquivos que
  o usam, pra acompanhar a seta.

### Botão de tema (30/09)

Pedido dele: um botão de modo escuro na barra de cima, entre "Hoje" e os
ícones. Mudou o motor do tema:

- **Antes:** só `@media (prefers-color-scheme: dark)`. O sistema mandava.
- **Agora:** o tema é decidido pelo atributo `data-theme` no `<html>`. Um botão
  que o sistema pode contradizer não é botão.

Quem escreve o atributo é um **script cru no `<head>`** do `layout.tsx`, e não
`<Script strategy="beforeInteractive">` — a própria documentação do Next diz
que `beforeInteractive` "não bloqueia a hidratação", e aqui bloquear é
exatamente o ponto: se rodasse depois, a tela piscaria branca antes de
escurecer. O `<html>` ganhou `suppressHydrationWarning` por causa disso.

A preferência do sistema continua valendo — vira o valor inicial enquanto ele
não escolher nada. A escolha dele mora no `localStorage`, **não no banco**:
tema é preferência DESTE aparelho (escuro no celular à noite, claro no
computador de dia).

O botão usa `useSyncExternalStore` lendo o próprio atributo, com um
`MutationObserver`: o tema é estado de fora do React, e duas cópias da mesma
verdade é como uma delas acaba errada. Ícones de sol e lua saíram de
`design/icon-pack/Environment/`, como manda a regra.

### Etapa 3 — a tela do Dia por dentro (30/09)

A tela que ele mais usa, e a última que ainda estava com a densidade antiga.
Nada de comportamento mudou: só respiro, linha e tamanho de letra.

- **Linha de tarefa:** padding de 6/14 pra 9/16, divisória em `--linha`, e a
  linha inteira passa a reagir ao mouse. Antes só os botõezinhos dentro dela
  reagiam, e não dava pra perceber que a linha era uma unidade.
- **Etiqueta de categoria:** 9px era pequeno demais pra ler de relance — e
  etiqueta que não se lê é só uma mancha colorida. Foi pra 10px com mais
  respiro.
- **Título da tarefa:** 12px → 13px (o corpo do sistema).
- **Hábitos e Dia a Dia:** cada hábito virou uma LINHA de verdade, com
  divisória e área própria. Antes eram blocos flutuando com 8px entre eles,
  sem começo nem fim. O nome ganhou cor de texto (é o conteúdo da linha, não
  apoio) e os quadradinhos da semana perderam a borda pesada.
- **Painel de Horas:** o total virou número de destaque (26px), a barra ficou
  fina e arredondada como as do Dashboard.
- **Pílula de seção** (`HOJE`, `HÁBITOS`) saiu da CAIXA ALTA — era o último
  rótulo em caixa alta do fluxo principal.
- **Bug de layout corrigido:** a barra de água usa a mesma classe da barra do
  painel de Horas, que tem margem lateral pra respeitar o padding daquele
  cartão. No painel de anotações o cartão já tem o seu, e a soma deixava a
  barra encolhida no meio.

Prova em `scratchpad/red/dia.py`, nos dois temas e em 390px. Uma imprecisão
conhecida do arquivo de prova: as etiquetas de categoria estão com cor fixa,
enquanto no app elas vêm das cores que ele configura — no tema escuro o app
mostra outra tonalidade.

### Skill do sistema de design (30/09)

Fecha o combinado: o redesenho vira uma skill reutilizável nos outros apps dele.
Nasceu no fim de propósito — documenta o que **se provou**, não o que a gente
imaginava que ia funcionar.

Vive em duas cópias, de propósito: `design/sistema-de-design/` (versionada com o
projeto, acompanha a evolução do FARO) e um `.skill` instalável na conta dele,
porque o alvo são os OUTROS apps.

- `SKILL.md` — o combinado de processo (aprova por print; roupa nova, não
  cirurgia; primeira etapa invisível), as três camadas de token, as regras
  provadas e o que fazer num app que já existe.
- `references/tokens.css` — as camadas 1 e 2 prontas, com o tema escuro por
  atributo.
- `references/componentes.md` — as seis peças provadas, com o CSS e o porquê de
  cada detalhe que custou uma rodada.
- `references/tema-escuro.md` — o botão de tema, por que o script tem que ser
  síncrono no `<head>`, e por que a escolha mora no aparelho.
- `scripts/provar.py` — monta a página de prova com o **CSS real** e o **DOM
  real**, embute as fontes em base64 e tira os prints nos cinco estados.

### Dois bugs de celular que a própria ferramenta achou (30/09)

Testar o `provar.py` contra a tela do Dia em 390px achou dois problemas
**anteriores** ao redesenho — não apareciam porque ninguém provava em 390px:

1. **A lista de tarefas era cortada, não rolável.** `.task-list` tinha
   `overflow:hidden`, e a tabela tem 836px com as colunas padrão. Num celular de
   348px úteis, 488px ficavam inalcançáveis: Categoria, Prioridade, Play, Copiar e
   Excluir simplesmente não existiam no celular. Virou `overflow:auto`. Verificado
   por medição (`scrollWidth` 836 contra `clientWidth` 348, rolando 488px), não
   por print — print não mostra rolagem.
2. **Painéis de Horas e Anotações estreitos no celular.** `.day-below-row` tem
   `align-items:flex-start`; em coluna isso encolhe os filhos até o tamanho do
   conteúdo. O `max-width:none` do media query não resolvia porque o problema era
   outro. Virou `align-items:stretch`.

Um terceiro suspeito ("a página rola de lado") foi **descartado por medição**: era
1px de arredondamento.

### Dashboard enxugado — o que ele pediu pra tirar (30/09)

**Eu errei a leitura na primeira vez.** Ele mandou um print da tela do Dia e disse
"deixa marcado pra retirar essa parte do dash". Entendi só a faixa "Sem data", tirei
ela, e os cartões ficaram. Ele voltou: *"a parte que eu pedi para retirar do
dashboard nao saiu - dia a dia, habitos e tarefas sem datas"*.

Saíram do Dashboard: o cartão **Hábitos**, o cartão **Dia a Dia** e o número
**Sem data**. Os três já existem na tela do Dia, onde são úteis de verdade (dá pra
marcar, cronometrar, editar). No painel eram só leitura repetida.

Consequências de layout: a faixa foi de 7 pra 6 números, o grid de 3 pra 2 colunas
(três deixariam um buraco do tamanho de uma coluna), e a legenda da rosca ganhou
teto de largura porque numa coluna larga a porcentagem ia parar longe demais do
nome. O tempo de hábitos e blocos **continua** na rosca "Onde foi o tempo" — é lá
que ele some ou aparece.

**A lição:** quando ele aponta pra um print e diz "tira essa parte", confirmar o
recorte antes de executar. O print mostrava a tela do Dia; o pedido era sobre o
Dashboard.

### Fila do redesenho (anotada por ele em 30/09)

Telas que faltam, na ordem que ele deu — **print pra validar antes de cada uma**:

1. **Perfil**
2. **Configurações** — "essa tá bem ruizinha"
3. **Calendário**
4. As telas das abas: **Projetos, Livros** e as demais, trazendo o padrão novo.

### Emojis — repensar (pedido dele, 30/09)

*"Esses muitos EMOJIS sujam a tela. Gostaria de mandar eles de forma mais discreta.
Talvez sem preenchimento e mais minimalista — temos que pesquisar nas nossas
referências também."*

Onde eles estão hoje: humor (`MOODS`, 6 emojis), emoções do dia (`MOOD_EMOTIONS`,
6), e o emoji da média no Dashboard. Observação pra quando for mexer: emoji é
fonte do sistema, então muda de cara entre aparelho e aparelho — é parte do porquê
de sujar. Trocar por ícone de traço do `design/icon-pack/` resolve as duas coisas
(discrição e consistência), mas **perde a leitura instantânea de humor** que o
emoji dá. Pesquisar nas referências antes, e levar 3 direções, como das outras
vezes.

### Rosca empilhada e emojis em traço (30/09)

**A rosca.** Lado a lado, ela ficava espremida num canto e a legenda ocupava o
dobro do espaço do outro lado — *"o gráfico tá num cantinho e a legenda tá muito
maior do outro lado"*. Virou rosca centralizada em cima (124px, maior porque
ganhou a linha toda) e legenda embaixo em **duas colunas**. Abaixo de 560px vira
uma coluna.

**Os emojis.** Primeira leva, na direção que ele deu (*"vazado, só com carinha
triste, mais minimalista"*):

- As **6 carinhas de humor** viraram ícone de traço, desenhado no mesmo padrão do
  banco (24x24, traço 2, ponta redonda). Não saíram do `design/icon-pack/` porque
  lá **não existe carinha nenhuma** — é a primeira exceção à regra, e vale
  registrar. O que muda de uma pra outra é **só a boca**; olhos iguais em todas,
  porque é isso que faz a escala parecer uma escala.
- Os **rótulos** do painel de anotações (💧 Água, 🍽️ Dieta, 😴 Sono, 🙂 Humor)
  passaram a usar os ícones que já existiam: `WaterDropIcon`, `MealIcon`,
  `MoonIcon`, `MoodFaceIcon`.
- As **6 emoções do dia** perderam o emoji e ficaram **só com a palavra**. Seis
  carinhas de traço pra distinguir "ansioso" de "nervoso" não se leem, e inventar
  seis desenhos ambíguos é pior que nenhum.

**Segunda leva (mesma noite), a pedido dele — "troca tudo, segue o padrão":**

- ⚡ "Rápidas primeiro" → `BoltIcon`; 🛒 "Comprar" → `CartIcon`; ✓ "Número
  salvo" → `CheckIcon`.
- ☑/☐ da refeição saiu: o próprio chip já muda de cor quando marcado, então a
  caixinha era a mesma informação duas vezes. Ficou só o check quando marcado.
- 🎯 do nudge saiu sem substituto — já tem um sininho imediatamente antes, era
  enfeite em cima de enfeite.
- O mascote perdeu o 🤒 e o ☀️ **sem ganhar ícone**: ícone no meio de frase vira
  tropeço, não enfeite. As frases ficaram inteiras.
- O campo `emoji` saiu de `MOODS` e `MOOD_EMOTIONS`. Ninguém mais lia, e campo
  morto convida alguém a usar de novo.

**O que continua com emoji, de propósito:** o texto que o checklist exporta pro
WhatsApp (📋 🛒 ✅ ⬜) — lá emoji é o idioma, não moldura — e dois comentários de
código em `TaskListCard`, que ninguém vê.

### A legenda da rosca, segunda rodada

Com a rosca em cima, a legenda ganhou a largura toda e a porcentagem foi parar
longe do nome. Agora as duas colunas têm **teto de 196px e são centralizadas**:
o número fica perto do nome **sem** perder o alinhamento entre as linhas — que é
o que se perderia deixando o número correr colado atrás do texto.

### Etapa 4 — o resto das telas (madrugada de 01/10)

Feita enquanto ele dormia, a pedido dele. Varredura sistemática em vez de tela
por tela, porque o que faltava era quase todo compartilhado.

**A varredura:** 18 blocos ainda usavam a sombra e a borda antigas. Separados em
dois grupos, porque não são a mesma coisa:

- **Cartão/painel** (`.auth-card`, `.diet-page-card`, `.maint-asset`,
  `.study-card`, `.synapse-card`, `.cal-grid`, `.trash-toolbar`,
  `.timer-nudge`) → `--sh-1`, encostado no fundo.
- **Flutuante** (popover, menu, barra de busca, toast, gaveta) → `--sh-2`, e o
  modal `--sh-3`. Eles estão POR CIMA do conteúdo: a sombra aqui não é enfeite,
  é o que diz "isto está aberto".

**Oito rótulos saíram da CAIXA ALTA.** Ficaram em maiúscula só as abreviações de
três letras do calendário (SEG, TER), onde a maiúscula é forma, não ênfase.

**Configurações — o que ele chamou de "bem ruizinha":**

1. **A linha de configuração era um retângulo com contorno próprio.** Quatro
   delas viravam quatro caixas dentro de uma caixa. Virou linha com divisória,
   igual à de hábitos.
2. **Os três números do WhatsApp** viraram a mesma faixa dividida do Dashboard,
   em vez de três caixas cinzas soltas.
3. **Duas colunas.** Empilhado, cada cartão ocupava a largura toda e a tela
   virava uma fita vertical sem fim. Vale pro Perfil também.

**Calendário:** o cabeçalho virou o mesmo do Dashboard — assunto à esquerda,
ações à direita. Antes o "Hoje" ficava sozinho na ponta esquerda e o mês no
meio, e as duas telas não pareciam da mesma família. O mês saiu da fonte mono
(parecia código) e virou título.

**Provas:** `scratchpad/red/telas.py` monta Configurações, Perfil, Calendário,
Projetos e Livros com o CSS e o DOM reais, nos dois temas.

**Dois erros meus nas provas, corrigidos:** eu tinha posto o rótulo de seção
FORA do `.list-card` (no app ele mora dentro) e montado a barra do Calendário na
ordem errada. Os dois apareceram ao ler os PNGs — não ao ler o código.

### Perfil: uma coluna, não duas (01/10)

Ele aprovou tudo menos o Perfil: *"parece que ficou faltando informação. E como
são poucas coisas, acho que pode ficar um debaixo do outro."*

Ele estava certo, e o motivo é concreto: o Perfil tem só **dois** blocos. Em
duas colunas numa tela de 1180px, eles ficavam lado a lado com vazio em volta — e
vazio em volta de pouca coisa lê como falta, não como respiro. Empilhados numa
coluna de 640px, a mesma informação parece inteira.

Dois ajustes a mais: os blocos ganharam título ("Seus dados", "Sessão"), porque
cartão sem título começa frio; e o "Sair" virou botão de verdade — discreto por
padrão, vermelho no hover, que é como se escreve uma ação de saída.

## Marca de origem nos documentos do FARO no Drive (01/10)

Pedido dele, e o motivo é bom: o conteúdo que o FARO exporta **não mora todo na
pasta do FARO** — vai pra pastas estratégicas de conhecimento, junto com o que
outras ferramentas dele vão produzir. Sem uma marca, daqui a seis meses ninguém
sabe o que saiu de onde.

**O que ele pediu:** a marca na *descrição* do arquivo.

**O que dá pra fazer, e por quê:** o conector do Drive **não escreve o campo
descrição** — nem em `create_file`, nem em `update_file`, que só aceitam título e
pasta. Então a marca foi pro **título**, com um sufixo ` · FARO`. Não é um
remendo: a busca do Drive pesa título muito mais que descrição, então na prática
ficou mais achável do que o pedido original.

**A convenção:**

```
<nome natural do documento> · FARO
```

Buscar `FARO` no Drive devolve tudo que saiu do app, esteja na pasta que estiver.

**Já aplicado nos 7 documentos existentes:** 5 sinapses (pasta
`1nb1dqB3A2hrV9SBOup-Gp2iZsLDnq97c`) e 2 resumos de livro (pasta
`1p389Kmx55n6gedU9NQc-cInKSs58smVU`).

**Vale pra tudo que o FARO exportar daqui pra frente** — inclusive o backup no
Drive, quando ele existir. Se outro app dele exportar pro mesmo lugar, a marca
dele é outra (` · META SAÚDE`, e assim por diante).

## Dois erros que ele pegou no app rodando (01/10)

### 1. "Tirei do Dashboard" só era meia verdade

Ele mandou print do Dashboard **com Hábitos, Dia a Dia e a faixa Sem data ainda
na tela**, e disse que o que eu mandei não bateu com o print.

Ele estava certo, e meu diagnóstico anterior estava errado. Eu tirei os cartões
de **dentro do `Dashboard.tsx`** — isso funcionou. Mas o `BoardApp` renderiza a
faixa "Sem data" e o bloco "Hábitos / Dia a Dia" **fora do `if` que troca entre
Dia e Dashboard**, logo abaixo. Então eles apareciam embaixo do Dashboard
também, vindos de outro lugar.

Corrigido com `{viewMode !== "dashboard" && (...)}` em volta dos dois blocos.

**A lição, que é a parte que importa:** meu arquivo de prova renderiza o
componente isolado. Ele prova o componente, **não a tela**. Tudo que o pai
desenha em volta — e tudo que o pai desenha fora do `if` — é invisível pra ele.
Quando o pedido é "tirar algo da tela", conferir no COMPONENTE não basta: tem que
olhar quem mais desenha naquela tela.

### 2. O ícone do zap aceso só tinha contorno

*"Quando clica nele, ele tem que ficar preenchido de verde, não só o contorno,
porque aí fica claro: eu ativei."*

Tinha razão. Verde no traço de um ícone pequeno some no meio dos outros
botõezinhos da linha — e esse é o botão que decide se uma mensagem sai ou não.
Aceso agora é um bloco verde preenchido com o ícone branco.

## Zap em Lembretes e Manutenção (01/10)

**O desenho do ícone virou um só no app inteiro.** Ele apontou a Dieta como
referência: *"podemos usar dessa forma, preenchido de verde"*. Apagado é o
contorno em cinza; aceso é o símbolo **cheio** em verde. `.diet-meal-whatsapp`
virou apelido de `.zap-btn` pra não existirem dois desenhos pra mesma ideia.

Antes eu tinha feito um quadrado verde com o ícone branco — chamava atenção
demais e não era o que ele tinha mostrado.

### Lembretes

`reminders.whatsapp` nasceu **default TRUE** aqui, e **isso estava errado** —
corrigido no mesmo dia, veja *"O verde que mentia"* mais abaixo. O default agora
é **FALSE**: quem acende é ele.

### Manutenção

`maintenance_items.whatsapp`, **default FALSE** — aqui é o contrário: hoje a
manutenção não manda nada, então ligado por padrão seria comportamento novo sem
ninguém pedir.

A data vem do `maintenanceStatus`, que é quem sabe juntar "vence em 12 meses"
com "vence em 16.000 km". Quando ele devolve `null` — item que vence por uso e
ainda sem leituras de odômetro suficientes — **não há lembrete**, e o ícone fica
desabilitado. Prometer aviso sem data é o erro que a Dieta comete hoje.

A antecedência sai do `alertDaysBefore` que ele já configura item a item. Campo
novo pra isso seria pedir duas vezes a mesma coisa. **9 testes** em
`scratchpad/noite/teste-manutencao.mjs`.

**O que ficou de fora, e é decisão dele:** ele pediu **dois** disparos na
manutenção ("em 1 semana vence X" e "hoje vence X"). Entreguei **um**, com a
antecedência dele. O segundo exige um segundo lembrete por item — duas linhas na
tela de Lembretes pra cada manutenção. Vale perguntar antes de poluir a lista.

### Próximo passo

Tarefa-evento / reunião no motor do zap, e a Dieta (que promete envio e não
cumpre). Decidir o segundo disparo da manutenção.

### (nota de método) O print prova o componente, não a tela

Registrado em 01/10 depois de eu dizer que algo tinha saído do Dashboard quando
não tinha: a página de prova renderiza o componente isolado, então tudo que o
componente-pai desenha em volta é invisível pra ela. Quando o pedido é "tirar
algo da tela", conferir dentro do componente não basta. E o WhatsApp de ponta a ponta, assim
que ele fizer os três passos no painel da Meta. Pendências de outras frentes seguem na lista:
camadas 2 e 3 do backup no Drive, restauração com simulação, e o Google Calendar
que ele adiou.

## Lista de melhorias combinadas — pra retomar depois (aberta em 01/10)

O lugar único das coisas que ficaram decididas mas não feitas. Quando ele
perguntar "o que falta", é daqui que sai a resposta.

### 1. Blocos que a pessoa arrasta e reorganiza

Pedido dele: *"a ideia é dar para a gente poder pegar os blocos e mover eles...
quero arrastar o bloco de custo pro lado do bloco de hábitos, aí eles se
ajustam, ficam responsivos... as pessoas podem definir a tela de acordo com o
que eles acham melhor"*. Explicitamente **não é pra agora**.

**Achado que muda o tamanho disso:** `@dnd-kit/core`, `@dnd-kit/sortable` e
`@dnd-kit/utilities` estão no `package.json` e **não são usados em lugar nenhum
do `src/`** — o arrastar de tarefas de hoje é o nativo do HTML (`draggable`,
`onDragStart`). Então ou essas três entram nesse trabalho, ou deviam ser
removidas. Dependência instalada e não usada é peso que ninguém sabe explicar
seis meses depois.

**O que esse trabalho exige, além do arrastar:** a ordem tem que ser guardada
POR USUÁRIO (uma coluna nova em `settings` ou tabela própria), senão o arranjo
some ao recarregar — e com outras pessoas no app, cada uma tem o seu. Também
precisa de um "voltar ao padrão", porque gente arrasta, se arrepende e não acha
como desfazer.

**Tensão com uma decisão já tomada:** o Dashboard é grade fixa de propósito —
multi-coluna foi removido de lá porque reordenava os blocos sozinho e o painel
mudava de arrumação a cada semana. Deixar a PESSOA reordenar é o oposto disso e
está certo; o que não pode voltar é o app reordenar sozinho.

### 2. O resto da lista

- **Agenda do Google** — ele pediu, mas já tinha recusado antes; confirmar.
- **Captura por voz** no celular, com IA só nesse caminho (ver seção própria).
- **Bloco de custo da IA** dentro do FARO, no molde do bloco do WhatsApp.
- **Teto global de gasto**, que o usuário não alcança — vira urgente no dia que
  entra a segunda pessoa.
- **Tarefa-evento / reunião no motor do zap**: "<nome> começa em X min".
- **Checklist do zap** ligado a `ChecklistItem.toBuy` — em standby desde antes.
- **Camadas 2 e 3 do backup** (Storage do Supabase + Drive) e restauração com
  simulação.
- **Marca de origem no Drive**: ele ia colar a regra na skill da conta, que eu
  não consigo editar.


## Como cada integração se conecta quando houver TERCEIROS (briefado por ele em 02/10)

Ele definiu o modelo, por integração. Registrado literalmente, com o que cada
escolha implica:

### IA (API) — chave DO PRÓPRIO cliente

*"a pessoa conectar isso dentro do faro... ela entra lá, conectar a API, aí o
aplicativo conecta a API dela e vai ter ali o que ela está gastando por mês. E
ela que renova."*

- Campo pra chave nas Configurações, **criptografada**, nunca devolvida pra tela
  depois de salva e nunca em log.
- Medidor de uso por mês, no desenho do bloco de custo do WhatsApp.
- **Honestidade obrigatória na tela**: o FARO só sabe o que ELE mesmo gastou com
  aquela chave. Se a pessoa usar a mesma chave em outro lugar, o número do FARO
  não vai bater com a fatura dela. O rótulo tem que ser "gasto pelo FARO", não
  "sua fatura" — senão vira reclamação justa.
- Vantagem do modelo: o custo não passa pelo Leandro e ele não vira
  intermediário financeiro de ninguém.

### Google Agenda — conta DO PRÓPRIO cliente

*"tem que ter um botão lá, conectar o Google Agenda. E aí o cliente clica e ele
faz essa conexão."*

- Botão "Conectar Google Agenda" → OAuth → token daquele usuário.
- **Custo de API: zero.** O Google Calendar API não cobra por requisição; o
  limite é de 1.000.000 de requisições por dia por projeto, e o Google avisou que
  detalhes de cobrança futuros virão com 90 dias de antecedência.
  (https://developers.google.com/calendar/pricing)
- **O custo não é dinheiro, é verificação**: `calendar.events` é escopo
  **sensível** — mais pesado que o `drive.file` do backup, que é não-sensível.
  Exige verificação do Google (uns 3–5 dias úteis), mas **não** exige o
  *security assessment* dos escopos restritos.
  (https://developers.google.com/identity/protocols/oauth2/production-readiness/sensitive-scope-verification)
- Fazendo o OAuth do Google pro Calendar, o backup do Drive pode pegar carona no
  mesmo app depois.

### WhatsApp — número DO LEANDRO, para todos

*"Ele não deve conectar no dele, né? Ele ativa e vai pelo meu número... a
configuração é nossa e gera o custo lá. A gente calcula quanto é esse custo, a
gente já bota no valor dele mensal."*

Modelo certo pela simplicidade (o cliente não configura nada), mas carrega três
consequências que precisam estar resolvidas ANTES de abrir:

1. **A reputação do número é compartilhada.** Sai tudo do número do Leandro,
   então a *quality rating* dele passa a depender do comportamento dos clientes
   de TODOS os usuários. Bloqueio e denúncia de desconhecidos derrubam o número
   — e derrubado, para pra todo mundo, inclusive pra ele.
2. **Opt-in é exigência da Meta, não formalidade.** Cada pessoa que for receber
   precisa ter aceitado receber daquele número. Isso tem que estar no cadastro,
   não num combinado verbal.
3. **Teto GLOBAL de gasto, que hoje não existe.** O teto atual é por usuário
   (`settings.whatsapp_monthly_cap_brl`, uma linha por pessoa). Com o custo na
   conta do Leandro, dez usuários distraídos estouram a conta dele sem que
   nenhum deles passe do próprio teto. O teto global é pré-requisito de abrir,
   não melhoria.

Pra precificar a mensalidade o dado já existe: `whatsapp_sends` registra cada
envio com usuário e data, então dá pra calcular o custo médio por usuário/mês com
os números reais em vez de chutar.

## Modelo comercial do WhatsApp: crédito de mensagens no plano (alinhado em 03/10)

Decisão dele, para pensar na venda (ainda NÃO construído, só no radar):

- **Tudo sai de um número só, o do FARO** (conta do Leandro), com o nome de
  exibição configurado por nós ("FARO" em vez de "LEANDRO GAROZI", que está em
  análise/deixado como está por enquanto). O cliente não configura nada.
- **A pessoa tem um crédito de mensagens dentro do app**, que comporta X
  mensagens por mês. Na venda o plano já diz "X mensagens por mês", com o custo
  embutido na mensalidade. Acabando o crédito, a pessoa recompra/aumenta.
- **O que isso exige** (some com o item "teto global" e o opt-in já listados na
  seção de terceiros): saldo/cota de mensagens POR USUÁRIO (hoje existe o teto em
  reais por usuário, `settings.whatsapp_monthly_cap_brl`, e o livro-caixa
  `whatsapp_sends` com usuário e data, que é a base do saldo); teto global
  acima de todos; opt-in no cadastro; aviso na tela quando o crédito está
  acabando; precificação com o custo médio real por usuário/mês, tirado do
  livro-caixa em vez de chute.
- **Push de celular é o escape de custo**: grátis, vale pra todo lembrete com
  data e hora. O crédito do WhatsApp fica só pros lembretes que a pessoa acender
  o zap. Isso é argumento de venda e de margem.
- **Quando decidir o preço**, lembrar: tarifa da Meta por mensagem utility no
  Brasil (já gravada em `settings.whatsapp_msg_cost_usd`), câmbio
  (`whatsapp_usd_brl`) e margem. Revisar com os dados reais do teste fechado.

## Antes do teste com pessoas — próximos passos (03/10)

Ele quer colocar as funções mais importantes que faltam, depois rodar um teste
fechado por um tempo com pessoas que ele já tem, e só então vender.

**A. Para um testador entrar com segurança**
1. Auditoria de isolamento: provar que um usuário não vê dado do outro (RLS em
   TODAS as tabelas + advisors do Supabase). Crítico, antes de convidar.
2. Tirar o "Leandro" fixo: a saudação do mascote (`FaroMascot.tsx`) e a
   descrição do layout; usar o nome do perfil. Conta nova nasce limpa, com
   padrões razoáveis.
3. Onboarding de primeira vez: nome, fuso, número de WhatsApp com opt-in, o que
   quer acompanhar. Hoje existe cadastro e login, mas nenhuma recepção.
4. WhatsApp para terceiros: opt-in no cadastro, teto global, saldo por usuário
   (modelo acima), nome do número.
5. Alerta quando o motor de lembretes falha. O incidente de 02/10 ficou horas
   no ar sem ninguém saber: precisa avisar o Leandro (e-mail/WhatsApp) quando o
   agendador responder erro.
6. Botão de feedback/reportar problema dentro do app, para os testadores.
7. Termos de uso e política de privacidade simples (dados de saúde, LGPD),
   com forma de exportar e apagar a conta (o backup já cobre exportar).

**B. Funções que faltam e ele quer antes de vender**
- FARO conversacional (etapas 1 e 2: conversa, custo e ação com confirmação).
- Google Agenda (OAuth próprio de cada cliente). **A verificação do Google leva
  de 3 a 5 dias úteis: abrir o pedido cedo, em paralelo.**
- Captura por voz (depende do teste do ditado dele).
- Menores: tarefa-evento no motor do zap, checklist do zap, camadas 2 e 3 do
  backup, blocos arrastáveis.

## Roteiro até o teste, em passos (03/10) e o canal de feedback e novidades

Ordem combinada. Cada passo só fecha quando o "pronto quando" é verdade.

1. **Isolamento dos dados.** Pronto quando: duas contas de teste, nenhuma vê nada
   da outra, RLS em todas as tabelas e os alertas críticos do Supabase zerados.
2. **Conta nova limpa e sem "Leandro" fixo.** Saudação do mascote e descrição do
   layout usam o nome do perfil. Pronto quando: conta recém-criada abre vazia e
   sem nenhum traço dele.
3. **Recepção de primeira vez (onboarding).** Nome, fuso, WhatsApp com aceite,
   o que quer acompanhar e o passo guiado de instalar o app + ligar o push
   (iPhone e Android, já escritos). Pronto quando: a pessoa sai do cadastro com
   push e WhatsApp funcionando sem ajuda.
4. **Alerta de falha do motor.** Quando o agendador responder erro, avisa o
   Leandro (e-mail ou WhatsApp). Pronto quando: forçar um erro e o aviso chegar.
5. **WhatsApp para terceiros.** Aceite no cadastro, saldo de mensagens por
   usuário, teto global, aviso de crédito acabando, nome do número. Pronto
   quando: um usuário sem crédito não gasta e o Leandro não estoura a conta.
6. **Canal de feedback e novidades** (detalhe abaixo).
7. **Termos de uso, privacidade, exportar e apagar conta** (dados de saúde).
8. **FARO conversacional, etapas 1 e 2** (conversa, custo com teto, ações com
   confirmação). Depende das 3 decisões dele e da chave de API.
9. **Google Agenda.** Abrir o pedido de verificação do Google logo (3 a 5 dias
   úteis), antes mesmo de codar.
10. **Captura por voz**, conforme o teste do microfone dele.
11. **Ensaio geral.** Duas contas novas, iPhone e Android reais, passando por
    cadastro, lembrete, WhatsApp, push, backup. Só convida depois de passar.
12. **Teste fechado**: 5 a 10 pessoas dele, 2 a 4 semanas, crédito de WhatsApp
    dado à mão. Medir: uso semanal, lembretes entregues, falhas, pedidos.

### Passo 8 detalhado: a IA com a chave DO CLIENTE (alinhado em 03/10)

*"a pessoa tem um botão lá dentro do FARO, conecta com a API e põe um crédito.
Antes da pessoa ter acesso, a gente testa: quanto eu usei em um mês? A gente
coloca um teto um pouquinho mais, uma base para ela calcular. Ela conecta a API
dela, a gente mostra um atalho rápido. E o FARO avisa: seu crédito vai acabar,
quer renovar? Isso é um custo extra, fora a mensalidade do aplicativo."*

- **Dois custos separados na venda**: a mensalidade do FARO (com o crédito do
  WhatsApp embutido) e o gasto de IA, que a pessoa paga direto ao provedor com a
  chave dela. O Leandro não vira intermediário financeiro.
- **Etapa 8a (primeiro, com a chave dele)**: conversa + medidor + teto, usando
  a conta do próprio Leandro. Durante cerca de um mês (ou o que der) o medidor
  grava o gasto real por tipo de uso (conversa, avisos, insight semanal). Esse
  número vira a "base" mostrada ao cliente ("uso típico: US$ X/mês, reserve um
  pouco mais"). Sem dado real, não se inventa base.
- **Etapa 8b (o que o cliente vê)**: tela "Conectar IA" nas Configurações, com
  atalho para criar a chave e adicionar crédito no provedor, passo a passo.
  Chave salva **criptografada, só no servidor**, nunca devolvida à tela nem em
  log. Medidor "gasto pelo FARO no mês".
- **O aviso "seu crédito vai acabar"**, com a limitação a confirmar na
  documentação antes de construir: pelo que se sabe, uma chave comum **não lê o
  saldo** da conta (relatórios de uso e custo exigem uma chave de administrador
  da organização, que NUNCA se pede ao cliente). Então o FARO avisa por dois
  caminhos que ele consegue ver: (1) a pessoa informa quanto de crédito colocou
  e o FARO compara com o que ele mesmo gastou, avisando em 80%; (2) quando o
  provedor responde "sem crédito", o FARO mostra a mensagem amigável e o atalho
  de renovar. Rótulo honesto: "gasto pelo FARO", não "sua fatura".
- **Recomendar o limite mensal no próprio provedor** (a pessoa define lá um teto
  de gasto), como segunda camada de proteção que não depende do FARO.
- **O app inteiro funciona SEM a chave.** A IA é um acréscimo opcional: sem
  chave, o mascote só saúda como hoje e nenhuma função some. Isso protege o
  teste, porque criar conta no provedor, pôr cartão (cobrança em dólar) e
  comprar crédito é atrito alto para quem não é técnico. Se a taxa de quem
  conecta for baixa no teste, a alternativa é o FARO vender pacote de crédito de
  IA, como já pensado para o WhatsApp (decisão para depois dos dados).

- **Vender o crédito de IA também (decisão dele em 03/10: "se der para vender,
  o FARO vende")**: além da chave do próprio cliente, o FARO poderá oferecer
  pacotes de crédito de IA dentro do plano. Isso o torna intermediário
  financeiro (cobrança, nota, saldo por usuário, reembolso), então entra depois
  que o teste mostrar quantos conectam a chave sozinhos. O desenho do medidor e
  do teto por usuário já serve aos dois modelos.

### Decisões da IA tomadas em 03/10 (fecham as 3 pendências do passo 8)

1. **Dados que entram na IA**: tudo, **menos saúde e medicamentos** (dieta, sono,
   humor, água e medicação ficam de fora por ora). Tarefas, agenda, lembretes,
   hábitos, livros, sinapses e horas entram.
2. **Avisos espontâneos por dia**: **o próprio usuário escolhe**, num campo nas
   Configurações (inclui "nenhum"). Valor inicial sugerido: 2. Vira uma coluna
   em `settings` por usuário.
3. **Teto mensal de gasto com IA**: **R$ 20 por mês** para começar o teste e
   validar o gosto de uso. Em reais, como o teto do WhatsApp; a conversão do
   dólar usa o câmbio já guardado em `settings`. O medidor mostra o gasto real e
   o teto bloqueia ao chegar.

### Base de custo para montar os planos (esclarecido por ele em 03/10)

**O objetivo NÃO é o quanto ele gasta para CONSTRUIR o FARO** (créditos do plano do
Claude, tela "Seu uso" — isso foi um mal-entendido meu e não entra aqui). O objetivo
é saber **quanto cada canal custa por mês DENTRO do FARO**, para ele e para o
cliente final: **WhatsApp** + **IA (a API)** (push é grátis). Com essa média ele
monta os planos e dá previsão ao cliente ("X mensagens por mês", "uso típico de IA").

- **Ninguém anota na mão: o FARO registra sozinho.** WhatsApp já registra (livro-caixa
  `whatsapp_sends`, com usuário, data, tipo e se deu certo; custo = tarifa em
  `settings.whatsapp_msg_cost_usd` × câmbio `settings.whatsapp_usd_brl`). A IA vai
  registrar do mesmo jeito na etapa 8a: tabela `ia_uso` (usuário, data, função
  — conversa, aviso espontâneo, insight semanal, voz —, modelo, unidades de entrada
  e saída, cache, custo estimado em dólar e em real).
- **Número real do WhatsApp hoje**: custo por mensagem = US$ 0,0068 × R$ 5,10 =
  **R$ 0,035**. Em 03/10: 4 mensagens bem-sucedidas em outubro (3 lembretes + 1
  teste) = R$ 0,14; setembro 2 ok e 7 falhas (falha não é cobrada). É teste, não
  média: a média de verdade só existe depois de ele usar o zap no dia a dia.
  Tabela de referência (R$ 0,035 por mensagem): 100 msgs = R$ 3,47 · 300 = R$ 10,40
  · 600 = R$ 20,81 por mês.
- **Painel "Custos e planos" (só do Leandro, a construir junto com a etapa 8a)**: por
  usuário e por mês, gasto de WhatsApp e de IA, separados; média, mediana e o mais
  pesado; mensagens por usuário. É a fonte para precificar. Estimativa: cerca de
  1 sessão.
- **Como chegar à média**: (1) ele usa o FARO normalmente por cerca de 1 mês com a
  IA ligada (teto R$ 20) e o zap no dia a dia: dá a linha de base dele; (2) o teste
  fechado com 5 a 10 pessoas mostra a distribuição (leve, médio, pesado); (3) a
  mensalidade cobre: base do app + pacote de mensagens de WhatsApp + margem; a IA do
  cliente é paga por ele ao provedor (chave própria) e o FARO publica o "uso típico"
  tirado desses dados; se o FARO vender crédito de IA, o custo entra na conta do plano.
- **Planilha simuladora de plano** (a fazer sob pedido): linhas por perfil de uso,
  colunas WhatsApp, IA, push (zero), margem e preço sugerido.

### Decisão em 03/10: a IA entra AGORA como primeira fatia, para medir o custo real

Ele quer a tabela de custo da IA dentro do FARO (como a do WhatsApp) e uma base real
de gasto para montar os planos. Como a medição leva cerca de 1 mês, a IA vem antes
do resto e roda em paralelo ao trabalho de segurança. O passo 1 (isolamento) só é
necessário antes de convidar outras pessoas.

- **Quando**: depois do reinício do limite do plano dele, **terça 06/10, 19:00**
  (sem gastar a redefinição grátis, que expira em 22/10). Até lá ele prepara a chave.
- **Modelo**: **Sonnet 5.5** (`claude-sonnet-5-5`), decisão dele. Deixar a escolha
  do modelo numa constante fácil de trocar para comparar custo e qualidade no
  medidor depois. (Observação: sem pedido dele o padrão seria o Opus; aqui o
  Sonnet foi escolhido de propósito por custo.)
- **Fatia 1 (cerca de 2 sessões)**: (1) rota de servidor com o SDK oficial, chave
  só em `ANTHROPIC_API_KEY`, nunca no navegador; (2) conversa por TEXTO ao tocar
  no mascote, com resposta em fluxo; (3) contexto = resumo do dia (tarefas,
  lembretes, atrasadas, hábitos), SEM saúde e SEM medicamentos; (4) tabela
  `ia_uso` (usuário, data, função, modelo, entrada, saída, cache, custo em dólar e
  em real) + painel "Custo da IA" no molde do bloco do WhatsApp; (5) teto de R$ 20
  por mês aplicado no servidor (bloqueia e avisa ao chegar); (6) o app inteiro
  segue funcionando sem a chave. Fora da fatia 1: voz, ações (criar tarefa/lembrete),
  avisos espontâneos, memória.
- **Passos dele (cerca de 15 min, até terça)**: conta no console da Anthropic (conta
  de API é separada do plano do Claude), crédito pequeno (uns US$ 5 bastam para o
  teto de R$ 20), limite mensal de gasto no console, chave "FARO", e colar na Vercel
  como `ANTHROPIC_API_KEY` (sensível; o Claude nunca vê o valor).
- **Medição**: a partir da fatia 1 ele usa normalmente por cerca de 1 mês. O painel
  "Custos e planos" (seção acima) sai junto ou logo depois.

### Canal de feedback e novidades (pedido dele em 03/10, para o teste)

*"um campinho de aviso: quem está testando diz 'tá falhando isso, precisa
melhorar isso'. Quando melhora, a gente manda de volta: isso foi melhorado, essa
aba entrou agora no FARO, o FARO tem mais isso."*

- **Ida**: botão de feedback dentro do app, em qualquer tela. Campos: tipo
  (algo falhando / sugestão / dúvida), texto, print opcional, e a tela em que
  estava. Vai para uma caixa que o Leandro lê (tabela própria).
- **Volta**: cada feedback tem status (recebido, em andamento, melhorado). Ao
  marcar "melhorado" a pessoa que pediu recebe um aviso dentro do app (e push),
  dizendo o que mudou. Fecha o ciclo e dá motivo para ela continuar testando.
- **Novidades**: uma aba/lista "O que há de novo no FARO" com cada melhoria e
  funcionalidade nova, com data. Aparece um sinal quando há novidade não vista.
- **Cuidados**: feedback é dado da pessoa (isolado por usuário, como o resto); o
  aviso de "melhorado" não pode virar spam (um por feedback); o texto das
  novidades é escrito em linguagem de usuário, não de programador.

## Planos, módulos habilitáveis, Cadernos Rotineiros e Meta Saúde dentro do FARO (03/10)

Visão de produto dele, para mapear. **Nada disso é prioridade para o teste**:
fica registrado para o produto vendável.

### Planos e módulos que a pessoa liga e desliga

*"A pessoa compra o plano básico, só as ferramentas mais básicas do dia a dia.
Há um outro plano em que ela escolhe quais abas quer habilitar: manutenção,
sinapses, rotineiros, o app de saúde. Quando habilita, tudo está englobado num
aplicativo só."*

- **Plano básico**: o dia a dia (tarefas, lembretes, agenda, hábitos, blocos,
  horas). **Módulos opcionais**, um por aba: Manutenção, Sinapses/Livros, Plano
  de Estudo, Dieta, Medicação, Cadernos Rotineiros, Meta Saúde, e os que vierem.
  O que entra no básico e o que é módulo, e o preço de cada um, ele define
  depois ("o que entra, o que sai").
- **Implicações técnicas** (minhas, a validar quando chegar a vez):
  1. Lista de módulos ligados POR USUÁRIO (coluna em `settings` ou tabela), com
     o menu lateral e o Dashboard mostrando só o que está ligado.
  2. **Desligar um módulo nunca apaga dado.** Só esconde. Religar traz tudo de
     volta ("só não podemos perder dados").
  3. A trava tem que ser **no servidor**, não só esconder botão: a API de um
     módulo desligado recusa. Senão o plano se burla pelo navegador.
  4. O onboarding (passo 3) já pergunta "o que quer acompanhar": é a mesma
     escolha de módulos, então os dois viram uma coisa só. Menos abas também é
     menos peso para quem está começando e testando.
  5. Depois, a cobrança liga o plano ao conjunto de módulos (sem integração de
     pagamento ainda: hoje é só a estrutura).

### Cadernos Rotineiros (aba nova, módulo opcional)

*"Uma aba de cadernos rotineiros: um caderno de gratidão, um caderno de ganhos,
um 'eu sou'... ferramentas que depois eu vou colocar lá."* Ele ainda vai listar
as ferramentas. Não é a parte mais importante para quem vai testar.

- **Ideia de desenho (proposta minha)**: um caderno é um MODELO configurável
  (nome, campos, frequência, lembrete), com entradas por data e sequência de
  dias. Assim cada ferramenta nova que ele trouxer é configuração, não código
  novo, e o usuário pode até criar o próprio caderno.
- **Liga com o resto**: o lembrete diário usa o motor de lembretes (push/zap) já
  pronto; e os cadernos alimentam o FARO conversacional ("faltou gratidão
  essa semana", "traga uma frase dos seus ganhos"), que é justamente o que ele
  descreveu para a IA.
- **A definir com ele**: a lista de cadernos de partida e o formato de cada um.

### Meta Saúde dentro do FARO (decisão dele em 03/10)

*"O FARO já vai ter... a gente vai jogar o app saúde para dentro dele, o Meta
Saúde, que é um treinador de saúde."* Isto muda o que estava combinado antes,
de não misturar apps: o **Meta Saúde entra no FARO** como módulo. O app de
contas dele continua separado (aquela regra não mudou).

- **Papel**: assistente/treinador, nunca profissional de saúde. A pessoa coloca
  a dieta e o treino; o app sugere buscar nutricionista e traçar um plano de
  atividade física com profissional, e **sempre avisa que é importante procurar
  um médico antes**. Esse aviso tem que estar visível na tela e nos termos, não
  só no texto de venda.
- **Cuidados**: dado de saúde é dado pessoal sensível (LGPD): consentimento,
  política de privacidade, exportar e apagar. A IA não diagnostica nem prescreve.
  Medicação segue a regra de nunca mexer sem a pessoa pedir.
- **Antes de construir**: olhar o Meta Saúde como ele é hoje (dados, telas,
  como já conversa com o FARO) para decidir entre trazer o código/dados ou
  integrar. Hoje o FARO já tem Dieta, Medicação, Registro do dia (água, sono) e
  Humor, que se sobrepõem a ele.

- **Conflito de informação a resolver quando o Meta Saúde entrar (anotado em
  03/10, a ajustar depois, não agora)**: hoje o FARO já guarda coisas que, no
  desenho, pertencem ao Meta Saúde, e elas aparecem na home: **meta de água**,
  **fidelidade à dieta ("seguir o plano")**, refeições, sono, treino. Se o Meta
  Saúde também marcar "seguiu o plano", a mesma informação passa a existir em dois
  lugares e vai divergir. Regra dele: **ou um marca o outro, ou se tira a
  duplicidade, mas nunca marcar em dois lugares sem que conversem.**
  - Fazer, no momento da integração: (1) inventário do que já existe no FARO que
    é "saúde" (Dieta, Registro do dia com água/sono/fidelidade, Medicação, Humor)
    contra o que o Meta Saúde guarda; (2) escolher UMA fonte da verdade por dado
    (provavelmente o Meta Saúde vira a dona de dieta, treino e meta de água, e o
    FARO só exibe o resumo na home); (3) migrar o histórico sem perder nada
    ("só não podemos perder dados"); (4) a home passa a ler da fonte única.
  - Medicação não entra nessa troca sem ordem expressa dele.
  - Quando o módulo de saúde estiver DESLIGADO no plano da pessoa (módulos
    habilitáveis), a home não pode mostrar água e dieta como se existissem: o
    bloco da home tem que respeitar o módulo ligado/desligado.

## Tarefa "Rastrear" (03/10)

Pedido do Leandro: uma tarefa grande, que dura vários dias, "me segue": se o dia
vira e ela não foi concluída, passa sozinha para o dia seguinte, sem mudar o
status. Apelido dele: "tag chiclete". Nome na tela: **Rastrear** (decidido em 03/10: o FARO
rastreia a tarefa; comando "Faro, rastreia!"; "Seguir" foi descartado por lembrar
rede social; o nome provisório foi "Segue comigo"). Ícone
aprovado por print: duas setas (») do icon-pack, em amarelo (mesma família do
selo de plano de estudo), só o ícone na linha da tarefa.

- **Comportamento**: opção da TAREFA (coluna `tasks.follows`, padrão falso). Se
  `follows`, não concluída, fora da lixeira e com data anterior a hoje, a data
  vira hoje. Status, horário e demais campos ficam como estão. `end_date` anterior
  ao novo dia é limpo. **Não é adiamento**: não pede justificativa e não entra no
  registro de adiamentos (o banco escreve direto). Para ao concluir ou desligar.
- **Quem faz**: `faro_jobs.rolar_tarefas_que_seguem()` no pg_cron a cada 10 min
  (job `faro-tarefas-que-seguem`), com o "hoje" de cada usuário por
  `settings.timezone`; e o `load()` do app faz o mesmo ao abrir, para a tela já
  nascer certa. Testado em transação revertida: 1 tarefa aberta movida para hoje,
  tarefa concluída intocada.
- **Correção de 10/10 (pedido do Leandro):** (1) **Tarefa desafiadora não rastreia.** Regra aplicada em três camadas: a chave "Rastrear" fica desligada e travada enquanto "Desafiadora" estiver ligada; marcar "Desafiadora" desliga o rastreio na mesma hora; no banco, constraint `tasks_desafiadora_nao_segue` (`not (follows and challenging)`) e o job `rolar_tarefas_que_seguem` ignora desafiadora. Duas tarefas antigas tinham as duas marcas (XWGG8T e VEPT6S) e estavam sendo movidas de dia sem pergunta: o rastreio delas foi desligado. (2) **App aberto na virada do dia.** O app só reconferia o rastreio ao abrir; quem deixava a tela aberta de um dia para o outro via as tarefas ainda no dia anterior, mesmo com o banco já tendo movido. Agora a tela confere a cada minuto, ao voltar para a aba e ao focar a janela, e move para o dia novo (`src/lib/board/seguir.ts`). (3) **Fim de semana:** conferido, não existe regra de dia útil no job nem na tela; testado sexta → sábado → domingo → segunda. O job rodou sem falha a cada 10 minutos nos últimos 3 dias, e em 10/10 todas as tarefas que rastreiam abertas estavam com a data de hoje.
- **Interface**: no editor da tarefa, linha "Rastrear" com chave; ao passar o
  mouse (ou focar) no rótulo abre a explicação da função. No celular não há hover:
  o texto ao lado da chave diz o estado.
- **Não fez / a observar**: tarefas de série (repetição) e de plano de estudo não
  foram tratadas à parte; se alguém ligar "segue" numa delas, o comportamento é o
  mesmo da regra acima.

## Manutenção: "Feito" passa a corrigir, não a duplicar (07/10)

Queixa do Leandro: ao clicar em "Feito" de novo para ajustar uma data, o formulário abria **em branco** e cada "Registrar" criava **um serviço novo** no histórico (histórico bagunçado). Mudanças:
- **Feito com serviço já registrado abre o último, preenchido** (data, km, custo, observação) e o botão vira **Salvar**, que corrige aquele registro (`updateMaintenanceService`). Para registrar outro de verdade há o botão **"Registrar um novo serviço"** dentro do mesmo formulário. Item antigo com data de "feito" mas sem serviço gravado abre com a data preenchida.
- Corrigir ou apagar um serviço recalcula o item (último feito, km, vencimento) e os avisos (`aplicarUltimoServico`). Corrigir o km também corrige a leitura do odômetro daquele dia.
- **Histórico**: cada linha ganhou **editar** e **apagar** (com confirmação), para limpar os repetidos que já existem.
- **"Comprei"**: o ícone do WhatsApp da compra aparece **apagado e desativado** enquanto está comprado; o aviso de compra não sai mais. A preferência (zap ligado) fica guardada e volta no próximo ciclo, depois do "Feito". Se ele preferir que desligue de vez, trocar para `whatsappBuy:false` no clique.
- **Layout**: "Avisar X dias antes" foi para dentro do bloco "Fazer" (o rótulo era cortado); a **mensagem do WhatsApp** aparece inteira, com quebra de linha (o `.prop-row-empilhada` não funcionava porque a linha é uma grade).
- **Sininho e ícones no fim (07/10):** em cada momento (Comprar, Fazer, Venceu) os ícones ficam sempre no **fim da linha**: sininho (**aviso dentro do app**: banner e Agenda) e WhatsApp. O push no celular continua chegando sempre. O sininho é `app_buy`/`app_do`/`app_overdue` no item (padrão ligado) e `reminders.in_app`; desligado, o lembrete segue existindo para o celular mas some do banner e da Agenda (`TimerNudges`, `DayAgendaPanel`); a tela Lembretes continua mostrando tudo. O campo de dias ganhou frase: "Comprar [X] dias antes do vencimento:" e "Avisar [N] dias antes do vencimento:" (+ "e também no dia em que vence").
- Conferência do backup (07/10): um arquivo por dia (04, 05 e 06/10), sem repetição de 15 em 15 minutos. A correção do servidor funcionou.

## Backup automático no computador do Leandro (03/10)

**Por quê:** a conta do Supabase está no plano **Free, que não faz backup automático**. O que o BRIEFING dizia ("o Supabase tem backup próprio de infraestrutura") só vale para plano pago. Hoje a proteção era o zip baixado na mão.

**Decisão do Leandro:** esperar os primeiros convidados para subir o banco para o Pro (aí entra o backup diário do Supabase). Até lá, backup automático **no computador dele**, com cópia no Drive, e aviso se não rodar. Interno por enquanto.

**Como funciona:**
- Em Configurações > "Backup automático (no seu computador)" ele liga o recurso e copia **um comando** para colar no Terminal (Mac) ou PowerShell (Windows). Uma vez por computador (estúdio e notebook; a chave é a mesma).
- O comando instala uma tarefa agendada (Mac: LaunchAgent `br.app.faro.backup`; Windows: tarefa "FARO Backup") que **tenta de hora em hora** e só trabalha se ainda não existir backup do dia. Computador desligado = não roda; ao ligar, roda.
- Busca `/api/backup/auto` (chave pessoal `faro_bk_...` no cabeçalho, só leitura, filtrada pelo dono), confere que veio **completo** (cabeçalho `X-Faro-Completo`), grava `faro-backup-AAAA-MM-DD-HHMM.json` na pasta e **registra** no FARO (POST). Guarda os **7 mais recentes** (decisão dele: é pouco espaço, 0,8 MB cada).
- Pasta no Drive: `LEANDRO GAROZI > Claude - IA > Apps Leandro Garozi > App faro > Backups` (já existia, id `1-si9KDpYR2jIZ8DWYfaBz1lpNnMun9wG`). **O caminho certo começa em `LEANDRO GAROZI` e é `Claude - IA`, não `CLAUDE - IA` na raiz.** Requer o app "Drive para computador" do Google; sem ele o script grava em `Documentos/FARO Backups` e avisa.
- **Aviso:** o servidor confere a cada minuto; a partir das **18h (fuso dele)**, sem backup do dia, manda **push no celular** "O backup do FARO não foi feito hoje", uma vez por dia até voltar. Falhas locais (chave inválida, backup incompleto, pasta inacessível) viram notificação no Mac.
- **Aprendizados no mesmo script (03/10):** o script também grava os textos de sinapses e livros (mesmo gerador do .zip das Configurações) na pasta `LEANDRO GAROZI > Claude - IA > Apps Leandro Garozi > App faro > Aprendizado (cópia automática)`, uma vez por dia e **sempre que ele clica em "Enviar para o meu Drive agora"** no bloco Backup de aprendizado (o botão deixa um *pedido*; o script confere de 15 em 15 minutos e atende, então depende do computador ligado). Grava só o que mudou e **nunca apaga**. Em `.md`, pasta separada: **não mexe nas pastas Sinapses/Livros com Google Docs** da Regra 19. Isto **substitui a decisão de 02/10** de "não construir segundo arquivo pro Leandro": o bloqueio era o OAuth do Drive (`drive.file` não alcança pastas criadas pelo Claude), e o script local contorna isso gravando na pasta sincronizada pelo "Drive para computador". Rotas: `/api/backup/aprendizado` (zip), `/api/backup/pedido`. Intervalo do agendador caiu de 1 h para 15 min.
- **Organização na tela (03/10):** em Configurações o backup automático ficou num bloco com borda tracejada e selo **"Particular do Leandro"** (segurança dele, não é função de cliente), separado dos "Backups manuais (valem para qualquer usuário)". O botão "Enviar aprendizados para o Drive agora" mudou para dentro do bloco particular, junto com a explicação das **duas saídas**: (1) cofre .json, que ninguém lê, pasta Backups; (2) aprendizados .md, **a pasta que a IA dele lê**, pasta "Aprendizado (cópia automática)".
- **Ponto de atenção — qual pasta a IA lê:** a Regra 19 da skill `organizar-drive-leandro` lê e escreve Google Docs em `Sinapses` e `Livros`. A cópia automática grava `.md` em **outra** pasta. Para não existirem duas fontes, a skill precisa passar a ler "Aprendizado (cópia automática)" (o Claude não edita skills da conta; o Leandro cola o texto). Até lá, as duas coexistem.
- **Decisão (03/10): a IA lê UMA fonte só**, a pasta automática `Aprendizado (cópia automática)`. Não compara com os Google Docs antigos (`Sinapses`/`Livros`): duas fontes que podem divergir pedem uma terceira regra para decidir qual vale. Os Docs antigos ficam como arquivo morto, sem apagar e sem atualizar. Trava de frescor: a skill lê `00 — Índice.md` ("Gerado em AAAA-MM-DD"); se tiver mais de 2 dias, avisa que o backup do computador parou. Arquivo que não está no índice é item removido ou renomeado no FARO (a cópia nunca apaga): a skill o ignora. O texto para colar na skill foi entregue no chat em 03/10.

- **Incidente do 1º dia (03/10):** (1) `/api/backup/aprendizado` dava 500 porque filtrava `books.deleted_at`, coluna que **não existe** (livros não têm exclusão suave); o teste no servidor de mentira não pegou porque o mentiroso não tinha esse erro. Corrigido e testado com um cliente falso que reproduz o erro. (2) Eu passei no comando o caminho `CLAUDE - IA/...` (do BRIEFING, errado) e o script usou `mkdir -p`, que **criou no Drive árvores novas e repetidas** (`CLAUDE - IA > Apps Leandro Garozi > App faro > Backups/Aprendizado`, na raiz do Meu Drive) a cada instalação: 4 cópias. Correção: o caminho agora é o real, e o script **só usa o Drive se a pasta pai já existir** (senão avisa e guarda em Documentos), para nunca mais criar árvore sozinho. Limpeza das cópias repetidas depende de autorização dele.
- **Ensaio e trava (03/10, a pedido dele):** `FARO_SIMULAR=1` antes do comando faz o instalador do Mac só mostrar as pastas que usaria (e os atributos `drivefs` da pasta pai) e sair, sem criar nada. **Por ID de pasta não dá** com o desenho atual: o script grava numa pasta local sincronizada pelo "Drive para computador" e o ID só vale para a API do Google (exigiria OAuth). A trava é: a pasta pai precisa existir no disco, senão não grava no Drive. O ensaio imprime o atributo `drivefs` da pasta pai, para checar se o Drive expõe o ID e, se expuser, o script poder conferir o ID antes de gravar. Nas cópias repetidas do Drive há 3 backups .json (834353 bytes, 1603/1618/1627) e os 4 `Aprendizado` vazios; **nada foi apagado**. Os agendadores antigos seguem ativos nos dois Macs, gravando nos caminhos errados, até ele reinstalar ou pausar.
- **Bug do 1º dia, 2º (03/10 noite):** o MacBook gerou um backup a cada 15 minutos (18:36, 18:51, 19:06) porque o script decidia "já houve backup hoje?" listando a pasta do Drive, e a listagem de pasta sincronizada pode vir vazia quando o programa roda em segundo plano. Agora quem decide é o **servidor** (`/api/backup/pedido` devolve `backupHoje`, no fuso do dono), com um marcador local como atalho; dois Macs não fazem dois backups no mesmo dia. Exige reinstalar o comando **uma última vez** em cada Mac. A lógica de decisão ficou no servidor de propósito, para o script quase não precisar mudar mais (não há autoatualização do script: seria código vindo do servidor rodando a cada 15 minutos no Mac dele). Efeito colateral de hoje: a pasta `Backups` ficou com 4 arquivos do dia 03/10; podem sair na mão (a regra dos 7 mais recentes os remove sozinha em uma semana).
- Banco: `backup_status` (chave, último backup, bytes, linhas, último aviso); `service_role` ganhou **SELECT** nas 34 tabelas do backup (o incidente do lembrete mostrou que a chave de serviço não tem grant por padrão).
- Código: `src/lib/backup/{montar,aviso,instaladores}.ts`, rotas `/api/backup/{auto,chave,instalar}`; o botão antigo (baixar .json) continua.

**Não testado de verdade:** o script do Mac foi testado em Linux contra um servidor de mentira (instalação, pular se já tem do dia, incompleto, chave inválida, sem conexão, achar o Drive). O de **Windows não foi testado** (sem PowerShell aqui). O LaunchAgent/Tarefa agendada só valida no computador dele.

**Para a fase de clientes:** backup é responsabilidade da plataforma (Pro + cópia noturna na nuvem + "Exportar meus dados"); este desenho de script local é só do dono.

## Manutenção em três momentos: comprar, fazer, vencido (03/10)

Pedido do Leandro: avisar para **comprar** a peça com antecedência (filtro que demora a chegar), avisar para **fazer**, e **insistir** se o dia passar sem ele marcar "Feito".

- **Comprar:** só nos itens que pedem compra (campo "dias antes", vazio = sem aviso; IPVA e afins não usam). Para quando ele marca "Comprei" (botão na linha e no painel do item; "Comprado" desfaz).
- **Fazer:** `alertDaysBefore` dias antes **e** no dia do vencimento ("Em 7 dias vence: X" / "Hoje vence: X"). É o segundo disparo que estava pendente desde 01/10. A anotação do item continua sendo o texto da mensagem.
- **Vencido:** insiste 3 vezes e para: 1 dia depois do vencimento, 2 dias depois disso e 4 dias depois disso (dias 1, 3 e 7 após vencer). Para quando ele marca "Feito". "Lembrar de novo" (botão que aparece no item vencido) recomeça a contagem de hoje.
- **Canais:** o **push chega sempre**, nos três momentos. O ícone do **WhatsApp é por momento** (comprar, fazer, vencido), e o usuário descobre o que prefere. Padrão desligado nos novos momentos; o de "fazer" mantém o que já estava aceso.
- **Como funciona por baixo:** cada aviso é um lembrete comum (09:00) com `source_stage` (`comprar`, `antes`, `hoje`, `vencido1..3`). `sincronizarAvisosDaManutencao` compara o que existe com o que deveria existir e só mexe na diferença; roda ao editar o item, ao marcar "Feito", ao registrar odômetro e uma vez na abertura do app (cria os avisos dos itens que já existiam). Marcar "Feito" muda a data de vencimento e os avisos do ciclo velho saem sozinhos. Mudou a data, o aviso rearma (zera `whatsapp_notified_at` e `push_sent_for`). Só nascem avisos de hoje em diante, então nada atrasado dispara de uma vez.
- Os lembretes de "Venceu e não fiz" ficam fora da Agenda do dia (contingência); aparecem em Lembretes, seção de automáticos.
- Banco: `maintenance_items` ganhou `buy_days_before`, `bought_on`, `whatsapp_buy`, `whatsapp_overdue`, `overdue_from`; `reminders` ganhou `source_stage`.
- Pendente: ver a tela renderizada no celular e no desktop (só passou por tipos, lint, build e testes do cálculo); medir se a seção de lembretes automáticos fica longa (até 6 por item).

## Insight de sono, sem API (03/10)

- No Registro do dia, abaixo de "Sono", aparece: "De acordo com os dados que você tem enviado, você tem dormido em média X por noite" (últimos 14 dias, mínimo 3 noites com dormir e acordar preenchidos). No Dashboard há um card "Sono" (14 dias; 30 no filtro mês) com média, horário médio de deitar e a mesma dica.
- Tudo calculado no navegador a partir dos registros do dia (`src/lib/board/sono.ts`). Não usa IA nem gasta crédito. Horário de dormir depois da meia-noite é tratado (00:30 → 07:00 = 6h30); duração fora de 2h–14h é ignorada como erro de digitação.
- Dicas por regra, em ordem: (1) cruzamento com produtividade: se há ao menos 3 noites curtas (<7h) e 3 de 7h ou mais e os dias de sono bom concluíram bem mais tarefas, sugere dormir mais cedo; (2) média abaixo de 7h; (3) horário de dormir muito irregular; (4) "boa média".
- Fica para depois: cruzar com humor, treino e água; dica em linguagem natural pela IA (sono é dado de saúde, então fica FORA do contexto da IA, conforme a decisão de excluir saúde e medicamentos).

## Voz de uma frase no "adicionar tarefa" e domínio do FARO (03/10)

**Voz**: ele testou o microfone no celular: o ditado não percebia que ele parou de
falar (ficava gravando até tocar de novo) e ainda pedia OK para criar. Queria
tocar, falar "Faro, cria isso" e a tarefa já nascer. Feito, só no campo de
adicionar tarefa (`TaskListCard`), sem IA e sem custo:
- `useDictation` ganhou o modo `oneShot`: o navegador para sozinho quando a pessoa
  se cala e a frase inteira vai de uma vez para `onDone`; nunca religa; trava de
  segurança de 20 s; tocar de novo para parar também entrega o que já foi falado.
  Os outros campos de ditado (textos longos) continuam contínuos, como antes.
- `limparComandoDeVoz` (`src/lib/board/voz-comando.ts`) tira a ordem do começo da
  frase: "Faro, cria pra mim comprar pilha" vira "Comprar pilha". O verbo só sai
  quando a frase é dirigida ao FARO ou a ordem é explícita ("cria pra mim", "adiciona
  uma tarefa"): "Criar um site novo" continua sendo o título. "Faro, cria" sozinho
  não cria nada.
- Limite assumido: é regra simples, não entendimento. "Cria um lembrete amanhã às
  10" vira uma TAREFA com essas palavras. Entender data, hora e tipo (tarefa,
  lembrete, evento) é a captura por voz com IA (passo 14 e FARO conversacional).
- Se o navegador ouvir errado, a tarefa é editada ou apagada (vai para a Lixeira).
- Teste de armadilha para o futuro: no Chromium de teste, `window.SpeechRecognition`
  nativo tem precedência sobre um `webkitSpeechRecognition` falso; para simular, sobrescrever
  os dois.

**A voz principal que ele quer (adiada para a etapa da IA, 03/10)**: tocar no ícone
do FARO (o mascote) dentro do app, o microfone abre, e ele fala "cria uma tarefa X",
"cria um lembrete X às 10:00 amanhã"; o FARO entende e cria. Isso EXIGE a IA ligada
(a transcrição da fala continua de graça no navegador; quem entende data, hora e
tipo é a IA). Combinado: avançar para isso junto do passo 8 (FARO conversacional) e
do passo 14 (captura por voz). Ponto de desenho a decidir com ele: ele quer
"automático, sem clicar OK"; a proposta é **criar na hora e mostrar um cartão
"Criei: ... " com Desfazer por alguns segundos** (automático, mas reversível),
em vez de pedir confirmação antes. O que vale hoje é só o campo de adicionar
tarefa (acima), que já cria sozinho.

**Domínio do FARO registrado em 03/10: `soufaro.app.br`** (Registro.br). Escolhido por
estar disponível; a marca continua sendo FARO. Pendências em volta dele, na ordem:
1. Busca de marca "FARO" no INPI (gratuita; software e serviços online) antes de
   investir mais em marca/mascote/venda. "Faro" é palavra comum e já existe empresa
   com o nome. O domínio não protege a marca.
2. Ver se `faro.app.br` e variações (`usefaro`, `meufaro`) estão livres e, se
   estiverem, pegar e redirecionar para o principal; checar o `@soufaro` nas redes.
3. Apontar `soufaro.app.br` para a Vercel (adicionar o domínio no projeto e criar os
   registros de DNS no Registro.br).
4. **Fazer a troca de endereço ANTES de os testadores instalarem o app**: o PWA
   instalado e as inscrições de push ficam presos à origem (`core-app-seven-gamma.vercel.app`).
   Quem trocar de endereço precisa reinstalar e religar as notificações.
5. Atualizar os endereços permitidos de login no Supabase (URL do site e
   redirecionamentos), o endereço do webhook do WhatsApp na Meta e, se houver, o
   `NEXT_PUBLIC_SITE_URL`. Manter o endereço da Vercel funcionando em paralelo e
   decidir se redireciona.
6. Publicar termos e política de privacidade no domínio novo (passo 7) e só então
   pedir a verificação do Google Agenda.
7. E-mail de contato/suporte no domínio (ex.: `contato@soufaro.app.br`).

**Domínio**: ele já tem um domínio próprio e vai registrar também o do FARO em breve.
O Google só verifica o app de Agenda com domínio do dono e página pública de política
de privacidade; `vercel.app` não serve. Ordem: registrar o domínio do FARO, apontar
para a Vercel, publicar termos e privacidade (passo 7), só então pedir a verificação.

## Captura por voz e agenda do Google — combinado em 01/10, a fazer

O pedido nasceu dele fora de casa, jogando bola com o filho: *"tem algumas
coisas que eu estou lembrando e aí eu tinha que anotar, não tem como"*. O FARO
não está na mão dele no celular, e digitar nessa hora não acontece.

O desenho que ele quer, na ordem que ele deu:

1. **Agenda do Google ligada ao FARO**, pra "marca na minha agenda isso" ir
   parar na agenda de verdade.
2. **Ícone do FARO no celular abrindo o comando de voz**, ele fala em linguagem
   normal ("cria um lembrete pra amanhã às 10 pra ligar pro Brito") e o app
   cria.
3. **IA ligada por API** pra interpretar a fala. Ele já fez isso em outro app
   dele, então o caminho não é novo pra ele.

### O que já existe e não precisa ser feito de novo

- **Ditado por voz**: o `MicButton` + `use-dictation` já usam reconhecimento de
  voz nativo do navegador em pt-BR, e já estão em vários campos. Falta o lugar
  de captura rápida, não a tecnologia.
- **PWA**: `manifest.json` e `sw.js` existem. O FARO é instalável na tela de
  início hoje, sem desenvolvimento nenhum — isso sozinho já resolve parte do
  "não tenho como anotar".
- **Entrada de WhatsApp**: o webhook de status JÁ recebe o campo `messages` da
  Meta, que carrega tanto os status quanto **as mensagens que chegam**. O
  `statusesDoCorpo` lê `value.statuses` e descarta `value.messages`. Encanamento,
  assinatura e autenticação prontos; falta ler a outra metade do corpo.

### A correção honesta: é um toque, não zero

Ele imagina clicar no ícone e já cair falando. **Não dá**, e não é limitação
nossa: navegador exige gesto do usuário pra abrir o microfone, e abrir o app não
conta como gesto. O máximo realista é: ícone → app abre numa tela de captura com
um botão de microfone grande → **um toque** → ele fala. Atalho de manifesto
(segurar o ícone → "Falar") encurta o caminho, mas o toque no microfone continua.

Prometer "clicou e já está gravando" seria vender o que não se entrega.

### O risco técnico que precisa ser medido antes, não depois

O reconhecimento nativo (`webkitSpeechRecognition`) **é instável em PWA no iOS**.
Se o celular dele for iPhone e o app estiver instalado na tela de início — que é
exatamente o cenário que a gente quer — pode simplesmente não funcionar. O plano
B é gravar o áudio e transcrever no servidor, que funciona em todo lugar mas tem
custo por minuto e é um serviço a mais.

**Primeira coisa a fazer nessa frente: testar o ditado no celular DELE, instalado
na tela de início.** Vinte minutos de teste decidem se o caminho é o barato ou o
caro. Começar a construir antes disso é apostar.

### Pendência de decisão: ele já tinha recusado o Google Calendar

Em conversa anterior, sobre conectar a agenda: *"isso eu nao quero... prefiro
fazer de forma que já elimine isso"*. Agora ele pede pra fazer. Pode muito bem
ter mudado de ideia — é dele a decisão — mas **confirmar antes de construir**,
porque OAuth do Google é trabalho real: consentimento, refresh de token, e um
lugar seguro pra guardar o token de cada usuário. Não é algo pra fazer e desfazer.

(Nota: as ferramentas de Google Calendar que o Claude usa nesta sessão são DELE
pra mim, não do app. O FARO precisaria do OAuth próprio.)

### O que muda porque ele quer abrir pra outras pessoas

Acrescentado em 01/10: *"a gente tem que pensar nisso para funcionar para outras
pessoas, em breve quero colocar para outras pessoas testarem"*. Isso não é um
detalhe de depois — muda o desenho do que vier agora.

**O que JÁ está pronto pra vários usuários**, e é mais do que parece:

- O `dispatch-reminders` agrupa por `user_id` e lê **de cada usuário** o
  telefone, o fuso, a tarifa, o câmbio e o teto do mês, contando o gasto
  separado por pessoa. A parte mais difícil já está feita.
- RLS por usuário em tudo, e `whatsapp_sends` guarda `user_id`.
- O painel de custo lê com o cliente do usuário, então cada um vê o seu.

**O que NÃO está, e é onde mora o risco:**

- **Teto global não existe.** O teto de R$ 20 é por usuário, e cada um edita o
  seu na própria tela. Com dez testadores, dez pessoas podem subir o próprio
  teto — e a fatura é de uma pessoa só: dele. Falta um limite que o usuário não
  alcança.
- **A conta da IA não tem registro nenhum.** O WhatsApp tem `whatsapp_sends`, que
  é o que permite contar, projetar e travar. A IA precisa do MESMO padrão: uma
  linha por chamada, com tokens e custo, e o mesmo teto. Sem isso o gasto só
  aparece na fatura, que é tarde.
- **Um número de WhatsApp pra todo mundo**: cada destinatário precisa ter optado
  por receber, e os templates são aprovados por conta. Isso é trabalho de
  configuração na Meta, não de código.

**Bloco de custo da API dentro do FARO**, pedido dele: mesmo desenho do bloco do
WhatsApp — mensagens/chamadas no mês, gasto, teto, e o mês a mês. O padrão já
existe e foi validado hoje; é pra reaproveitar, não reinventar.

**A tarifa da IA tem que ser consultada na hora de construir, não lembrada.**
Preço de modelo muda, e chutar aqui viraria um número errado na tela dele — foi
exatamente o que a gente corrigiu no WhatsApp quando a tarifa real apareceu.

### A regra que ele deu sobre QUANDO a IA entra

*"A ideia do falar é mais quando eu estou fora de casa, estou na rua, então
clicou ali, falou, resolve. Enquanto estiver trabalhando na frente do computador
e tiver com tempo, eu posso, não preciso usar a API."*

Isso define o escopo da IA e precisa estar escrito, porque é o tipo de regra que
se perde e vira "IA em tudo":

- A IA entra **só no caminho da captura por voz**. Digitar no computador continua
  sendo o que é hoje: formulário, sem chamada nenhuma.
- Logo o volume é pequeno e previsível — algumas chamadas por dia, nas horas em
  que ele está na rua. Isso muda a conversa de custo inteira: não é uma API
  ligada no app o tempo todo, é um atalho de mobilidade.
- E reforça o registro por chamada: com volume baixo, cada chamada é visível, e
  qualquer salto no contador quer dizer que alguma coisa está chamando a API sem
  ser ele falando.

**Consequência prática no desenho:** a captura por voz tem duas metades — virar
texto (de graça, no navegador) e virar tarefa/lembrete estruturado (aí sim a
IA). Vale medir se as frases típicas dele ("lembrar de X amanhã às 10") não
resolvem com regra simples antes de pagar pela interpretação. A IA fica pro que
a regra não der conta, não pro caso fácil.

### Ordem recomendada por esforço contra o que resolve

1. Instalar na tela de início — hoje, zero desenvolvimento.
2. Testar o ditado nesse app instalado — decide o resto.
3. Tela de captura rápida por voz, com a IA interpretando.
4. Agenda do Google, depois de ele confirmar.
5. Comando por texto no WhatsApp — aproveita o webhook que já existe.
6. Áudio no WhatsApp — a maior e a mais cara; só se as de cima não bastarem.

O teto global e o registro de uso da IA entram **junto** com a IA, não depois:
ligar a API sem medidor é a mesma falha do `ok: true` do WhatsApp — a gente só
descobriria o problema quando a conta chegasse.

## O verde que mentia, e o botão que não desmarcava (01/10)

**O que ele viu:** *"Aqui nos meus lembretes tem um monte de coisa ativado como
enviar para o WhatsApp. E eu não estou conseguindo desmarcar. A ideia é que eu
possa, eu tenha como editar isso. Então, se eu marquei uma atividade recorrente,
eu posso colocar sempre lembrar para o WhatsApp ou não. Mas eu posso desmarcar e
marcar ali individual. Do jeito que está ali, parece que vai chegar um monte de
mensagem. Eu não quero. Eu que tenho que poder marcar."*

Ele estava certo nas duas coisas, e as duas eram do mesmo erro meu.

**Os números, antes do conserto:** 110 lembretes na tabela, **~100 com o ícone
verde**, e exatamente **1** capaz de mandar mensagem. Os outros não tinham aviso
marcado, e sem aviso o disparo nem olha pra linha.

**Por que travado:** o botão vinha `disabled` quando não havia aviso — e o verde
era pintado só pelo valor da coluna, sem olhar o `disabled`. As duas coisas
juntas produzem o pior estado possível de um controle: **aceso e intocável**.
Ele via "ligado", clicava, nada acontecia.

**Por que aceso:** o default TRUE. Meu raciocínio foi "todo lembrete já avisava,
default false pararia de avisar em silêncio". Olhei a coluna errada: o disparo
exige `alert_minutes_before`, e quase nenhum lembrete tem. Logo não havia
comportamento pra preservar — o default TRUE só pintou de verde uma promessa que
nunca existiu. **Lição:** antes de escolher um default "pra não mudar o
comportamento", medir o comportamento. Uma consulta de contagem respondia isso
em dez segundos e eu não fiz.

**A regra que ficou, e vale pro app todo:** o ícone aceso quer dizer **uma coisa
só — essa mensagem vai sair**. Então ele só acende quando há como sair (data e
aviso), por mais que a coluna esteja `true`. E **o botão nunca fica travado
aceso**: se ele pode ver ligado, ele pode desligar. Aplicado nas três telas
(Lembretes, Remédios, Manutenção) — em Remédios e Manutenção o default já era
`false`, mas o estado "verde e travado" aparecia se ele acendesse e depois
tirasse o horário / a data de vencimento.

**Acender põe o aviso.** Marcar o zap num lembrete sem aviso agora grava o aviso
padrão (10 min, o mesmo `ANTECEDENCIA_PADRAO_MIN` do motor). Sem isso ele
clicaria num botão que não acende — o estado morto de novo, pelo outro lado.
Lembrete sem data continua desabilitado, aí sim: data é dele, não tem padrão
sensato pra inventar.

**O que mudou no banco** (migração `zap_do_lembrete_passa_a_ser_opt_in`):
default pra `false`, e `whatsapp = false` nas linhas sem aviso — as que não
sairiam de jeito nenhum. Antes de mexer, cópia em
`faro_backup.reminders_zap_20261001` (schema sem grant pro `anon`/`authenticated`).
Conferido depois: **110 linhas na cópia, 110 na tabela, zero verde mentiroso.**
Pra desfazer, o estado anterior está lá linha por linha.

`dispatch-reminders` também apertou: era `whatsapp.is.null,whatsapp.eq.true`,
virou `whatsapp = true`. Com opt-in, coluna em branco não pode significar
"manda".

### Recorrente: o que ele pediu e o que ainda não existe

**O "sempre" já funciona.** Um lembrete recorrente é **uma linha** que anda pra
frente — não uma linha por ocorrência. Então o zap aceso nele vale pra todas as
vezes, e apagar vale pra todas: é exatamente o "sempre lembrar ou não" que ele
descreveu.

**O "pular essa" não existe** — desmarcar uma ocorrência específica e manter as
outras precisaria de uma lista de datas puladas por lembrete, o que muda o
modelo de dados dos recorrentes. Perguntei antes de inventar, e **ele decidiu
que não quer isso** (01/10): *"eu tenho que ter controle fácil, marcar e
desmarcar o que que quero que continue saindo quando for recorrente... botão
verde do WhatsApp marcado = vai sair, desmarquei = para de sair"*.

Ou seja, o que ele pediu é exatamente o que já existe: o botão liga e desliga a
série inteira, e não há tela nova, menu de "sempre/nunca", nem exceção por data.
**Pendência encerrada sem escrever código** — vale registrar porque a resposta
mais barata de um pedido é descobrir que ele já está atendido.

## Webhook de status do WhatsApp — FEITO (noite de 30/09)

Rodou no horário combinado, sob o protocolo de não perder dados. **Contagem de
linhas antes:** 34 tabelas, 274 tarefas, 108 lembretes, 9 envios de WhatsApp
(retrato completo em `scratchpad/noite/contagem-antes.json`). Nenhuma migração
nesta etapa — as colunas já existiam desde 30/09 de manhã.

**O que entrou:**

- `src/lib/whatsapp/webhook.ts` — a lógica pura, separada da rota de propósito
  pra poder rodar isolada em Node: conferência da assinatura, leitura do corpo e
  a ordem dos status. **23 testes passando** (`scratchpad/noite/teste-webhook.mjs`).
- `src/app/api/whatsapp/webhook/route.ts` — GET do aperto de mão, POST que
  valida e grava.
- Painel de Configurações mostra **entregue / sem confirmação / não entregue**,
  em vez de só "enviadas".

**Três decisões que valem registro:**

1. **Falha fechada na assinatura.** É endpoint público: sem `WHATSAPP_APP_SECRET`
   ou sem o cabeçalho, recusa. Sem isso, qualquer um na internet marcaria
   "entregue" em qualquer `message_id` e o painel acreditaria. A comparação é de
   tempo constante — comparar hash com `===` vaza, pelo tempo de resposta,
   quantos bytes o atacante acertou.
2. **O "só avança" é filtro do próprio UPDATE**, não read-modify-write. O webhook
   da Meta chega fora de ordem; sem isso, um `sent` atrasado apagaria um
   `delivered` e o painel passaria a mentir pra baixo. Como é filtro, dois
   webhooks simultâneos não se atropelam.
3. **200 sempre que a assinatura confere**, mesmo com corpo ilegível ou
   `message_id` desconhecido. Erro faria a Meta reenviar o mesmo lote por horas.

**Env criada:** `WHATSAPP_WEBHOOK_VERIFY_TOKEN` já está na Vercel (produção,
preview e dev). **Falta `WHATSAPP_APP_SECRET`**, que só ele pode copiar.

**O que ele precisa fazer (uma vez, ~5 min)** está no fim desta seção.

### Passo a passo dele no painel da Meta

1. developers.facebook.com → app FARO → **Configurações → Básico** → revelar
   **Chave Secreta do App** e me mandar (ou colar na Vercel como
   `WHATSAPP_APP_SECRET`).
2. **WhatsApp → Configuração → Webhooks → Editar**:
   - URL de callback: `https://core-app-seven-gamma.vercel.app/api/whatsapp/webhook`
   - Token de verificação: `faro-wh-PZcJtbFCyUbwmywHAa7v5QYtmBfkyLIa`
3. Verificar e salvar → **Gerenciar** → assinar o campo **`messages`** (é esse
   que carrega os status, apesar do nome).

Enquanto o App Secret não estiver na Vercel, a rota recusa tudo — de propósito.

## (histórico) Webhook de status do WhatsApp — combinado pra noite de 30/09

O Leandro pediu pra fazer, mas **não durante o dia**: "deixa para fazer isso
a noite, uma hora que eu não vou precisar usar aqui". Ele usa o app durante
o dia e não quer risco de mexer enquanto trabalha. **Não começar antes de
ele chamar.**

**Já aplicado no banco** (única coisa feita antes de ele pedir pra parar):
`whatsapp_sends` ganhou `delivery_status`, `delivery_status_at`,
`delivery_error` e um índice parcial em `message_id`. Colunas vazias, não
afetam nada do que roda hoje.

**O que falta (estimativa: ~1h minha, ~5 min dele):**

- Rota `POST/GET /api/whatsapp/webhook`:
  - GET responde o desafio de verificação da Meta (`hub.mode`,
    `hub.verify_token`, `hub.challenge`).
  - POST valida `x-hub-signature-256` (HMAC-SHA256 do corpo cru com o App
    Secret) — é endpoint público, sem isso qualquer um forja status. Falha
    fechada: sem `WHATSAPP_APP_SECRET`, recusa.
  - Lê `entry[].changes[].value.statuses[]` e atualiza a linha pelo
    `message_id`.
  - **Status só avança**: webhook chega fora de ordem, então `sent` não pode
    sobrescrever `delivered`. Usar ranking.
- Env novas: `WHATSAPP_WEBHOOK_VERIFY_TOKEN` (eu invento) e
  `WHATSAPP_APP_SECRET` (ele copia em developers.facebook.com → app FARO →
  Definições → Básico).
- Lado dele: colar a URL do callback e o verify token no painel da Meta e
  assinar o campo `messages`.
- Painel de Configurações: mostrar entregues / sem confirmação / falharam na
  entrega, em vez de só "enviadas".

**Por que importa:** hoje `ok: true` significa só que a Meta aceitou. Foi
essa cegueira que escondeu 7 lembretes perdidos por três semanas e depois um
envio aceito que nunca chegou.

## WhatsApp: ENTREGUE de verdade (30/09, segunda tentativa)

O primeiro envio (13:37) foi **aceito pela Meta e nunca entregue**. O segundo
(14:20) chegou no celular. A diferença entre os dois é instrutiva.

```
14:20  ok: true  wa_id: 5527981447230  message_id: wamid.HBgNNTUyNzk4MTQ0NzIzMBUC...
13:37  ok: true  wa_id: null           message_id: null
```

**O `wa_id` voltou idêntico ao que enviamos** — número certo, sem a pegadinha
do nono dígito, rota certa. E a entrega aconteceu **sem cadastrar nada** na
lista de destinatários do número de teste: a teoria da allowed list estava
errada, o número do Leandro já é aceito porque ele é admin do app.

**Por que a primeira falhou: não sabemos.** A hipótese mais provável é que os
modelos tinham acabado de ser aprovados e a infraestrutura de envio ainda não
tinha propagado. É hipótese, não diagnóstico — e fica registrada como tal.

### A lição que sobra

`ok: true` da Cloud API significa **aceito**, não **entregue**. Foi por
confiar nisso que eu anunciei "está funcionando" antes de ter confirmação, e
o Leandro é que descobriu que nada tinha chegado.

Duas camadas de visibilidade:

1. **Feita:** `whatsapp_sends` agora guarda `message_id` e `wa_id`. Se um
   envio sumir de novo, existe rastro.
2. **Pendente (backlog):** webhook de status da Meta (`sent`, `delivered`,
   `read`, `failed`). É a única forma de saber de verdade que a mensagem
   chegou. Sem ele, o FARO continua cego pra falha de entrega — e foi
   exatamente essa cegueira que escondeu 7 lembretes perdidos por três
   semanas.

### Detalhe de custo enquanto estiver no número de teste

O número `1251734794700019` (+1 555-401-5473) é um número de teste. Mensagem
por ele **não é cobrada**. Mas o painel calcula o gasto por
`mensagens × tarifa`, então ele vai **superestimar**: mostra ~R$ 0,07 onde a
Meta cobra R$ 0. Não é bug — é a estimativa fazendo o trabalho dela com a
tarifa configurada. Calibrar quando (e se) vier fatura, ou quando migrar pro
número de produção do Step 2.

## WhatsApp: primeira tentativa, aceita mas não entregue (30/09)

Modelos aprovados e **primeiro lembrete real entregue pelo caminho
automático**. Registro do banco:

```
2026-09-30 13:37:02  lembrete_faro  ok: true  erro: null
```

O cron acordou no minuto em que a janela de alerta abriu, pegou o lembrete,
passou pela trava de R$ 20, marcou como notificado e a Meta aceitou. Testado
com um lembrete criado direto no banco (13:42, aviso 5 min antes) em vez do
botão de teste, de propósito: o botão usa o `faro_teste`, e o que importava
era exercitar o `lembrete_faro` com a variável preenchida, disparado pelo
agendador.

**O medo do número +1 555 não se confirmou.** Nada de erro 131030 — o número
do Leandro já está na lista de destinatários permitidos. O número segue
sendo o de teste da Meta; funciona pra ele, e se um dia for atender terceiros
vai precisar de número real registrado.

### O que o livro-caixa revelou: 7 lembretes perdidos em silêncio

Ao ler o histórico apareceu o custo real do bug: **desde 09/09, 7 lembretes
reais falharam** com o mesmo 132001 e nunca chegaram nele.

- "Piscina - Filtro e Cloro" — 09, 12, 16, 23, 26 e 30/09
- "Acertar irrigação pomar" — 18/09

Ou seja: o disparo automático estava quebrado desde o dia em que foi ligado,
e só o livro-caixa provou isso — a Meta não avisa, e o app não tinha como
saber que a mensagem não chegou. **É exatamente pra isso que a tabela
`whatsapp_sends` grava tentativa que falhou, não só sucesso.** O painel de
Configurações já mostrava "N envio(s) falharam nesse mês"; faltou olhar.

Lição registrada: **falha silenciosa em integração externa precisa de
registro próprio.** Sem o livro-caixa, esses 7 lembretes teriam sumido sem
deixar rastro, e a gente teria "consertado" o WhatsApp sem nunca saber que
ele estava quebrado havia três semanas.

### Estado final da configuração

- **Conta:** WABA "Leandro Garozi" (`3509254432556744`), MasterCard ••••4082,
  faturando em reais.
- **Número:** `1251734794700019` (+1 555-401-5473, o de teste da Meta).
- **Modelos ativos:** `faro_teste` (pt_BR) e `lembrete_faro` (pt_BR). Existe
  um `lembrete_faro` em English que foi engano e nunca é chamado — o código
  pede `pt_BR` explicitamente. Pode apagar quando quiser.
- **Teto:** R$ 20/mês (576 mensagens). **Tarifa:** US$ 0,0068.
- **Cron:** de minuto em minuto, 200 em todas as execuções.

Sobrou no banco o lembrete de teste "Teste do WhatsApp do FARO" (30/09
13:42) — o Leandro pode concluir ou mandar pra lixeira pelo app.

## WhatsApp: como estava em 29/09 (histórico)

**Tudo do lado do FARO estava pronto, esperando a Meta aprovar os modelos.**

Estado em 29/09, fim do dia:

- **Cartão:** MasterCard ••••4082 anexado à WABA **"Leandro Garozi"**
  (`3509254432556744`), faturando **em reais**. A "Test WhatsApp Business
  Account" não tem cartão e não é usada pra nada.
- **Modelos:** três submetidos na conta real, todos **"Em revisão"**:
  `faro_teste` (pt_BR), `lembrete_faro` (pt_BR) e `lembrete_faro` (English).
  O inglês foi engano — a Meta não deixa trocar idioma depois de submeter,
  então criamos a versão pt_BR ao lado (nome + idioma é o que identifica um
  modelo). O inglês é inofensivo: o código pede `pt_BR` explicitamente.
  Pode apagar quando sair da revisão.
- **Cron:** verificado funcionando. 118 execuções com HTTP 200 em 2 horas,
  retornando `{"checked":0,"due":0,"notified":0}` — roda de minuto em
  minuto, autentica pelo Vault, e só não manda nada porque não há lembrete
  vencendo. As 2 falhas do período foram durante os deploys.
- **Código:** teto em reais (R$ 20), tarifa 0,0068, telefone ganhando o 55,
  parâmetro higienizado. Nada pendente.

**Quando ele voltar, na ordem:**

1. Modelos aprovados? → FARO → Perfil → **Testar WhatsApp** (usa o
   `faro_teste`; prova token, número, modelo e cartão de uma vez).
2. Teste ponta a ponta: lembrete com horário ~15 min à frente e aviso 10 min
   antes. O cron pega sozinho. É o caminho real, com o `lembrete_faro` e a
   variável preenchida.
3. Conferir **Configurações → Custo do WhatsApp**: tem que aparecer 1
   mensagem e ~R$ 0,04. Isso valida livro-caixa e trava no mesmo movimento.

**A pegadinha que pode aparecer:** o único número da WABA é
**+1 555-401-5473** (ID `1251734794700019`) — tem cara de número de teste
que a Meta dá de graça pra conta nova, não é um número dele. Número de teste
**só envia pra uma lista curta de destinatários cadastrados** e **não passa
pelo cartão**. Se o teste voltar com **131030 "Recipient phone number not in
allowed list"**, é isso: adicionar o número dele na lista de destinatários,
ou registrar um número real na conta. Não é erro de configuração nossa.

## WhatsApp: por que o envio falhava, e as regras de template (29/09)

O botão "Testar WhatsApp" respondia **(#132001) Template name does not
exist in the translation**. Três hipóteses foram levantadas; a investigação
derrubou duas e a terceira era a certa.

**Não era o idioma** (era minha aposta principal, porque a interface da Meta
do Leandro está em português de Portugal — "Faturação", "Morada"). Os dois
modelos estavam em **Portuguese (BR)**, categoria Serviços, ativos.

**Era a conta.** Os modelos `faro_teste` e `lembrete_faro` foram criados na
**"Test WhatsApp Business Account"**, enquanto o número que o app usa
(`WHATSAPP_PHONE_NUMBER_ID = 1251734794700019`) está na conta real,
**"Leandro Garozi"** (`3509254432556744`). O número procura o modelo na
conta dele e não acha. O sinal que entregou: a lista de modelos vinha com
`hello_world` e os `jaspers_market_*`, que são as amostras que a Meta semeia
em conta de teste — e em 02/09 estava registrado aqui que o `hello_world`
**não existia** na conta real.

**A correção é recriar os modelos na conta real**, nunca o contrário: a
conta de teste **não tem método de pagamento** ("Nenhum método de
pagamento", $0,00). Os modelos têm que morar onde está o cartão.

### Regras de template que custaram tentativa

- **O corpo não pode terminar com variável.** `Lembrete do FARO: {{1}}` é
  recusado, e a Meta considera que variável + pontuação ainda é terminar com
  variável. Precisa de texto real depois. O corpo que passou:
  `Lembrete do FARO: {{1}}. Abra o app para ver os detalhes.`
- **Uma variável só** no `lembrete_faro` — o código manda um parâmetro,
  com título e horário já montados.
- **Categoria Serviços/Utilidade**, nunca Marketing: marketing custa quase
  10× (os R$ 20 de teto comprariam 62 mensagens em vez de 576).
- **Parâmetro não aceita quebra de linha, tabulação nem 4+ espaços
  seguidos.** Como o texto nasce do título digitado pelo Leandro, e título
  colado de outro lugar traz quebra de linha junto, `limparParametro()`
  normaliza antes de enviar (9 testes) — e devolve "Lembrete" se sobrar
  vazio, porque parâmetro vazio a Meta também recusa.

### E o telefone saía sem o código do país

Descoberto no mesmo dia, antes de virar o próximo erro: o campo guarda
`27981447230` e `normalizeWhatsAppPhone` só tirava os símbolos. A Meta
recusa sem o 55. A regra nova é pelo **tamanho** (10 ou 11 dígitos ganham o
55), não por "começa com 55" — checar o prefixo quebraria o **DDD 55 do Rio
Grande do Sul**, onde `55981447230` também precisa do código do país.
Limitação assumida e escrita no código: todo número de 10-11 dígitos é
tratado como brasileiro, então telefone americano sairia errado; se um dia
atender gente de fora, o campo terá que perguntar o país.

## WhatsApp: teto em reais e tarifa nova (29/09)

Duas descobertas ao levantar a previsão de gasto pra ele decidir se
cadastrava o cartão:

**1. A tarifa caiu.** Template utility no Brasil está em **US$ 0,0068**
desde 01/07/2026, não US$ 0,008. Manter o valor velho superestimava o
gasto em ~18%. Padrão do app e a linha dele no banco foram corrigidos.
Bônus: desde a mesma data a Meta fatura conta com Sold-To Brasil **em
reais**, pela Facebook Brasil — some o risco de câmbio na fatura.

**2. A alavanca da janela de 24h morreu.** Estava anotado aqui como
"ainda não testada": template utility dentro de uma janela aberta pelo
usuário era gratuito. **Em 01/10/2026 passou a ser cobrado.** A franquia
nova de 1.000 mensagens grátis/mês é só pra *service message* (resposta
escrita por humano ou bot dentro da janela) — não cobre template, então
não serve pro FARO. **Toda mensagem nossa é paga.** Bom ter descoberto
dois dias antes, e não em novembro contando com desconto inexistente.

### Previsão que ele usou pra decidir

US$ 0,0068 × 5,10 = **R$ 0,035 por lembrete**. Sem intermediário (a gente
fala direto com a Graph API), então não tem markup de BSP.

| Lembretes/dia | Msgs/mês | R$/mês |
|---|---|---|
| 5 | 150 | ~R$ 5 |
| 10 | 300 | ~R$ 10 |
| 15 | 450 | ~R$ 16 |
| 20 | 600 | ~R$ 21 |
| 30 | 900 | ~R$ 31 |

Ele achou 15/dia exagerado ("não vou ter 15 lembretes por aí não") e
pediu o teto em **R$ 20**.

### O teto passou a ser em REAIS

Era `settings.whatsapp_monthly_cap_usd`. Virou
**`settings.whatsapp_monthly_cap_brl`**, padrão **R$ 20**.

**Por quê:** ele pensa em real ("não passar de 20 reais"), e teto em dólar
**flutuava com o câmbio** — o mesmo teto valia um valor diferente a cada
mês, que é exatamente a imprevisibilidade que ele queria evitar. A
migração converteu quem já tinha teto pelo próprio câmbio da linha (US$ 5
× 5,10 = R$ 25,50) pra não mudar o sentido do que estava configurado, e
depois a linha dele foi pra R$ 20 a pedido.

Consequência no código: o câmbio **entrou na conta da trava**, não é mais
só enfeite de tela. A tarifa da Meta vem em dólar e o limite é em real,
então a rota de disparo agora lê `whatsapp_usd_brl` também. O painel de
Configurações fala em reais do começo ao fim, e a linha de ajuda mostra
quantas mensagens o teto atual compra.

**O que R$ 20 compra:** 576 mensagens/mês (~19/dia por 30 dias). A 20/dia
a trava pega no 29º dia — não é bug, é o teto fazendo o trabalho. Se a
Meta reclassificar pra marketing, os mesmos R$ 20 compram **62**
mensagens: a trava segura o prejuízo antes da fatura.

Testado com 16 verificações replicando a expressão exata da rota
(`(jaEnviadas + 1) * custoMsgBrl > capBrl`): quantas mensagens cabem, a
577ª sendo barrada, teto nulo nunca barrando, teto zero barrando a
primeira (diferente de nulo), e o cenário marketing. **Errei o valor
esperado de dois testes e o código estava certo nos dois** — 20/dia
estoura R$ 20 antes do mês fechar, e eu tinha escrito que caberia.

### Custo do FARO inteiro (conferido em 29/09, ele pediu)

- **Supabase: plano free** (organização `leandrogarozi`, tier free) →
  **US$ 0**. O projeto `financeiro-pro` está **pausado** — o free pausa
  projeto sem uso. O CORE está saudável.
- **Vercel:** 7 projetos no time pessoal. O plano **não veio na resposta
  da API** — se ele nunca cadastrou cartão lá, é Hobby, US$ 0.
- **Domínio:** `vercel.app`, grátis.
- **WhatsApp:** teto de R$ 20/mês, gasto real conforme o volume.

**Total hoje: ~R$ 16/mês no ritmo de 15/dia, e é só o WhatsApp.**

**Pra terceiros no futuro** (a conta que ele quer pra ver viabilidade):
base fixa de Supabase Pro US$ 25 + Vercel Pro US$ 20 = ~R$ 230/mês
**independente de quantos usuários**; custo **marginal por usuário** é só
o WhatsApp, ~R$ 16/mês a 15 lembretes/dia. O custo por cliente é centavos
por mensagem e a infra não cresce por usuário até volume alto.

## Tempo da tarefa passa a ser por dia (09/09)

Problema levantado pelo Leandro, nas palavras dele: "trabalho numa task
hoje, não termino, jogo ela pra amanhã e volto a trabalhar. O tempo total
cai tudo num dia só. A ideia é registrar horas por dia".

**O que estava errado** (dois problemas, não um):

1. `tasks.tracked_seconds` era um número único na tarefa — o tempo morava
   na tarefa, não no dia. Mover a tarefa de dia não duplicava o tempo:
   **mudava ele de lugar**. O dia de origem *perdia* as horas.
2. O Painel de Horas só contava tarefa **concluída** com duração. Tarefa
   trabalhada e não terminada não aparecia em dia nenhum — só entrava na
   conta no dia em que fosse concluída, e aí inteira, de uma vez.

Além disso o cronômetro **sobrescrevia** o campo Duração com o total
acumulado: previsão e tempo real dividiam a mesma coluna.

**A solução**: tarefa ganhou o mesmo modelo que hábitos e blocos fixos já
tinham — tempo por dia. Tabela `task_time_entries` (uma linha por tarefa +
dia), com RLS por usuário.

- **O cronômetro grava no dia em que começou** (`ActiveTimer.logDate`, que
  já existia e era ignorado no caminho da tarefa). Cronômetro que
  atravessa a meia-noite fica todo no dia em que começou — mesmo critério
  de hábitos e blocos, em vez de rachar em dois.
- **Mover a tarefa de dia não mexe em nada** do que já foi registrado.
- **`tasks.tracked_seconds` continua existindo, como espelho da soma.**
  Foi decisão de projeto: assim o total da tarefa, o total do projeto e o
  botão do cronômetro seguiram funcionando sem alteração, e a mudança fica
  reversível (a coluna antiga nunca é reescrita de forma destrutiva).
- **Duração deixou de ser sobrescrita** pelo cronômetro: voltou a ser só a
  previsão que o Leandro digita.
- **O relógio ao vivo mostra o tempo do dia**, não o acumulado da tarefa
  inteira — a pergunta enquanto se trabalha é "quanto já fiz nisso hoje".
- **Campo "Tempo" na edição da tarefa**: mostra "4h00 em 2 dias" e abre a
  lista dia a dia, onde dá pra corrigir minutos, apagar um dia ou lançar
  um dia que ficou sem cronômetro. Lançar num dia que já tem tempo
  **soma** (não substitui) — mesma lição das intervenções do bloco.

**A regra de contagem mora num lugar só** (`src/lib/board/task-time.ts`),
usada pelo Painel de Horas e pelo Dashboard — se cada um tivesse a sua, os
dois números do app discordariam mais cedo ou mais tarde. Ela conta:

1. o tempo lançado no dia, **com a tarefa concluída ou não**; mais
2. a duração digitada de tarefa concluída que **não tem nenhum tempo
   lançado**, pra continuar valendo o que já era contado antes. Tarefa com
   tempo lançado ignora a duração digitada, senão o mesmo trabalho contaria
   duas vezes.

Testada com o cenário exato do Leandro (9 verificações, todas passaram),
incluindo: o dia de origem mantém as horas depois da tarefa ser movida e
trabalhada de novo, e a semana inteira soma tudo uma vez só.

**Migração**: as 54 entradas de tempo que já existiam foram para o dia da
tarefa (ou o dia de criação, quando sem data) — 80,4h antes, 80,4h depois,
nenhuma tarefa sem entrada.

**Efeito colateral avisado**: relatórios de períodos passados mudam um
pouco, porque o tempo agora cai no dia em que foi trabalhado em vez do dia
em que a tarefa está marcada. É o conserto, mas semanas antigas leem
diferente.

### Sobra de 17 minutos na virada do deploy (09/09)

Depois do deploy, a varredura de consistência achou **uma** tarefa com
`tracked_seconds` (1023s) sem nenhuma entrada por dia — justamente a
"[App Faro] [Etapa_14] — Registro de tempo em dias consecutivos".

Causa: o cronômetro rodou nela pelo **código antigo**, entre a migração e o
deploy novo entrar no ar (ou com o bundle velho ainda carregado no
navegador). O caminho antigo só engordava `tracked_seconds` e não criava
entrada, então o backfill — que já tinha rodado — não pegou esse tempo.

Conserto: os 17 minutos foram lançados no dia da tarefa (08/09), a mesma
regra que o backfill usou. Como `updated_at` de `tasks` não tem gatilho, não
dava pra saber a hora exata em que o cronômetro parou; se o dia estiver
errado, agora dá pra corrigir em segundos pelo campo **Tempo** da tarefa.

Duas travas pra não repetir:

- `tracked_seconds` saiu do `taskToRow` (mapper de edição). Ele é espelho da
  soma e **só** `writeTaskTime` escreve nele — antes, salvar uma edição
  podia empurrar um total velho de memória por cima do certo.
- Fica registrada a varredura que achou isso, pra repetir depois de toda
  mudança de modelo de dados:
  `select count(*) from tasks t where t.tracked_seconds <> coalesce((select sum(e.seconds) from task_time_entries e where e.task_id = t.id), 0)`
  — tem que dar zero.

## ID da tarefa, tópicos abertos e gastos no checklist (09/09)

Três pedidos do Leandro numa leva só, feitos enquanto a configuração do
WhatsApp está parada (semana de curso imerso).

### 1. ID curto em toda tarefa

Pedido: "gostaria de colocar um ID em cada task — sempre que criar, criar
um ID junto. 5 a 6 caracteres. A ideia é poder copiar esse ID pra colocar
em lembretes, anotações, e na hora que eu quiser pesquisar essa task fica
mais fácil de encontrá-la".

- **6 caracteres**, alfabeto `23456789ABCDEFGHJKMNPQRSTUVWXYZ` — sem
  `0/O/1/I/L` de propósito: o código existe pra ser lido na tela e digitado
  de novo na busca, e esses são justamente os que se confundem.
- **Único por usuário** (índice único em `tasks(user_id, code)`), não
  global: o código só precisa achar a tarefa dentro do FARO dele.
- **Nasce com a tarefa** nos cinco caminhos de criação (adicionar na
  lista, adicionar como etapa de projeto, duplicar, ocorrência de
  repetição, reunião com cronômetro). Duplicar gera código **novo** — é
  outra tarefa. O banco ainda tem `default public.faro_task_code()` como
  rede de segurança, pro caso de algum caminho futuro esquecer.
- As 132 tarefas que já existiam foram preenchidas na migração.
- **Onde aparece**: primeira linha do formulário de edição (`# ID`), num
  campo só de leitura mas selecionável, com botão de copiar ao lado (vira
  ✓ verde + "Copiado"). Selecionável de propósito: se o navegador negar a
  área de transferência, ainda dá pra copiar pelo teclado.
- **Busca**: casa por igualdade (digitar "AB" não devolve toda tarefa com
  "AB" no meio do código) e aceita com ou sem cerquilha (`#K7QF3M`). Cada
  resultado de tarefa mostra o código. Como a busca de lembretes/notas já
  é por trecho, colar o ID numa anotação faz a busca achar **os dois** — a
  tarefa e a anotação que fala dela, que é exatamente o uso pretendido.
- O código **não entra no update** de edição de tarefa: uma vez sorteado,
  não muda.

### 2. Tópicos abertos: selo em qualquer tarefa + bloco no Dashboard

Antes só reunião mostrava o selo de pautas em aberto. Agora qualquer
tarefa com caixinha não marcada na observação mostra o selo (ícone de
lista pra tarefa comum, ícone de reunião pra reunião — o tooltip fala
"tópico" ou "pauta" conforme o caso).

- **Novo bloco no Dashboard: "Tópicos abertos"**. O número é o total de
  tópicos em aberto; clicar abre a lista das tarefas que os têm, das mais
  antigas pras mais novas (as sem data no fim), e clicar numa delas abre a
  tarefa no dia dela — mesmo caminho já usado por "Atrasadas".
- Blocos clicáveis que não são de alerta agora ficam com a borda na cor de
  destaque no hover; só "Atrasadas" continua vermelho.

### 3. Aba de gastos dentro do checklist

Pedido: "uma aba dentro dos checklists onde podemos anotar quanto gastamos
em determinada viagem — ter a opção de ativar esse campo e registrar os
gastos".

- O checklist aberto agora tem duas abas: **Itens** (o que já existia) e
  **Gastos**.
- A aba Gastos começa **desligada**: tem uma chave "Registrar os gastos
  dessa viagem". Sem ligar, nada de dinheiro aparece — quem não usa não
  vê.
- Cada gasto tem data, descrição e valor, todos editáveis no lugar (errar
  o valor é comum demais pra obrigar a refazer o lançamento). Tem também
  um "Planejado gastar" opcional, e o rodapé mostra o total e se ainda
  cabe ou se passou do planejado (em vermelho).
- **Dinheiro é guardado em centavos** (inteiro), nunca em ponto flutuante.
  O campo aceita o que a pessoa realmente digita: "120", "120,50",
  "1.234,56", "R$ 89,90" — e entende que em "1.500" o ponto é milhar.
- O total aparece também no cabeçalho do checklist, ao lado do `6/14` dos
  itens, e dá pra mandar o resumo dos gastos pro WhatsApp como já dava com
  a lista de compras.
- **Duplicar um checklist** mantém a aba ligada e o valor planejado, mas
  começa **sem gasto nenhum** — duplicar é preparar a próxima viagem.
- **Banco**: `checklists` ganhou `expenses_enabled`, `expenses` (jsonb) e
  `expenses_budget_cents`.

### Ícones

`MoneyIcon` veio do pacote (`Interface/Credit_Card_01.svg`), como manda a
regra. `HashIcon` (a cerquilha do ID) é custom — o pacote não tem
cerquilha, mesma exceção do `PillIcon`.

### Ajustes logo depois (09/09)

- **ID discreto**: mostrado e copiado em **caixa baixa**, sem negrito, em
  cinza médio. No banco continua em maiúscula (a busca compara sem
  diferenciar caixa, então tanto faz) — a caixa baixa é escolha visual: o
  ID é referência, não informação principal da tarefa.
- **Ícone em cada bloco do Dashboard**, sempre reaproveitando o ícone que
  aquela ideia já usa em outro canto do app — não inventar ícone novo pra
  um bloco: Atrasadas `WarningIcon`, Tópicos abertos `ChecklistIcon` (o
  mesmo do selo na tarefa, que era o exemplo que o Leandro deu), Sem data
  `WeekIcon`, Concluídas `CheckCircleIcon`, Tempo total `ChartIcon`, Horas
  trabalhadas `ClockIcon`, Estudo `BookIcon`. Rótulo de duas linhas: o
  ícone acompanha a primeira linha, não o meio do bloco.

## Novas Sinapses (05/09)

Ideia do Leandro, com as palavras dele: em cursos de autodesenvolvimento
existem jargões ("que fichas caem?", "pega o código"). Ele quis criar o
dele: **"Qual a nova sinapse?"** — quando uma ideia surge, quando uma
mensagem entra forte, a pergunta é: qual a mudança que aconteceu agora e
que vai te mudar daqui pra frente?

- **Nova seção no menu lateral**, com a explicação no topo: novas
  sinapses são pra anotar aprendizados e percepções que geram novas
  crenças, e **toda sinapse tem uma pergunta que a conecta**.
- **Estrutura de cada sinapse**: nome (dado na criação), o aprendizado, a
  pergunta que ele gera e, opcional, de onde veio (conversa, livro,
  filme). Aprendizado e pergunta usam o editor de texto do app, com
  negrito, marca-texto e listas.
- **A pergunta tem faixa própria** no card, em destaque — é ela que faz o
  aprendizado voltar à cabeça depois; sem esse destaque viraria rodapé.
- Card recolhido mostra a pergunta como prévia; aberto mostra tudo.
  Exclusão é soft delete, como tarefas e lembretes.
- **Botão Salvar com estado** (pedido do Leandro pra saber que registrou):
  o card guarda rascunhos do que está na tela e compara com o que está
  gravado. Enquanto houver diferença, aparece "Alteração ainda não
  salva" + botão **Salvar** em destaque e uma bolinha no cabeçalho (que
  se vê mesmo com o card recolhido); depois de salvar vira "Tudo salvo"
  + **✓ Salvo** desabilitado, igual ao botão de salvar de Projetos. O
  auto-save continua por baixo como rede de segurança — o botão informa
  o estado real, não substitui a gravação automática.
- **Banco**: tabela `synapses` (title, learning, questions, source,
  created_at, deleted_at) com RLS por usuário.
- **Intenção declarada, ainda não implementada**: isso também vira
  alimento pra IA do FARO — ela conhecer o Leandro, saber fazer as
  perguntas certas e relembrar aprendizados na hora certa. Fica anotado
  aqui como próximo passo natural dessa aba.
- **Primeira sinapse já cadastrada** ("Qual o personagem?"), com o
  aprendizado do Alberto/Febracis + o filme "De férias com você" e as 5
  perguntas que ele escreveu.

## Atrasadas: contagem no botão Dashboard e atalho pra tarefa (05/09)

Pedido: "assim como nos lembretes aparece o número vermelho em cima do
sininho, queria no botão Dashboard o número de tasks atrasadas; e ao
clicar no campo de atrasadas dentro do dash, abrir a lista — clicando
numa delas, ir pro dia com a task aberta".

- **Contagem no botão Dashboard**, com a mesma regra do card "Atrasadas"
  (`!done && date && date < hoje`), pro número bater com o do Dashboard.
  O selo é o mesmo do sininho: pequeno, no canto superior direito do
  botão, logo acima do "d" final de Dashboard — sem cobrir a perninha da
  letra. Pra isso o `.view-toggle` perdeu o `overflow:hidden` (que
  cortava o selo) e o arredondamento do grupo passou a vir das pontas
  dos próprios botões.
- **Card "Atrasadas" virou botão** e abre a mesma lista que a legenda de
  status já abria (`TaskListModal`). Fica desabilitado quando o número é
  zero.
- **Linhas da lista viraram atalho**: clicar leva pro dia da tarefa e
  abre ela em edição. Reusa o que a busca já fazia (`goToTask` +
  `requestFocus`), exposto pro Dashboard por um handler novo no contexto
  (`openTaskInDay`), no mesmo padrão do `openProject` — quem sabe
  navegar é o BoardApp, as telas de dentro só pedem.

## Cronômetro somando, seções de Lembretes e arrasto na home (05/09)

- **Cronômetro em bloco com etiquetas somava errado (bug)**: num bloco
  que usa lista de intervenções (Piscina, por exemplo), o dia é guardado
  como uma lista de entradas + um total. O cronômetro só engordava o
  total e não criava entrada nenhuma; e `addBlockLogEntry` recalculava o
  total como `soma das entradas`. Resultado: o tempo cronometrado sumia
  na primeira vez que uma entrada era adicionada ou removida — e pro
  Leandro parecia que o segundo play "substituía" o primeiro registro do
  dia. Três correções: parar o cronômetro num bloco desses **cria uma
  intervenção própria** (etiqueta "Cronômetro", com os minutos
  medidos); adicionar entrada passou a **somar** ao total existente em
  vez de recalcular; remover entrada **subtrai** só os minutos dela.
  Agora dois usos no mesmo dia aparecem como duas intervenções.
- **Agendados e Concluídos viraram seções recolhíveis** em Lembretes
  (novo `CollapsibleReminderSection`), com contagem no cabeçalho e a
  preferência salva no navegador. Concluídos começa **fechado**.
  **Vencidos continua sempre aberto**, de propósito — é o que precisa de
  ação.
- **Arrasto na lista de tarefas**: já existia, mas era invisível. O que
  faltava era sinal. Agora o punho tem tooltip "Arraste pra reordenar" e
  a linha de destino aparece marcada em azul (`.drop-target`) enquanto
  se arrasta.
- **Arrasto com "⚡ Rápidas primeiro" ligado** (ajuste pedido logo em
  seguida): antes o modo desligava o arrasto da lista inteira. Agora a
  regra é por linha — **tarefa com raio não arrasta** (a posição dela vem
  da quantidade de raios), **tarefa sem raio arrasta normalmente**. Com o
  botão desligado, tudo arrasta como sempre.
  Detalhe importante da implementação: nesse modo a reordenação mexe só
  na sequência das tarefas sem raio, mantendo as ⚡ nos lugares que já
  ocupavam na ordem real. Se o `sort_order` fosse reescrito a partir da
  ordem de exibição, o simples ato de arrastar uma tarefa jogaria as ⚡
  pro topo em definitivo, bagunçando a ordem manual ao desligar o botão.

## Conferência de "está tudo salvo?" (04/09)

O Leandro perguntou como ter certeza de que o dia inteiro de uso ficou
gravado. Dá pra responder com dado, não com opinião — fica registrado
aqui como fazer de novo:

1. **Contar o que entrou no banco hoje** (tasks, lembretes, logs do dia,
   blocos fixos...), com `created_at`/`updated_at` convertidos pra
   `America/Sao_Paulo`.
2. **Procurar gravação que falhou**, nos logs: `edge_logs` com
   `response.status_code >= 400` e método POST/PATCH/DELETE/PUT.

No dia 04/09: 15 tarefas criadas, 15 editadas, 2 pra Lixeira, 10
lembretes, 1 registro de dia e 4 blocos fixos. Só duas gravações
falharam em 24h, nenhuma delas dado do Leandro: o PATCH 504 às 18:00 era
o próprio cron marcando o lembrete de teste (a falha que motivou a
correção acima), e um DELETE 401 em `active_timer` às 14:07 — sessão
expirada ao parar um cronômetro; a tabela está vazia, então não sobrou
nada travado.

**Lacuna que isso expôs**: cinco escritas usavam `.then(() => {})`,
ignorando o erro — reordenação de tarefas, reordenação de status e três
paradas de cronômetro. Elas não apareciam na caixa vermelha de erro.
Justamente o DELETE 401 acima era uma delas: falhou em silêncio. Todas
passaram a chamar `reportSaveError`.

## Teste real do disparo: risco de mensagem repetida (04/09)

Teste feito com um lembrete de verdade no banco, dentro da janela de
aviso, acompanhando `net._http_response` a cada minuto.

- **Resultado**: `200 {"checked":2,"due":1,"notified":0,"errors":
  ["(#132001) Template name does not exist (código 132001)"]}`. Ou seja:
  o token novo funciona (não é mais 190), o cron acha o lembrete certo,
  a rota tenta enviar — falta só o Meta aprovar o `lembrete_faro`.
- **O que o teste revelou de grave**: o MESMO lembrete disparou às 18:00
  e de novo às 18:01. A rota marcava `whatsapp_notified_at` **depois**
  do envio e ignorava o erro dessa gravação. Com o template aprovado,
  isso viraria uma mensagem por minuto no número pessoal do Leandro —
  exatamente o tipo de coisa que faz o WhatsApp bloquear um número.
- **Correção**: a marcação virou uma "reserva" feita ANTES do envio —
  `update ... where id = ? and whatsapp_notified_at is null` com
  `.select()`, e o envio só acontece se esta execução foi quem
  conseguiu marcar. Duas execuções simultâneas não conseguem mandar a
  mesma mensagem, e uma falha ao gravar agora aparece em `errors` em vez
  de virar repetição. A troca é consciente: no pior caso um lembrete
  deixa de ser avisado — nunca o contrário.

## Token permanente do WhatsApp e correção de fuso no disparo (04/09)

- **"Authentication Error" (código 190)**: o token que estava na Vercel
  era o **temporário de 24h** do painel do app — venceu. Trocado por um
  token de **usuário do sistema** (`faro-api`) com validade **Nunca**,
  permissões `whatsapp_business_messaging` e
  `whatsapp_business_management`.
- **Como gerar (o caminho não é óbvio na interface do Meta)**: o
  usuário do sistema precisa de **cargo no app** E da **conta do
  WhatsApp** como ativo atribuído. Sem o cargo no app, a etapa
  "Atribuir permissões" mostra "Sem permissões disponíveis" e não deixa
  concluir. No caso do Leandro a atribuição pela interface não
  funcionou; resolveu com uma chamada no Graph API Explorer:
  `POST /{app_id}/assigned_users` com `user={system_user_id}` e
  `tasks=MANAGE`.
- **A mensagem de erro agora mostra o código do Meta** junto do texto
  (190 = token, 132001 = template), porque "Authentication Error"
  sozinho não dizia o que fazer.
- **Bug de fuso horário no disparo automático** (achado antes de testar):
  `reminderTargetMs` faz `new Date("2026-09-05T10:00:00")`, sem fuso —
  no navegador isso acerta, porque o fuso local é o do usuário, mas a
  Vercel roda em **UTC**: um lembrete das 10:00 seria lido como 10:00
  UTC = 07:00 de Brasília, e o aviso sairia 3 horas adiantado. A tabela
  `settings` já tinha a coluna `timezone` (`America/Sao_Paulo`) e o cron
  não usava. Criadas `zonedDateTimeToMs` e `isReminderAlertingInZone`, e
  a rota passou a buscar as configurações **antes** de filtrar, pra ler
  data/hora no fuso de cada usuário. Conferido com 4 casos (10:00 SP =
  13:00Z; não alerta 09:49, alerta 09:51, não alerta 10:01).

## Agendamento dos lembretes sai do GitHub e vai pro Supabase (04/09)

- **Por que mudou**: o workflow do GitHub Actions estava agendado a cada
  10 minutos, mas o GitHub rodou de verdade às 21:02, 23:13, 00:58,
  05:30 e 09:53 — intervalos de 2 a 4 horas. O cron gratuito do GitHub é
  engolido quando a fila está cheia; pra lembrete com horário isso é
  inútil. E todas as execuções falhavam, porque as configurações
  `FARO_APP_URL` e `CRON_SECRET` nunca foram criadas lá
  (`curl: (3) URL rejected: No host part in the URL`).
- **Novo desenho**: `pg_cron` + `pg_net` no próprio Supabase (as duas
  extensões já estavam disponíveis no projeto, só não instaladas). O
  banco chama `POST /api/whatsapp/dispatch-reminders` de minuto em
  minuto, com o `CRON_SECRET` no header. Some a dependência do GitHub e
  o workflow foi removido.
- **Configuração que ficou com o Leandro** (não dá pra fazer por API):
  `SUPABASE_SERVICE_ROLE_KEY` e `CRON_SECRET` como variáveis de ambiente
  na Vercel, e o template `lembrete_faro` no WhatsApp Manager.
- **Template**: o Meta recusou `🔔 Lembrete: {{1}}` — variável não pode
  ficar no fim do texto, e o corpo era curto demais pra quantidade de
  variáveis. Aprovado como: `🔔 Lembrete do seu app FARO: {{1}}. Esse é
  o aviso que você programou para esse compromisso.`
- **Dois bugs reais que só apareceram testando de ponta a ponta** (o
  teste foi feito disparando `net.http_post` pelo próprio Supabase e
  lendo a resposta em `net._http_response`, já que o ambiente do Claude
  Code não alcança o domínio do app):
  1. **405 Method Not Allowed** — o `matcher` do `middleware.ts` pegava
     também as rotas `/api/`. Sem sessão de usuário (que é o caso de
     qualquer chamada server-to-server) o middleware respondia com
     redirect pro `/login`, e o POST do cron acabava batendo na página
     de login. Isso teria quebrado o cron do GitHub do mesmo jeito.
     Corrigido tirando `api/` do matcher — nenhuma rota ficou
     desprotegida: as do app validam a sessão e devolvem 401 sozinhas, a
     do cron exige o `CRON_SECRET`.
  2. **500 "permission denied for table reminders"** — as tabelas só
     tinham GRANT pra `authenticated`; a `service_role` (que é quem o
     cron usa, sem usuário logado) não tinha nem SELECT. Corrigido com
     grant mínimo: `select, update` em `reminders` e `select` em
     `settings`.
  Depois disso a rota respondeu **200 `{"checked":1,"notified":0}`** —
  ou seja, achou 1 lembrete com aviso configurado e não mandou nada
  porque ainda não estava dentro da janela de aviso. Fluxo completo
  funcionando.
- **Como ficou montado no Supabase**: extensões `pg_cron` e `pg_net`;
  segredo `faro_cron_secret` no **Vault** (não fica em texto puro no
  comando do cron); função `faro_jobs.dispatch_whatsapp_reminders()` num
  schema privado, que não é exposto pelo PostgREST e teve o EXECUTE
  revogado do public; job `faro-whatsapp-lembretes` rodando `* * * * *`.
- **Chave do Supabase**: o painel novo mostra "Publishable key" e
  "Secret keys" no lugar de anon/service_role. A que serve é a **Secret
  key** (`sb_secret_...`), que ignora RLS; a publishable respeita RLS e
  o cron não leria lembrete nenhum. O nome da variável no código
  continua `SUPABASE_SERVICE_ROLE_KEY`.

## Observação vira campo de digitação direta (03/09)

Ajuste final pedido pelo Leandro sobre a Observação: "eu tiraria essa
marcação do bloco de texto — esse retângulo que aparece quando coloca o
mouse em cima. E deixaria dar para digitar nesse campo normalmente sem
abrir um pop-up. Quando clica pra digitar eu posso começar a escrever
por ali mesmo e aparece a barra de edição de texto. E colocaria aquele
ícone de expandir no cantinho — aí sim, quando clica, abre a caixa de
texto pop-up."

- **Novo componente `NoteField.tsx`**, que substituiu a variante "block"
  do `CommentButton` (removida): o `RichTextEditor` fica montado direto
  no formulário, então dá pra escrever no campo sem abrir nada.
- **Sem moldura no repouso**: fora de foco o campo não tem borda, nem
  fundo, nem o retângulo de hover, nem o tooltip "Clique pra editar" —
  parece só o texto na página. A borda e a barra de formatação aparecem
  no `:focus-within` (a barra também ganhou `hidden` de verdade, porque
  `display:flex` no `.rte-toolbar` ganhava do `[hidden]` do navegador).
- **A barra não rouba o foco**: `onMouseDown` com `preventDefault` no
  `.rte-toolbar` — sem isso, clicar em Negrito tirava o foco do editor e
  a própria barra sumia antes do clique chegar.
- **Ícone de expandir no canto superior direito** abre a caixa grande
  (`CommentModal`), o mesmo pop-up de antes, pra quem quer mais espaço.
- **Gravação**: o texto sobe pro formulário a cada tecla (então o botão
  Salvar da tarefa nunca pega valor velho) e vai pro banco 1,2s depois
  da última tecla, ao sair do campo, ao abrir o pop-up e ao desmontar o
  formulário — sem escrever no Supabase a cada letra digitada.
- **Recolhido só em repouso**: fora de foco, o campo trava em 150px com
  degradê e o botão "Exibir mais"/"Exibir menos"; ao clicar pra escrever
  ele abre inteiro, pra não digitar por baixo do degradê.

## Edição da tarefa no estilo lista de propriedades (03/09)

O Leandro mandou um print de uma ferramenta de gestão (estilo ClickUp) e
perguntou: "conseguimos organizar mais dessa forma? o campo observação
fica mais aberto e quando tem muito texto tem um botão exibir mais; e em
cima tudo fica listado só com os ícones, bem limpo".

- **Lista de propriedades no lugar do grid de caixas** (`.prop-list`):
  cada campo virou uma linha `ícone + nome + valor`, em duas colunas
  quando a tela permite (vira uma coluna no celular). O controle fica
  **invisível até o mouse passar por cima** — sem borda nem fundo, só o
  valor escrito. No hover ganha borda e fundo, no clique edita. É o que
  deixa a área de cima limpa como no print.
- **Ícones por campo**: Quando (calendário), Prioridade (bandeira),
  Categorias (tag), Duração (relógio), Cliente (pessoa), Repete (setas),
  Projeto (pasta), Lembrete (sino), Anexos (clipe), Observação (balão).
- **Campos vazios mostram "Vazio"** em cinza claro, como no print, em
  vez de um botão vazio sem pista nenhuma.
- **Título da tarefa** virou uma linha grande (15px, semibold) e sem
  moldura no topo do formulário.
- **Observação aberta** (`variant="block"` no `CommentButton`): o texto
  formatado aparece à mostra (negrito, marca-texto, listas, checklists —
  reusa `.rte-content`, o mesmo CSS do editor), recolhido em 150px de
  altura com um degradê no pé e um botão **Exibir mais / Exibir menos**
  quando não cabe. Clicar no texto abre o editor grande, como antes.
- **Datas com início e fim quebram em duas linhas** em vez de cortar o
  texto no meio ("04/09 às 09:00 · até 12:00").
- **Fundo branco** (`--surface`) na linha de edição, no lugar do cinza
  (`--surface-2`) — pedido dele depois de ver a primeira versão. Com o
  fundo branco, o hover/foco dos campos passou a usar o cinza claro
  (senão o realce sumia), e o degradê do "Exibir mais" terminou em
  branco pra não deixar faixa cinza no pé do texto.
- Conferido com screenshot renderizado do CSS real em 1180px e 720px
  antes de subir.

## Formulário de edição padronizado + limpar datas + cancelar projeto (03/09)

Print do Leandro: "as opções de edição da task estão muito feias,
desorganizadas e fora de padrão". Mais dois pedidos junto.

- **Padrão de caixa em todos os campos** (`.edit-grid` no
  `globals.css`): cada campo do formulário tinha um visual próprio —
  `select` era caixa com borda, "Quando"/"Lembrete" eram botões sem
  borda e cinza claro, Categorias era só o chip solto, Anexos era um
  clipe de papel minúsculo. Agora todo controle dentro do grid usa a
  MESMA caixa: `min-height:30px`, mesma borda, mesmo raio (7px), mesma
  fonte (12.5px) e largura total da coluna, com hover igual (borda
  accent). Colunas passaram de 130px para 150px e o alinhamento virou
  `start`, então as caixas ficam na mesma linha de base.
- **Título ganhou label** ("Tarefa") e placeholder, em vez de um input
  solto no topo sem identificação.
- **Observação foi pro fim do formulário e ocupa a linha inteira**
  (`.edit-field-full`) — era o pedido "as observações podem ficar mais
  para baixo pq tem espaço". Antes ela ficava no meio do grid ocupando
  2 colunas e quebrava a leitura dos campos.
- **Botões que estavam vazios agora dizem o que são**: "Quando" mostra
  "Sem data" quando não tem data, "Lembrete" mostra "Definir data",
  Anexos mostra "Nenhum anexo" / "N arquivos" (nova variante
  `variant="field"` do `AttachmentsButton`).
- **Limpar datas e horários** (pedido: "não dá para limpar"):
  - o seletor de horas (`TimePicker`) ganhou um rodapé **Limpar** —
    antes, escolhido um horário, não havia como voltar pra "sem
    horário". Vale também pra Duração (`MinutesPicker`), que agora
    limpa pra `null`.
  - o popover "Quando" ganhou borracha separada pro Início e pro Fim,
    mais um **Limpar** no rodapé que zera tudo.
  - o popover de Lembrete ganhou **Limpar** no rodapé que zera data,
    hora, dias da semana, repetição e aviso de uma vez (a borracha que
    existia limpava só data e hora).
- **Cancelar projeto agora leva as tarefas junto** (bug relatado): o
  projeto ficava cancelado mas as etapas dele continuavam soltas na
  lista "sem data". Novo `board.cancelProject(id)` em `use-board.ts`
  marca o projeto como cancelado E manda as tarefas **em aberto** dele
  pra Lixeira (soft delete, dá pra restaurar). As já concluídas ficam,
  pra não sumir do histórico de horas. A confirmação diz quantas
  tarefas vão ser removidas antes de executar.

## Correção da largura + menu único de data/hora (03/09)

- **Por que o botão de expandir não funcionava**: o container do app
  inteiro (`.wrap`) está travado em `max-width:1180px`. O botão que eu
  tinha feito expandia só o bloco interno (900px -> 1300px), mas ele
  nunca conseguia passar de 1180px por causa do pai — na prática quase
  nada mudava na tela. O Leandro mandou 3 prints com setas nas duas
  bordas de cada bloco deixando claro que queria os blocos ocupando a
  tela, não um pouco mais largos.
- **Refeito como um modo global**: um botão ↔ na topbar liga o
  `.wrap.wide` (até `min(1900px, 100vw - 32px)`) e solta todo bloco
  interno junto (`.narrow-list` vira 100%). Cobre Projetos, Lembretes,
  Livros e também a lista de tarefas do dia — que nem tinha botão antes,
  era o terceiro print dele. Os 3 botões por tela foram removidos.
- **Data/hora de início e fim num menu só**: os 4 campos soltos (Data,
  Hora, Até data, Até hora) viraram um campo "Quando" que abre um
  popover com Início (data + hora) e Fim (data + hora) juntos, como ele
  pediu pra simplificar.

## Leva de 5 ajustes (03/09, depois do incidente de perda de dados)

- **Autosave fechando a caixa de Observação a cada 30s (bug)**: no
  editor expandido (`CommentButton.tsx` → `CommentModal`), o autosave
  de 30s chamava a mesma função do botão Salvar, que também fechava a
  caixa — cortava o Leandro no meio de escrever, repetindo a cada 30s.
  Corrigido: autosave só persiste, nunca fecha; fechar continua sendo
  só Salvar/Cancelar/Escape.
- **Confirmação visual ao anexar arquivo**: depois de subir um anexo,
  o botão "Adicionar anexo" vira "✓ Salvo" por 2.5s antes de voltar ao
  normal — antes não dava nenhum feedback de que salvou, gerava
  insegurança ("gastura", nas palavras dele).
- **Largura ajustável em Lembretes e Livros**: extraído `useWideLayout`
  (compartilhado, antes só existia em Projetos) e aplicado nas duas
  telas — mesmo botão de expandir/reduzir (900px ↔ 1300px), resolve
  descrição cortada em Lembretes.
- **Início/fim de data e hora nas tarefas**: colunas `end_date`/
  `end_time` novas, campos "Até (data)"/"Até (hora)" na edição da
  tarefa, indicador "→ DD/MM HH:MM" na linha quando preenchido. Por
  enquanto só guarda o dado — a tarefa continua no bucket do seu
  `date` original, não aparece em todos os dias do intervalo ainda
  (isso fica pra quando a sync com Google Agenda for implementada de
  verdade).
- **Aviso de reuniões com pauta em aberto em Lembretes, sem misturar**:
  banner amarelo clicável no topo da aba Lembretes ("N reunião(ões) com
  pauta em aberto"), só aparece quando existe pelo menos uma — clicar
  leva pra aba Reuniões (que já tinha essa lógica pronta,
  `countOpenChecklistItems`). A lista de lembretes em si não muda nada.

## Categoria: nasce "Sem categoria" (alerta vermelho) + seleção de até 2 num clique só (02/09)

Evolução em 3 rounds do mesmo problema (tag "Trabalho" fixa e esquecida
em tarefas lançadas rápido, distorcendo relatório por categoria):

1. Primeiro round: categoria virou clicável na linha (menu tipo
   `StatusPicker`), mas continuava nascendo "Trabalho" por padrão.
2. O Leandro apontou o problema de fundo: cair sempre em "Trabalho" faz
   o relatório mentir (conta como trabalho o que não é). Solução: toda
   tarefa nova (`addTask`, `addTaskToProject`, `startMeeting`) passa a
   nascer **sem categoria** — nova categoria especial `sem_categoria`
   (sempre vermelha, ícone de alerta, "Sem categoria" ao invés de ficar
   escondida como "Trabalho"). Reaparece em qualquer lugar que mostre
   categoria — inclusive nos relatórios do Dashboard/Painel de horas,
   como fatia própria "Sem categoria" — então agora dá pra ver de
   verdade quanto ficou sem classificar, em vez de mascarado como
   trabalho. Excluída das listas de customização de cor (Configurações)
   e de categoria padrão de projeto, onde não faz sentido escolhê-la.
3. Pedido de refinar ainda mais: unificar Categoria + 2ª categoria num
   seletor só, permitindo marcar até 2 num clique, com selo numerado
   (①/②) indicando a ordem escolhida. Campo "Categoria" + "2ª categoria"
   (dois selects separados) virou um só, "Categorias", tanto na edição
   completa quanto no clique direto na linha — mesmo componente
   (`CategoryPicker`) nos dois lugares. Clicar numa categoria já
   marcada tira ela (promovendo a 2ª pra 1ª se for o caso); clicar
   numa terceira com as duas já preenchidas substitui a 2ª.

## Bolinha vermelha no ícone de observação (02/09)

Print mostrando que o balãozinho de observação na linha da tarefa passava
despercebido. Adicionado um pontinho vermelho no canto do ícone
(`.task-note-badge::after`) sempre que a tarefa tem observação — sinaliza
"tem algo pra ler aqui" sem precisar de número, só a presença do ponto.

## Aba Reuniões: cliente + pautas em aberto (02/09)

Pedido pra ajudar a pensar: o Leandro cria checklist de pauta nas
anotações da reunião, mas quando marca a reunião como concluída perde de
vista o que ficou pendente pra resolver depois. Conversamos o desenho via
pergunta direta e decidimos:

- **Campo Cliente na tarefa** (`client`, migração `add_client_to_tasks`):
  aparece na edição da tarefa e no popover do botão "Reunião" (que já
  existia — inicia uma reunião rápida com timer) sempre que a tarefa é
  reunião (`category` ou `category2` = "reuniao"), com autocompletar dos
  clientes já usados antes.
- **Pautas em aberto calculadas automaticamente**: em vez de um campo
  manual (que ficaria desatualizado), conto quantos itens do checklist
  dentro da Observação da reunião ainda estão desmarcados
  (`countOpenChecklistItems`, novo em `lib/rich-text.ts`, conta
  `data-checked="false"` no HTML). Zero manutenção manual — a fonte da
  verdade é o próprio checklist.
- **Selo "N pautas" na tarefa**: toda tarefa de reunião com pauta em
  aberto ganha um selo amarelo (ícone de grupo + número) na lista de
  badges, visível em **qualquer lugar** que a tarefa apareça — Hoje,
  Semana, ou já concluída — não só na aba nova. Resolve o "como saber que
  ainda tem pauta ali" mesmo depois de concluir a reunião.
- **Aba "Reuniões" nova** (menu lateral, depois de Projetos): lista todas
  as reuniões agrupadas por cliente, com contador de reuniões e de pautas
  em aberto por grupo, destaque visual (selo amarelo no cabeçalho) nos
  clientes com pendência, busca por nome de cliente e filtro "só com
  pauta em aberto". Cada linha é a mesma `TaskRow` de sempre — abre e
  edita normalmente, herda tudo que a tarefa já tinha (anexos, comentário,
  timer etc.).
- Isso aproveita a função `startMeeting`/`concludeMeeting` que já existia
  (botão "Reunião" de início rápido com timer) — não foi preciso criar
  uma entidade nova, só estender a tarefa existente.

## Checklist do editor de texto vira bolinha, igual ao resto do app (02/09)

Print mostrando as caixinhas quadradas nativas do navegador (checklist
dentro de anotações, tipo pauta de reunião) desalinhadas com o texto.
Trocado por bolinha redonda no mesmo estilo do `status-dot` das tarefas
(borda cinza vazia quando pendente, preenchida verde com check branco
quando concluído, texto riscado/apagado) — puro CSS em cima do checkbox
nativo do Tiptap (`ul[data-type="taskList"]`), sem trocar de biblioteca.

## Modal de confirmação (Excluir) atrás de outros modais (02/09)

Bug reportado logo depois do item acima: a caixa "Tem certeza que deseja
excluir..." abria atrás do modal de Anexos, sem dar pra ver nem clicar.
Causa: `ConfirmModal` era o único modal do app que não usava
`createPortal` — renderizava dentro da árvore normal do componente (em
`BoardApp.tsx`), então mesmo com `z-index` igual ao resto, a ordem no DOM
o deixava atrás de qualquer modal já aberto por cima dele (como o de
Anexos, que é portalizado pro `document.body`). Corrigido portalizando o
`ConfirmModal` também, no mesmo padrão do resto do app — assim ele sempre
monta como o último filho de `body` no momento em que abre, ficando na
frente de qualquer outro modal.

## Confirmação antes de excluir um anexo (02/09)

Ajuste rápido na leva anterior: excluir um anexo agora passa pelo mesmo
modal de confirmação (`askConfirm`) usado no resto do app, mencionando o
nome do arquivo — antes apagava direto no clique.

## Anexos (PDF/Word/imagem) em Tarefas, Lembretes, Livros e Projetos (02/09)

Pedido original: **"conseguimos subir arquivos anexos nas task dos livros?
quero anexo o resumo em pdf de forma que a ia consiga acessar e ler"**.
Antes de implementar, confirmei com o Leandro (via pergunta direta) três
pontos:
- **Escopo**: não só Livros — anexos em qualquer área (Tarefas, Lembretes,
  Livros, Projetos), via um mecanismo genérico reutilizável.
- **"A IA conseguir ler"**: hoje o app não tem nenhum chat/IA de verdade
  ainda (só o mascote FARO com saudações, fase 1). Combinado que por
  enquanto o app extrai e guarda o texto do arquivo automaticamente ao
  subir, deixando pronto pra quando existir uma IA de verdade (fase 2 do
  FARO) puxar esse texto como contexto — sem chat ainda, só a base
  pronta.
- **Formatos**: PDF, Word (.docx) e imagem (PNG/JPG). Só PDF e .docx têm
  o texto extraído automaticamente (bibliotecas `pdf-parse` e `mammoth`,
  rodando no servidor); imagem fica só guardada — teria que ser OCR, que
  não entrou nessa leva.

**Como funciona**: botão de clipe (ícone `PaperclipIcon`, novo, vindo do
pack de ícones) com contador, abrindo um modal de lista + upload + exclusão
+ download. Aparece em:
- **Livros**: na linha do livro, ao lado do botão de resumo.
- **Tarefas**: dentro do formulário de edição (campo "Anexos").
- **Lembretes**: no cabeçalho do modal de detalhes.
- **Projetos**: no cabeçalho do bloco principal, ao lado do tempo total.

**Técnico**:
- Tabela `attachments` nova (migração `create_attachments`): `entity_type`
  (task/reminder/book/project) + `entity_id` genéricos, `file_name`,
  `file_path`, `mime_type`, `size_bytes`, `extracted_text`. RLS por
  `user_id`, igual o resto do banco.
- Bucket privado `attachments` no Supabase Storage, path
  `${userId}/${entityType}/${entityId}/${uuid}-${nome}`; policies de
  storage restringem cada usuário à própria pasta (`storage.foldername`).
- Upload vai direto do navegador pro Storage (mesmo client já usado no
  resto do app, RLS de verdade) — sem passar pela função serverless da
  Vercel, evitando o limite de payload dela.
- Nova rota `/api/attachments/extract` (só recebe o `id` do anexo já
  salvo, não o arquivo em si): baixa o arquivo do Storage no servidor e
  roda `pdf-parse` (PDF) ou `mammoth.extractRawText` (.docx), gravando o
  texto extraído de volta na linha. Limite de 20MB pra tentar extrair.
- Novas funções em `board`: `listAttachments`, `uploadAttachment`,
  `deleteAttachment`, `getAttachmentUrl` (signed URL de 60s pro
  download/preview) — anexos não entram no estado global do app
  (`BoardState`), são buscados sob demanda por entidade, pra não pesar o
  carregamento inicial.

## Dashboard reorganizado (mais compacto, sem blocos soltos) (02/09)

Feedback direto sobre a leva anterior: "blocos quebrados, dados parecidos
longe", pedindo mais organização visual e mais compactação.

- **Layout em colunas (masonry)**: `.dash-charts` deixou de ser um grid
  comum (`auto-fit`, que alinha tudo em linhas e cria buracos quando um
  card é mais alto que o vizinho) e virou `column-count` com
  `break-inside:avoid` — os cards se empilham em colunas de altura
  variável, sem espaço em branco quebrando o layout. 3 colunas no
  desktop, 2 em telas médias, 1 no mobile.
- **Hábitos e Blocos fixos consolidados**: os 4 cards separados (tempo de
  Hábitos, dias ativos de Hábitos, tempo de Blocos fixos, dias ativos de
  Blocos fixos — adicionados na leva anterior) viraram só 2 cards
  ("Hábitos — tempo e dias ativos" / "Dia a Dia — tempo e dias ativos"),
  cada item com duas barrinhas empilhadas (tempo em cima, dias embaixo) e
  os dois valores lado a lado no cabeçalho da linha — resolve o "dados
  parecidos longe" sem perder nenhuma informação.
- **Ordem lógica**: cards de tarefas primeiro (Tarefas, Concluídas x
  pendentes, Prioridade), depois Humor, depois os de tempo/atividade
  (Tempo por categoria, Hábitos, Dia a Dia) — antes a ordem misturava os
  dois assuntos.
- **Compactação geral**: cards de estatística do topo (Atrasadas, Sem
  data etc.) e os `dash-box` ganharam padding/gap menores, cabendo mais
  informação por tela sem cortar nada.

## Dashboard: visão por Dia + blocos de dias ativos (02/09)

Pendência que tinha ficado só documentada na leva anterior — o Leandro
pediu direto ("ajuste o dash agora"):

- **Visão "Dia"**: terceiro botão no toggle do Dashboard, ao lado de
  Semana/Mês (ordem: Dia/Semana/Mês). Navega dia a dia com ‹ ›, igual às
  outras visões; range do dia (`fromISO === toISO`) já funciona com todo
  o resto do cálculo existente (concluídas, tempo, hábitos etc.) sem
  precisar de lógica nova ali.
- **Blocos de dias ativos**: dois novos cards — "Dias ativos — Hábitos" e
  "Dias ativos — Blocos fixos" — mostrando, pra cada item (Leitura,
  Gratidão, Crossfit, Corrida, Lazer, etc.), quantos dias ele foi marcado
  dentro do período (`X/Y dias`, Y = dias do período), ao lado dos cards
  de tempo (`fmtHM`) que já existiam. Como todo hábito/bloco fixo entra
  automaticamente nessas listas, cobre "tudo que tem de atividade fixa"
  sem precisar hardcoded — inclusive Gratidão/Leitura, que já eram
  hábitos cadastrados.

## Pastinha do projeto em toda etapa, mesmo com data (02/09)

Print mostrando que etapas antigas dentro de um projeto (as que já tinham
ganhado uma data, geralmente as concluídas) ficavam sem o ícone verde de
pastinha antes da bolinha de status — só aparecia em etapas sem data.
Causa: a condição no `TaskRow` era `t.projectId && !t.date`; havia também
um badge de link (ícone diferente) reservado só pro caso com data, na
célula de descrição. Agora a pastinha aparece em **toda** tarefa de
projeto, com ou sem data (removido o badge de link duplicado, que ficou
redundante).

## Tags padrão e nomenclatura automática das etapas de Projeto (02/09)

Item da leva grande de 01/09 que tinha ficado só decidido/documentado, sem
entrar no código — o Leandro cobrou (**"nao implementamos a questao da
nomeclatura nos projetos"**) e entrou agora:

- **Tags padrão do projeto**: cada projeto ganha uma linha "Tags padrão das
  novas etapas" (dois selects, Categoria e 2ª categoria) na seção Etapas.
  Toda etapa nova criada dali pra frente já nasce com essas categorias
  aplicadas automaticamente (antes toda etapa nascia fixa como
  "trabalho"/sem 2ª categoria).
- **Nomenclatura automática**: campo `namingTemplate` no projeto, com
  placeholders `{projeto}` e `{etapa}` (número da etapa, com zero à
  esquerda: 01, 02...). Padrão: `[{projeto}] [Etapa_{etapa}] - `. Toda
  etapa nova já nasce com esse prefixo pré-preenchido no campo de título,
  o Leandro só completa a descrição depois.
- **Botão "Atualizar nomenclatura"**: no bloco principal do projeto, ao
  lado de Excluir. Abre um modal simples com o template atual pra editar;
  ao salvar, reaplica o novo prefixo em **todas** as etapas já existentes
  (se o título atual começa com o prefixo antigo calculado pra aquela
  posição, troca só essa parte; senão, prepend do novo prefixo na frente —
  pra não perder texto digitado manualmente). A parte da descrição escrita
  depois do prefixo é sempre preservada.
- Técnico: migração `add_naming_and_default_tags_to_projects` (`projects`
  ganhou `default_category`, `default_category2`, `naming_template`);
  `board.updateTaskTitle(id, title)` novo (mesmo padrão de
  `updateTaskNote`); `board.updateProject` aceita os 3 campos novos.

## Correções da leva anterior: ícone de projeto, rolagem, humor e busca (01/09)

Feedback em cima da leva anterior (print da tabela de Etapas mostrando
informação cortada) + confirmação de que as carinhas de humor não tinham
entrado ainda (só a decisão do formato, não o código):

- **Ícone de projeto**: virou só o ícone da pastinha (sem texto "Projeto"),
  preenchido e verde, posicionado antes da bolinha de status — no mesmo
  espaço do grip/número de posição, não mais dentro da célula de
  descrição. `FolderIcon` ganhou uma variante `filled`.
- **Projetos ainda cortava informação**: a barra de rolagem horizontal da
  tabela de Etapas era invisível (`scrollbar-width:none`, padrão do resto
  do app) — dava pra rolar até o Excluir, mas nada indicava isso. Agora,
  só nessa tabela (`.project-wide`), a barra fica visível.
- **Carinhas de humor implementadas**: `MOOD_EMOTIONS` novo em
  `lib/mood.ts` (estressado/ansioso/nervoso/desmotivado/confiante/em paz,
  cada um com emoji), campo `moodEmotion` no `DailyLog` (migração
  `add_mood_emotion_to_daily_logs`), chips clicáveis dentro do mesmo bloco
  de Humor no Painel do dia — exatamente como decidido: junto do check-in
  existente, intensidade 1-5 continua igual.
- **Busca com deep-link**: clicar num resultado agora abre o item de
  verdade — tarefa abre em modo de edição (com foco/scroll até ela);
  lembrete abre o modal de detalhes completo; livro rola até a linha dele
  com um destaque rápido. Mecanismo novo (`focusRequest` no
  `board-context`) — quem faz a busca "pede foco" num item, e o
  componente daquele item (TaskRow/ReminderRow/BookRow) reage abrindo/
  rolando até ele sozinho.
- Livros ganhou uma **barra de busca própria** dentro da seção, filtrando
  por título nos três grupos.

**Pendência sinalizada, ainda não construída**: no Dashboard, o Leandro
pediu pra além de Semana/Mês ter também visão por **Dia**, e blocos de
"quantos dias fiz X essa semana/mês" não só pra atividade física (Cross/
Corrida), mas também pra **Gratidão** e **Leitura**. Fica junto do resto
do dashboard novo, pro próximo round.

## Leva grande de ajustes + próximos passos definidos (01/09)

O Leandro mandou uma lista grande de pedidos numa mensagem só. Organizei em
checklist, tirei as duas dúvidas de design por pergunta direta, implementei
o que era bem definido nesta rodada e deixei documentado (com a decisão já
tomada) o que é maior e fica pra próxima rodada.

**Implementado:**
- **Bug corrigido**: marcar 2+ dias da semana num Lembrete travava os campos
  de horário e de aviso antecipado (ficavam desabilitados até ter uma data
  também marcada, o que não fazia sentido pra recorrência por dia da
  semana). Corrigido — reproduz exatamente a queixa **"percebi que quando
  escolho 2 dia da semana no lembrete não consigo nem colocar o horário."**
- Campo Observação (Tarefas e Lembretes) abre direto no modo expandido, sem
  passar pelo popover pequeno — `CommentButton` ganhou a prop
  `alwaysExpanded`.
- **Auto-save a cada 30s** nos campos de observação (Tarefas, Lembretes,
  resumo de Livros) — evita perder texto se fechar sem clicar em Salvar.
- "Blocos fixos do dia" virou **"Dia a Dia"**.
- Tag "Sem data" fica amarela com ícone de atenção, com um texto lembrando
  de colocar data.
- Atividades físicas: label do campo mudou pra **"Como se sentiu durante a
  atividade?"**; Crossfit e Corrida ganharam opções com emoji (Corrida com
  o set pedido: 🥵 Pesado / 🙂 Normal / 🪶 Leve / 🕊️ Voando).
- Tarefa de projeto sem data ganha um chip **"Projeto"** (ícone de pasta,
  igual ao do menu lateral) mais evidente que o ícone discreto de antes; a
  confirmação de exclusão agora avisa que a tarefa pertence ao projeto
  (nome do projeto + ícone de pasta no título do aviso).
- Página de Projetos ficou mais larga (mesmo ajuste já usado em Lembretes)
  — corrige o botão Excluir das etapas que estava fora da área visível sem
  nenhuma indicação de que dava pra rolar até ele.

**Discutido e decidido, fica pra próxima rodada (já com o caminho
escolhido, pra ir rápido quando chegar a vez):**
- Carinhas de humor novas (estressado/ansioso/nervoso/desmotivado/confiante/
  em paz): entram junto do check-in de Humor que já existe — mesma tela,
  intensidade 1-5 continua, mais um campo pra marcar a emoção específica.
  Decisão do Leandro (perguntei as opções, ele escolheu "junto do Humor").
- Recorrência dos Lembretes a cada N semanas/meses/anos: vai virar um campo
  numérico "a cada [N]" dentro dos selects Semanal/Mensal/Anual que já
  existem (sem trocar a estrutura da tela). Decisão do Leandro.
- Busca: clicar num resultado deve abrir o item direto (editar a tarefa,
  abrir o lembrete, ir pro livro) em vez de só trocar de aba; Livros ganha
  barra de busca própria dentro da seção. Precisa de um mecanismo de "foco
  pendente" cruzando telas — maior, fica pro próximo round.
- Projetos: tags padrão por projeto (aplicadas automaticamente em toda
  etapa nova) + nomenclatura automática das etapas (ex.: "[Projeto]
  [Etapa_01] - descrição") com um botão "Atualizar nomenclatura" que
  reaplica o padrão em todas as etapas de uma vez, sem mexer na descrição.
- Dashboard: bloco semanal/mensal mostrando dias com atividade física
  (Cross/Corrida por enquanto), estendendo depois pra Lazer/Gratidão/
  Leitura.
- **Aba Ferramentas** (anotado como pedido, sem construir ainda): caderno de
  ganhos, caderno de gratidão, "Eu sou", provérbios sublinhados — e depois
  outras como Roda da Vida/Mapa da Alma. Ideia do Leandro: a IA usar esse
  material pra puxar frases, reconhecimento e lembretes de conquista nos
  dias desanimados. **"vamos começar subindo pelas ferramentas mais fáceis
  de aplicar quando chegar aqui."**

**Nota importante — isso já existe**: o pedido de "mapeamento por item" nos
blocos Dia a Dia (ex.: Piscina → aplicar algicida/trocar filtro/aspirar +
2 tags) já está construído — o botão Editar de qualquer hábito/bloco tem
"Opções de nota", onde já dá pra cadastrar as opções específicas daquele
item, com multi-seleção numa entrada só (mesmo mecanismo que já funciona
pro Lazer). Só falta o Leandro configurar pra Piscina e outros itens que
quiser — não precisa de código novo pra isso.

## Notificação push (grátis, sem WhatsApp/Meta) (30/08)

Discussão sobre alternativas ao WhatsApp pra lembrete no celular: pesquisei
Web Push, Telegram bot e o app Toki (referência do Leandro — liga por voz e
transcreve, mas isso é pago por trás via telefonia, não dá pra copiar de
graça). Decisão combinada com o Leandro: **Web Push como espinha dorsal
gratuita, WhatsApp Business como canal pago opcional só depois, se os dados
de uso mostrarem que vale o custo** — e ele pediu pra eu acompanhar isso
junto conforme o desenvolvimento avança.

Implementado agora (fundação técnica, primeira etapa):
- `public/sw.js`: service worker novo, só cuida de push por enquanto (`push`
  → mostra a notificação; `notificationclick` → foca/abre o app). Confirmei
  que o FARO já tinha tudo mais que precisa pra instalar (manifest, ícones,
  meta tags do iOS) — só faltava essa peça.
- Tabela nova `push_subscriptions` (migração `create_push_subscriptions`,
  RLS própria por usuário) guarda a inscrição de push de cada dispositivo
  (endpoint + chaves).
- Duas rotas de API (`/api/push/subscribe` e `/api/push/test`) usando a lib
  `web-push` com chaves VAPID (identificação do nosso servidor pros serviços
  de push do navegador — não é enviado a nenhum terceiro além disso).
- Em Configurações: novo bloco "Notificações push" com toggle pra ativar e
  botão "Testar notificação", pra confirmar que a entrega funciona de
  verdade antes de conectar em qualquer lembrete de verdade.

**Pendências pro Leandro**: as chaves VAPID (`NEXT_PUBLIC_VAPID_PUBLIC_KEY`,
`VAPID_PRIVATE_KEY`, `VAPID_SUBJECT`) foram geradas e estão só no
`.env.local` local (não vai pro git) — precisam ser adicionadas nas
variáveis de ambiente do projeto na Vercel antes do deploy funcionar em
produção. Não tenho ferramenta pra fazer isso automaticamente, é um passo
manual no painel da Vercel.

**Não testei entrega de verdade** (não tenho celular/navegador logado nesse
ambiente) — só validei que o app builda, o service worker e o manifest são
servidos corretamente, e não há erro no servidor. Teste real (o botão
"Testar notificação" chegando no celular) só o Leandro consegue confirmar,
depois das chaves estarem configuradas na Vercel.

**Ainda não conectado a lembretes de verdade** — por enquanto é só a
fundação (ativar/testar). Conectar isso ao motor de alertas de Lembretes
(pra realmente notificar quando um lembrete vence) fica pro próximo passo,
depois de confirmar que o teste manual chega.

## Push de celular ligado aos lembretes (03/10)

Pedido do Leandro: *"a notificação celular pode ser em tudo que tiver lembrete
definido com data e hora"*, para reduzir o WhatsApp (que é pago).

- **Regra**: todo lembrete com data E hora, não feito e fora da lixeira, manda
  push. O WhatsApp continua só nos lembretes com o zap aceso. Os dois canais
  são independentes.
- **Quando sai**: `alert_minutes_before` antes da hora (sem aviso configurado,
  na hora exata) e deixa de valer 2 min depois dela (`PUSH_FOLGA_MIN`), para um
  aviso velho de motor que caiu não chegar horas depois.
- **Sem repetição**: coluna `reminders.push_sent_for` guarda a chave
  "data hora" da ocorrência já avisada. Remarcou ou virou a próxima data de um
  recorrente: a chave deixa de bater e avisa de novo, sem zerar nada.
- **Código**: `src/lib/push/dispatch.ts` (envio), `pushDevido` em
  `reminder-alerts.ts` (regra pura, testada em 12 casos), chamado de dentro do
  `dispatch-reminders` ANTES do WhatsApp e isolado dele (um não cala o outro).
  Aparelhos mortos (404/410) são apagados de `push_subscriptions`.
- **Banco** (migração `push_nos_lembretes_marca_por_ocorrencia`): coluna nova e
  `grant select, delete on push_subscriptions to service_role`. Mesma armadilha
  do incidente de 02/10: o papel do motor não tem permissão em tabela nenhuma
  por padrão, então toda tabela nova que o motor lê precisa de grant.
- **iPhone**: push só chega com o FARO instalado na tela inicial (iOS 16.4+),
  aberto por lá, com a permissão dada em Configurações. Em 03/10 as 3
  inscrições no banco eram todas do Chrome (`fcm.googleapis.com`), nenhuma do
  iPhone: ele ainda abria pelo Safari.
- **Falta**: o teste real no celular dele.

## Incidente do motor de lembretes (02/10)

O motor (`dispatch-reminders`) respondeu 500 "permission denied for table tasks"
a cada minuto, a tarde toda: a trava que não avisa de tarefa na lixeira lê
`tasks`, e o `service_role` nunca teve SELECT nessa tabela. Com 3 dos 10
lembretes pendentes ligados a tarefas, a consulta rodava toda vez e o motor se
calava inteiro (por desenho: na dúvida, não manda). Perdeu-se o aviso das 20:20
da rosuvastatina. Corrigido com `grant select on public.tasks to service_role`.
Segundo defeito achado na investigação: o motor só avançava a data de lembrete
recorrente do zap DEPOIS de avisar, então um aviso perdido deixava o lembrete
preso na data de hoje e o dia seguinte também não saía. Agora avança mesmo sem
ter avisado. Lição: depois de qualquer mudança no motor, conferir a resposta do
agendador (`net._http_response`), não só se o app builda.

## Ícone de abrir lembrete movido pro início da linha (30/08)

Pedido do Leandro: **"o ícone de expandir que você colocou no lembrete
ficou muito escondido, vamos colocar ele no início da task — antes do
status — lá em cima vamos dar um nome para essa coluna, tipo 'Abrir'."**

O ícone de expandir (que abre o modal com todos os dados do lembrete) saiu
do fim da célula de Descrição — onde ficava apertado ao lado do texto
truncado — e virou a primeira coluna da tabela, antes do Status, com o
cabeçalho "Abrir".

## Ordem das etapas do Projeto (numeração + arrastar) (30/08)

Print das Etapas de um projeto com a sequência de tarefas fora de ordem
(Dia 6, Dia 2, Dia 7...): **"vamos colocar ordem aqui... 1,2,3... e poder
organizar. Na hora de criar as task de sequência ela está ficando fora de
ordem (aba projetos)."**

Causa raiz: uma etapa nova ganhava a mesma "ordem" usada no backlog geral
(compartilhada com qualquer tarefa sem data, de qualquer projeto), então a
sequência dependia de coisas sem relação com aquele projeto. Agora
`board.addTaskToProject` calcula a ordem olhando só as etapas daquele
projeto (sempre entra no fim da lista dele). A lista de Etapas ganha
numeração visível (1, 2, 3...) e vira arrastável de verdade — mesmo padrão
grip+número já usado na fila de leitura dos Livros — pra reorganizar na
mão quando precisar (útil pra corrigir a ordem das etapas que já existiam
fora de sequência).

## Lembrete com visão focada (texto e observação completos) (30/08)

Print da tabela de Lembretes com a descrição cortada: **"o texto não está
aparecendo todo aqui no lembrete e isso não tem problema, o problema está
que quando eu clico na task ela não abre de forma que dá pra ver o texto
todo e anotações. Temos que ter um clique que resolva isso, podemos ver
com foco todos os dados do lembrete."**

A célula de Descrição continua truncando (normal, cabe pouco espaço na
tabela), mas agora ganha um ícone de expandir sempre visível ao lado do
texto (mesmo `ExpandIcon` já usado no popover de Observação). Clicar nele
abre um modal focado (`ReminderDetailModal`) com tudo do lembrete numa
tela só: status, título completo (editável), recorrência/data, e a
observação com o editor de texto rico — sem precisar abrir cada campo
separado pra montar o quadro completo.

## Prioridade nos Livros (29/08)

Pedido direto do Leandro: **"só colocaria bandeira de prioridade nos
livros, acho melhor alta, media e baixa como nas taks."**

Adicionado o mesmo campo `priority` ("alta"/"media"/"baixa") que já
existia em Tarefas, agora também em `Book` — reaproveitando a mesma
bandeirinha colorida (`FlagIcon` + cores `--flag-alta/media/baixa`) e
o mesmo comportamento de clique-pra-avançar (alta → baixa → média →
alta) que já era usado no `TaskRow`. As funções `priorityColor`,
`priorityLabel` e `nextPriority` foram exportadas de `TaskRow.tsx` e
reaproveitadas em `BooksView.tsx` em vez de duplicadas.

Migração `add_priority_to_books` (coluna `priority text not null
default 'media'`) — os livros já cadastrados ficaram todos com
prioridade "Média" por padrão, o Leandro pode reclassificar clicando
na bandeira de cada um. A bandeira aparece na linha do livro, ao lado
do seletor de status.

## Edição de tarefa mais organizada, Lazer com múltiplas tags, fila de leitura numerada (29/08)

Print da edição de tarefa com feedback direto: **"organizar melhor as
informações de edição da task, exemplo o campo observação estar muito
escondido, ele tem que estar sempre mais aberto — não gosto desse visual
desorganizado."**

- `edit-grid` (linha de edição de tarefa/hábito/bloco) deixa de ser um
  flex-wrap solto e vira um grid de verdade — todo campo agora tem
  rótulo (Categoria, 2ª categoria, Prioridade e Data não tinham antes,
  só os de baixo tinham). Observação ganha destaque: `CommentButton`
  ganha uma variante `field` (botão do tamanho de um campo normal, com
  prévia do texto ou placeholder "+ Observação...", em vez do ícone
  pequeno de antes) e ocupa duas colunas na grade.
- **Lazer ainda não funcionava direito**: *"eu saí para me divertir e
  fiz 3 coisas, quero colocar as 3 tags dentro do mesmo tempo e não
  está dando."* O popover de entradas (blocos com tipos, tipo Lazer)
  só deixava marcar um tipo por vez — cada atividade virava uma entrada
  separada, obrigando a repetir o fluxo. Agora os chips de tipo são
  multi-seleção: marca Futebol + Sauna + Piscina de uma vez, e um clique
  em Adicionar cria uma entrada só, com os três tipos juntos e o mesmo
  tempo (opcional) pra todos.
- **Fila de leitura**: *"não entendi como colocar ordem... numeração,
  primeiro, segundo, terceiro."* Arrastar sozinho não deixava claro que
  dava pra reordenar. Cada livro do grupo "Para ler" agora mostra um
  número de posição (1, 2, 3...) e um ícone de grip do lado do título.


Depois do modal expandido, o Leandro mandou prints de referência (planilha
PDA de outro projeto, e a barra de formatação do ClickUp) e pediu:
**"ele tem que funcionar em todos campos onde podemos escrever
observações, resumos, notas."**

- Novo componente `RichTextEditor` (Tiptap — `@tiptap/react` +
  `starter-kit` + extensões de underline/alinhamento/link/checklist),
  com barra de: negrito, itálico, sublinhado, tachado, título 1/2/3,
  lista, checklist, alinhar esquerda/centro/direita/justificado, link.
  Ícones novos vieram do pack (`Edit/Bold`, `Edit/Italic`, etc.).
- Guarda o conteúdo como HTML no mesmo campo de texto que já existia
  (sem migração — `note`/`description`/`insights` continuam colunas de
  texto simples, só que agora podem conter HTML).
- Onde entrou: o modal expandido de Observação (Lembretes, Dieta, humor,
  água...), a nota da Tarefa (que virou um ícone de observação clicável
  em vez do campo de texto solto que tinha antes — `board.updateTaskNote`
  novo), a descrição do Projeto, e o resumo/insights dos Livros.
- **Onde não entrou de propósito**: o popover pequeno (o balãozinho que
  abre direto, sem precisar expandir) continua com texto puro — não cabe
  uma barra de formatação num popover desse tamanho. Ele mostra/edita a
  versão sem formatação (texto puro) do conteúdo; formatar de verdade
  precisa abrir o expandido. Se você editar ali depois de já ter
  formatado algo, a formatação daquele campo é perdida (vira texto puro)
  — é a troca consciente pra não arriscar mostrar tag HTML solta na tela.
- Em qualquer lugar que só mostra uma prévia em texto (tooltip do ícone
  de observação, por exemplo), a formatação é removida antes de exibir
  (`stripHtml`, novo em `lib/rich-text.ts`) — só o texto conta pra
  esses casos.
- **Não testei a digitação/formatação de verdade num navegador logado**
  (não tenho as credenciais desta sessão) — validei `tsc`, `eslint`,
  `next build` e que o app sobe sem erro no `next dev`, mas vale um
  teste manual seu assim que puder.

## Projetos como PDA — próximo passo (discussão, ainda não construído) (29/08)

Print da planilha PDA (5W2H: Ação/Início/Fim/Onde/Responsável/Motivo
Estratégico/Procedimento/Investimento/Status/%Conclusão) recebido. Pergunta
de volta do Leandro: **"baseado na tabela que eu mandei, o que podemos
ajustar que seria indispensável sem inventar demais? [...] a ideia é que
dependendo da task tenha como colocar certos tipos de campos... vai
depender muito do projeto."**

Como cada projeto pede campos diferentes, a recomendação (ainda não
implementada, aguardando o próximo passo) é não fixar um monte de colunas
novas na tabela — em vez disso:

- Adicionar só **% Conclusão** (0-100) como campo de verdade na etapa —
  é o único conceito genuinamente novo (hoje só existe feito/não-feito).
- Deixar "Onde", "Responsável", "Procedimento", "do que depende" etc.
  dentro da própria observação da etapa (texto livre) — que agora, com o
  editor rico acima, já dá pra estruturar com títulos/checklist/negrito
  conforme cada projeto precisar, sem precisar de campo fixo no banco.
- "Motivo Estratégico" já existe — é o campo de objetivo do projeto.
- Fica pra depois (e junto com o pedido de distribuir o projeto num
  prazo/quantas horas por dia): repensar se algum desses viram campo de
  verdade depois que aparecer um padrão de uso real.

**Resposta do Leandro (29/08, mais tarde)**: **"acho que podemos no bloco
de projeto escolher: Adicionar projeto ou PDA (plano de ação) e depois
quando surgir essa demanda organizamos essa implementação com calma —
deixa no briefing para resolver."** Ou seja: por enquanto só anotar — a
ideia é que criar em Projetos ofereça dois tipos (Projeto normal / PDA),
mas só implementar quando a necessidade de um PDA de verdade aparecer de
novo. Nada a construir agora.

## Observação expansível, status de lembrete por escolha, recorrência continua, Lazer sem minutos obrigatórios, fila de leitura (29/08)

Rodada de pedidos avulsos, com checklist prévio de novo (o Leandro pediu
pra isso virar padrão: **"faça sempre o check list ao lado para eu ir
conferindo"**):

- **Observação expansível**: `CommentButton` ganha um ícone de expandir
  dentro do popover pequeno, que abre um modal grande (reaproveitando o
  mesmo padrão do resumo de livro — `.modal-backdrop`/`.modal-panel`) pra
  nunca mais cortar o campo nem esconder o botão Salvar. Formatação rica
  (negrito, itálico, listas, checklist, alinhamento — o Leandro mandou
  prints do ClickUp como referência de toolbar) e anexos ficam pra uma
  próxima rodada, é maior.
- **Status do lembrete abre escolha em vez de alternar direto**: clicar no
  chip de status agora abre um popover (`Pendente`/`Concluído`, reusando o
  visual `.status-menu` já usado no status das tarefas) em vez de já marcar
  concluído/pendente na hora do clique.
- **Lembrete recorrente concluído gera o próximo**: pedido — *"quando uma
  tarefa recorrente em lembretes é concluída ela vai para concluída, porém
  e a recorrência dela? ela teria que gerar outro lembrete pra dar
  continuidade."* Novo `board.completeReminder(id)`: marca o lembrete atual
  como concluído (fica como histórico) e cria automaticamente um novo
  lembrete pra próxima ocorrência (mesmo repeat/dias da semana/aviso),
  calculando a próxima data a partir de hoje (`nextReminderOccurrenceDate`,
  novo em `reminder-alerts.ts`).
- **Lazer sem minutos obrigatórios**: o bloco fixo "Lazer" já tinha os
  tipos certos cadastrados (Futebol, Sauna, Piscina...) e já suportava
  várias entradas por dia — só que minutos era obrigatório pra cada uma. O
  Leandro só queria marcar as atividades do dia sem cronometrar cada uma;
  agora minutos é opcional no popover de entradas.
- **Fila de leitura dos livros**: `Book` ganha campo `order` (migração
  `add_sort_order_to_books`); dá pra arrastar os livros dentro do grupo
  "Para ler" pra definir a ordem de leitura — só esse grupo é arrastável,
  os outros (Lendo/Concluído) não precisam.
- **Ideias maiores discutidas, não construídas ainda**: Projetos virarem um
  PDA de verdade (o Leandro mandou uma planilha de referência — colunas
  Ação/Início/Fim/Onde/Responsável/Motivo Estratégico/Procedimento/
  Investimento/Status/%Conclusão — vai precisar de um redesenho grande das
  etapas do projeto) e o envio de mensagem de verdade pelo WhatsApp (API
  do WhatsApp Business tem custo e verificação — vai precisar de uma
  conversa própria antes de começar).

## [IDEIA CAPTURADA, AINDA NÃO CONSTRUÍDA] FARO faz varredura de inconsistências (29/08)

Pedido do Leandro: **"a IA FARO faz uma varredura no sistema para encontrar
inconsistência — um projeto com várias task e tags diferentes, uma com
trabalho, outra com dev pessoal... pode ser cadastrada errado. ele verifica
se tem task muito atrasados, tasks e lembretes abandonados... coisas desse
tipo. em configurar FARO podemos definir os dias que ele faz essa varredura.
Perguntar por que não está lendo, por que não está tendo lazer... por
exemplo tenho anotações em livros para ler que são mais importantes para o
momento — ele pode me ajudar. seria interessante também colocar uma ordem
de leitura na fila dos livros."**

Só anotado por enquanto — é um projeto grande (motor de análise + tela nova
de configuração), fica pra depois de alinhar o escopo. Ideias iniciais do
que a varredura poderia checar:

- **Categoria inconsistente num projeto**: etapas com tags muito diferentes
  entre si (ex.: uma "trabalho", outra "dev pessoal") no mesmo projeto —
  sinaliza que alguma etapa pode estar vinculada ao projeto errado.
- **Tarefas muito atrasadas** (sem data recente / paradas há muito tempo).
- **Lembretes e tarefas "abandonados"**: sem interação (nem check, nem
  edição) por N dias.
- **Ausência de categorias inteiras** por um período — ex.: nada marcado em
  Lazer/Saúde há muito tempo, vale perguntar "por que você não está
  descansando/lendo?".
- **Fila de leitura dos livros**: como o Leandro já anota quais livros são
  mais importantes pro momento, o FARO poderia sugerir por onde começar —
  depende de existir uma ordem/prioridade na lista "Para ler" primeiro
  (esse pedaço, sim, é pequeno e dá pra construir antes do resto).
- Tela nova **"Configurar FARO"**: escolher em quais dias da semana essa
  varredura roda.

## Projetos com status Cancelado, botão Salvo, ícones só de indicação, Lembretes mais enxutos (29/08)

Rodada de refinamentos em cima da anterior, a partir de novos prints:

- **Projetos ganham status "Cancelado"** (antes só ativo/concluído). A tela
  de detalhe ganhou o botão **"Cancelar projeto"** (só aparece quando o
  projeto está ativo); a lista principal agora mostra três grupos, cada um
  com um rótulo + ícone (mesmo padrão do "Vencidos" de Lembretes): Projetos
  ativos / Concluídos / Cancelados.
- **Tempo do projeto**: saiu da faixa cinza separada e virou só o ícone de
  relógio + tempo total no canto da linha do nome do projeto, com tooltip
  "Soma total do tempo do projeto" — mais discreto, como pedido.
- **Botão Salvar projeto** agora rastreia se há mudança pendente: sem
  edição, mostra "Salvo" (com check) e fica desabilitado; assim que o nome
  ou a descrição mudam, volta a ficar ativo como "Salvar projeto".
- **Concluir/Reabrir projeto** troca o preenchido roxo pelo mesmo estilo
  contornado do "Excluir projeto" — só que o texto fica **verde** ao passar
  o mouse (`success-hover`, nova classe irmã da `danger-hover` já usada no
  Excluir).
- **Ícones de link/lembrete/observação na tarefa**: o sino e o balão de
  observação deixaram de abrir a edição da tarefa ao clicar — viram só
  indicadores visuais, com tooltip explicando cada um ("Tarefa com
  lembrete", "Observação na tarefa"). O ícone de link continua clicável
  (leva pro projeto), porque essa navegação já era intencional.
- **Lembretes**: a coluna Data mostra só dia e mês, sem o ano (`fmtDayMonth`,
  novo, ao lado do `fmtShortDate` que já existia pras outras telas). O texto
  da coluna Data agora trunca com reticências em vez de vazar pra fora da
  célula quando é muito longo (recorrência + aviso combinados) — a data
  completa continua no tooltip. Filtro ganhou o rótulo "Filtrar por:" antes
  dos botões.

## Lembrete arrastável, ícone de obs/lembrete na task, lembrete vinculado à tarefa, filtro de Lembretes (29/08)

Retomando o feedback com prints depois da entrega anterior: **"isso aqui não foi
mudado: Colocar uma bolinha ou ícone de arrasta na linha no meio dos números
de horário e tempo — não dá para rolar"**, mais três pedidos que ficaram de
fora (ícone de observação na task, tabela de Lembretes cortando na tela,
filtro de Lembretes) e um novo (lembrete dentro da tarefa). Antes de
executar, montei a lista pra aprovação — o Leandro só bateu o martelo na
decisão do item do lembrete-na-tarefa.

- **TimePicker realmente não rolava** — o CSS de overflow parecia certo no
  papel, mas sem uma scrollbar visível não tinha nenhuma pista de que dava
  pra rolar, e rolagem por wheel/touch sozinha não bastava. Resolvido com
  arrastar de verdade: `pointerdown`/`pointermove`/`pointerup` movendo o
  `scrollTop` da coluna (funciona com mouse e dedo), e um ícone de grip
  (`Interface/Drag_Vertical.svg` do pack, 6 bolinhas) centralizado entre as
  colunas de hora/minuto, no lugar do "⋮" discreto de antes. Corrigido no
  componente `TimePicker` — vale pra todos os campos que o usam.
- **Ícone de observação nas tarefas**: `TaskRow` mostra um ícone (balão de
  comentário) quando a tarefa tem nota preenchida, ao lado do ícone de
  vínculo com projeto — mesmo espírito do que já existia pra Projetos.
- **Lembrete dentro da tarefa** (pedido: *"tem tarefa que eu marquei pra
  final de semana — seria interessante criar lembretes também nelas"*):
  campo "Lembrete" na edição da tarefa, reaproveitando o mesmo popover de
  data/hora/repetição/dias/aviso dos Lembretes normais. Decisão confirmada
  pelo Leandro — *"pode sim ser adicionado automaticamente em lembretes...
  ela entra como um lembrete mais padrão: Lembrete para executar a tarefa X"*
  — então ao definir uma data ali, é criado um `Reminder` de verdade
  (`taskId` apontando pra tarefa), com o título "Lembrete para executar a
  tarefa: <nome>", que aparece normalmente na tela de Lembretes também —
  sem duplicar a lógica de vencido/aviso que já existe. Migração
  `add_task_id_to_reminders` (FK com `on delete cascade` — apagar a tarefa
  de vez também remove o lembrete vinculado).
- **Três ícones juntos na linha da tarefa**: onde já estava o ícone de
  vínculo com projeto, agora podem aparecer até três — 🔗 projeto vinculado,
  🔔 lembrete (preenchido, mesmo padrão visual do sino de Lembretes), 💬
  observação — cada um com tooltip explicando o que é ("Tarefa vinculada a
  um projeto" / "Tarefa com lembrete" / "Observação na tarefa"). Clicar em
  qualquer um abre a edição da tarefa.
- **Tabela de Lembretes cortando na tela**: alargado o container só dessa
  página (classe `reminders-wide` sobre `.narrow-list`, sem mexer nas
  outras telas que reaproveitam a mesma classe) e reduzidas as larguras das
  colunas, além de rolagem por toque mais suave (`-webkit-overflow-
  scrolling:touch`) pra quando ainda precisar rolar num celular bem
  estreito.
- **Filtro em Lembretes**: linha de botões (reaproveitando o mesmo visual
  do toggle Hoje/Semana/Dashboard) — Todos / Recorrentes / Hoje / Semana /
  Atrasados.

## Lembretes viram tabela de verdade (igual à de tarefas) + botão Salvar em Projetos (28/08)

- Correção de rota: a tentativa de cartão (seção logo abaixo) não
  funcionou. Feedback direto, com print da tabela de tarefas:
  **"em lembretes não ficou bom... era para funcionar igual a
  task...tipo assim: uma faixa em cima escrevo — status, descrição...
  e o que mais tiver e organizar para baixo igual as task, esse
  formato já funciona muito bem."**
- `ReminderRow` virou uma linha de grid de verdade, com um cabeçalho
  fixo em cima (`Status | Descrição | Tipo | Data | Obs | Excluir`),
  reaproveitando as mesmas classes CSS da tabela de tarefas
  (`.task-list-header`, `.tlh-cell`, `.task-table-scroll`) pra manter
  a mesma cara — só que com colunas de largura fixa, sem
  arrastar/redimensionar (a tabela de tarefas usa um hook específico
  pra isso, não valia a pena generalizar só pra essa segunda tabela).
- O popover estreito do sininho (barra de topo) não cabia numa tabela
  de 6 colunas, então ganhou uma linha compacta própria
  (`ReminderCompactRow`), voltando ao formato de linha única de antes
  do cartão (check redondo + título + data + excluir) — reaproveita
  CSS que já existia (`.reminder-row`, `.reminder-check`) e nunca foi
  removido, porque também é usado pela tela de Medicamentos.
- O cálculo de status (Pendente/Hoje/Vencido/Concluído) continua o
  mesmo de antes, só mudou a forma como é exibido.
- Junto, **Projetos** ganhou o botão explícito **"Salvar projeto"**
  (pedido no mesmo print: "em projetos tem que ter um botão — Salvar
  projeto") — antes só salvava ao sair do campo (blur), sem
  confirmação visível. O blur continua funcionando também, o botão é
  só o caminho garantido e descobrível.
- E também a pedido do Leandro, a aba do projeto ganhou um contador
  de tempo (**"seria importante ter um contador de tempo que mostra a
  soma de todas as task envolvidas... tempo gasto no projeto, tempo
  gasto nas tasks, para gerar o relatório sempre correto"**): soma o
  `trackedSeconds` de todas as etapas vinculadas e mostra
  "Tempo gasto no projeto" formatado (Xh Ymin). Não fica "vivo"
  segundo a segundo enquanto um cronômetro de etapa está rodando —
  mesmo comportamento do resto do app (Dashboard etc.), atualiza
  quando o cronômetro é pausado. Como usa direto o `trackedSeconds`
  de cada tarefa (não um número guardado à parte), fica sempre
  consistente pra virar relatório depois.

## Lembretes viram cartão (Status / descrição / tipo / data) (28/08)

- Retomando o pedido de mais cedo: **"não estou gostando desses
  recorrentes perdidos aí no meio — talvez marcar fazer uma marcação
  como tag, porém em cima ter a descrição: Status / descrição / tipo /
  data — meio parecido com as task, porém aqui no lembrete."**
- `ReminderRow` virou um cartão de duas linhas: em cima, um chip de
  **status** colorido (Pendente/Hoje/Vencido/Concluído — clicável,
  substitui o check redondo antigo), um chip de **tipo**
  (Recorrente/Pontual), e à direita observação/data/excluir; embaixo,
  a **descrição** (título) numa linha só pra si, mais legível. Não
  criei uma tabela de status configurável separada (como a dos
  status de tarefa) — os 4 estados são calculados a partir do que já
  existe (`done`, vencido, hoje), pra não duplicar conceito nem
  precisar de mais uma tela de configuração.
- Isso deixa os recorrentes no mesmo formato de cartão dos outros —
  já não ficam mais "perdidos" porque toda linha agora tem a mesma
  estrutura, só muda o chip de tipo.

## Projetos (PDA — Plano de Ação): tarefas vinculadas como etapas (28/08)

- Conversa longa com o Leandro sobre o item "vincular tarefas" da
  lista de ajustes. Exemplo dele: **"tenho um app financeiro que quero
  fazer... tenho tarefas para listar para isso — entaão elas estariam
  relacionadas, é como se fosse um PDA (plano de ação) pra aquela
  tarefa."** Depois de discutir o modelo (proposto: uma entidade
  Projeto separada, tarefas apontam pra ela), ele confirmou: **"pode
  ser assim, e quando uma tarefa for vinculada aparece um ícone de
  vínculo nela, e sempre leva pro projeto principal pra poder fechar
  ele também quando concluído."**
- Nova entidade **Projeto** (`projects`): nome, descrição/objetivo
  livre, status (`active`/`done`), data de criação. Tarefa ganha
  `projectId` opcional (`tasks.project_id`, `ON DELETE SET NULL` — se
  o projeto for excluído, as tarefas continuam existindo soltas).
- Nova tela **Projetos** no menu lateral: lista de projetos (ativos
  primeiro, concluídos depois) com progresso "X/Y etapas". Abrindo um
  projeto: nome e descrição editáveis, barra de progresso, botão
  Concluir/Reabrir, lista das tarefas vinculadas (reaproveitando o
  `TaskRow` normal — timer, checkbox, categoria, tudo igual), e um
  campo pra adicionar uma etapa nova direto ali (já nasce vinculada).
- Qualquer tarefa (na edição, junto de categoria/prioridade) agora tem
  um campo "Projeto" pra vincular/desvincular. Uma tarefa vinculada
  mostra um ícone de link discreto do lado do título, em QUALQUER
  lista onde ela aparecer (Hoje, Semana, Backlog) — clicar nele leva
  direto pro projeto, de qualquer lugar do app.
- Detalhe técnico: como a navegação entre telas é um estado local do
  componente principal (`BoardApp.tsx`), e o `TaskRow` é usado em
  vários lugares sem acesso direto a essa navegação, criei um
  mecanismo de callback registrado no `board-context` (`openProject`)
  — mesmo princípio já usado pra `askConfirm`.
- **Ainda não feito**: reordenar/arrastar etapas dentro do projeto
  (por enquanto usa a ordem padrão das tarefas); marcar percentual de
  conclusão baseado em pesos por etapa (fica só contagem simples).

## Leva "AJUSTES FARO APP": itens fáceis da lista (28/08)

- O Leandro colou uma lista grande de próximos passos ("AJUSTES FARO
  APP"), pedindo pra executar pelos mais fáceis primeiro. Itens feitos
  nesta leva:
  - **TimePicker não rolava**: bug real de flexbox — a coluna
    (`.time-picker-col`) tinha `overflow-y:auto` mas sem altura
    definida nem `min-height:0`, então o navegador simplesmente
    esticava a caixa em vez de rolar (clássico bug de flex item com
    overflow). `.time-picker-pop` ganhou altura fixa (`height:190px`)
    e as colunas `min-height:0` — junto com `-webkit-overflow-
    scrolling:touch` e `touch-action:pan-y` pra rolagem por toque
    funcionar bem em iOS. Também um indicador visual (⋮) discreto na
    linha divisória, pro Leandro perceber que dá pra rolar ali —
    pedido: *"colocar uma bolinha ou ícone de arrasta na linha no
    meio... não precisa ter essa marcação cinza de rolagem pros 2 —
    somente uma linha no meio."*
  - **Lembretes: ordenar pelos mais próximos**: pedido *"organizar os
    lembretes por datas pros mais próximos não ficar bagunçado."* A
    lista (tanto vencidos quanto pendentes) agora ordena por data+hora
    mais próxima primeiro; sem data marcada fica sempre por último.
  - **Botão "Limpar" vira ícone de borrachinha**: pedido *"trocar o
    botão limpar com um ícone de borrachinha."* Novo `EraserIcon`
    (desenhado à mão — o pack não tem ícone de borracha) no lugar do
    botão de texto.
- **Itens da mesma lista NÃO feitos ainda** (registrados aqui pra não
  perder, com o motivo):
  - **Observação nos Lembretes**: já estava pedido de novo na lista,
    mas já tinha sido implementado numa leva anterior deste mesmo dia
    — nada a fazer.
  - **Vincular tarefas entre si / "PDA" (Plano de Ação) pra projetos
    como um app financeiro**: o próprio Leandro pediu explicitamente
    pra **discutir antes** de implementar — ainda não discutido.
  - **Sinalizar visualmente tarefas com observação**: mesma coisa, o
    Leandro pediu **"vamos discutir isso?"** — ainda não discutido.
  - **Filtro em Lembretes** (recorrentes / dia / semana / atrasados) e
    **redesenho do lembrete recorrente** (virar um cartão com
    Status/descrição/tipo/data, parecido com a tabela de tarefas) —
    maiores, ainda não iniciados.
  - **Lembretes dentro de Tarefas** (poder marcar uma tarefa de fim de
    semana pra também gerar um lembrete) — feature nova, ainda não
    iniciada.

## Lembretes excluídos vão pra Lixeira + botão Limpar data/hora (28/08)

- Dois bugs/pedidos do Leandro: **"lembretes excluídos não estão indo
  para lixeira"** e **"quando eu coloco data e horário errado no
  lembrete não dá para apagar — colocar um botão limpar, hora e data,
  nos campos lembrete."**
- Lembretes ganharam o mesmo soft-delete que as tarefas já tinham:
  `Reminder.deletedAt`, nova coluna `deleted_at` (migração
  `add_deleted_at_to_reminders`). Excluir um lembrete agora manda ele
  pra Lixeira em vez de apagar na hora — aparece na tela Lixeira
  (Restaurar / Excluir de vez) e também no escopo "Lixeira" da busca
  da topbar, junto com as tarefas excluídas.
- Popover de data/hora do lembrete ganhou um botão **"Limpar"** ao
  lado do horário, que zera data e hora de uma vez — antes não tinha
  como tirar uma data/hora errada sem excluir o lembrete inteiro.

## Observação nos Lembretes (28/08)

- Pedido do Leandro: **"seria interessante também ter como adicionar
  observações nos LEMBRETES — se quiser colar um texto, escrever
  algo."**
- Novo campo `Reminder.note` (texto livre), com o mesmo `CommentButton`
  já usado em Dieta/humor/% — ícone de balão ao lado de cada lembrete,
  abre um popover pra colar ou escrever qualquer observação.

## Lembretes vencidos ganham categoria própria, separada dos demais (28/08)

- Pedido do Leandro, olhando a lista de Lembretes: **"sabe essa linha
  amarela - é de um lembrete vencido. Quando for assim, acho que
  devemos subir ele para uma categoria vencido, ficar separado dos
  outros."**
- Bug de raiz encontrado no caminho: um lembrete com hora marcada (ex.:
  hoje às 13:30) só virava "vencido" (vermelho) depois que o DIA
  inteiro passasse — a comparação só olhava a data, não a hora. Por
  isso aquele lembrete de hoje às 13:30, já com o horário passado,
  ainda aparecia amarelo ("hoje") em vez de vermelho ("vencido").
  Nova função `isReminderOverdue` (`reminder-alerts.ts`) agora
  considera a hora também: sem hora marcada, vence só depois das
  23:59 (igual antes); com hora marcada, vence assim que aquele
  horário passa, mesmo no mesmo dia.
- A tela de Lembretes agora separa os vencidos num bloco próprio no
  topo ("Vencidos", com destaque vermelho), antes da lista normal de
  pendentes — em vez de só pintar a linha por dentro da mesma lista.
  O contador do sino (atalho da home) também usa a mesma regra.

## Seletor de horário: visual mais limpo + estendido pra campos de duração (28/08)

- Feedback do Leandro depois de ver o `TimePicker` novo funcionando:
  **"ficou bem melhor assim... porém eu deixaria somente uma linha
  separando os 2, não precisa ter essa marcação cinza de rolagem pros
  2 — somente uma linha no meio. E você colocou só no horário — deve
  ser inserido também em todos os campos TEMPO, horas e marcação de
  tempo, em todos os lugares."**
- Visual: tirada a barra de rolagem visível das duas colunas
  (hora/minuto) — sobra só uma linha fina separando as colunas, sem a
  "caixinha" de cada lado.
- Novo `MinutesPicker` (mesmo arquivo `TimePicker.tsx`): mesmo
  seletor de duas colunas, mas pra duração (quantidade de tempo, ex.:
  90min = 01:30) em vez de horário do relógio — converte de/pra
  minutos totais. Substituiu todo campo de duração que ainda era um
  número cru: duração da tarefa, duração ao criar/editar hábito e
  bloco fixo, minutos no popover de registrar o dia (hábitos/blocos,
  inclusive o modo de múltiplas entradas), e a duração da reunião
  (que já usava esse padrão, só reaproveitado).

## Seletor de horário próprio, padronizado em todo o app (28/08)

- Pedido do Leandro, com print do seletor nativo de horário (o
  relógio do sistema, com os números 17/36 destacados em azul forte):
  **"nos horários de todas as task vamos deixar assim tbm... só
  gostaria que esses blocos com números ficassem menores - mais
  discreto, esse azul tbm pode ser mais suave... a ideia é padronizar
  e mudar em tudo"** — anexando como referência de "discreto" a
  própria tag roxa que o app já usa (`.section-pill.accent`), pedindo
  pra adaptar pro azul.
- O seletor nativo do navegador (`<input type="time">`) não dá pra
  restilizar — cada sistema operacional desenha o próprio, sem
  controle nenhum via CSS (é por isso que aparecia grande/destacado
  daquele jeito). Único jeito de padronizar de verdade era construir
  um seletor próprio.
- Novo componente `TimePicker` (`src/components/board/TimePicker.tsx`):
  botão mostrando "HH:MM" que abre um popover com duas colunas
  roláveis (horas e minutos), no mesmo padrão de popover do resto do
  app (portal + `useClampedPopoverPos`). O número selecionado fica
  destacado num "chip" pequeno e discreto.
- Cor nova: `--info` / `--info-soft` (variáveis CSS, claro e escuro),
  um azul discreto reaproveitando o tom que já existia em
  `--book-blue`/`--flag-media`, com o mesmo fundo suave (soft) que a
  tag roxa (`--accent-soft`) já usava — só trocando a cor.
- Trocado em TODOS os lugares que tinham `<input type="time">`:
  horário da tarefa (editor da tarefa), refeições da Dieta (linha e
  "+ adicionar"), horário de lembrete, horário de remédio, duração da
  reunião (o campo `--:--`), e os horários de "Acordou"/"Dormiu" do
  sono. Um componente só, mesmo visual em todo lugar.
- **Cuidado técnico**: como o `TimePicker` abre seu próprio popover
  via portal (fora da árvore DOM do popover que o contém), os
  popovers de Lembretes/Medicamentos/Reunião que já tinham lógica de
  "fechar ao clicar fora" precisaram aprender a ignorar cliques dentro
  do popover do `TimePicker` (checando `.closest(".time-picker-pop")`),
  senão o popover de fora fechava sozinho ao escolher a hora.

## Vários cronômetros rodando ao mesmo tempo (28/08)

- Pedido do Leandro: **"precisamos tbm deixar mais de 1 task contando
  tempo - por exemplo enquanto eu vou pedindo pra vc me ajudar aqui eu
  estou realizando outras tarefas tbm."**
- Até aqui o app só permitia UM cronômetro ativo por vez: dar play em
  outra tarefa pausava automaticamente a anterior (`activeTimer:
  ActiveTimer | null`, e a tabela `active_timer` tinha `user_id` como
  chave primária — só cabia uma linha por usuário).
- Reestruturado pra permitir quantos cronômetros o Leandro quiser ao
  mesmo tempo:
  - Migração `allow_multiple_active_timers`: a tabela `active_timer`
    ganha uma chave própria (`id uuid`), a antiga PK em `user_id` sai,
    e as colunas viram `NOT NULL` (deixaram de precisar representar
    "vazio" via linha ausente virando `null`).
  - `BoardState.activeTimer` (um só) virou `activeTimers: ActiveTimer[]`
    (lista) em todo o app — `use-board.ts`, `TimerButton.tsx`,
    `TimerNudges.tsx`.
  - Dar play numa tarefa/hábito/bloco NÃO pausa mais os outros
    cronômetros em andamento — cada um roda e acumula tempo
    independente.
  - O badge do cronômetro ativo na topbar (antes um só) agora lista
    todos os que estão rodando, cada um com seu próprio relógio e
    botão de pausar.
  - O aviso "passou do tempo previsto" (reuniões) também passou a
    poder mostrar mais de um card ao mesmo tempo, um por tarefa
    estourada, caso o Leandro tenha mais de uma reunião/tarefa
    cronometrada passando do previsto simultaneamente.
- **Limitação que continua valendo**: o relatório de horas e os
  totais por categoria já somavam por item independente do timer estar
  ativo ou não (cada tarefa/bloco guarda seu próprio `trackedSeconds`),
  então nenhuma mudança foi necessária ali — múltiplos cronômetros
  simultâneos só significam múltiplas linhas acumulando tempo ao mesmo
  tempo, sem risco de um "roubar" o tempo do outro.

## Ícone do WhatsApp preenchido quando ativo + estratégias pra beber água (28/08)

- Pedido do Leandro: **"os icons do zap quando ativado deixa eles
  preenchidos, pintado de verde assim como é o sininho para ficar mais
  visível"**. `WhatsAppIcon` ganhou uma versão preenchida (mesmo
  padrão hand-drawn do `BellIcon.filled`, já que o pack só tem
  contorno) — usada no toggle de WhatsApp por refeição da Dieta.
- Segundo pedido, sobre o campo Água do painel do dia: **"vamos
  colocar um ícone de atenção e nas configurações um bloco: ideias
  para manter o consumo de água... por exemplo garrafa de 1L com
  borrachinha, cada litro reposiciono a borrachinha — seria legal
  poder revisitar as estratégias pra não se perder ou quando perder a
  rota"**.
  - Novo campo `Settings.waterStrategies` (texto livre), com um bloco
    dedicado dentro de Configurações → Painel do dia → Água ("Ideias
    para manter o consumo de água"), só visível quando o widget de
    Água está ligado.
  - No painel do dia, o rótulo "💧 Água" ganhou um ícone de atenção
    (`WarningIcon`, `Warning/Circle_Warning.svg` do pack) que abre o
    mesmo popover compacto do `CommentButton` — dá pra ler e editar as
    estratégias sem precisar ir em Configurações. `CommentButton`
    ganhou um prop `icon` opcional pra permitir essa reutilização com
    um ícone diferente do balão de comentário padrão.

## Limpeza visual: caixas de input sem contorno na Dieta, dias da semana menores (28/08)

- Pedido do Leandro, com prints comparando: **"retira os contornos das
  caixas, deixar mais limpo... anexo tbm mandei exemplo das caixa sem
  contornos que já fizemos ou com o contorno com bastante
  transparência"** e **"as marcações dos dias deixa eles menores uns
  20% — pode ficar pequeno não tem problema"**.
- Campos de texto/hora dentro dos cards de refeição da Dieta (nome,
  horário, "+ nome da refeição") perderam a caixa própria — mesmo
  padrão já usado em `.book-title-input`/`.reminder-title-input`/
  `.quickadd-input` (sem borda, sem fundo, o texto flutua direto no
  card).
- Textareas (plano da dieta, mensagem da refeição) e o campo de
  telefone do WhatsApp mantiveram uma borda, mas trocada pra
  `var(--border)` bem mais clara em vez de `var(--border-strong)`, e
  fundo transparente em vez de cinza — a opção "contorno com bastante
  transparência" que o Leandro ofereceu como alternativa pros campos
  que precisam ficar identificáveis como caixa de texto.
- Os chips de dia da semana no topo (SEG 24, TER 25...) ficaram ~20%
  menores (largura mínima 42px→34px, texto 10px→8px e 14px→11px,
  padding e raio proporcionalmente reduzidos) e a borda também ficou
  bem mais transparente.

## Dieta: canais de lembrete mais simples e balão de observação flutuante (28/08)

- Duas correções pedidas pelo Leandro depois de ver a tela funcionando:
  - **Balão de observação por refeição**: o ícone de comentário ficava
    solto ao lado do chip, ocupando espaço na linha. Pedido: *"quero
    esse mesmo sisteminha de balão nas refeições — ele fica no
    balãozinho branco anexo à tag, quando adicionar obs ele fica
    marcado a bolinha ou preenchido"* (mesmo visual já usado no chip
    de humor). Ajustado só no CSS: o `CommentButton` agora fica
    ancorado no canto do chip (círculo branco, borda e sombra), sem
    ocupar espaço extra na linha.
  - **Fluxo de WhatsApp confuso**: o texto *"Depois, marque o ícone de
    WhatsApp em cada refeição..."* descrevia um comportamento que não
    ficava claro na tela, e o botão por refeição usava um ícone de
    "enviar" genérico. Feedback: **"teria que ser mais simples,
    escolher: Onde quer ser lembrado: notificação dentro do app /
    notificação via WhatsApp — aí pode marcar onde quer. Se marcar no
    WhatsApp aí pede o telefone, sempre nas caixas de digitar tem que
    ter um confirmar pra confirmar que ficou registrado. Depois abaixo,
    quando cadastra as refeições, aí sim já fica sinalizado um ícone
    de lembrete no app e no WhatsApp, tipo ativa/desativa: sininho pro
    app, símbolo zap pro WhatsApp — e um pros dias, marcar os dias ou
    todos os dias."**
- Reescrito o topo da tela de Dieta: em vez de um yes/no de WhatsApp,
  agora é **"Onde quer ser lembrado?"** com duas caixinhas
  independentes — 🔔 notificação dentro do app (`Settings.dietAppOptIn`,
  novo campo) e novo ícone de WhatsApp (`Settings.dietWhatsappOptIn`,
  já existia). Marcando WhatsApp, aparece o campo de telefone — agora
  com botão **Confirmar** explícito (e Enter confirma também) em vez
  de só salvar no blur, mostrando "✓ Número salvo" depois de confirmado.
- Cada refeição cadastrada agora mostra dois ícones de ativa/desativa
  lado a lado — sino (lembrete no app, `DietMeal.active`) e o mesmo
  ícone de WhatsApp do topo (`DietMeal.notifyWhatsapp`) — em vez do
  toggle genérico + botão condicional de antes. Cada um fica
  desabilitado (acinzentado, com dica) se o canal correspondente
  estiver desligado lá em cima.
- Seletor de dias da semana da refeição ganhou um botão **"Todos"**
  explícito ao lado dos D S T Q Q S S, em vez de depender de deixar
  tudo vazio (removida a legenda "(vazio = todo dia)", que o Leandro
  não gostou).
- O aviso "🎯 Foco na dieta" (TimerNudges) agora respeita o novo
  `Settings.dietAppOptIn`: se a pessoa desligar notificação dentro do
  app, nenhum aviso de refeição aparece, independente do que estiver
  marcado em cada refeição.
- Ícone de WhatsApp novo (`WhatsAppIcon`, `icons.tsx`) é derivado do
  pack (mesmo path do `Chat_Circle.svg`, convertido pro padrão do
  projeto) — não existe um ícone de WhatsApp de verdade no pack, então
  reaproveitado o de "balão de conversa" mais próximo, sem desenhar
  do zero.

## Dieta: observação por refeição no check diário (28/08)

- Pedido do Leandro: um "balãozinho" de observação em cima de cada
  refeição (café da manhã, almoço, lanche, jantar...) no check diário
  — **"peguei nisso, comi mais disso...", "acho que valoriza tbm na
  hora de pedir a IA para fazer um resumo, ver onde está errando mais
  ou saindo do combinado"** — pedindo pra manter compacto, "igual está
  o balão da porcentagem".
- Reaproveitado o `CommentButton` que já existe pro campo de % (mesmo
  ícone/popover compacto, sem inventar componente novo): cada chip de
  refeição no painel do dia ganhou um `CommentButton` colado ao lado.
  Só ocupa espaço quando aberto; quando tem observação salva, o ícone
  fica marcado com um pontinho — mesmo padrão visual já usado no % e
  no humor.
- Dado novo: `DailyLog.dietMealNotes: Record<mealId, string>` — texto
  livre por refeição, por dia (nova coluna jsonb `diet_meal_notes` em
  `daily_logs`, migração `add_diet_meal_notes_to_daily_logs`). Leve:
  só grava quando o Leandro escreve algo, sem estrutura extra.
- Serve de matéria-prima pra quando a IA (FARO fase 2) puder resumir
  padrões e desvios da dieta — ainda não implementado, só o dado fica
  guardado desde já.

## Dieta: dias da semana nos lembretes de refeição (28/08)

- Pedido do Leandro: **"colocar tbm nos lembretes da dieta os dias
  para marcar DSTQQSS — as vezes a pessoa nao quer fazer no domingo
  ou nao ser lembrada no domingo entao é interessante termos essa
  opção tbm né?"** — mesma ideia já usada em Lembretes e Medicamentos.
- `DietMeal` ganhou `weekDays: number[] | null` (0=dom..6=sáb; `null`/
  vazio = todo dia). Nova coluna `week_days` em `diet_meals` (migração
  `add_week_days_to_diet_meals`).
- Cada card de refeição em Dieta agora mostra o mesmo seletor
  `weekday-picker` (D S T Q Q S S) usado em Lembretes/Medicamentos,
  logo abaixo do campo de mensagem.
- O aviso flutuante "🎯 Foco na dieta" (`TimerNudges.tsx`) só aparece
  nos dias marcados pra aquela refeição — não incomoda mais em dias
  excluídos (ex.: domingo).
- O checklist "não pulei" do painel do dia (`DailyLogPanel.tsx`) só
  lista as refeições válidas pro dia selecionado, pelo mesmo motivo —
  não faz sentido mostrar (e poder marcar) uma refeição que nem devia
  acontecer naquele dia da semana.

## Ajustes finos na Dieta + ícones em Configurações (28/08)

- **Checklist de refeições mais compacto**: o Leandro pediu pra tirar
  os chips de "não pulei" de baixo, num bloco próprio, e colocar do
  lado do campo de % de fidelidade. Agora é uma linha só, flex-wrap:
  `[% input] [%] [💬] [0/4] [chip][chip][chip][chip]`.
- **Removido o botão "Marquei" do aviso "Foco na dieta"**: marcar a
  refeição como feita passa a acontecer só pelos chips do painel do
  dia — o aviso flutuante (`TimerNudges.tsx`) não precisa mais
  duplicar essa ação.
- **WhatsApp vira opt-in de verdade, não botão solto**: antes, o aviso
  de cada refeição sempre tinha um ícone de "enviar por WhatsApp"
  manual. O Leandro corrigiu o fluxo: agora tem uma pergunta explícita
  na tela de Dieta — "Quer ser avisado no seu WhatsApp sobre sua
  dieta?" (`Settings.dietWhatsappOptIn`). Se sim, aparece o campo pra
  confirmar o número (reaproveita `Settings.notifyPhone`, já existia
  pro Perfil) — e só depois disso cada refeição ganha um ícone de
  WhatsApp clicável pra marcar quais devem avisar por lá
  (`DietMeal.notifyWhatsapp`). O aviso "Foco na dieta" só mostra o
  botão de enviar quando as duas condições batem (opt-in geral E
  aquela refeição marcada).
  - **Limitação que continua valendo**: isso ainda é envio manual via
    link `wa.me` (o Leandro precisa clicar) — não é notificação
    automática de verdade. Não dá pra abrir o WhatsApp sozinho quando
    o app não está aberto/em foco (bloqueio de pop-up do navegador
    pra chamadas fora de um clique direto, e não existe integração
    com WhatsApp Business API ainda — esse é o item grande já
    registrado no backlog). O que mudou aqui foi só a
    **configuração de quais refeições participam**, não o mecanismo
    de envio em si.
- **Ícones nas caixas de Configurações**: as caixas colapsáveis
  (Tags da tarefa, Status de tarefa, Painel de horas, Painel do dia)
  ganharam um ícone pequeno ao lado do título, no mesmo espírito visual
  do menu lateral. Novo `TagIcon` (do pack, `Interface/Tag.svg`);
  Status de tarefa reaproveita `FlagIcon`; Painel de horas reaproveita
  `ClockIcon`; Painel do dia reaproveita `HomeIcon`.

## Dieta ganha item próprio no menu lateral (28/08)

- O Leandro pediu pra Dieta ter entrada própria no menu lateral, igual
  Livros/Lembretes/Medicamentos/Checklists, em vez de ficar só dentro
  de Configurações. Movido: a caixa "Dieta" (plano + refeições) saiu
  de `SettingsView.tsx` e virou tela própria `DietView.tsx`, com o
  mesmo padrão de cabeçalho/voltar das outras (RemindersView etc.).
  Configurações mantém só o toggle liga/desliga do widget de
  fidelidade no painel do dia (isso é cross-cutting, faz sentido ficar
  lá — a configuração do conteúdo da dieta em si, não).
- **Novo ícone `MealIcon`** (garfo + faca) — exceção desenhada à mão,
  documentada aqui porque o pack de ícones (`design/icon-pack/`) não
  tem nada de comida/refeição/nutrição em nenhuma categoria (conferido
  em todas as pastas).

## Dieta: refeições configuráveis, aviso "Foco na dieta" e check diário (28/08)

- **Motivação (conversa longa com o Leandro)**: ele descreveu a
  realidade — 3 refeições fixas na dieta (café da manhã, café da
  tarde/whey, jantar), cada uma com horário e conteúdo próprios que
  precisam de lembrete personalizado, e o desejo de acompanhar isso de
  forma simples no painel.
- **Cadastro do plano** (Configurações → caixa "Dieta"): campo de texto
  livre (`Settings.dietPlan`) pra colar o plano/receitas/divisão de
  macros — sem estrutura, só guardar o texto.
- **Refeições configuráveis** (nova tabela `diet_meals`, mesmo modelo
  de Medicamentos): cada refeição tem nome, horário e uma **mensagem
  livre** — o campo tem a dica exata que o Leandro pediu: "Escreva
  aqui como quer receber o texto do seu lembrete — pode ser só o
  título, as calorias, a divisão da dieta ou a refeição descrita para
  esse horário." Não existe um toggle separado "cardápio vs. só
  horário" — o próprio conteúdo do campo decide isso (vazio = só o
  nome da refeição no aviso; preenchido = aparece o texto inteiro).
  Cada refeição tem ativo/inativo, igual Medicamentos.
- **Aviso "🎯 Foco na dieta"** (`TimerNudges.tsx`, mesmo mecanismo dos
  avisos de reunião/lembrete): quando o horário da refeição chega,
  aparece um card no canto com o nome + mensagem da refeição, e 3
  ações — **Marquei** (marca "não pulei" no dia), **enviar por
  WhatsApp** (ícone de enviar, abre `wa.me` com o texto da refeição —
  sempre manual, nunca automático, mesmo padrão já usado em
  Checklists) e dispensar. Fica visível até ser marcado ou dispensado
  (sem expirar sozinho).
- **Check "não pulei" ≠ fidelidade** — correção importante que o
  Leandro fez durante a conversa: marcar a refeição só confirma que
  ela aconteceu (não foi pulada), **não** que foi seguida certinho
  (podia ter comido mais, menos ou algo fora do combinado). Por isso:
  - Novo campo `DailyLog.dietMealsChecked: string[]` (ids das
    refeições marcadas no dia) alimenta só um contador visual
    "X/Y refeições feitas" no painel do dia, ao lado do campo de
    fidelidade.
  - O campo de **fidelidade (%)** continua exatamente como antes —
    manual, avaliado pelo Leandro, **sem** o app tentar calculá-lo a
    partir dos checks. As duas coisas ficam lado a lado mas
    independentes de propósito.
- **Limitação, não escondida**: mesma ressalva de Lembretes/Medicamentos
  — os avisos são só dentro do app (aba aberta), não notificação
  push real. "Enviar por WhatsApp" é sempre uma ação manual do
  Leandro (escolhe o destino na hora via `wa.me`), nunca automático —
  decisão explícita dele pra não virar "200 mil coisas" por dia.
  Categorias de lembrete liga/desliga (Medicamentos, Dieta, Lembretes
  gerais) ficaram combinadas na conversa mas **não implementadas
  ainda** — próximo passo se sentir necessidade na prática.

## Lembretes: repetição por dia da semana + tag "Recorrente" (28/08)

- **Pedido do Leandro**: campo de repetição por dia da semana nos
  Lembretes (bolinhas/quadradinhos D S T Q Q S S), motivado por um caso
  real — "trocar filtro piscina" acontece 2x por semana, não faz
  sentido só uma data fixa ou "toda semana" genérico.
- Novo campo `Reminder.weekDays: number[] | null` (0=dom..6=sáb),
  **mesmo padrão já usado em Medicamentos** — reaproveitado o
  componente visual `.weekday-picker`/`.weekday-btn` que já existia.
  Fica no mesmo popover de data/hora do lembrete, funciona
  independente de ter uma data marcada (dá pra só marcar os dias, sem
  data fixa nenhuma).
- **Tag "Recorrente"**: qualquer lembrete com `repeat !== "none"` OU
  `weekDays` marcado agora mostra um chip "Recorrente" na lista (era só
  um ícone pequeno antes, específico de `repeat`) — pedido explícito do
  Leandro pra conseguir olhar uma lista cheia e diferenciar o que é
  recorrente do que é pontual.
- **Limitação importante, não escondida**: assim como em Medicamentos,
  isso é **informativo por enquanto** — marcar `weekDays` não faz o
  lembrete recriar sozinho toda semana nem reseta automaticamente
  quando chega o próximo dia marcado. O campo `done` continua sendo um
  boolean único (concluído ou não), sem histórico por dia. Pra virar
  de verdade um lembrete que "volta sozinho" a cada Ter/Qui (resetando
  o check a cada ocorrência), precisaria de um sistema de
  acompanhamento por data como o dos Hábitos/Blocos fixos (`DayLog` por
  dia) — não implementado ainda, é a evolução natural se o Leandro
  sentir falta na prática.

## Cronômetro mostrava só a sessão atual, parecia "esquecer" tempo anterior (28/08)

- **Relato do Leandro**: deu play numa tarefa ("Tratar piscina"), pausou,
  depois deu play de novo — esperava ver o tempo somando (sessão 1 +
  sessão 2), mas o relógio parecia mostrar só a última sessão do zero.
- **Investigação**: conferi os dados no banco — `stopActiveTimer` (em
  `use-board.ts`) já soma corretamente (`t.trackedSeconds + elapsed`) e
  persiste o total sempre que o play é pausado, então o dado acumulado
  em si não estava se perdendo. O problema era só de **exibição**: o
  relógio ao vivo no botão de play (`TimerButton.tsx`,
  `useElapsedSeconds`) mostrava apenas o tempo decorrido *desde o
  início da sessão atual* — ao apertar play de novo, ele reiniciava
  visualmente do zero, dando a impressão de que o tempo anterior tinha
  sumido, mesmo que fosse continuar somando certinho ao pausar.
- **Correção**: `TimerButton` e `ActiveTimerBadge` agora somam o tempo
  já acumulado do item (`trackedSeconds` da tarefa, ou do log do dia
  pra hábito/bloco) com o tempo da sessão atual — o relógio ao vivo
  sempre mostra o **total acumulado**, não reinicia do zero a cada play.

## Blocos fixos: clicar num dia já marcado não apaga mais (28/08)

- **Bug relatado pelo Leandro**: marcou o horário de almoço pelo play,
  depois clicou de novo no bloquinho verde só pra ver quanto tempo
  tinha gastado — e isso **desmarcava** o dia na hora (`RecurringRow`
  em `RecurringSection.tsx`: clicar numa célula já `done`, sem opções
  de nota, chamava `board.clearRecurringDay` direto no clique).
- **Correção**: clicar numa célula já marcada agora abre um popover de
  **visualização** (`DayViewPopover`) mostrando o tempo registrado (e a
  nota, se tiver) — não mexe em nada sozinho. De lá, dois botões
  explícitos: lápis **Editar** (abre o popover de edição já existente,
  pré-preenchido, pra ajustar o valor) ou lixeira **Desmarcar** (aí sim
  limpa o dia, mas é uma ação deliberada, não um efeito colateral do
  clique). Blocos com opções de nota (`entriesMode`, ex.: múltiplas
  entradas por dia) não foram afetados — já abriam um popover de lista
  em vez de limpar direto.

## Iniciar reunião / avisos de timer (28/08)

- **Motivação**: o Leandro quer que o FARO monitore o tempo de verdade
  — inclusive reuniões que ele não coloca na agenda com antecedência.
  Ideia dele: registrar o tempo mesmo assim, com o mínimo de fricção.
- **Botão "Reunião" na topbar** (`MeetingButton.tsx`, ao lado do badge
  de cronômetro ativo): clica, escolhe uma **previsão de duração**
  (15/30/40min ou 1h) e digita o nome — cria uma tarefa pra hoje
  (categoria Trabalho, horário = agora) e já **inicia o cronômetro na
  hora**, sem passos extras. Reaproveita 100% a infra de timer que já
  existia pros Blocos fixos/Hábitos (`toggleTimer`/`ActiveTimer`).
  - Novo campo `Task.expectedDurationMin` (`expected_duration_min` no
    banco) guarda essa previsão — só usado internamente pro aviso
    abaixo, não aparece na tabela de tarefas.
- **Aviso quando passa do previsto** (`TimerNudges.tsx`): enquanto o
  cronômetro de uma tarefa com previsão de duração está rodando, o
  app confere a cada 20s se já passou do tempo previsto. Quando passa,
  aparece um card no canto inferior direito perguntando se a reunião
  terminou, com 3 ações: **Concluir** (para o cronômetro e marca a
  tarefa como concluída, usando o primeiro status com "conclui a
  tarefa" marcado), **+15min** (empurra a previsão pra frente, o aviso
  some e só volta se passar de novo) ou dispensar (só fecha o card,
  sem mexer no cronômetro).
- **Aviso 5min antes de tarefas com horário** — pedido do Leandro:
  "o que tiver na agenda já registrado, mandar lembrete 5min antes pra
  iniciar o play". Mesmo componente `TimerNudges.tsx`: confere a cada
  20s se alguma tarefa de hoje com horário definido (e ainda não
  concluída, sem cronômetro rodando) está a até 5min de começar —
  aparece outro card com botão "Iniciar", que já dispara o cronômetro
  daquela tarefa direto.
  - **Limitação importante, não escondida**: isso é um aviso *dentro
    do app*, não uma notificação de verdade do sistema/navegador — só
    funciona enquanto a aba do FARO está aberta. Notificação real
    (mesmo com o app fechado) precisa de service worker + permissão do
    navegador, que é o item 🔴 "Notificações push de lembretes" já
    registrado no backlog — ainda não implementado, mesma dependência.
- **Combinado como próximo passo (ainda não implementado)**: quando a
  sincronização com o Google Agenda existir (🔴 backlog), os eventos
  de reunião já cadastrados lá poderiam disparar esse mesmo aviso de
  5min automaticamente, sem precisar que o Leandro cadastre a tarefa
  manualmente antes.

## Segunda tag, duração --:--, e Lixeira de verdade (28/08)

- **Segunda tag em vez de categoria "Reunião" sozinha**: o Leandro
  percebeu que trocar a categoria pra "Reunião" fazia o tempo sumir do
  relatório de Trabalho (categoria é campo único, mutuamente exclusivo,
  usado pro "Tempo por categoria" do Dashboard). Pensamos junto e a
  solução foi: `Task.category2` — uma segunda tag **opcional**, que
  não mexe no relatório (o gráfico de pizza continua somando só por
  `category`, então não tem contagem dupla). O botão Reunião agora cria
  a tarefa com `category: "trabalho"` + `category2: "reuniao"` — os
  dois chips aparecem juntos na linha. Também dá pra adicionar a
  segunda tag à mão em qualquer tarefa (editar → "+ segunda tag").
  Categoria continua sendo a única coisa que entra no relatório —
  de propósito, pra não "roubar" o Trabalho quando também é reunião.
  - Novo campo em `TaskSeries.category2` também, pra tarefas recorrentes
    manterem a segunda tag nas próximas ocorrências.
- **Duração no estilo "--:--"**: o popover do botão Reunião trocou o
  campo numérico solto por um `<input type="time">` nativo (mostra
  "--:--" vazio, dá pra digitar ou usar as setinhas/scroll de cada
  parte) — interpretado como duração HH:MM em vez de horário do
  relógio. Os chips (15/30/40min, 1h/1h30/2h) continuam ao lado pra
  atalho rápido; escolher um chip também preenche o input.
- **Lixeira de verdade**: excluir uma tarefa agora é "soft delete" —
  marca `deleted_at` no banco em vez de apagar a linha, e ela sai das
  telas normais mas não desaparece de vez. Pra recuperar: no campo de
  busca da topbar, seletor de escopo → **Lixeira** (mostra tudo que
  foi excluído, com o campo de busca filtrando por título se digitar
  algo). Cada item tem **Restaurar** (volta pra lista normal) ou o
  ícone de lixeira pra **excluir de vez** (aí sim é definitivo, com
  confirmação via `askConfirm`).
  - `board.state.trashedTasks` é carregado à parte na inicialização
    (`deleted_at is null` pras tarefas normais, `not null` pra
    lixeira) — todo o resto do app (dia, semana, dashboard, busca
    normal) nunca vê tarefa excluída, sem precisar filtrar em cada
    tela.
  - **Só em Tarefas por enquanto** — mesma ressalva de antes, dá pra
    estender Lembretes/Checklists/etc. se precisar.
  - **Bug corrigido no mesmo dia**: o popover de busca só abria se
    tivesse texto digitado (`onFocus` só chamava `updatePos()` quando
    `query.trim()`) — como o seletor de escopo (onde fica "Lixeira")
    mora dentro desse popover, não tinha como abrir "Lixeira" sem
    digitar algo antes, ficava inacessível. Corrigido: o popover agora
    abre em qualquer foco no campo de busca, com o seletor de escopo
    sempre visível; sem query e fora da Lixeira mostra só "Digite pra
    buscar...".
  - **Item próprio no menu lateral**: o Leandro pediu um jeito mais
    direto de chegar na Lixeira do que só pela busca — novo item
    "Lixeira" no rodapé do menu lateral (junto de Configurações),
    abrindo uma tela dedicada (`TrashView.tsx`) que já lista tudo que
    foi excluído (sem precisar digitar nada), com Restaurar por item e
    um botão **"Esvaziar lixeira"** no topo que apaga tudo de vez (com
    confirmação, mostrando quantos itens). O escopo "Lixeira" na busca
    continua existindo também, útil pra achar um item específico pelo
    nome rapidinho.

## Ajustes no botão Reunião + confirmação de exclusão (28/08)

- **Feedback do Leandro testando o botão Reunião**: gostou, mas pediu
  3 ajustes.
  1. **Tag "Reunião"**: nova categoria `reuniao` (junto de
     Trabalho/Estudo/Dev/Saúde/Pessoal/Família), com cor própria e chip
     igual às outras. `startMeeting` já cria a tarefa com essa
     categoria — fica visível na tabela mesmo sem escrever "reunião" na
     descrição. Como qualquer categoria, também pode ser escolhida à
     mão em qualquer tarefa (editar tarefa → categoria), e a cor é
     customizável em Configurações como as outras.
  2. **Duração maior que 1h**: chips do popover de Reunião ganharam
     1h30 e 2h, e um campo numérico ao lado ("outro (min)") pra digitar
     qualquer valor — antes só ia até 1h fixo.
  3. **Confirmação antes de excluir tarefa**: o Leandro apagou uma
     tarefa sem querer clicando na lixeira sem querer. Antes, deletar
     uma tarefa avulsa (sem repetição) era instantâneo, sem
     confirmação — só tarefas de série passavam pelo modal de escopo.
     Agora qualquer exclusão de tarefa avulsa abre um modal "Excluir a
     tarefa '...'? Essa ação não pode ser desfeita." com
     Cancelar/Excluir, reaproveitando a mesma estrutura de modal do
     `ScopeModal` (`ConfirmModal.tsx`, `askConfirm` no board-context).
     **Só foi aplicado em Tarefas por enquanto** — os outros botões de
     lixeira do app (Lembretes, Checklists, Medicamentos, Hábitos/
     Blocos) continuam sem confirmação; dá pra estender o mesmo
     `askConfirm` pra eles rapidinho se o Leandro quiser.

## Aviso antecipado em Lembretes (28/08)

- **Pedido do Leandro**: campo "adicionar aviso" no lembrete, pra poder
  marcar minutos ou dias antes da data/hora do lembrete.
- Novo campo `Reminder.alertMinutesBefore` (`alert_minutes_before` no
  banco, minutos) — opcional, só aparece quando o lembrete tem data.
  Selecionado por presets no popover de data (mesmo popover onde já dá
  pra escolher data/hora/repetição): Sem aviso, 10min, 30min, 1h, 1 dia,
  2 dias ou 1 semana antes.
- **Entrega do aviso**: reaproveita o mesmo mecanismo de card no canto
  inferior direito do `TimerNudges.tsx` (mesmo componente dos avisos de
  reunião) — quando o horário calculado (data+hora do lembrete menos o
  aviso escolhido) chega, aparece um card com o título do lembrete e
  botão **Concluir** (marca o lembrete como feito) ou dispensar.
  - Lógica de janela em `src/lib/board/reminder-alerts.ts`
    (`isReminderAlerting`): considera o lembrete "avisando" desde
    `data+hora - aviso` até `data+hora` (lembrete sem hora usa 23:59 do
    dia como alvo, então o aviso cobre o dia inteiro até o fim dele).
  - Mesma limitação já documentada acima pro aviso de reunião: é um
    aviso *dentro do app*, não notificação push real — precisa da aba
    aberta. O ícone de sino/badge na topbar continua baseado só na data
    (hoje/atrasado), não foi alterado por esse aviso antecipado.

Decisão: sair de pills soltas no topo (Hoje/Semana/Dashboard/Configurações)
para um menu lateral (ícone de hambúrguer no topbar → gaveta que desliza
da esquerda). Motivo: muita coisa nova vai entrar como seção própria (ver
backlog abaixo) e não cabe mais como pill no topo.

Estado atual (implementado): gaveta com Painel / Semana / Dashboard /
Livros / Configurações, mais uma seção "Em breve" com Medicamentos /
Lembretes como itens desabilitados (só pra sinalizar o que vem por aí).
As pills do topo continuam funcionando também — não foram removidas.

Próximo passo (ainda não feito): opção de escolher o que aparece na tela
principal ou não — um "dashboard configurável" na mesma linha do sistema
de feature flags que já existe pra água/dieta/sono/humor
(`OPTIONAL_FEATURES` em `src/lib/types.ts`).

## Seções novas que vão morar no menu lateral (specs)

### Lista de livros — implementado

- Estados: **Para ler** → **Lendo** → **Finalizado** (`BooksView.tsx`,
  tabela `books`). Cada livro tem título editável, seletor de estado, e
  um ícone de comentário pra resumo/insights.
- **Redesign (pedido do Leandro, referência ClickUp)**: era 3 seções
  separadas em cards grandes — trocado por **uma lista única**, contida
  (largura máx. 640px, não estica a tela toda — mesma lógica dos blocos
  de referência tipo Hábitos/dieta), agrupada por status com cabeçalhos
  recolhíveis estilo ClickUp (pill colorida + contagem, ex. "LENDO 3"),
  separados por linhas finas e simples em vez de cards com borda.
- **Cores de status** (decisão explícita do Leandro): 🟢 verde =
  Finalizado (lido), 🟠 laranja = Para ler, 🟡 amarelo = Lendo. Aplicado
  tanto na pill do cabeçalho de grupo quanto no seletor de status de
  cada linha (substituiu o `<select>` nativo por um pill colorido com
  dropdown, no mesmo padrão do `StatusPicker` de tarefas).
- O campo de insights abre como uma "folha de documento" — modal maior
  (não mais popover pequeno) com textarea espaçosa, pensado pra escrever
  resumos de verdade, não só uma nota rápida.
- **Pendente**: o resumo/insights ainda não vira conteúdo de
  "inspiração" em nenhum outro lugar do painel — por enquanto só fica
  guardado no livro. Puxar isso pro dashboard/home é trabalho futuro,
  onde exatamente ainda não foi definido.
- Lista real do Leandro já foi importada (45 livros: 21 finalizados, 8
  lendo, 16 para ler), a partir de um board que ele já mantinha fora do
  app. Os "para ler" são todos livros que ele já tem fisicamente — não
  precisa de um passo de "aquisição" separado.
- **Ideia nova do Leandro**: com os dados de livros + insights + humor
  (e o que ele estiver buscando no momento), o app deveria ajudar a
  **escolher o próximo livro de acordo com o momento de vida da
  pessoa**. Isso é IA raciocinando sobre os dados, não é filtro/UI —
  entra no backlog 🔴 como item próprio (ver abaixo), relacionado mas
  distinto da "IA de distribuição de tarefas".
- **Data nos livros** (pra dar pra cruzar livro × período de vida): só
  `lendo` tem um campo de **data de início** (`started_at`). Livros
  `finalizado` **não têm data** — decisão do Leandro: já foram lidos,
  não precisa registrar quando. `para_ler` também não tem data (ainda
  não começou). (Chegou a existir um campo de ano de conclusão pros
  finalizados; removido a pedido dele.)

### Medicamentos

- **Spec capturada (27/08)**: não é uma lista de remédios qualquer —
  é focado em **lembrete/rotina de tomar o remédio no horário certo**,
  não em ficha de medicação.
  - Cada medicamento: nome, **horário fixo** (mesmo horário todo dia —
    um horário por cadastro; se precisar de várias doses/dia, cadastra
    o mesmo remédio mais de uma vez com horários diferentes, por
    enquanto).
  - **Ativo/inativo**: toggle manual, tipo liga/desliga.
  - **Duração opcional**: dá pra cadastrar "por X dias" (ex.:
    antibiótico por 10 dias) — passado esse prazo a partir da data de
    início, desativa **sozinho**, sem precisar lembrar de desligar na
    mão. Sem duração definida = fica ativo até desativar manualmente
    (remédio de uso contínuo).
  - **Notificação**: a ideia é a mensagem chegar no **WhatsApp** na
    hora certa ("Hora de tomar seu remédio X...") — mesma dependência
    já registrada no backlog de Lembretes (WhatsApp Business API/
    Twilio, conta Business verificada, aprovação da Meta). Enquanto
    isso não existir, o comportamento é igual ao dos Lembretes hoje:
    visível na tela, sem alarme de verdade.
- **Implementado (27/08), reestruturado no mesmo dia** depois do
  Leandro explicar melhor o caso de uso real: dois grupos —
  **Temporários** (organizados por motivo/tratamento) e **Recorrentes**
  (lista solta, uso contínuo).
  - **Temporários**: cadastra primeiro o **motivo** (`MedicationGroup`,
    tabela `medication_groups` — ex.: "Tratamento sinusite"), depois os
    remédios dentro dele (`medications.group_id` aponta pro grupo). O
    grupo tem observação geral, período (início/término, ver abaixo —
    desativa o tratamento inteiro sozinho quando expira) e um seletor
    **"Mesmo horário" vs "Horário por remédio"**: mesmo horário = um
    horário só, vale pra todos os remédios do grupo (`shared_time`);
    por remédio = cada um tem o seu. Rótulos escritos por extenso nos
    botões (não só no tooltip) depois que o Leandro achou confuso
    "Único/Individual" sem explicação.
  - **Período (início/término)**: o popover de horário mostra dois
    campos de data — "Início" e "Término" — em vez de só "duração em
    dias" (mudança pedida pelo Leandro; internamente ainda calcula e
    guarda como `startDate` + `durationDays`, só a UI que virou dois
    seletores de data). Vale tanto pro grupo quanto pra cada remédio.
  - **Cada remédio** (temporário ou recorrente) tem, além do nome:
    observação própria (dosagem/instruções, via `CommentButton`
    reaproveitado), e **período próprio** — independente da
    duração do grupo, porque remédios de um mesmo tratamento podem
    parar em dias diferentes (ex.: antibiótico 7 dias + spray nasal 14
    dias dentro do mesmo tratamento de sinusite). Cada remédio também
    tem seu próprio ativo/inativo (`ToggleSwitch`), além do ativo/
    inativo do grupo.
  - **Recorrentes**: lista solta (sem grupo, `group_id` null) — nome,
    horário, observação, duração opcional, ativo/inativo. Uso contínuo
    por padrão (sem duração cadastrada = sem prazo pra parar).
  - **Desativação automática**: calculada no carregamento do board
    (`use-board.ts`, dentro de `load()`) — roda tanto pra grupos quanto
    pra remédios individuais, cada um com seu próprio `startDate` +
    `durationDays`; grava `active:false` no banco quando expira (não é
    só visual).
  - Ícone de horário: `ClockIcon`, novo, do pack (`Calendar/Clock.svg`).
  - Ainda sem bloco/atalho na home (diferente de Lembretes) — só a
    tela própria por enquanto. Notificação via WhatsApp segue como
    dependência futura (ver acima).
  - **Dias da semana (27/08)**: pedido do Leandro — "tenho um remédio
    que vou tomar somente 4x na semana", ou seja, nem todo remédio é
    diário. Cada remédio (`medications.week_days`, `integer[]` novo no
    banco) ganhou um seletor de dias no mesmo popover de horário —
    botões redondos D/S/T/Q/Q/S/S, clica pra marcar os dias em que
    toma. Vazio (nenhum marcado) ou todos os 7 marcados = mesmo
    comportamento de antes, remédio diário (não guarda restrição). Só
    ficou disponível no nível do remédio individual (`MedicationRow`),
    não no horário do grupo/tratamento inteiro — não fazia sentido pra
    tratamento curto tipo antibiótico. Ainda não afeta a desativação
    automática nem gera lembrete de verdade (mesma dependência de
    WhatsApp de sempre) — por enquanto é só informativo, mostra os dias
    junto do horário no rótulo do botão (ex.: "08:00 · SEG,QUA,SEX").

### Lembretes

- Implementado (`RemindersView.tsx`, tabela `reminders`), acessível pelo
  menu lateral (junto de Livros).
- Lista única com "+ Adicionar lembrete", cada item com: checkbox de
  concluído (risca o texto), título editável, ícone de repetição
  (quando tem), botão de data colapsável (mesmo padrão do
  `BookStartDateButton`) e excluir. Pendentes e concluídos ficam em
  cards separados (mesmo estilo dos grupos de Livros).
- Data é opcional (`remind_date`, null = sem data). Horário
  (`remind_time`, campo `<input type="time">`) e repetição (`repeat`:
  nenhuma/diária/semanal/mensal/anual — reaproveita o mesmo tipo
  `Repeat` já usado nas tarefas) só ficam disponíveis quando existe uma
  data definida, já que os dois precisam de uma âncora — sem data, o
  horário fica vazio e a repetição é sempre "nenhuma".
- Repetição por enquanto é só metadado (mostra o ícone, não gera
  múltiplas ocorrências futuras automaticamente) — isso e a sincronia
  com o Google Agenda (item 🔴 abaixo) ficam pra uma fase 2.
- Classes CSS dos cards (`.narrow-list`, `.list-quickadd-card`,
  `.list-card`) foram generalizadas a partir das de Livros, pra dar
  pra reusar em Medicamentos também quando chegar a vez.
- **Bloco na página principal**: pedido do Leandro pra dar visibilidade
  sem precisar abrir a tela de Lembretes. Primeira versão era uma seção
  inteira fixa no meio da página — ficou "sumida"/perdida entre Hábitos
  e Blocos fixos. Trocado por um **botão sempre visível** no topo do
  Painel (linha da faixa de dias, junto de Hoje/Semana/Dashboard):
  ícone de sino + "Lembretes", com uma **bolinha de atenção** que
  aparece só quando tem pendência — amarela se tem lembrete pra hoje,
  vermelha se tem algo atrasado. Clicar abre um popover compacto com
  "+ Adicionar" rápido, a lista de pendentes e um link "Ver todos" que
  leva pra tela cheia. Reaproveita o mesmo `ReminderRow` da tela cheia
  (`RemindersButton` em `RemindersView.tsx`) — sem duplicar lógica.
- **Hábitos e Blocos fixos lado a lado**: pedido do Leandro pra
  economizar espaço vertical na home — as duas seções agora ficam em
  duas colunas (`.habits-blocks-row`, grid 1fr 1fr) em telas largas;
  em telas estreitas (≤640px, mesmo ponto de corte já usado no resto
  do app) volta a empilhar em uma coluna só.
- **Como o lembrete "avisa" (resposta pro Leandro)**: hoje não existe
  alarme/notificação de verdade — o lembrete só fica visível (na tela
  de Lembretes e agora também no bloco do Painel) e ganha destaque
  visual quando a data chega: linha fica avermelhada se **atrasado**,
  amarela se é **hoje**. Não há aviso automático "na hora marcada"
  (nem som, nem notificação push) — isso exigiria um pedaço de
  infraestrutura novo (service worker + permissão de notificação do
  navegador + algum gatilho agendado rodando no servidor, já que o
  Vercel não roda nada em background sozinho). Virou item 🔴 separado
  no backlog ("Notificações push de lembretes"), distinto da sync com
  Google Agenda.
  - **Confirmado pelo Leandro**: quer notificação de verdade, sim —
    mas fica anotado pra implementar depois, não é pra começar agora.
  - **Ideal (nova ideia do Leandro)**: o lembrete chegar também por
    WhatsApp, se der pra fazer. Isso é uma integração à parte da
    notificação push do navegador — precisaria de uma API de WhatsApp
    (ex.: WhatsApp Business API/Twilio) enviando mensagem no horário
    do lembrete. Anotado como parte do mesmo item de backlog, mas é
    tecnicamente outra peça (fora do que o navegador consegue fazer
    sozinho).
  - **Sonho do Leandro (favorito dele)**: em vez de só mensagem, o
    **telefone tocar de verdade** — uma ligação via WhatsApp na hora
    do lembrete. Ele mesmo não sabe se dá pra fazer; verificamos:
    **dá, sim** — existe a WhatsApp Business Calling API, que permite
    a um número de WhatsApp Business iniciar chamada de voz pro
    usuário. É bem mais avançado que mandar mensagem: precisa de conta
    WhatsApp Business verificada, aprovação da Meta pra usar chamadas,
    e tem custo por minuto de ligação (diferente de mensagem, que tem
    janela gratuita). Fica marcado como o item mais ambicioso dentro
    de "Notificações de lembrete" — não começar sem confirmação
    explícita do Leandro, até pelo custo envolvido.
- **Sininho colorido em vez de bolinha (28/08)**: no atalho "Lembretes"
  da home, o aviso de pendência não é mais uma bolinha na frente do
  texto — agora o próprio ícone de sino fica dentro de um círculo
  preenchido: amarelo (`--book-yellow`) se tem lembrete pra hoje,
  vermelho (`--danger`) se tem algo atrasado (mesma prioridade visual
  de antes — atrasado "ganha" de pendente hoje). Pedido do Leandro,
  mais direto visualmente.
  - **Ajuste (28/08)**: o Leandro pediu além do preenchimento, um
    número pequeno em cima do sino com a quantidade de lembretes —
    "como se fosse número de notificações". Badge vermelho no canto
    (`.reminders-btn-count`), mostra a contagem (atrasados, se houver
    algum; senão os de hoje), com "9+" acima de 9 pra não estourar o
    tamanho do badge.
  - **Correção (28/08)**: o círculo colorido em volta do sino não era
    o que o Leandro queria — ele quis dizer o **ícone do sino em si
    preenchido/pintado por dentro** (não "envolto numa bola"), vazado
    (só contorno) quando não tem nada pendente. Como o pack de ícones
    não tem uma versão sólida do sino (só contorno, igual todo o
    resto do pack), desenhado um `BellIcon` preenchido como exceção
    (`filled?: boolean`, mesmo padrão do `BoltIcon`/`PillIcon`) — usa
    o desenho clássico de sino de notificação preenchido, sem o
    círculo de fundo. O badge numérico no canto continua.

## Decisões de design (visual)

- Referência: ClickUp (discreto, ícones sem cor exceto pra indicar
  estado, toggles deslizantes reais, bordas finas, linhas em cartão
  compacto) + etiquetas estilo iOS (swatches de cor redondos, não
  quadrados).
- Bolinhas de status de tarefa: **sempre preenchidas com a cor**, não só
  quando "conclui a tarefa" — mais simples que a referência literal do
  ClickUp; decisão explícita do Leandro ("até prefiro assim").
- **Bandeira de prioridade clicável (28/08)**: clicar direto na
  bandeirinha da tabela de tarefas cicla a prioridade sem precisar
  abrir a tarefa — Média → Alta → Baixa → Média (`setPriority` em
  `use-board.ts`, direto por linha, sem passar pelo fluxo de edição
  nem pelo prompt de escopo de recorrência, igual os raios de
  velocidade já faziam). A cor de "Baixa prioridade" mudou de cinza
  (`#9C9CA5`) pra verde (mesmo tom de `--success`) — antes tinha só
  azul/vermelho, cinza parecia "sem prioridade"; agora as 3 cores do
  ciclo (azul/vermelho/verde) ficam claramente diferentes, do jeito
  que o Leandro descreveu o ciclo esperado.
- Campos de comentário/observação (dieta, humor): ficam fechados como um
  ícone de balão; abrir um comentário existente mostra uma bolinha de
  notificação no ícone; salvar fecha de volta. Não deixar caixa de texto
  aberta por padrão.
- Dia marcado como concluído em Hábitos/Blocos fixos usa uma cor própria
  (`#2A9D8F`, `.habit-cell.done`), não o `--success` genérico do resto do
  app — testados antes `--success` padrão e depois `#9BFAB0`, nenhum
  agradou; `#2A9D8F` foi a escolha final do Leandro.
- Faixa de dias da semana (topo do Painel): fica esticada preenchendo o
  espaço disponível (não compacta) — já tentamos compactar pra abrir
  espaço pro botão de Lembretes, mas o Leandro preferiu do jeito
  original. Revisitar se a barra de botões do topo ficar apertada
  conforme mais coisas forem entrando ali.
- **Revisão das cores amarelas do app**: Leandro queria trocar o
  amarelo usado em vários pontos (aviso "falta registrar", chip
  "Rápidas primeiro" ativo, badge de velocidade de execução).
  - Badge "+++" de velocidade (coluna "Vel.Ex") virou **3 ícones
    clicáveis** (contorno vazio, preenchidos até o clicado — não cicla
    mais + → ++ → +++, clica direto no Nº ícone pra setar, ou no mesmo
    pra zerar). Passou primeiro por estrelas (`StarIcon`, do pack) e
    depois virou **raio** (`BoltIcon` em `icons.tsx`, `QuickBolts` em
    `TaskRow.tsx`) — o pack não tem nenhum ícone de raio/lightning
    (conferido nos 442 arquivos), então esse é desenhado à mão como
    exceção à regra fixa, igual o `PillIcon`.
  - **Cor**: Leandro mandou um ícone de referência (triângulo de
    aviso) com o tom de amarelo/dourado que queria. Sem acesso ao
    arquivo exato (só viu a imagem no chat, sem conseguir extrair o
    pixel), aplicado por estimativa visual: `--book-yellow` mudou de
    `#C99A0A` (claro) / `#E8C547` (escuro) pra `#F2B93F` (claro) /
    `#F5C968` (escuro) — um dourado mais vivo/quente. Se o tom não
    bater exatamente com a referência, é só ajustar esse único token.
  - **Unificação**: as 3 caixas de aviso amarelas (`.dl-reminder` —
    "Ainda falta registrar hoje", `.hp-note` — nota de horas,
    `.quicksort-btn.active` — chip "Rápidas primeiro") tinham cada uma
    seu próprio trio de hex fixo duplicado (`#8A6412`/`#FCEFD8`/
    `#E8C077`). Trocado por `color-mix()` derivado de `--book-yellow`
    — daqui pra frente, mudar esse token muda as três juntas. Criada
    `--warn-text-mix` (preto no tema claro, branco no escuro) pra a
    mistura do texto continuar legível nos dois temas.
  - Ponto de rollback se não ficar bom: commit `2a29a67` (estado
    anterior a toda essa revisão de amarelo, antes até das estrelas).

## Correções técnicas

- **Popovers saindo da tela perto da borda (27/08)**: o Leandro mandou
  print do popover de "Blocos fixos do dia" (editar dia com opções de
  nota, ex. "Lazer") cortado no canto inferior direito. Causa: todo
  popover flutuante do app (`.daylog-popover` e primos) sempre abria
  em `top: âncora.bottom+4, left: âncora.left`, sem checar se cabia na
  tela — perto de qualquer borda, ficava cortado.
  - Corrigido com um hook compartilhado
    (`useClampedPopoverPos`, em `src/lib/board/use-clamped-popover-pos.ts`):
    mede o próprio popover depois de montado e ajusta a posição — desliza
    pra esquerda se ultrapassar a direita, abre pra cima do âncora se
    não couber embaixo.
  - Aplicado nos 8 popovers do app que tinham o mesmo problema: Blocos
    fixos/Hábitos (`RecurringSection.tsx`), horário de remédio
    (`MedicationsView.tsx`), data de lembrete (`RemindersView.tsx`),
    data/status de livro (`BooksView.tsx`, 2 popovers), observação
    (`CommentButton.tsx`, reaproveitado em vários lugares), status de
    tarefa (`StatusPicker.tsx`) e busca de tarefas (`TaskSearch.tsx`).
  - O popover de atalho de Lembretes na home (`RemindersButton`) não
    precisou de ajuste — já era ancorado pela direita
    (`right: janela.innerWidth - âncora.right`) e já tinha
    `max-height`/scroll próprio, então não sofria do mesmo bug.

## Cérebro do FARO: conector, importação da IA e cofre de arquivos (plano aprovado em 07/10)

**Visão do Leandro:** o FARO é o *cérebro* e o *mapa* do cliente: um lugar só onde ele põe tudo que aprende e vive no dia a dia, com backup, que se conecta fácil à IA dele. Deve ser **mais completo que o Obsidian** e passar segurança: nada fica "invisível dentro do FARO".

**Ordem aprovada:**
1. Aba **"Conhecendo você"** + **importação por copiar e colar** (funciona com qualquer IA, sem conector).
2. **Conector FARO (MCP), só leitura e só para o Leandro**: a IA consulta o FARO; acaba o "apontar pasta por skill" (uma instrução fixa na IA substitui tudo).
3. Conector **com escrita**: importação direta e a IA **propondo** aprendizados novos, com aprovação no FARO.
4. Para clientes: login padrão (OAuth) em vez de chave + passo a passo "Conecte sua IA".

**Cofre de arquivos visível (requisito dele, vale para todas as fases):**
- Todo documento do FARO (sinapse, ideia, resumo de livro, estudo, desejo, "conhecendo você"...) também existe como **arquivo próprio**, numa pasta-raiz que o cliente vê e acessa ("FARO — Cérebro"), uma subpasta por área, com índice.
- Formato **compatível com Obsidian**: Markdown com cabeçalho (tipo, data, tags, origem, id) e links entre notas, para abrir no Obsidian se quiser. FARO soma o que o Obsidian não tem: captura por voz/WhatsApp, rotina, lembretes, IA conectada e backup.
- **Baixar** cada documento avulso (botão por item) e a pasta inteira (zip).
- Para o Leandro a pasta já existe (cópia automática no Drive pelos Macs). **Para clientes**: o FARO grava a pasta no Drive deles com a autorização do Google de menor alcance (`drive.file`, o app só mexe na pasta que ele mesmo criou), sem script no computador.
- O conector informa à IA **onde estão os arquivos**; cada item tem o mesmo título e id no FARO e no arquivo.

**Texto de importação (botão "Trazer o que minha IA já sabe")**, a melhorar no uso real:

> Quero levar para o FARO, o app onde guardo meus aprendizados, **tudo** o que você sabe sobre mim e **tudo o que já produzimos juntos**. Não resuma demais: completude vale mais que brevidade. Se for muita coisa, pode passar de centenas de páginas; divida em partes ("PARTE 1 de N") e continue quando eu disser "continue".
> 1. **Sobre mim:** quem sou, história, valores, crenças, objetivos, rotina, preferências, jeito de escrever e de decidir, pessoas e projetos importantes.
> 2. **O que produzimos juntos:** textos, roteiros, posts, estudos, resumos de livros e cursos, planos, projetos, métodos e frameworks, decisões e o porquê delas, ideias, perguntas e aprendizados. Traga o **conteúdo completo**, não só o título.
> 3. Se você tiver acesso a conversas anteriores, projetos ou memória, **procure lá** antes de responder.
> Regras: não invente; marque o que for incerto com "(incerto)"; use minhas palavras quando possível; inclua a data (ou "data aproximada"). Não inclua senhas, dados bancários, nem dados de saúde e medicamentos.
> Formato de cada item:
> `=== ITEM ===` / `tipo:` perfil | valor | objetivo | aprendizado | ideia | estudo | livro | projeto | conteúdo | preferência | decisão / `título:` / `data:` / `origem:` (conversa ou projeto) / `tags:` / `conteúdo:` (Markdown completo) / `=== FIM ===`

**Instrução para o conector (fase 3, "mandar para o FARO")**: mesmo escopo acima (a pessoa **e** os conteúdos, estudos, roteiros e materiais já gerados), enviado em lotes pela ferramenta de importação; tudo entra em "Conhecendo você" para o cliente **revisar e aprovar**. Instrução fixa depois de conectado: "antes de escrever, planejar ou criar, consulte o FARO; quando surgir um aprendizado novo, proponha registrá-lo no FARO".

**Limites honestos:** o FARO não lê a memória da IA sozinho (nem Claude nem ChatGPT liberam isso); quem traz é a IA, quando o cliente pede. A IA entrega o que lembra/encontra, não cada conversa na íntegra. A IA consulta o FARO quando é usada, não fica rodando sozinha.

## Conector FARO (MCP), passo 2: feito em 07/10, só leitura e só para o Leandro

- **Endereço:** `https://core-app-seven-gamma.vercel.app/api/mcp/faro_mcp_…` (a chave vai no próprio endereço, porque o "conector personalizado" do Claude aceita endereço sem login). Gera em **Configurações → Particular do Leandro → Conector FARO**; "Gerar endereço novo" derruba o anterior na hora. A tela mostra a última consulta da IA e quantas foram.
- **Ferramentas:** `faro_sobre_mim` (perfil, valores, objetivos, preferências e decisões aprovados, inteiros, mais o resumo do resto), `faro_buscar` (palavras, sem acento, em Conhecendo você + Sinapses + Ideias + livros com anotação), `faro_ler` (texto inteiro em Markdown, o mesmo do arquivo do Drive), `faro_listar` (por tipo), `faro_novidades` (desde uma data, padrão 7 dias), `faro_onde_estao_os_arquivos` (pasta do Drive e ID `168OAoMfP0aB_urOvWEMO8N2ZVYbAJBj3`).
- **Fica de fora:** saúde, medicamentos, tarefas, finanças. Só entra em "Conhecendo você" o que está **aprovado**; pendente e descartado não vão para a IA.
- **Técnico:** `src/lib/conector/faro-mcp.ts` (puro, testável), rota `src/app/api/mcp/[token]/route.ts` (JSON-RPC por POST, notificação → 202, GET → 405), chave em `backup_status.conector_token` (+ `conector_usado_em`, `conector_chamadas`), rota da tela `/api/conector/chave`.
- **Para ligar (ele faz uma vez):** copiar o endereço → claude.ai → Configurações → Conectores → Adicionar conector personalizado → nome FARO, colar a URL → Adicionar. Testar: "O que o FARO sabe sobre mim?".
- **Instrução fixa para colar nas preferências do Claude** (substitui todo "aponte a pasta X" das skills): *"Antes de escrever, planejar, estudar ou criar algo para mim, consulte o conector FARO (faro_sobre_mim e faro_buscar). O que está no FARO é a minha palavra e vale mais do que suposições."*

## REGRA FIXA (decidida pelo Leandro em 08/10): toda tela nova de conhecimento e aprendizado deve entrar no backup e na comunicação automática IA x FARO

Vale para qualquer tela nova com conteúdo de conhecimento ou aprendizado. **Só está pronta quando entra nos dois:** no **backup** (cópia em Markdown no Drive) e na **comunicação automática IA x FARO** (o conector). Sem isso, não se dá a tela como concluída e o Leandro é avisado.

Como o conector FARO e o backup do Drive **não descobrem tabela nova sozinhos**; cada área é ligada à mão. Skill nenhuma precisa mudar (a IA descobre ferramentas e tipos pelo próprio conector), mas **o FARO precisa**. Ao criar qualquer tela que guarda conteúdo de aprendizado (estudo, frase, referência, resumo...), conferir os 4 pontos antes de dar como concluída:

1. **Conector** (`src/lib/conector/faro-mcp.ts`): carregar a tabela em `carregarAcervo` (`src/app/api/mcp/[token]/route.ts`), incluir em `AcervoDoFaro` e em `itensDoAcervo` (tipo, título, texto, data, texto completo), e somar o tipo em `TIPOS_LISTAVEIS` e no texto de `INSTRUCOES`.
2. **Backup do Drive** (`src/lib/learning-export.ts`): nova área em `AREAS_DE_BACKUP`/`AREAS_PADRAO`, função do arquivo com cabeçalho do Obsidian, índice, e carregar em `/api/backup/aprendizado` e no `BackupDeAprendizadoBox`.
3. **Permissão no banco:** `grant select` da tabela ao `service_role` (o conector e o backup leem com ele).
4. **Exclusões:** o que for saúde, medicamento, senha ou dado bancário **nunca** entra no conector nem no backup de leitura.

Caso mais simples, já automático: **tipo novo dentro de "Conhecendo você"** (basta somar em `TIPOS_DE_CONHECIMENTO`, em `src/lib/conhecimento.ts`).

## IA no FARO, fatia 1 (feita em 08/10): o mascote conversa e o custo é medido

- **Chave:** `ANTHROPIC_API_KEY` na Vercel (Sensitive). Só o servidor a usa; o app inteiro segue funcionando sem ela (a conversa avisa). Modelo `claude-sonnet-5-5` numa constante (`src/lib/ia/custo.ts`, `MODELO_DA_IA`), para trocar e comparar custo e qualidade no painel.
- **Conversa:** clicar no mascote abre a conversa por texto, com resposta em fluxo. Rota `POST /api/ia/conversa` (precisa estar logado). Esforço `low`, `max_tokens` 1024, até 12 mensagens de contexto.
- **O que a IA enxerga** (`src/lib/ia/resumo-do-dia.ts`): tarefas de hoje, atrasadas, backlog (só a contagem), lembretes (sem remédio e sem refeição), hábitos e blocos fixos, amanhã. **Fica de fora:** saúde e medicamentos (tratamento, dieta, sono, água, humor). A IA não cria nem muda nada ainda.
- **Custo e teto:** tabela `ia_uso` (só o servidor grava; o usuário só lê; uma linha por resposta, com tokens, dólar e real). Teto mensal `settings.ia_monthly_cap_brl` (padrão R$ 20, editável em Configurações → Custo da IA): o servidor soma o mês e **bloqueia ao chegar**. Dólar: usa o campo "Dólar" do Custo do WhatsApp. Painel em Configurações e cartão no Dashboard.
- **Preço usado:** Sonnet 5.5, US$ 2 entrada / US$ 10 saída por milhão de tokens (tabela conferida em 03/12/2026); cache leitura 0,10 (antes 0,20) e escrita 2,50.
- **Decisão técnica:** sem "fallbacks" do servidor (reencaminhar recusa para outro modelo): o custo da recusa seria cobrado em outro modelo e o teto deixaria de ser exato. Recusa vira a mensagem "Não consegui responder a essa".
- **Limites conhecidos:** se a conexão cair no meio de uma resposta, o gasto parcial não é gravado (o painel pode subestimar um pouco). O gasto é gravado mesmo se ele fechar a tela depois de enviar.
- **Próximas fatias** (cada uma só depois do teste da anterior): 2 = ações com OK (criar lembrete/tarefa); 3 = avisos espontâneos e frases; 4 = o FARO que o conhece (resumo mantido + "O que o FARO sabe sobre mim"). A IA da fatia 4 pode usar o "Conhecendo você" como base.

## IA no FARO, fatias 2 e 3 (08/10): objetivo, anota por voz e puxa você no meio do dia

Pedido dele (08/10, por voz): *"não quero que o Faro fique conversando demais, falando o que já está na tela. Só quero que ele pergunte o que eu preciso, traga cruzamento de dados, relatório, lembre o que está sendo esquecido; em algum momento do dia pergunte como estou me sentindo e se esqueci de anotar algo; e que eu aperte o botãozinho, fale, e ele lance o lembrete, anote um gasto no checklist, etc."*

- **Tom:** instrução em `src/lib/ia/conversa.ts`: 1 a 3 frases, nunca recitar o que está na tela, sem elogio. Balão abre com "O que você precisa?" e 3 atalhos de um toque (O que estou esquecendo? / Como foi minha semana? / Por onde começo?).
- **Cruzar dados:** o resumo (`src/lib/ia/resumo-do-dia.ts`) ganhou o PANORAMA dos 14 dias: tarefas concluídas, horas cronometradas, humor, sono, água e % da dieta, um dia por linha. **Só números**; anotações de texto livre (observação de dieta, comentário de humor) e medicamentos continuam de fora.
- **Ações com OK (fatia 2):** a IA só PROPÕE; vira um cartão "Confirmar / Cancelar" e só grava depois do toque. Ferramentas (`src/lib/ia/ferramentas.ts`): criar lembrete (data e hora obrigatórias), criar tarefa, anotar gasto na aba Gastos de um checklist (por nome), registrar humor, sono, água (soma) e dieta de hoje. Validadas no servidor e de novo na tela (`src/lib/ia/executar.ts`). Fluxo da resposta passou a ser NDJSON (`texto` e `acao`). `addTask` ganhou extras opcionais (hora, prioridade, observação).
- **Voz:** botão de microfone no balão (mesmo ditado do navegador usado nas Ideias): toca, fala uma frase, ela é enviada; o cartão de confirmação é a trava.
- **Avisos sozinhos (fatia 3):** regras fixas, sem IA para decidir (`src/lib/ia/avisos.ts`): humor (a partir das 14h, se não anotou), registro do dia (a partir das 19h: faltou acordar/dormir/dieta/água), tarefas atrasadas (3 ou mais, a partir das 10h), lembretes vencidos (11h), hábitos que faltam (17h). **No máximo 2 por dia, intervalo de 2h, só entre 9h e 22h, só com o app aberto e sem conversa em andamento.** Humor responde ali mesmo, com as 5 carinhas.
- **Limite honesto:** é um balão com o app aberto, não notificação no celular. Aviso com o app fechado (push/WhatsApp) seria outra fatia.
- **Próximo:** relatório semanal pronto (um botão), memória "O que o FARO sabe sobre mim" (fatia 4).

## Microfone do FARO: envia sozinho e ficou grande (08/10)

- **Bug:** falava e a frase não era enviada. O ditado (`src/lib/board/use-dictation.ts`) só entregava o texto que o navegador marcava como "fechado", e muitas vezes ele encerra sem marcar; o trecho "em andamento" se perdia.
- **Correção:** ao terminar, entrega também o trecho em andamento. Nova opção `silenceMs`: o FARO usa **3 s**: depois que você para de falar, envia sozinho; **tocar de novo no microfone envia na hora**; se ninguém falar, desiste em 8 s sem enviar. Testado em navegador real (Chromium) com reconhecimento de voz simulado: fala só "em andamento", fala em dois trechos, toque para enviar na hora, silêncio total.
- **Destaque:** botão grande (56 px, largura toda do balão) "Toque e fale" dentro da conversa, que vira vermelho e pulsa ao ouvir, com a frase aparecendo ao vivo; e um microfone de 52 px **ao lado do mascote, sempre visível**: um toque abre o balão e já começa a ouvir.

## Incidente 08/10: índice do Drive ficou em 03/10 (arquivos novos entravam, os que já existiam não eram regravados)

- **Sintoma:** a cópia dos aprendizados no Drive tinha `00 — Índice.md` com "Gerado em 2026-10-03" (2.582 bytes) mesmo com o servidor registrando envios diários. Depois do clique em "Enviar aprendizados para o Drive agora" (08/10), a pasta **Conhecendo você** apareceu com os arquivos novos, mas o índice continuou o antigo.
- **Causa provável (não confirmada, sem acesso ao log do Mac):** a cópia por cima de arquivo que já existe (`cp` simples) falhava calada. O script não registrava falha.
- **Correção (08/10):** `src/lib/backup/instaladores.ts`: libera escrita (`chmod u+w`), regrava com `cp -f`, confere com `cmp`, registra cada falha no log (`~/Library/Logs/faro-backup.log`), avisa por notificação (no máximo 1 por dia) e **não marca o dia como feito** se algo falhou (tenta de novo na próxima rodada). **Cada Mac precisa rodar o comando de instalar de novo** (não duplica nem apaga nada) para pegar o script novo.
- **Diagnóstico (09/10):** depois da correção acima o Mac registrou sucesso (117 arquivos, 08/10 e 09/10), o ícone do Google Drive mostrava "Atualizado" sem pendência, e o índice no Drive continuava de 03/10 (2.582 bytes). Conclusão: o Google Drive para desktop sobe arquivo **novo**, mas ignora a **alteração** de arquivo que já existe. Não é erro do script nem de configuração.
- **Correção 2 (09/10, com o OK do Leandro):** o script apaga o arquivo que mudou e o cria de novo (para o Drive vira arquivo novo; o antigo vai para a lixeira do Drive). Só apaga o que vai ser substituído; arquivo de item removido no FARO continua na pasta. Vale para Mac e Windows. **Pendente:** rodar o instalador de novo no MacBook e no Mac Mini (o Mac Mini só na terça, 14/10). Depois conferir se o `00 — Índice.md` do Drive (id `1WSTZIOk-JTydgqhQH4Vyd7JesRIaMaEx`) ganhou a data nova. **Confirmado em 09/10:** o índice foi recriado com o id novo `1pXhdGlxikqnD9NotoDFRTB2c1ggJb5PG` (Gerado em 2026-10-09, 10.028 bytes, com Conhecendo você). O id antigo não existe mais; a skill não deve guardar id de arquivo, só o da pasta (`168OAoMfP0aB_urOvWEMO8N2ZVYbAJBj3`).
- **Pasta Ideias** só nasce quando houver a primeira ideia cadastrada (hoje 0).

## Barra do editor de texto que acompanha a rolagem (15/10)

Pedido do Leandro: em qualquer bloco de anotações que fica longo, a barra de formatação (negrito, marca-texto, listas…) deve **acompanhar a tela**, para ele não ter de subir ao topo do bloco só para destacar um trecho e depois descer de novo.

- **Borda:** quando a barra está acompanhando a tela ganha uma borda no azul padrão do FARO (`--accent`) e sombra, para não se confundir com o fundo (pedido dele).
- Vale para **todos** os campos de texto rico do FARO (`RichTextEditor`: anotações de tarefa e de reunião, lembretes, sinapses, livros, checklists…). Quando a barra sai por cima da tela e ainda sobra editor à vista, ela passa a ficar presa no topo (com sombra e borda), do tamanho do editor, e volta ao lugar sozinha ao rolar de volta ou ao passar do fim do texto. Textos curtos, em que a barra já está à vista, não mudam.
- **Por que não é `position: sticky`:** o editor mora dentro de tabelas com rolagem horizontal (`.task-table-scroll`) e de caixas com `overflow`, onde o sticky não funciona. Foi feito com cálculo de posição e `position: fixed` (hook `useBarraFlutuante`, escuta a rolagem da página e a de qualquer caixa rolável, com `requestAnimationFrame`). Dentro de um pop-up com rolagem própria (a caixa "Observação da tarefa", aberta pelo ícone de expandir) é outro jeito: `position: sticky`. O pop-up é centralizado com `transform`, e dentro de um `transform` o `fixed` deixa de ser da tela; foi o que fez a barra **sumir** no pop-up na primeira versão (corrigido em 15/10, testado num pop-up de verdade). Para o sticky funcionar o `.rte` agora usa `overflow: clip` (recorta igual ao `hidden`, mas não cria caixa de rolagem).
- Nos campos de anotação inline a barra só existe com o campo em foco; nesse caso ela só flutua enquanto o campo está em foco.
- Testado em navegador real (Chromium) com um texto de 90 linhas dentro de uma caixa com rolagem horizontal: barra normal no topo, presa a 66 px do topo (eram 6; ele pediu uns dois dedos mais para baixo) ao rolar, de volta ao lugar depois do fim, e o negrito funciona com a barra flutuando. **Não testado no Safari/iPhone** (o gesto de rolar do iPhone pode atrasar um pouco a barra).

## Reuniões na home, lista por data e "Nova reunião" (15/10)

Pedido do Leandro: um botão de **Reuniões** na home, discreto, para achar rápido as reuniões e as pautas; na lista, a **data na frente do nome** e a **mais recente em cima**; manter na lista o que já existe (o ícone com a quantidade de tópicos); e, dentro da tela, poder **criar uma reunião**, que vai para o dia certo na lista de tarefas. Ele aprovou o desenho **C** (print de ideias).

- **Botão "Reuniões"** na linha da home, ao lado de "Lembretes" (mesmo estilo), com um selo vermelho = quantas reuniões têm **pauta em aberto**. Não é o "▶ Reunião" da barra de cima (esse **inicia** uma reunião com cronômetro; o novo **abre a lista**). Só aparece nas telas Hoje/Semana/Dashboard.
- **Lista "Por data" (padrão):** data `dd/mm` na frente de cada reunião; blocos **Próximas** (a mais perto primeiro), **Esta semana**, **Semana passada**, depois um bloco por mês, e **Sem data** no fim; dentro de cada bloco passado, a mais recente primeiro (`src/lib/board/reunioes.ts`, testado). **"Por cliente"** continua como opção (agora também com a data na frente e por data dentro de cada cliente). Cada linha continua sendo a linha de tarefa de sempre (`TaskRow`), com o selo de tópicos da pauta, cliente, etc. A busca agora acha também pelo nome da reunião.
- **Nova reunião** (topo da tela): nome, cliente (com sugestões dos clientes já usados), **dia** e **hora opcional**. Cria uma tarefa de categoria "reunião" nesse dia (`addMeeting`), **sem iniciar o cronômetro**; com hora vira evento (status "agendado"). Aparece na lista de tarefas daquele dia e também aqui. A reunião "ao vivo" continua sendo o botão ▶ Reunião da barra de cima.
- **Regra de compromisso (15/10, pedido do Leandro):** toda tarefa marcada como **compromisso (Evento)** entra na tela **Reuniões**, tenha ou não a tag Reunião (`entraEmReunioes` em `src/lib/types.ts`; o selo vermelho da home e o aviso de pautas em Lembretes seguem a mesma regra). Se o compromisso **não** tem a tag Reunião, a linha da tarefa mostra a pílula âmbar **"falta a tag Reunião"** (`faltaTagReuniao`), e um clique completa a tag: usa a 2ª tag se estiver livre; se a 1ª for "sem categoria", usa a 1ª; se as duas estiverem ocupadas, pede confirmação para **trocar a 2ª** (`tagsParaReuniao`, em `reunioes.ts`). Escolhido o aviso na linha, e não um lembrete, para não gerar mais notificação. O resto do app (agenda do dia, título dos lembretes de evento) continua usando só a tag (`isMeetingTask`). **Efeito colateral aceito:** compromissos que não são reunião (dentista, consulta, viagem, monitoria) também aparecem em Reuniões e com o aviso; para um que não deva aparecer, desmarcar "Evento" nele. Em 15/10 havia 8 compromissos sem a tag (todos concluídos). A tarefa "Reunião Metalosa 14.10.26" não entrava porque estava só como Trabalho; recebeu a tag Reunião à mão.
- **A observar:** o selo vermelho conta reuniões com pauta em aberto, inclusive antigas já concluídas se sobrar item sem marcar; se incomodar, dá para contar só as de hoje para a frente.

## Funil de cadastro de clientes: LP padrão com o nome do cliente + CRM (alinhado em 15/10, a executar)

**Objetivo (Leandro):** quando alguém começa a trabalhar com ele (fechou algo, vai receber o relatório de perfil comportamental), ele **gera um link dentro do FARO e manda** para a pessoa. O link abre uma **LP padrão com a cara dele** (foto, cores, texto), só com o **nome do cliente personalizado**. O cliente preenche um cadastro curto e a resposta **cai direto no FARO**, que completa o cadastro sozinho e cobra o que falta. Começa como lista de aniversários de clientes e vira o **CRM de clientes** ("funil top").

**Decisões já tomadas pelo Leandro:**
- Fazer a versão **B** (página pública dentro do FARO), sem passar por Google Forms.
- **Um link por cliente**, gerado no FARO (nome do cliente na saudação). Depois, se quiser, um link geral (QR no PDF do relatório), com proteção extra.
- Endereço desejado: **leandrogarozi.com.br/cadastro** (ver pergunta aberta sobre o domínio).
- **Só clientes por enquanto**; amigos e familiares ficam de fora (o mesmo modelo serve depois, com texto mais leve).
- Campos: **nome, dia e mês do aniversário (ano opcional), WhatsApp**, e a caixinha de aceite: *"Aceito receber uma mensagem de parabéns no meu aniversário e novidades sobre conteúdos de Leandro Garozi"*.
- **Tela de agradecimento** depois de enviar ("Recebi! Em breve você vai ouvir de mim"), com **as redes dele** (Instagram, LinkedIn…).
- **O visual vem da LP de apresentação comercial** que ele está fazendo em outra conversa; quando ficar pronta ele traz aqui e a página de cadastro é feita **em cima dela** (mesma foto, cores, fonte, tom). **Não desenhar a página antes disso.** O visual será aprovado por ele ANTES de ligar o resto.

**Fluxo:**
1. Na tela **Aniversários** (que ganha a visão de clientes): **Novo cliente → Copiar link**. Cria o cliente como "convite enviado" e entrega o link único + a frase pronta para o WhatsApp ("Bem-vindo! Só preciso de uma coisinha pra cuidar bem de você: [link]").
2. O cliente abre `/cadastro/<código>`, vê a saudação com o nome, preenche e envia. Só grava; **nunca lê** nada de ninguém.
3. O FARO completa: status **"respondeu"**, data e telefone no cadastro, categoria cliente, lembrete anual das 9h criado (sininho ligado), **"mensagem automática" ligada se aceitou**, e **push no celular** ("Maria respondeu o formulário").
4. **Pendências que o FARO cobra:** "configurar a mensagem da Maria" (aceitou e ainda não há mensagem escrita) e "convite sem resposta há X dias" (com botão de reenviar o link).

**Dados (estender `birthdays`, sem tabela nova de CRM):** `invite_token` (aleatório, 24+ caracteres, único), `invite_status` (`convite` | `respondeu`), `invite_expires_at`, `responded_at`, `consent_at`, `consent_text` (o texto exato aceito), `origin` (`convite` | `manual`). Quando virar o **Cadastro de cliente de verdade** (item do backlog: projetos, horas, contrato), esta tabela é a base e o campo texto `client` das tarefas passa a apontar para ela. Entra no backup completo (já está).

**Página pública e segurança:**
- Página `/cadastro/[token]` e rota `POST /api/cadastro/[token]`, no servidor, com a chave de serviço **só ali**, validando: código existe, não venceu (ex.: 30 dias), ainda não respondido (permite corrigir por poucos dias). A resposta **não devolve nada** além do primeiro nome.
- Proteção contra spam: campo-armadilha (honeypot), limite de tentativas por IP e por código, validação do formato (dia/mês válidos, telefone com 10 ou 11 dígitos).
- **LGPD:** guardar **quando e com qual texto** o aceite foi dado; mostrar na página uma linha de privacidade e a forma de sair ("para parar de receber, responda PARAR"); tratar o PARAR (desligar `auto_message`) quando houver a entrada de mensagens. O link da política de privacidade precisa existir (**a criar**).

**Ordem de entrega (cerca de um dia, depois de ter a LP):**
1. Banco (colunas do convite) + página pública + rota de gravação, testadas com um link de teste.
2. Botão **Novo cliente → Copiar link** + status "convite/respondeu" na lista + a frase pronta para o WhatsApp.
3. Aviso no celular quando alguém responde + as duas pendências + BRIEFING e teste ponta a ponta com um cliente de verdade.

**Para o Leandro trazer (junto da LP):** foto dele, cores e fonte, texto de boas-vindas (2 ou 3 frases, ou eu escrevo a proposta), as redes para a tela de agradecimento, e o link/arquivo da LP comercial.

**Pergunta aberta (a resolver antes de ligar o endereço):** **onde está hospedado hoje o `leandrogarozi.com.br`?** O caminho `/cadastro` no domínio principal só funciona direto se o site inteiro estiver na Vercel; se estiver em outro lugar (WordPress, Wix, Framer, Hostinger…), há duas saídas: (a) **subdomínio** `cadastro.leandrogarozi.com.br` apontado para o FARO (simples, não mexe no site atual) com um redirecionamento de `/cadastro` do site para ele; ou (b) um proxy/redirecionamento reverso no host atual (depende da plataforma). A recomendação é **(a)**. Para qualquer das duas é preciso acesso ao DNS do domínio (registro.br ou onde estiver).

**Continua separado (não faz parte desta entrega):** o **envio automático** da mensagem (modelo aprovado pela Meta, custo por mensagem, escolher quem recebe automática), o link geral para o QR Code e a importação de contatos. Ver "Aniversários" acima.

## Aniversários: lista de amigos, familiares e clientes (pedido em 15/10)

**Pedido do Leandro (texto dele, resumido):** um campo/lista de aniversários dividido em **amigos, familiares e clientes**. A ideia é ir construindo isso e deixar **mensagem programada** para enviar nesses dias. Cadastro com **data, categoria (cliente, amigo, familiar)**, uma opção de **mandar mensagem automática** e uma opção de **lembrar de mandar uma mensagem mais pessoal**. Depois ver como pegar esses dados; a ideia maior é um **sistema em que as próprias pessoas se cadastrem pela internet ou por um formulário**, para o cadastro ficar automático. "O que der para fazer de imediato pode fazer; o resto terminamos depois."

**Feito em 15/10 (já no ar):**
- Menu **Aniversários** (ícone de bolo) e tela `BirthdaysView`. Cadastro rápido: nome, dia, mês, **ano opcional**, categoria. Lista ordenada por **quem faz aniversário primeiro**, com "hoje 🎉 / amanhã / em N dias" e a idade que a pessoa fará (quando há ano). Filtros Todos / Clientes / Amigos / Familiares, com contagem.
- Cada pessoa abre para editar: nome, dia e mês, ano, categoria, **telefone**, **mensagem** (modelo com `{nome}` = primeiro nome; vazio usa "Parabéns, {nome}! 🎉 Que seu dia seja incrível. Um abraço!"), anotação, e excluir (com confirmação).
- **Sininho = lembrar de mandar a mensagem pessoal:** cria um lembrete **anual às 9h** no dia ("🎂 Aniversário de X: mandar a mensagem", push sempre e aviso dentro do app), que aparece em Lembretes como automático (`sourceKind = "birthday"`). Ao criar/editar nome, dia, mês ou o sininho o lembrete é refeito; ao excluir a pessoa, some. Não é refeito ao abrir o app, para não desfazer um "feito".
- **Zap na linha = lembrar no MEU WhatsApp (correção de 15/10):** antes o ícone do WhatsApp só abria a conversa com a pessoa e ficava travado sem telefone, então não dava para ligar o lembrete no WhatsApp. Agora ele é um **liga/desliga** sempre clicável (coluna `birthdays.remind_whatsapp`; ligar também liga o sininho; desligar o sininho desliga o zap). Ligado, o lembrete anual das 9h passa a ter `whatsapp = true` e `alert_minutes_before = 10` (chega às 8h50, como os outros lembretes do zap).
- **Virada do ano:** `proximaOcorrencia` (`zap-engine.ts`) ganhou a repetição **anual**; a rotina do servidor que vira a página do dia leva o lembrete do aniversário para o mesmo dia do ano seguinte e zera `whatsapp_notified_at`, senão o aviso só sairia uma vez na vida.
- **"Mandar parabéns agora"**: o antigo botão de abrir a conversa (`wa.me`) com a mensagem pronta mudou para dentro do cartão aberto da pessoa; só funciona com telefone cadastrado (10 ou 11 dígitos sem DDI ganham o 55).
- **Caixa "Mensagem automática"** já existe no cadastro e guarda a escolha, mas **o envio sozinho ainda não existe** (a tela diz isso). Assim ninguém precisa remarcar depois.
- Banco: tabela `birthdays` (RLS própria, `select` liberado para o `service_role`, gatilho de "tela desatualizada"), entra no **backup completo** (`montar.ts`). 29/02 em ano não bissexto cai em 28/02. Lógica pura e testada em `src/lib/board/aniversarios.ts`.

**Fica para depois (ordem sugerida):**
1. **Envio automático de verdade.** Mensagem enviada fora da janela de 24 h do WhatsApp Business exige **modelo de mensagem aprovado pela Meta** (e é cobrada por mensagem, como o custo do WhatsApp que já medimos). Precisa: criar e aprovar o modelo, rotina diária (pg_cron + rota do servidor) que lê `birthdays` com `auto_message = true` e telefone, envia no dia, registra em `whatsapp_sends` e respeita o teto de gasto. **Decidir antes:** quais categorias recebem automática (cliente sim, amigo/familiar talvez só o lembrete), horário de envio, e se a mensagem do cliente leva o nome da empresa dele.
2. **Cadastro pelas próprias pessoas (formulário/link)** (plano fechado na seção "Funil de cadastro de clientes" acima). Página pública com um link por pessoa ou por lote (ex.: um link para clientes), que grava em `birthdays` sem login. Cuidados: rota pública com proteção contra spam (limite por IP e verificação), a pessoa só grava, nunca lê a lista, e **consentimento** explícito para receber mensagem (LGPD). Pode nascer junto do **Cadastro de cliente de verdade** (item do backlog): o aniversário vira um campo do cliente.
3. **Importar** de uma planilha ou dos contatos (Google Contatos tem aniversário).
4. **Mostrar no dia a dia:** card "aniversários de hoje/da semana" no Dashboard e na Agenda, e a IA do FARO citar no resumo do dia ("hoje é aniversário de…"). Hoje só o lembrete das 9h avisa.
5. **Lembrete antecipado** (ex.: 3 dias antes, para quem exige presente). O WhatsApp no lembrete já existe (zap na linha).
6. **Telefone e mensagem em lote** para clientes (mesma mensagem para todos os clientes da categoria).

## Conector FARO com escrita: a IA cria aniversários, tarefas e lembretes (pedido em 16/10)

**Pedido do Leandro:** abriu a IA, colou o nome e o aniversário de dois amigos e pediu para jogar na lista de Aniversários; a IA respondeu que não faz isso, só lembrete. Ele quer **conversar com a IA e ela completar coisas no aplicativo**, para automatizar. Exemplo que ele deu (app de finanças): "gastei X no cartão Y, sobe o arquivo" → a IA monta a tarefa e **manda ele confirmar**.

**Correção no mesmo dia (importante):** o teste do Leandro foi na **IA de dentro do app** (o mascote, "Toque e fale"), que é outra coisa que o conector externo. A IA do app tinha só criar tarefa/lembrete, anotar gasto e registros do dia, e respondeu que não mexe em aniversários. Agora ela tem a ferramenta `adicionar_aniversario` (`src/lib/ia/ferramentas.ts` + `executar.ts` + `FaroMascot.tsx`): uma chamada por pessoa (ele passa várias, vira vários cartões), exige dia e mês, categoria padrão amigo, telefone e ano opcionais, **não duplica nome**, e **só grava depois do OK no cartão de confirmação** (como as outras ações). Já cria o lembrete anual das 9h. Segunda rodada (16/10): a IA também **liga/desliga o sininho e o WhatsApp** do aniversário, na criação (`lembrar_no_whatsapp`) ou depois, para quem já está na lista (ferramenta `lembrete_de_aniversario`; WhatsApp ligado liga o sininho junto, sininho desligado desliga o WhatsApp). **Regra para o futuro:** toda nova ação que a IA possa fazer precisa ser ligada nos DOIS lugares: IA do app (`src/lib/ia/`) e conector externo (`src/lib/conector/faro-escrita.ts`).

**Feito em 16/10 (fase 3 do conector externo, "com escrita"):**
- Três ferramentas novas no conector (`src/lib/conector/faro-escrita.ts`, ligadas em `faro-mcp.ts` e na rota `api/mcp/[token]`): `faro_criar_aniversarios` (vários de uma vez; já cria o lembrete anual das 9h; opção de lembrar no WhatsApp), `faro_criar_tarefas` (data, hora, prioridade, tag, cliente, nota; sem data vai para o Backlog; tag Reunião entra na lista de Reuniões) e `faro_criar_lembretes` (data e hora obrigatórias, repetição, WhatsApp opcional).
- **Confirmação obrigatória, exigida no servidor:** a primeira chamada **não grava** e devolve a prévia (com dia da semana, para a data errada saltar aos olhos); só com `confirmado: true`, depois do ok do Leandro, grava. Por isso a IA não consegue pular a etapa.
- **Só cria (e, desde 16/10, dois ajustes leves e reversíveis em tarefas que já existem: marcar como feita e ACRESCENTAR texto na anotação); nunca apaga nem reescreve.** O pior erro possível é um item a mais, que ele apaga na tela. Aniversário com o mesmo nome (sem contar acento/maiúscula) é pulado, nunca duplicado. Dados inválidos (data impossível, hora sem data) voltam como "problemas" e não entram.
- A IA recebe a **data de hoje** (Brasília) nas instruções, para calcular "amanhã"/"sexta" sem errar.
- Banco: `service_role` ganhou `insert` em `birthdays`, `tasks` e `reminders` (só isso). **Correção (16/10):** o aviso "Sua tela está desatualizada" NÃO dispara para gravações do conector (elas vêm do servidor, sem o cabeçalho de aparelho). Quem cobre isso é a caixa **Avisos** (recarrega a cada 2 min e ao voltar para o app); a lista de tarefas só atualiza ao reabrir o app.
- **Saúde continua fora** do conector.

**Para ligar (ele faz uma vez):** o conector já existe, mas a lista de ferramentas é lida na hora de conectar. Em claude.ai → Configurações → Conectores → FARO, **desconectar e reconectar** (ou atualizar), para aparecerem as 3 novas. Depois, em qualquer conversa: "adiciona no FARO o aniversário do João, 20/03, e da Ana, 5/11".

**Limites e próximos passos:**
- **Anexos/arquivos não sobem pelo conector** (a IA coloca o nome/descrição na nota; o arquivo ele anexa na tarefa). Dá para criar uma ferramenta de anexo depois.
- Não há "desfazer" pelo conector (apagar na tela, Lixeira para tarefas). Se virar problema, criar `faro_apagar_o_que_voce_criou` limitado aos ids da própria conversa.
- Candidatos a próximas ferramentas: ver a agenda do dia/semana (leitura), marcar tarefa como feita, adicionar item a checklist/lista de compras, registrar leitura/ideia (Ideias já é aprendizado: vai por "Conhecendo você").
- **Teste feito só com dados de mentira** (prévia não grava, confirmação grava, duplicado pulado, data inválida barrada). Falta o teste real: a IA chamando o conector em produção.

## IA devolve aprendizados ao FARO + aviso + mapa comercial (pedido em 16/10)

**Pedido do Leandro:** o que ele conversa direto com a IA e ela vai aprendendo sobre ele, o FARO não tem. Como trazer de volta e manter atualizado? Aprovada a ideia de **propostas**. Pediu também: (1) sempre que a IA mandar algo para o FARO, o FARO **avisa ele** ("tem coisa nova para você aprovar"); (2) um **mapa explicando tudo isso**, bem explicado, para quando o FARO for comercializado. (A frase final do pedido ("E ele vai me...") veio cortada pelo ditado; entendido como "vai me avisar".)

**Feito:**
- Ferramenta `faro_propor_aprendizado` no conector externo (`faro-escrita.ts`): grava em `knowledge_items` com `status = 'pendente'` e `fonte = 'conector'`, que cai na aba **"Para revisar"** de Conhecendo você (a aprovação já existia). Não duplica (mesmo tipo e título), exige título e conteúdo, e **barra o que cita saúde, medicamento, senha, CPF ou cartão**. Só o que ele aprovar vale (e só o aprovado é lido pelo conector, entra no resumo e no backup).
- **Aviso por push** (`enviarPushAoUsuario`): propor aprendizado ("Tem N aprendizados novos para você aprovar") e também qualquer criação feita pela IA (aniversários, tarefas, lembretes). Falha no push nunca desfaz a gravação.
- **Bolinha com o número** de itens pendentes no menu "Conhecendo você" (`Sidebar`, `.sidebar-badge`).
- Instruções do conector orientam a IA: propor quando ele revelar algo durável, conferir com `faro_buscar` antes, não inventar, avisar o que enviou. `service_role` ganhou `insert` em `knowledge_items`.
- **Mapa comercial:** `docs/MAPA-IA-E-FARO.md` (3 caminhos, regras de confiança, tabela de capacidades, roteiro de 30 s, perguntas de cliente, limites). **Manter atualizado a cada capacidade nova da IA.**

**Para o Leandro fazer (uma vez):** reconectar o conector no claude.ai para a IA ver a ferramenta nova e colar nas preferências do Claude: *"Quando eu revelar algo novo e durável sobre mim (valor, objetivo, preferência, decisão), proponha registrar no FARO."*

**Decisões/limites:** o aviso é por **push**, não por WhatsApp (cada mensagem de WhatsApp tem custo e teto mensal; se ele preferir WhatsApp, é um passo à parte). A memória interna do Claude não é acessível: só chega o que a IA decide propor. Ideia futura: rotina semanal em que a IA revisa as conversas e propõe o que faltou.

## Caixa de Avisos na home + botões de Conhecendo você que "ficam feitos" (pedido em 16/10)

**Pedido do Leandro:** (1) um ícone de notificações na home, porque o aviso só no menu lateral passa despercebido: guarda a notificação que ele não viu, ao clicar explica o que aconteceu e onde ver; (2) em Conhecendo você, os dois botões azuis ("trazer o que minha IA já sabe" e o do resumo) ficam sempre ativos, parecendo que é preciso refazer; depois de feitos uma vez devem ficar apagados, com um botão "Atualizar conhecimento" para refazer.

**Feito:**
- Tabela **`faro_avisos`** (RLS por usuário; `service_role` com `select`/`insert`): tipo, título, corpo, destino (`conhecendo`, `aniversarios`, `day`, `reminders`), criado_em, lido_em. O conector grava um aviso para **toda** gravação da IA (proposta de aprendizado, aniversários, tarefas, lembretes), além do push. Cada texto diz o que a IA fez, onde está e que dá para desfazer/aprovar.
- Botão **Avisos** (`AvisosButton.tsx`) na home, ao lado de Reuniões e Lembretes: bolinha com o número de não lidos; abre uma lista com título, texto, "há N min", botão que **leva ao lugar** (ex.: "Abrir Conhecendo você") e "Marcar como lido" / "Marcar todos como lidos". Recarrega ao abrir o app, ao voltar para ele e a cada 2 minutos.
- **Conhecendo você:** quem já trouxe itens da IA vê "✓ Você já trouxe N itens (última vez em dd/mm)" e um botão cinza **Atualizar conhecimento** (o azul só aparece se nunca trouxe). O resumo mostra "✓ Resumo em dia" com botão cinza e só vira azul quando há item aprovado/editado depois dele ("N itens aprovados ou editados depois deste resumo"). Para isso `KnowledgeItem` ganhou `updatedAt`.
- Push avulso agora registra o motivo da falha (`enviar.ts`). Pendência do aviso por push: só há **1 aparelho inscrito** (iPhone, de 03/10); se o aviso não chegar, rodar "testar notificação" em Configurações e religar as notificações no aparelho.

## Ajustes de 16/10 (depois da caixa de Avisos)

- **Barra de cima:** o botão **Avisos** passou a ser só um ícone (caixa de entrada, com a bolinha de não lidos) na **barra do topo, no lugar do play de reunião** (`MeetingButton`), porque a home estava cheia (Reuniões + Lembretes + Avisos). A home volta a ter só **Reuniões** e **Lembretes**. O botão Reuniões leva à tela de Reuniões, onde se cria uma reunião nova; por isso o play de iniciar reunião saiu da barra. **O componente `MeetingButton.tsx` continua no código, sem uso**, caso ele queira o play de volta.
- **Conhecendo você, resumo:** igual ao "trazer o que a IA sabe": depois de gerado mostra "✓ Você atualizou o resumo em dd/mm" com o botão **cinza** (clicável); só é azul quando ainda não existe resumo. Se entrou ou mudou algo aprovado depois, a frase acrescenta, em destaque, "N itens aprovados ou editados depois dele: vale atualizar" (sem pintar o botão de azul).

## Correção: aviso "Foco na dieta" voltava toda vez que abria o FARO (16/10)

**Causa:** o banner da dieta (`TimerNudges.tsx`) aparecia para **toda refeição ativa cujo horário já passou hoje** e que não estava marcada como feita. O "×" só valia na memória, então ao reabrir o app voltavam o café, o almoço, etc. **Agora:** só aparece **no horário da refeição, até 30 minutos depois** (folga para quem abre um pouco depois), e o "×" fica guardado **por dia** no aparelho (`localStorage`, chave `faro-dieta-dispensadas:AAAA-MM-DD`). Marcar a refeição como feita continua sumindo com o aviso.

## Aviso "Sua tela está desatualizada" e checklist com linhas alternadas (14/10)

Pedido do Leandro: (1) ao sair de um computador e abrir o FARO em outro onde ele já estava aberto, aparecer um aviso de tela desatualizada, para não trabalhar numa tela parada e perder dados; (2) no checklist, linhas alternando cinza bem clarinho e branco (referência para saber qual carrinho e qual lixeira são de qual item) e um lápis para editar o nome sem excluir.

**Tela desatualizada (como funciona):**
- Cada abertura do app gera um id (`src/lib/supabase/device.ts`) que vai no cabeçalho `x-faro-device` de toda chamada ao Supabase (`src/lib/supabase/client.ts`).
- No banco, a tabela `faro_atividade (user_id, device, last_write_at)` e o gatilho `faro_escrita` (função `faro_registrar_escrita`, por comando, depois de insert/update/delete) anotam "esse dispositivo escreveu agora". Está em 30 tabelas que ele edita (tarefas e tudo ligado a elas, lembretes, hábitos, blocos fixos, registro do dia, timer ativo, anexos, livros, checklists, dieta, conhecimento, manutenção, remédios, compras, estudo, sinapses, settings). **Fora de propósito:** whatsapp_sends, push, backup_status, ia_uso e as tabelas saude_*. Escrita sem o cabeçalho (servidor, rotinas do pg_cron, rota da IA) **não conta**, para o job de "Rastrear" e o cron não acenderem o aviso à toa.
- A função `faro_outro_dispositivo_mexeu(p_device, p_desde)` responde `{agora, outro}`: `outro` é verdadeiro se OUTRA tela escreveu depois de `p_desde`. Só `authenticated` executa.
- `src/components/board/StaleScreenNotice.tsx`: marca a hora do servidor ao carregar (menos 5 s de margem), e confere ao voltar para a aba, ao focar a janela e a cada 45 s com a aba à vista. Se outra tela escreveu, aparece a faixa amarela fixa no topo com **Atualizar agora** (recarrega os dados do banco e rearma). Não bloqueia a tela.
- Testado no banco (transação revertida): a escrita do dispositivo A aparece para B (`outro: true`), não para o próprio A, e não aparece para um B que carregou depois. **Não testado ainda com dois computadores de verdade.**
- Limpeza: pg_cron `faro-limpar-atividade` todo dia 06:17 UTC apaga registros de mais de 3 dias.
- **Limites:** o aviso só aparece quando ele volta para a tela (ou em até 45 s). Quem já digitou numa tela parada e salvou antes do aviso ainda sobrescreve; o aviso evita o caso comum (voltar e continuar na tela velha). Gatilhos criados um a um porque criar vários de uma vez estourava o tempo da ferramenta (as tabelas tasks/reminders/settings são movimentadas).

**Checklist:** linhas alternadas (branco e cinza bem clarinho, `.checklist-item-row.zebra`, reinicia em cada bloco "Comprar"/"Levar") e lápis em cada item: troca o nome ali mesmo (Enter ou sair do campo salva, Esc cancela, nome vazio é ignorado), sem excluir e recriar.

## Manutenção: tipo Saúde, trocar o tipo, Observação e "aguardando começar" (14/10)

Pedido do Leandro: cadastrar na Manutenção um item de saúde (refazer exame de vitaminas) e poder (1) ter um ícone de coração, (2) editar o tipo/ícone do cadastro (só havia o botão de apagar), (3) ter um campo de **Observação** em cada item (o que o médico explicou), separado da mensagem do WhatsApp, (4) ciclos que só começam depois de algo acontecer: "refazer o exame 3 meses depois de começar a suplementação; aguardando as vitaminas chegarem; início __; próximo exame = início + 3 meses".

- **Tipo Saúde** (`maintenance_assets.kind = 'saude'`, sem mudança de banco; não há check no `kind`): ícone de coração; Outro ganhou a engrenagem (antes aparecia o carro); sugestões rápidas de saúde (exames de sangue, vitaminas, dentista, oftalmologista), todas editáveis.
- **Trocar o tipo:** com o cadastro aberto, o seletor ao lado da lixeira muda tipo e ícone. Só Veículo tem odômetro: sair de veículo desliga o odômetro, voltar liga. Os dois cadastros "Saúde" que ele criou antes (um como "Outro", um como "Veículo") ficam como estão: ele ajusta o tipo na tela e apaga o repetido.
- **Observação** por item (`maintenance_items.observation`), acima de "Mensagem no WhatsApp". A mensagem continua a única coisa que vai pro celular.
- **Aguardando começar** (`maintenance_items.waiting` + `cycle_start_on`): ligado, o item não conta prazo nem avisa (nem compra, nem fazer, nem vencido). Aparece "⏸ aguardando" e o botão **Começar**, que pede a data de início e mostra o próximo prazo (início + intervalo); ao confirmar, o ciclo passa a contar. O prazo conta do mais recente entre o início do ciclo e o último "Feito", então refazer o exame reinicia o ciclo. Dentro do item aberto há o interruptor "Aguardando começar" (para pôr um item em espera quando compra e não chegou) e o campo "Início do ciclo". Lógica em `maintenanceStatus` (`src/lib/board/maintenance.ts`), testada: aguardando = sem prazo; início 14/10 + 3 meses = 14/01; refeito em 20/01 = próximo 20/04.
- **A observar:** o botão "Feito" continua registrando um serviço no histórico (é o exame feito); o início do ciclo NÃO entra no histórico.

## O resumo "O que o FARO sabe sobre você" (09/10)

- **Pedido do Leandro:** um texto, escrito pela IA, descrevendo em linguagem corrida o que o FARO sabe sobre ele, a partir do que ele aprovou em Conhecendo você.
- **Como é:** caixa no topo de **Conhecendo você** com o texto e o botão "Gerar resumo / Atualizar resumo" (manual, nunca automático, para não gastar sem ele pedir; ~R$ 0,30 por vez, entra no painel de custo como função `resumo`). Rota `/api/ia/resumo` (GET lê, POST gera; mesmo teto mensal da conversa). Pedido montado em `src/lib/ia/resumo.ts` (só itens aprovados, perfil primeiro, máx. ~100 mil caracteres, terceira pessoa, sem inventar, termina com "O que ainda não sei").
- **Regra fixa cumprida:** guardado em `settings.faro_resumo` / `faro_resumo_em` (entra no cofre `.json`); vira o arquivo `01 — O que o FARO sabe sobre você.md` na cópia do Drive (junto da área Conhecendo você); aparece no topo do `faro_sobre_mim` do conector. O .zip manual das Configurações (gerado no navegador) ainda NÃO inclui esse arquivo.
- **Pastas antigas do Drive** (`Sinapses` e `Livros` dentro de "App faro", criadas em 30/09): renomeadas em 09/10 para "(arquivo antigo, não usar)". Conferido antes: as 7 sinapses e os 2 livros que estavam nelas existem no FARO e no backup. Nada apagado.
- **Chaves da Vercel (10/10):** `SUPABASE_SERVICE_ROLE_KEY` virou **Secret** (na tela da Vercel o tipo "Sensitive" agora se chama "Secret"; só Production e Preview, Development não aceita). Continuam legíveis, de propósito, até ele ter o valor em mãos: WHATSAPP_ACCESS_TOKEN (vem da Meta), VAPID_PRIVATE_KEY e CRON_SECRET (só existem na Vercel; trocar quebra push e cron), WHATSAPP_WEBHOOK_VERIFY_TOKEN (baixo risco). ANTHROPIC_API_KEY e WHATSAPP_APP_SECRET já eram Secret. A chave do Supabase apareceu inteira num print da conversa de 10/10; ele decidiu não trocá-la (trocar mexe também na chave pública e derruba os logins).

## Revisão do backup depois do conector (07/10): o que melhorou e o que ficou obsoleto

**O que melhorou (funcionando):**
- Backup completo diário nos dois Macs, 7 últimos guardados, **um por dia** confirmado em 04, 05 e 06/10; push às 18h se o dia passar sem backup.
- Textos de aprendizado em `.md` na pasta "Aprendizado (cópia automática)", agora com **Ideias** e **Conhecendo você** e com cabeçalho do Obsidian; botão **Baixar** em cada sinapse, ideia, livro e item aprovado.
- Com o conector, a IA **não precisa mais ler pasta nenhuma**: consulta o FARO direto, sempre atualizado (a pasta do Drive atualiza uma vez por dia).

**O que ficou obsoleto (proposta, decisão dele):**
1. **Regra 19 da skill `organizar-drive-leandro`** (ler e escrever Google Docs nas pastas `Sinapses` e `Livros`): substituída pelo conector + cópia automática. Proposta: tirar a Regra 19 da skill e trocar por "consulte o conector FARO". O Claude não edita skill da conta; ele cola o texto.
2. **Pastas antigas `Sinapses` e `Livros` em Google Docs no Drive:** viram arquivo morto. Proposta: renomear para "(arquivo antigo, não usar)" e **não apagar**; nada novo entra nelas.
3. **Instruções de skill do tipo "leia a pasta X"** em outras skills: trocar todas pela instrução fixa acima.
4. **Botão "Enviar aprendizados para o Drive agora":** perdeu importância (vai sozinho todo dia e o conector lê ao vivo). Fica, para quando ele quiser a pasta atualizada na hora.

**O que continua, de propósito:**
- **Backup (.json)** e **Backup de aprendizado (.zip)** manuais: servem a qualquer cliente e a emergências.
- O cofre `.json` diário nos Macs continua sendo a única restauração completa do app (o conector só lê; não é backup).
- Script do Windows segue sem teste (não afeta o Leandro, que usa dois Macs).

## Pedidos para implementar (anotados em 07/10)

Ditados pelo Leandro em 07/10. Marcação: [x] feito, [ ] a fazer. O texto dele, resumido sem perder o sentido:

**A. Só anotado (não executar ainda)**
- [x] **Checklist: campo "Anotações" (feito em 08/10).** Terceira aba "Anotações" em cada checklist (Itens / Gastos / Anotações), com o editor rico (`NoteField`); coluna `checklists.notes` (HTML), entra no backup e na duplicação do checklist.
- [x] **Modo Estudo (feito em 08/10).** *Já existia:* o cálculo de horas (min por dia pra fechar no prazo, "fora do prazo", quando termina no ritmo atual) e o tempo feito. *Entrou agora:* (1) **tempo gasto no cartão do plano** ("3 sessões · 2h10 estudados"); (2) **Módulos** por plano (nome + horas estimadas), cada sessão pode ser ligada a um módulo e o cartão mostra o tempo REAL de cada módulo contra o estimado (`study_plans.modules` jsonb; ligação por `sessionIds`, sem mexer na tabela de tarefas; o tempo vem do mesmo `task_time_entries` do Painel de Horas); (3) **reajuste pela IA:** o FARO enxerga os planos (total, feito, prazo, se fecha no prazo, módulos) e propõe, com cartão de OK, a ferramenta `ajustar_plano_de_estudo` (total, min por sessão, prazo, dias); refaz só as sessões FUTURAS (as feitas e o tempo registrado nunca saem). *Pedido original:* Calcular **quantas horas de estudo** o plano precisa, para o FARO dividir e dizer **se vai bater o prazo**; **medir o tempo gasto em cada módulo** de estudo, para depois pedir à IA que **reajuste o plano sem apagar o que já está registrado**. **Mostrar na linha do projeto de estudo o tempo gasto até agora.**
- [x] **Bug do cronômetro (corrigido em 08/10).** *Achado:* o tempo SEMPRE foi gravado certo no banco (conferido: `task_time_entries` com as sessões de estudo e tarefas); o que falhava era a TELA: arredondava para minutos, então sessão curta (ex. 12 s) aparecia como "Nenhum tempo lançado"/"0 min", e depois de parar a linha não mostrava nada. *Correção:* `fmtTempoCurto` (segundos até 59 s, depois min/h) na lista de tempo da tarefa, no total e no estudo; ao parar, o total do dia aparece ao lado do play. *Relato original:* "Dei o play e, quando parei, ele não adicionou o tempo extra." Reproduzir no cronômetro do estudo (e da tarefa) e achar por que o tempo da última sessão não entra no total.
- [ ] **Conector "cérebro do FARO" com a IA.** Uma aplicação simples, tipo uma página HTML, que aponte para a **pasta de aprendizados do FARO no Drive** (a cópia automática) e deixe a IA se conectar de forma fácil a esse material. A IA vai montando o **mapa de aprendizado da pessoa (o usuário do FARO)** e **consulta essas pastas na hora de criar qualquer conteúdo sobre ela**. Ideia central: um lugar que funciona como **alimentação diária** para a IA entender a pessoa. (Relaciona-se com a skill Mapa de Aprendizado Vivo e com a pasta `Aprendizado (cópia automática)`; depende de a IA estar ligada ao FARO.)

**B. Para executar**
- [x] **2. Insights / novas ideias (feito em 07/10, versão sem IA).** Botão **"Iniciar nova ideia"**: clica, fala com o FARO (microfone), registra a ideia inteira; depois o **FARO dá um título e arquiva** o conhecimento. Também uma versão **manual** (título + anotações). Ideia: teve uma ideia, joga rápido no FARO e ele organiza para **entrar no mapa mental** também.
      *Como ficou:* item **Ideias** no menu; "Iniciar nova ideia" fala (ditado contínuo), "Parar e guardar" cria a ideia com **título provisório tirado do começo da fala** (`tituloDaIdeia`, marca `title_auto`); campo de escrita manual; cada ideia abre para editar. Mora na tabela `synapses` com `kind='ideia'` (some da tela de Sinapses). Entra no backup de aprendizado como **pasta `Ideias/`** (nova área "Ideias (insights)", ligada por padrão) e no índice. **Falta a IA dar o título de verdade** (entra com a IA na fatia 1). *Decisão dele (07/10):* **não** editar skill por skill para apontar `Ideias/`; isso se resolve com o **conector "cérebro do FARO"** (item A), que dá à IA um ponto único de entrada e acaba com "apontar pasta por skill". O `00 — Índice.md` já lista as ideias.
- [x] **3. "Sem data": tirar as concluídas (feito).** Tarefa concluída e sem data não aparece mais na lista "Sem data".
- [x] **4. Mobile: data e hora do lembrete (feito, a conferir no celular).** Na criação de lembrete no celular, data e hora saem da tela: colocar em **2 linhas**.
- [x] **5. Compras: lista de compras + lista de desejos (feito em 07/10).** Item **Compras** no menu, com duas abas.
      *Lista de compras* (parecida com o checklist): marca "comprei"; por item, **"depois de comprar, relembrar em X dias"** (o item volta sozinho à lista na data, sem gravar nada: regra `compraPendente`) e **lembrete individual** com data e hora; **sininho** (dentro do app) e **zap** (WhatsApp) no fim de cada item, ativos quando há data; botão **Enviar a lista pro WhatsApp** (link `wa.me`, a lista em tópicos, só os pendentes, como no checklist). *Lista de desejos* (as "oportunidades de compra"): produto que quer comprar ou comparar um dia, com **anotações e links** (loja, vídeo), lembrete "comparar em..." e botão "Passar pra lista de compras". Tabela `shopping_items`, lembretes `sourceKind="shopping"` (um por item, push sempre), entra no backup completo. Não entra ainda no backup de aprendizado em texto (as anotações e links dos desejos são bom material para o mapa; decidir).
      *Ajuste (07/10):* cada link da lista de desejos/compras tem **título** (Compra, Vídeo do produto, Avaliação; atalhos prontos), coluna `links` virou jsonb `{title,url}` (links antigos em texto continuam lidos, sem título); o campo de **anotações usa o editor rico** (negrito, cores etc., o mesmo `NoteField` das sinapses), guardado em HTML e limpo no texto do WhatsApp.
      *Ajuste 2 (07/10):* Compras **abre por lista**: cada aba (compras / desejos) mostra as **listas com nome** (Supermercado, Casa, Tecnologia...); abre uma e cadastra os produtos ali; o envio ao WhatsApp é **por lista** (o nome vira o título). Tabela `shopping_lists`, `shopping_items.list_id`; itens antigos ganharam uma lista padrão. Excluir lista apaga os itens e seus lembretes. O **link** ganhou fluxo em duas etapas: primeiro o *nome do link* (atalhos: Vídeo do produto, Link de compra, Avaliação, Site do fabricante, ou escrever), depois aparece o campo para colar o endereço.
      *Ajuste 3 (07/10):* **carrinho verde** nas listas de compras e **coração vermelho** nas listas de desejos (abas, cartões das listas, topo da lista e no item), para diferenciar os dois tipos.
      *Pendências:* ver no celular; o envio ao WhatsApp é o link `wa.me` (abre o app para ele escolher a conversa), não mensagem automática pela API.

## Backlog

### 🟡 Médios

- [ ] **Cadastro de cliente de verdade** — hoje o cliente é um campo de
      texto livre na reunião, e a aba Reuniões agrupa por esse texto. Ele
      perguntou onde cadastra (02/10) e decidiu deixar pra depois:
      *"eu deixo anotado, mas por enquanto não vou fazer não, mas quem
      sabe mais pra frente"*. Se for feito: tabela própria com contato e
      histórico, e o campo da reunião passa a apontar pra ela em vez de
      repetir o nome — repetido, qualquer diferença de digitação cria um
      "cliente" novo na aba.
- [x] Status de tarefa customizável
- [x] Lista de lembretes — specs acima, implementado (tela própria +
      bloco no Painel do dia)
- [x] Lista de medicação — implementado (tela própria pelo menu
      lateral); falta só o bloco/atalho na home e a notificação via
      WhatsApp (dependência futura, ver spec acima)
- [x] Checklists — implementado (27/08), tela própria no menu lateral
      ("Checklists"), generalizado além de só viagem depois que o
      Leandro pediu "colocar tbm tipo de check list, pode ser trabalho,
      viagens..." no meio da implementação.
      - **Estrutura**: cada checklist é um registro próprio (`title` +
        `type` livre, ex.: "Viagem praia" / "viagem", "Reunião cliente
        X" / "trabalho") com sua lista de itens (texto + marcado/
        desmarcado). Não é um checklist único reciclado — cada viagem/
        evento fica com seu próprio histórico, visível na lista (dá
        pra olhar checklists antigos depois).
      - **Duplicar**: botão "Duplicar" copia título, tipo e todos os
        itens de um checklist existente pra um novo (itens vêm
        desmarcados) — é o fluxo principal pra reaproveitar uma lista
        de viagem/trabalho anterior editando só o que muda.
      - **Enviar pro WhatsApp**: monta a lista como texto (✅/⬜ por
        item) e abre `https://wa.me/?text=...` — usa o link universal
        do WhatsApp (sem número fixo, sem depender de nenhuma API paga
        nem do campo de telefone do Perfil), o usuário escolhe pra quem
        mandar na hora. Diferente da notificação automática ainda
        pendente (essa aqui já funciona hoje, é só compartilhar).
      - **Tipo**: campo de texto livre com sugestão via `<datalist>`
        dos tipos já usados antes (reaproveita "viagem"/"trabalho" sem
        forçar uma lista fixa de categorias).
      - Tabela `checklists` no Supabase: `title`, `type`, `items`
        (jsonb, array de `{id, text, checked, toBuy}`) — itens
        guardados como JSON aninhado no registro (mesmo padrão já
        usado em `daily_logs`/`fixed_blocks.note_options`), não uma
        tabela à parte, porque toda edição (marcar item, adicionar,
        excluir, duplicar) sempre reescreve a lista inteira de uma vez.
      - Ícone da seção: `ChecklistIcon`, novo, do pack
        (`Edit/List_Checklist.svg`). Ícone de enviar: `SendIcon`, novo,
        do pack (`Communication/Paper_Plane.svg`).
      - **"Marcar para comprar" (27/08)**: pedido do Leandro — no
        checklist de camping, várias coisas (comida, repelente,
        detergente...) precisam ser compradas antes, diferente do
        resto que já é só arrumar/levar. Cada item ganhou um botão de
        carrinho (`CartIcon`, novo, do pack
        `Interface/Shopping_Cart_01.svg`) que marca/desmarca `toBuy`.
        Quando pelo menos um item do checklist está marcado, a lista
        se separa visualmente em duas seções dentro do card — "🛒
        Comprar" primeiro, "Levar" depois; se nenhum item estiver
        marcado, continua mostrando tudo direto, sem seção nenhuma
        (do jeito que já era) — respeitando o que o Leandro pediu:
        "tem viagem que não precisa ir comprar nada, então é direto".
        Também ganhou um botão extra "Enviar lista de compras" (só
        aparece quando há itens marcados) que manda só esses pelo
        WhatsApp — separado do "Enviar pro WhatsApp" normal, que
        manda o checklist inteiro (e agora marca 🛒 nos itens de
        compra dentro dele também).
      - **Dados de exemplo (27/08)**: Leandro mandou fotos de 2
        checklists reais (Motocamping Pedra Azul, 51 itens — juntando
        3 blocos que ele tinha em outro app num só, sem separar por
        mochila/alforge como no original; e Cursos Febracis Vitória,
        19 itens) — cadastrados direto no banco via SQL (não pela UI)
        pra servir de base/ponto de partida.
- [x] Perfil do usuário — implementado (27/08) em Configurações, nova
      caixa "Perfil" no topo, antes de "Tags da tarefa". Três campos,
      exatamente o que foi pedido, sem inventar mais nenhum:
      - **Foto**: clica no círculo pra escolher um arquivo, sobe pro
        Supabase Storage (bucket `avatars`, público pra leitura,
        cada usuário só escreve na própria pasta `<user_id>/`, RLS por
        `auth.uid()`), salva a URL pública em `settings.avatar_url`.
        Sem placeholder de crop/recorte — usa a imagem inteira com
        `object-fit:cover` no círculo, do jeito que o usuário mandar.
      - **Como quer ser chamado?**: texto livre (`settings.preferred_name`),
        mesmo padrão de campo com draft+onBlur usado no orçamento de
        horas.
      - **Data de nascimento**: `<input type="date">`
        (`settings.birth_date`).
      - Ícone de placeholder (sem foto ainda): `UserIcon`, novo, do
        pack (`User/User_Circle.svg`).
      - Motivação principal permanece a mesma: dar pro FARO (a IA, fase
        2) o nome certo pra chamar o Leandro, em vez de só "Leandro"
        fixo no código. Isso ainda não está conectado a nada de IA —
        por enquanto só guarda o dado.
      - **Atalho de acesso rápido (27/08)**: pedido do Leandro depois de
        ver o Perfil pronto — em vez de precisar entrar em
        Configurações inteira só pra editar a foto/nome, ganhou um
        bolinha própria com a foto (ou `UserIcon` se ainda não tem
        foto) do lado do ícone de engrenagem, na topbar. Clicar nela
        abre a `ProfileView` — uma tela dedicada, só com os 3 campos
        do Perfil, sem o resto de Configurações junto. Os campos
        (`AvatarUploader` + inputs) foram extraídos pra
        `ProfileFields.tsx`, reaproveitado tanto pela tela dedicada
        quanto por qualquer coisa futura que precise deles; a caixa
        "Perfil" que existia dentro de Configurações foi removida (fica
        só nesse atalho agora, pra não duplicar o mesmo formulário em
        dois lugares). Combinado com o Leandro: "mais adiante podemos
        melhorar lá com outras opções e ir enriquecendo" — ou seja,
        essa tela de Perfil é o lugar certo pra crescer no futuro.
      - **Campos de notificação, fuso horário e "Sair" (27/08),
        implementado** — discutido o que apps costumam ter em Perfil e
        faltava aqui; o Leandro confirmou dois campos como prioridade
        real (usuário/handle, bio pública, localização ficaram de fora,
        não fazem sentido num app de uso pessoal só):
        - **WhatsApp/telefone** (`settings.notify_phone`): campo de
          texto livre pra guardar o destino das notificações — é o que
          faltava pra sair do papel a notificação via WhatsApp já
          combinada em Lembretes/Medicamentos (ver 🔴 "Notificações
          push de lembretes" abaixo). **Atualizado (02/09) — integração
          real feita**: ver "WhatsApp Cloud API conectada" logo abaixo,
          já dá pra mandar mensagem de teste de verdade por esse
          número. Envio automático de lembretes por WhatsApp ainda não
          está ligado (só o teste manual, por enquanto).
        - **Fuso horário** (`settings.timezone`, IANA tz):
          `<select>` populado via `Intl.supportedValuesOf("timeZone")`
          (fallback pra uma lista curta de fusos do Brasil se o
          navegador não suportar), com "Detectar do navegador" como
          opção padrão (valor null). Pra lembretes/remédios
          continuarem disparando na hora certa se o Leandro viajar —
          mas hoje isso também é só o dado guardado, nenhum horário
          no app ainda lê esse campo pra ajustar o fuso de verdade.
          **Ajuste (27/08)**: a lista completa do IANA (400+ fusos)
          ficou difícil de achar o Brasil no meio — o Leandro reclamou
          ("teria que pesquisar para achar fácil"). Corrigido com dois
          `<optgroup>`: "Brasil" primeiro (os ~16 fusos oficiais do
          país, ex. São Paulo, Manaus, Fernando de Noronha...) e
          "Outros fusos" depois com o resto da lista do IANA.
        - Quando chegar a vez de configurar a **sincronização com o
          Google Agenda** (🔴 abaixo), as opções de sync entram dentro
          do Perfil, no mesmo lugar — não criar uma tela separada só
          pra isso.
        - O botão **"Sair"** (antes solto no rodapé do app, aparecia
          em toda tela) foi movido pra dentro da `ProfileView`, no
          fim da página, é o lugar mais lógico pra ele.
      - **WhatsApp Cloud API conectada (02/09)**: o Leandro configurou a
        conta de negócio no Meta for Developers (app "FARO", WhatsApp
        Business Account "Leandro Garozi") e a integração real ficou de
        pé — `src/lib/whatsapp/send.ts` (helper server-side que chama a
        Graph API) + `POST /api/whatsapp/test` (lê `settings.notify_phone`
        do usuário logado e manda mensagem) + botão **"Testar WhatsApp"**
        em `ProfileFields.tsx`, do lado do campo de telefone. Credenciais
        (`WHATSAPP_ACCESS_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`) ficam só
        como variável de ambiente na Vercel, nunca no código/repo.
        Pegadinhas do processo de configuração (documentando pra não
        repetir o mesmo caminho errado de novo):
        - O número de teste da Meta (tela "Try it out") e o número real
          do negócio são coisas **completamente separadas** — cada um
          com seu próprio Phone Number ID; usar o ID errado dá erro
          "Object does not exist" (permissão).
        - Depois de vincular a conta real, o número precisa passar por
          um passo extra de **"Register"** (Step 2. Production setup →
          Register your WhatsApp phone number) — sem isso a API recusa
          com erro 133010 "Account not registered", mesmo com token e
          Phone Number ID corretos.
        - O template padrão `hello_world` (o que a Meta dá de graça na
          conta de teste) **não existe** na conta de negócio real —
          precisou criar um template próprio (`faro_teste`, categoria
          **Serviços**, idioma `pt_BR`) no WhatsApp Manager
          (business.facebook.com/wa/manage/message-templates) e esperar
          aprovação. Texto genérico de teste é classificado como
          Marketing e arrisca ser rejeitado; teve que soar como
          mensagem de conta/status pra passar em Serviços.
        - **Ainda não feito**: nenhum lembrete/hábito/refeição dispara
          WhatsApp de verdade ainda — só existe o botão de teste manual
          no Perfil. Ligar isso de fato em Lembretes/Medicamentos/Dieta
          é trabalho futuro (ver 🔴 "Notificações push de lembretes"),
          e provavelmente vai exigir templates aprovados por tipo de
          aviso (a API não manda texto livre fora da janela de 24h).
- [x] Livros lidos + insights — feito; falta só a parte de virar
      "conteúdo de inspiração" em outro lugar do painel (ver acima)
- [x] Cadastro de tipos de lazer — cada bloco fixo tem uma lista própria de
      "opções de nota" cadastrável (editar bloco → "Opções de nota"). Se o
      bloco tem opções cadastradas, clicar num dia abre um registro por
      **entradas**: dá pra marcar **vários tipos no mesmo dia, cada um com
      seu próprio tempo** (ex.: hoje — Filme 90min, Video game 60min),
      cada entrada some da lista com um "×". Sem opções cadastradas, cai
      de volta pro campo único de minutos + texto livre de antes. O total
      do dia (pra Dashboard/Painel de horas) é a soma das entradas.
      Cadastro não é tela própria — vive dentro da edição do bloco (ex.:
      bloco "Lazer" → praia, filme, jogo, férias...).
- [x] Check-in de humor diário
- [x] Pergunta de desempenho ao marcar treino — "opções de nota" agora
      funciona em **hábitos** também, não só blocos fixos (mesma edição
      → "Opções de nota"). Diferente do lazer (que usa entradas
      múltiplas), hábito com opções mostra um **popover de escolha
      única** (chip selecionado vira a nota do dia) — combina com
      hábitos que só acontecem uma vez por dia. Já cadastrado nos
      hábitos "Corrida" e "Crossfit" com Fraco/Médio/Bom/Excelente.
- [ ] Aba treino/suplementação
- [ ] **(03/09) Correção**: a leva de pedidos que o Leandro colou nessa
      data já tinha sido **quase toda resolvida** na rodada "Leva
      grande de ajustes + próximos passos definidos (01/09)" (ver acima
      no arquivo) — eu não tinha cruzado direito antes de anotar de
      novo, e listei como pendente coisa que já estava feita. Conferido
      no código em 03/09: Observação sempre expandida, auto-save de
      30s, bug do horário com 2+ dias da semana em Lembretes, frase +
      emojis da atividade física, tag "Sem data" (cor/ícone/chip de
      projeto/aviso de exclusão), botão apagar da etapa de projeto —
      **todos já implementados** (01/09), assim como o mapeamento de
      sub-opções por item do Dia a Dia (ex.: Piscina → algicida/trocar
      filtro/aspirar + 2 tags — já dá pra cadastrar isso em "Opções de
      nota", no Editar de qualquer hábito/bloco, sem precisar de código
      novo, só configurar). Dashboard de dias com atividade física
      (Crossfit/Corrida) também já existe, no bloco "Hábitos — tempo e
      dias ativos"; falta só confirmar se cobre Lazer/Gratidão/Leitura
      do mesmo jeito ou se essas precisam de um bloco à parte.
      **O que realmente ainda falta**, sem duplicar o que já foi feito:
      - **Recorrência de Lembretes a cada N semanas/meses/anos**: a
        decisão já foi tomada em 01/09 (campo numérico "a cada [N]"
        dentro dos selects Semanal/Mensal/Anual que já existem, sem
        trocar a estrutura da tela) — só falta implementar.

### 🔴 Grandes

- [ ] **Backup do aprendizado numa pasta do Drive** (pedido em 02/10) —
      *"uma pasta backup para todo tipo de aprendizado. Toda anotação que
      está em sinapses, que está em... Resumo de livro, tudo aquilo que
      anota de forma que é um aprendizado e vai ter outras pastas
      futuramente ali... ter como indicar uma pasta no Drive para ele
      fazer esse backup... num arquivo de texto para o Drive para sempre
      ficar guardado"*.

      **É possível.** Hoje existe `/api/backup/export`, que só lê e
      devolve JSON do banco inteiro — serve de cofre, não de biblioteca.
      O que ele quer é diferente: texto legível, na pasta dele, pegável
      sem o app.

      **Caminho técnico decidido pela pesquisa (02/10):**

      1. Projeto no Google Cloud + cliente OAuth, com UM escopo só:
         `drive.file`. É escopo **não sensível** — o app só alcança os
         arquivos que ele mesmo criou, nunca o resto do Drive. Além de
         ser o mais seguro, é o que evita a verificação pesada (sem
         *security assessment*).
      2. O consent screen tem que ir pra **"In Production"**. Em
         "Testing" o Google **expira o refresh token em 7 dias** — o
         backup pararia sozinho na semana seguinte e só daria notícia
         quando ele precisasse do arquivo.
      3. Ele autoriza uma vez dentro do FARO; o refresh token fica no
         Vercel, como o segredo do WhatsApp (ele mesmo cola, não passa
         pelo chat).
      4. **O app CRIA a pasta** ("FARO — Aprendizado") e guarda o id.
         Com `drive.file` o app não consegue escrever numa pasta
         qualquer que ele aponte, mas consegue na que ele próprio criou
         — e mover a pasta no Drive **não muda o id**. Então ele arrasta
         a pasta pra onde quiser na estrutura dele e o backup continua
         caindo lá. Resolve o "indicar uma pasta" sem precisar de
         Picker.
      5. Cron reescreve os arquivos (sinapses, resumos de livro, e o que
         vier das telas futuras de aprendizado). Reescrever, não
         acumular versão — senão a pasta vira um depósito.

      **CORREÇÃO IMPORTANTE (02/10) — isto é pra TERCEIROS, não pra ele.**

      Ele perguntou se não ia embolar com o arquivamento que já existe, e
      ia. Já existe convenção definida (Regra 19 da skill
      `organizar-drive-leandro`, escrita em 30/09 pelo Claude deste mesmo
      projeto), e ela JÁ ESTÁ RODANDO:

      - Casa fixa: CLAUDE - IA > Apps Leandro Garozi > App faro >
        Sinapses (`1nb1dqB3A2hrV9SBOup-Gp2iZsLDnq97c`) e > Livros
        (`1p389Kmx55n6gedU9NQc-cInKSs58smVU`).
      - Um **Google Doc NATIVO** por item, nunca consolidado. Nomes
        "Nova sinapse — <título> · FARO" e "Resumo livro — <título> · FARO".
      - Livro só vira doc se tem anotação (mesma regra que o gerador
        novo chegou por conta própria).
      - O FARO é a fonte da verdade; o doc é espelho. Destino final: o
        Mapa de Aprendizados.

      **Dois choques se o backup automático fosse feito pra ele:**

      1. **Formato e nome.** O gerador de `src/lib/learning-export.ts`
         produz Markdown com índice, nomes diferentes, pasta nova. Seria
         uma SEGUNDA cópia do mesmo material no Drive dele, divergindo
         da primeira. Duas bibliotecas do mesmo acervo é pior que uma.
      2. **Técnico, e este decide.** Com o escopo seguro `drive.file` o
         app só alcança arquivos que ELE mesmo criou. As pastas e os docs
         de hoje foram criados pelo Claude via conector — o app não
         conseguiria escrever neles sem o escopo `drive` (restrito, com
         *security assessment*). Ou seja: automatizar dentro da estrutura
         existente é caro; criar pasta própria é barato mas duplica.

      **Decisão:** o fluxo dele continua como está (export manual pelo
      Claude, Regra 19). O backup automático no app fica como feature de
      TERCEIROS, onde cada usuário parte do zero e não há convenção
      anterior pra atropelar — aí o Markdown com índice serve bem, e
      `learning-export.ts` já está pronto e testado pra isso.

      **NÃO construir isto como segundo arquivo pro Leandro.**

      **Estado do espelho em 02/10 (conferido):** 5 sinapses e 2 livros
      no Drive, contra 8 sinapses e 4 livros no banco. Faltam exportar:
      sinapses "Aprendizo sobre liderança com filme F1", "Seja água -
      Filosofia do Bruce Lee", "Ted Lasso Série de Liderança"; livros
      "Decifre e influencie pessoas", "Especialista em pessoas - Thiago
      Brunet". Todos de 29-30/09, criados depois da exportação daquele
      dia. É a prova de que o espelho manual atrasa sozinho.



- [ ] Painel de frases diárias / motivacionais
- [ ] IA de distribuição de tarefas
- [ ] IA de recomendação do próximo livro — cruza livros/insights/humor/
      objetivos do momento pra sugerir o que ler a seguir
- [ ] Sincronização com Google Agenda (inclui sync de lembretes, ver
      acima) — quando for implementar, as opções de sync entram dentro
      do Perfil (ver seção Perfil acima, "próximos campos já
      combinados"), não numa tela separada.
- [ ] Notificações push de lembretes — **confirmado pelo Leandro,
      implementar depois** (não é próximo passo agora). Alerta de
      verdade na hora marcada (som/notificação do navegador). A
      **base de Web Push já existe** (30/08 — service worker,
      permissão, botão de teste em Configurações), mas falta o
      **gatilho agendado no servidor** que dispara sozinho na hora
      certa (hoje só manda se alguém clicar "Testar notificação").
      Distinto da sync com Google Agenda. Ideal, se der: lembrete
      chegando também por **WhatsApp** — a base da integração real já
      foi feita (02/09, ver "WhatsApp Cloud API conectada" acima:
      Cloud API + token + template aprovado + botão de teste manual
      no Perfil), mas ainda falta o mesmo tipo de gatilho agendado no
      servidor pra disparar sozinho, e provavelmente templates
      aprovados por tipo de aviso (a API não manda texto livre fora da
      janela de 24h de conversa). **Sonho do Leandro**: ligação de
      verdade via WhatsApp (telefone toca na hora do lembrete) —
      confirmado que é possível via WhatsApp Business Calling API, mas
      exige conta Business verificada, aprovação da Meta e tem custo
      por minuto; não começar sem ele confirmar.
- [ ] **Layout mobile desconfigurado** — confirmado pelo Leandro
      (28/08): "o app no mobile ainda fica todo desconfigurado".
      Explicitamente adiado por ele — "isso corrigimos mais pra frente
      depois de implementar as coisas mais importantes", só registrar
      por ora. Precisa de uma revisão de responsividade completa (não
      um ajuste pontual) quando chegar a vez: layout geral, popovers,
      tabelas/grids, menu lateral etc. em telas pequenas.
- [ ] **Aba Ferramentas (02/09)** — menu novo, o Leandro quer subir
      conteúdo pessoal que já existe fora do app e transformar em
      ferramentas de uso contínuo, com a IA (FARO) puxando frases,
      reconhecimento e lembretes de conquistas a partir desse material
      quando ele estiver desanimado/triste. Itens que ele quer, na
      ordem "começar pelas mais fáceis de aplicar":
      - **Caderno de ganhos**: ele tem um caderno físico/digital de
        ganhos e conquistas — subir tudo, virar registro consultável.
      - **Caderno de gratidão**: mesma ideia, subir o que ele já tem.
      - **"Eu sou"**: lista de afirmações pessoais.
      - **Provérbios sublinhados**: anotações/estudos do livro de
        Provérbios.
      - **Roda da Vida** e **Mapa da Alma**: ferramentas maiores, ficam
        pra depois das de cima.
      - **Seção de perguntas por momento** (nome ainda em aberto —
        perguntar ao Leandro como quer chamar): registra data + "qual
        o momento atual" (texto livre) + um conjunto de perguntas
        cadastradas pra aquele momento, ele responde, fica arquivado.
        Serve de material pra IA comparar ao longo do tempo (crescendo
        ou estagnado) e é o mesmo tipo de fonte que ele quer usar pra
        responder perguntas de livros que está lendo.
      - **Perguntas em aberto antes de desenhar a modelagem de dados**:
        como estruturar o cadastro de perguntas por "momento" (um
        template fixo ou ele cria conjuntos de perguntas diferentes por
        ocasião?); cada ferramenta (caderno de ganhos, gratidão etc.)
        vira uma lista simples de entradas com data + texto, ou precisa
        de campos próprios por tipo?
- [ ] **Link entre tarefas relacionadas (02/09)** — ideia trazida pelo
      Leandro com o exemplo de um app financeiro que ele quer construir
      "do jeito que estamos fazendo o FARO": várias tasks separadas que
      são, na prática, etapas do mesmo objetivo — tipo um PDA por
      tarefa, sem virar um Projeto formal. Ainda não desenhado; precisa
      de conversa sobre quando isso é diferente de simplesmente criar um
      Projeto pra aquele objetivo.
- [ ] **Plano de estudo (02/09)** — dor real do Leandro: hoje ele
      empurra os estudos pra depois no meio das outras tarefas e isso
      vira ansiedade acumulada (ex.: 2 matérias atrasadas da pós, uma
      mentoria de coach de perfil comportamental pra terminar). Ideia
      inicial dele: item novo no menu lateral onde cadastra um estudo
      até terminar, e o FARO ajuda a distribuir ~40–60min/dia dele
      durante a semana como tarefa com tag "Pessoal + Estudo" e o tempo
      daquele dia — ele pediu explicitamente ajuda pra pensar no
      desenho antes de implementar, não é só "constrói".
- [ ] **Modo Foco / Pomodoro + tag "Desafiadora" (02/09)** — conectado
      ao "Plano da Alma" (visão de futuro) que o Leandro também precisa
      organizar. Duas ideias que ele quer discutir juntos antes de
      implementar:
      - **Modo Foco**: um temporizador tipo Pomodoro; se der pra
        bloquear acesso à internet/distrações de verdade, ótimo — senão
        pelo menos um aviso ao entrar ("Você vai entrar em Modo Foco —
        afaste distrações, silencie o celular..."). Bloqueio de rede de
        verdade provavelmente não é possível a partir de um web app;
        avisar o Leandro disso na conversa de design.
      - **Tag "Desafiadora"**: diferente da bandeira vermelha — marca
        uma tarefa que ele tende a evitar/fugir (procrastinação), não
        só uma tarefa urgente. Se tentar remarcar uma task assim, pedir
        uma **justificativa obrigatória** — vira dado pra IA mapear
        padrão de fuga/postergação ao longo do tempo.
- [ ] **FARO faz varredura de inconsistências (02/09)** — rotina de IA
      que revisa o sistema periodicamente e aponta problemas tipo: um
      projeto com tags muito diferentes entre as etapas (ex.: uma
      "trabalho", outra "dev pessoal" — sinal de cadastro errado);
      tasks muito atrasadas; lembretes abandonados; por que ele não
      está lendo (cruzando com Livros/Lazer); sugestão de ordem pra fila
      de leitura dos livros. Configurável em "Configurar FARO" — o
      Leandro escolhe os dias em que essa varredura roda.
- [ ] **Backup dos dados (02/09)** — o Leandro está transformando o
      FARO num banco de dados pessoal completo (livros, ferramentas,
      registros importantes) e não quer nunca perder isso. Pensar numa
      estratégia de backup — hoje os dados já vivem no Supabase (que
      tem backup próprio de infraestrutura), mas vale avaliar se ele
      quer também uma exportação própria (ex.: botão de exportar tudo
      em JSON/CSV) como camada extra de segurança.
- [ ] **Projetos como PDA completo (02/09)** — o Leandro quer que cada
      etapa de projeto tenha descrição e ação cadastradas de verdade
      (não só um título), pra depois poder pedir ao FARO pra ajudar a
      distribuir aquele projeto ao longo de um prazo (quantas horas por
      dia) — ou fazer isso manualmente. Ele disse que vai mandar um
      print de exemplo pra adaptar o que já existe com o que falta;
      aguardando esse material antes de desenhar. Conecta com a "IA de
      distribuição de tarefas" já listada acima.
- [ ] Relatório cruzando dados (tarefas × hábitos × humor × sono etc.)
- [ ] Observação do humor no dashboard alimentada por IA (rotina agendada
      + chamada de IA — não é só front-end)
- [ ] Dashboard configurável (o que aparece na tela principal ou não)

**(03/09) Conferido com o Leandro — já feito, não entra em pendência:**
carinhas de humor extras (estressado, ansioso, nervoso, desmotivado,
confiante, em paz já existem em `src/lib/mood.ts` como `MOOD_EMOTIONS`,
campo próprio separado do humor 1-5) e o comportamento de arrasto com
o filtro "⚡ Rápidas primeiro" (arrasto desativado pra lista toda
enquanto esse modo está ativo, em `TaskListCard.tsx` — comportamento
correto e já implementado).

## Ajustes de 22/10 (tarde): menu rola, dieta, atrasadas clicável, salvar cor
- Menu lateral com rolagem própria (computador); Lixeira/Configurações fixas embaixo.
- Registro do dia: bloco da dieta reorganizado (percentual+comentário, depois caixa de refeições em grade).
- "N tarefas atrasadas" (tela do dia) abre o Dashboard com a lista das atrasadas.
- Aparência: cor do fundo só vale ao clicar em "Salvar cor" (relê do banco e confirma). Se ainda voltar ao azul, investigar `settings.bg_tone` no Supabase.
- Canvas "Layouts FARO" agora em 5 páginas. Detalhes em `docs/LAYOUT-FARO.md`.

## Lista de tarefas compacta: colunas alinhadas (22/10, noite)
- Antes, uma descrição longa alargava a própria linha e empurrava bandeira, play, copiar e excluir para fora de prumo. Agora a descrição (`.row-desc-cell`, `contain:inline-size`) não entra no cálculo da largura: todas as linhas têm as mesmas colunas, o título longo é cortado com "…" e aparece inteiro ao passar o mouse (title) ou ao clicar. No celular continua quebrando em linhas.
- Desenho novo, aguardando aprovação (nada aplicado): "Registro do dia e saudação (proposta A/B)" na página 1 do canvas. A saudação menor também só depois do OK.

## Play preenchido e vencidos em Lembretes (22/10, noite)
- Play da tarefa com tempo registrado: preenchido na cor da marca, tempo só no mouse por cima; relógio rodando não empurra o botão.
- Lembretes: vencidos em vermelho suave de novo.
- Registro do dia: versão em duas colunas de altura livre desenhada, aguardando "pode aplicar".

## Registro do dia e saudação aplicados (22/10, noite)
- Saudação menor (16/13 px). Registro do dia: Humor (maior) e Sono à esquerda; Dieta e Água à direita, duas caixas de cada lado (sem sobra branca). Ver `docs/LAYOUT-FARO.md`.

## Mascote FARO: só o cachorrinho (23/10)
- Saiu o microfone flutuante ao lado do cachorrinho. Agora é só o cachorrinho; ao abrir, o botão grande "Toque e fale" dentro do balão é o único microfone (e o campo de texto continua). Registrado a pedido do Leandro porque os dois microfones embolavam.

## Home: Agenda e Seu dia trocados; Registro do dia em grade 2x2 (23/10)
- Faixa de baixo das tarefas: Agenda | Horas | Seu dia. Registro do dia: Humor | Dieta e Sono | Água, mesma altura por linha, conteúdo centralizado.

## Preparação para terceiros: o que foi feito em 23/10 (sem o Leandro por perto)
- **Nome fixo "Leandro" saiu** da instrução da IA do app (agora usa o nome do Perfil; sem nome fala "quem usa o app"), da saudação do mascote, do texto do conector (viram "o usuário") e do fallback do conector. Falta: o bloco "Particular do Leandro" nas Configurações (backup automático do Mac Mini e pastas do Drive) ainda aparece para qualquer conta; precisa esconder de quem não é o dono. Os caminhos do Drive em `faro-mcp.ts` e `SettingsView.tsx` são dele.
- **Termos de uso e Política de privacidade** publicados como páginas abertas (`/termos`, `/privacidade`), com rascunho em português, aceite obrigatório (com consentimento para dados de saúde) ao criar conta e links na tela de entrada. **Falta o Leandro** preencher `[nome do responsável / CNPJ]` e `[e-mail de contato]` nas duas páginas e mandar para revisão jurídica. Esse endereço serve para o pedido de verificação do Google.
- **Isolamento dos dados, conferência de 23/10 (leitura, sem criar conta):** as 47 tabelas do schema `public` têm RLS ligado; 45 têm política `auth.uid() = user_id` (ou a forma equivalente `(select auth.uid())`); `cadastro_tentativas` e `faro_atividade` ficam sem política de propósito (só o servidor acessa, ninguém logado enxerga). A função `faro_outro_dispositivo_mexeu` roda como SECURITY DEFINER mas filtra por `auth.uid()`: segura. As rotas de servidor que usam a chave de serviço (backup, conector, IA, WhatsApp, cadastro) filtram pelo usuário logado ou pelo token do dono. **Falta:** a prova com duas contas reais e ligar "Leaked password protection" no painel do Supabase; avisos que sobraram: `pg_net` no schema public e `search_path` de `faro_jobs.rolar_tarefas_que_seguem`.
- **Boas-vindas do primeiro acesso (23/10):** `WelcomeModal.tsx`, três passos (nome + fuso, WhatsApp opcional com a explicação de que só sai mensagem do que a pessoa ligar com o ícone do zap, instalar o app e ligar avisos). Aparece só para conta sem nome no Perfil e sem a marca `onboarding_done` em `featureFlags` (não precisou de coluna nova); quem já usa o FARO nunca vê. "Pular tudo" também marca como feito.
- **Prova de isolamento no banco (23/10, sem criar nenhuma conta):** rodei dentro de uma transação que se desfaz sozinha (nada ficou gravado). Um usuário inventado, logado como `authenticated`, tentou ler e alterar dados do dono em 49 tabelas com `user_id` (48 têm dados do dono): leu 0 linhas e alterou 0 em todas. Quem não está logado (`anon`) também leu 0 em todas. **Não cobre:** as rotas do servidor com login real e o Storage (fotos e anexos); isso continua pendente, ou fica para um ensaio com contas reais.
- **Plano gratuito (Leandro confirmou em 23/10 que não paga nada):** sem backup automático do banco (fazer um backup semanal de todas as contas antes de convidar), e-mail de confirmação do Supabase tem limite baixo por hora (testadores podem não receber o e-mail na hora; resolver com SMTP próprio ou criar a conta junto com a pessoa), projeto pausa após uma semana parado, 500 MB. Subir para o plano pago é um botão no mesmo projeto, sem migrar dados.
- **Backup diário dentro do banco, para todas as contas (23/10):** o Leandro decidiu NÃO guardar cópia dos testadores no Drive dele. Criei a tabela `faro_backups_internos` (RLS ligado, ninguém logado acessa; só o servidor/SQL), a função `faro_jobs.backup_diario_interno()` (tira uma foto de todas as tabelas com `user_id` de cada conta; hoje o Leandro dá 48 tabelas, 2.064 linhas, ~0,5 MB) e dois agendamentos no pg_cron: `faro-backup-diario-interno` (06:30 UTC todo dia) e `faro-backup-limpar-antigos` (06:40 UTC, guarda só as últimas 14 cópias). Cada testador também tem o botão de backup manual em Configurações > Dados para baixar no computador ou no Drive dele. A Política de privacidade e as boas-vindas citam isso. **Limite:** a cópia fica no mesmo projeto Supabase: protege de erro, bug e exclusão sem querer, não de perder o projeto. **Falta:** restaurador (hoje só por SQL, feito por mim), aviso quando a cópia diária falhar, e lembrete para o testador baixar o backup manual de tempos em tempos.
- **Modo dono e feedback (23/10):** a conta do Leandro ganhou `feature_flags.modo_dono = true` (gravado por SQL, não depende de e-mail no código). Só quem tem essa marca vê em Configurações o backup do Mac Mini ("Particular do dono") e o grupo "Conexões" (conector da IA dele). Contas novas não veem. Novo: grupo "Ajuda e feedback" com formulário (problema, ideia, dúvida, elogio) que grava em `faro_feedback` (só o servidor lê; leia por SQL) e avisa o dono na caixa Avisos + push; limite de 10 por pessoa por dia. Para marcar outra conta como dona: `update settings set feature_flags = feature_flags || '{"modo_dono": true}' where user_id = '...'`.
- **Vigia do motor de lembretes e da cópia diária (23/10):** função `faro_jobs.vigiar_motor()` + agendamento `faro-vigiar-motor` (a cada 10 min no pg_cron). Avisa o(s) dono(s) na caixa Avisos (tipo `sistema`, no máximo 1 aviso a cada 6 h) quando: o agendador do banco falha; o servidor responde com erro 3 vezes ou mais em 30 min; não há nenhuma chamada do agendador ao servidor em 15 min; ou falta a cópia diária de hoje depois das 08:00 UTC. Testado: rodou sem alarme falso (181 chamadas nas últimas 3 h, todas 200). **Limite:** sem push (só a caixa Avisos) e, se o próprio pg_cron morrer, o vigia morre junto.
- **Próximo da fila (23/10):** WhatsApp para terceiros (aceite, saldo por pessoa, teto geral, aviso de crédito acabando); IA com a chave do cliente; Google Agenda (sync só do Leandro por conta de serviço); restaurador de conta a partir da cópia diária; ensaio geral com 2 contas reais antes de convidar.
- **WhatsApp para terceiros: aceite, crédito por pessoa e teto geral (23/10):** regra em `src/lib/whatsapp/credito.ts`, usada pelo motor de lembretes (`dispatch-reminders`) e pelo "Testar WhatsApp". Quem **não é dono** só recebe WhatsApp se aceitou (caixa nas boas-vindas ou em Configurações > Custo do WhatsApp; grava `feature_flags.whatsapp_aceite`) e tem saldo (`whatsapp_creditos.mensagens_concedidas` − envios com sucesso em `whatsapp_sends`). O **dono** (`modo_dono`) segue só com o teto em reais que já tinha. **Teto geral:** `WHATSAPP_TETO_GLOBAL_MES` (variável da Vercel; padrão 2.000 mensagens por mês, todos somados). Quando restam 5 mensagens ou menos, a pessoa recebe um aviso (uma vez). Sem crédito o lembrete segue chegando por push. **Para dar crédito (por enquanto à mão, por SQL):** `insert into whatsapp_creditos (user_id, mensagens_concedidas) values ('<id>', 50) on conflict (user_id) do update set mensagens_concedidas = whatsapp_creditos.mensagens_concedidas + 50, aviso_baixo_em = null;`. **Pagamento pelo app (Pix ou cartão) ainda não existe**; é um passo futuro.
- **Marcas do dono protegidas no banco (23/10):** gatilho `faro_proteger_marcas_do_dono` em `settings`: quem está logado pelo app não consegue criar, mudar nem apagar `feature_flags.modo_dono` (testado em transação desfeita). Sem isso uma aba antiga apagaria a marca do Leandro, ou um testador se daria o status de dono (e WhatsApp ilimitado).
- **Termos e Privacidade (23/10):** CNPJ 22.605.063/0001-04 e nome do responsável preenchidos. O Leandro decidiu (23/10) que por enquanto o FARO é só para pessoas próximas: o contato nas páginas é "quem te convidou" e a faixa diz "teste fechado". **Antes de abrir ao público:** trocar por um e-mail de contato real (3 lugares em `src/app/termos` e `src/app/privacidade`), revisão jurídica e tirar a faixa.
- **Senha vazada (23/10):** o Leandro ligou "Prevent use of leaked passwords" no Supabase (Authentication > Sign In / Providers > Email) e confirmou que o plano gratuito permite. A tela de entrada traduz o erro `weak_password` e exige 8 caracteres só ao criar conta (quem já tem conta entra com a senha que tem).
- **Crédito de WhatsApp por Pix (23/10):** cada pessoa começa com 20 mensagens (`CREDITO_INICIAL`, para poder testar logo). Dentro do app, quem não é dono vê o saldo e tem o botão "Pedir mais crédito" (chega ao dono na caixa Avisos + push, como feedback do tipo "Pedido de crédito"). O dono tem, em Configurações > Avisos e custos, o painel **"Créditos de WhatsApp das pessoas"** (rota `/api/admin/creditos`, só `modo_dono`): lista com saldo e campo "+N / Somar" para depois do Pix combinado. Pagamento automático pelo app continua não existindo.
- **Google Agenda, lado do FARO pronto (23/10), desligado até haver credencial:** `src/lib/google/agenda.ts`, chamado pelo mesmo motor que roda a cada minuto (`dispatch-reminders`). Só sobe tarefas EVENTO e reuniões (não sobe saúde nem Lixeira), mão única, só da conta dona, tabela `google_eventos` (vínculo tarefa ↔ evento). Liga quando existirem na Vercel `GOOGLE_SERVICE_ACCOUNT_JSON` (conteúdo do JSON da conta de serviço) e `GOOGLE_CALENDAR_ID` (o e-mail da agenda compartilhada com o robô). Testado: montagem de evento (com hora, sem hora, virada de dia, dia inteiro) e assinatura do JWT; **não testado contra o Google de verdade**.
- **Boas-vindas não aparece mais para a conta dona** (23/10); o Leandro viu a janela porque nunca preencheu o nome no Perfil.
- **Pacotes de crédito de WhatsApp (23/10):** `PACOTES_DE_CREDITO` em `src/lib/whatsapp/credito.ts` (50 mensagens R$ 5, 150 por R$ 12, 300 por R$ 20; custo real ~R$ 0,035 por mensagem; preços são sugestão do Claude, o Leandro pode mudar). Quem não é dono vê a tabela em Configurações > Custo do WhatsApp e pede um pacote com um botão (chega ao dono como "Pedido de crédito"). O dono tem os botões +50, +150 e +300 no painel de créditos. Pagamento automático (link Pix + crédito automático) fica para depois do teste fechado.
- **Lembrete semanal de backup manual (23/10):** função `faro_jobs.lembrar_backup_manual()` + agendamento `faro-lembrar-backup-manual` (segunda-feira, 12:00 UTC). Cria um aviso na caixa Avisos de cada conta que NÃO é dona, no máximo a cada 13 dias ("Baixe a sua cópia do FARO"). Ainda não rodou (não há outras contas).
- **Fila do que falta (23/10, fim do dia):** (1) Leandro: passos do Google Cloud e variáveis na Vercel (`GOOGLE_SERVICE_ACCOUNT_JSON`, `GOOGLE_CALENDAR_ID`) para ligar a Agenda; (2) restaurador de conta a partir de `faro_backups_internos` (hoje só por SQL, feito pelo Claude sob pedido); (3) ensaio com 2 contas reais (rotas do servidor, Storage/fotos, WhatsApp de ponta a ponta com crédito); (4) IA com a chave do cliente (hoje a IA usa a chave do Leandro, com teto mensal por pessoa; custo por pessoa estimado em R$ 5 a 20); (5) e-mail de contato, revisão jurídica e tirar a faixa "teste fechado" dos termos, só antes de abrir ao público.
- **Lição (23/10):** tabela nova criada por SQL precisa de `grant select, insert, update, delete on public.<tabela> to service_role;`, senão o servidor leva "permission denied" (aconteceu com `google_eventos`; já concedido também em `faro_feedback`, `whatsapp_creditos` e `faro_backups_internos`). O resultado do espelho do Google fica visível no corpo da resposta do motor: `select left(content::text, 600) from net._http_response order by created desc limit 1;` (campo `google`).
- **Google Agenda LIGADO e funcionando (23/10):** conta de serviço `faro-agenda@faro-512521.iam.gserviceaccount.com` (projeto Google Cloud "FARO"), agenda do Leandro compartilhada com "Fazer alterações e ver todos os detalhes dos eventos"; variáveis `GOOGLE_SERVICE_ACCOUNT_JSON` e `GOOGLE_CALENDAR_ID` na Vercel (Production, Preview e Development). Primeiro envio: 2 eventos criados ("Mentoria Febracis" 26/10 16:00 e "Workshop Baber Club" 21/10 08:00). Mão única; só conta dona; para outras pessoas o caminho certo é o botão "Conectar com o Google" (OAuth), que exige a verificação do Google (2 a 6 semanas), só antes de abrir ao público.

## Revisão para contas novas (23/10, enquanto o Leandro não manda os e-mails de teste)
- **Conta nova nascia SEM status de tarefa** (nem "Concluída"). Corrigido: função `public.faro_semear_conta()` (idempotente, testada numa conta fantasma em transação desfeita) cria os 5 status padrão do Leandro (A iniciar, Executando, Agendado, Aguardando, Concluída) na primeira abertura; o app chama em `use-board.ts` quando a lista vem vazia.
- **Menu:** "Cadastros" e "Clientes" só aparecem para a conta dona (dependem das páginas de cadastro do próprio Leandro em `cadastro.leandrogarozi.com.br`). O conector da IA agora aparece para todos, com o aviso de que exige conta do Claude que aceite conectores personalizados.
- **Proteção do custo da IA:** quem não é dono usa a chave Anthropic do Leandro. O servidor limita o teto de cada pessoa a R$ 10 por mês (`TETO_MAXIMO_DE_TESTADOR_BRL` em `src/lib/ia/custo.ts`, `limitesDaIa`) e não deixa o dólar de conversão cair abaixo de 5,10 (antes a pessoa podia subir o teto ou baixar o dólar na própria tela). A tela mostra o mesmo número.
- **Teste de "conta nova" no ambiente de teste:** dia, Dashboard, Configurações, Livros, Manutenção, Aniversários, Cadastros, Clientes, Plano de Estudo, Menu e boas-vindas abrem sem erro com tudo vazio (harness em `scratchpad/rev`, `?vazio`).
- **Também testado com tudo vazio, sem erro:** Lembretes, Semana, Reuniões, Projetos, Medicamentos, Dieta, Checklists, Compras, Conhecendo você, Sinapses, Ideias, Lixeira e Perfil. O que o ensaio com contas reais ainda precisa cobrir: o cadastro de verdade (e-mail de confirmação), a semente de status no banco real e o aceite/crédito do WhatsApp.

## ANOTADO (24/10): item "Tutorial" no menu, versão simples (pedido do Leandro, ainda NÃO feito)
- Um item novo no menu lateral (sugestão: grupo "Hoje", no fim, ou no rodapé perto de Configurações), chamado **Tutorial** ou **Como usar**.
- Primeira versão simples: **uma tela só de texto**, com um bloco curto por assunto, das partes mais importantes para quem testa tirar dúvidas. Sem vídeo, sem passo a passo animado.
- Assuntos sugeridos (a confirmar com ele): Painel do dia (Nova tarefa, status, bolinhas de velocidade/prioridade, play do cronômetro) · Registro do dia (humor, sono, água, dieta) · Lembretes e o ícone do zap (WhatsApp) e o crédito · Reuniões · Conhecendo você e o conector da IA · Backup (diário no banco + baixar o seu) · Configurações (painéis ligados e desligados, cor do fundo) · Onde mandar feedback.
- Cada bloco: o que é, como usar em 2 ou 3 frases, e um atalho para abrir a tela. O texto deve usar os nomes exatos que aparecem na tela.
- Ordem combinada: primeiro o ensaio com as 2 contas reais (ele vai mandar os e-mails), depois o Tutorial.

### Acréscimo do Leandro ao Tutorial (24/10): explicar os ícones e os recursos das tarefas
Pedido: o Tutorial também precisa **explicar os raiozinhos (trovõezinhos) das tarefas, a tarefa desafiadora e a tarefa "farejar"**, e **mostrar o que significa cada ícone da linha da tarefa**. Fica numa seção **"Legenda da tarefa"**, com o ícone desenhado ao lado de cada explicação (usar os mesmos componentes de ícone do app, para ficarem idênticos).
- **Raiozinhos (coluna "Vel.Ex")**: 1 a 3 raios amarelos = quão rápida é a tarefa de fazer (3 = rapidinha). O botão "Rápidas primeiro" na lista ordena por isso.
- **Desafiadora**: marca a tarefa da qual você foge (não é o mesmo que prioridade alta). Adiar ou desmarcar o desafio pede um motivo e a "historinha" que você está contando; fica registrado, e com o tempo mostra o padrão do que você adia. A linha ganha uma faixa lateral.
- **"Farejar" = o botão "Rastrear" na edição da tarefa** (no app o nome é Rastrear, ícone de rastro; o Leandro chama de farejar): se o dia vira e a tarefa não foi concluída, o FARO a passa sozinho para hoje, mantendo status e horário, sem pedir justificativa. Para quando você conclui ou desliga. Avaliar se o botão deve passar a se chamar "Farejar" na tela, para combinar com o mascote.
- **Ícones e marcas da linha** (todos já têm dica ao passar o mouse; a legenda reúne): bolinha/etiqueta de status · raios · categorias (até 2) · bandeira de prioridade (alta, média, baixa) · play (cronômetro) e o tempo do dia (play preenchido) · copiar · excluir · pasta (tarefa de um projeto) · calendário (evento) · "falta a tag" (compromisso sem Reunião ou Evento) · livro (sessão de plano de estudo) · rastro (o FARO está rastreando) · pessoa (cliente) · escudo (desafiadora) · lista com número (pautas em aberto da reunião) · sino (tem lembrete) · zap (avisa no WhatsApp) · balão (observação) · clipe (anexo) · setinhas de repetição (recorrente) · hora de término.
- Sugestão de apoio extra, a decidir: um botão "?" no cabeçalho da lista de tarefas que abre só essa legenda.

### Revisão de assuntos do Tutorial (24/10): o que o Leandro não lembrou e vale entrar
**Essenciais (primeira versão):**
1. **Buscar em tudo** (campo do topo) e o **código curto de 6 caracteres** de cada tarefa (copiar o ID na edição para colar numa anotação ou lembrete e achar depois pela busca).
2. **Cronômetro e avisos na tela:** play, tempo por dia, e os avisos que aparecem sozinhos (tarefa passando do tempo previsto, tarefa atrasada, lembrete tocando, "Foco na dieta").
3. **O mascote FARO (cachorrinho):** o que ele faz (cria tarefa, lembrete e reunião, marca como feita, anota gasto, humor, sono, água), que **sempre mostra um cartão para você confirmar** antes de gravar, e o "Toque e fale" (e o ditado por voz nos campos).
4. **Tarefa que se repete e "esta, as próximas ou todas"** ao editar uma tarefa recorrente.
5. **Lixeira:** tudo que se exclui vai para lá e pode voltar.
6. **Atrasadas:** o aviso "N tarefas atrasadas" na saudação abre a lista no Dashboard.
7. **Sino de Avisos e notificações no celular** (instalar o FARO na tela inicial, ligar em Configurações, e o que fazer se não chegar).
8. **Seus dados:** backup diário (14 dias), baixar o seu, "Mandar feedback", e o crédito de WhatsApp (20 de boas-vindas, pacotes, "Pedir").
9. **Editor das anotações:** citação, pensamento, lista de tópicos (as pautas em aberto aparecem na linha da tarefa), destaque, anexos.
10. **Aviso "Sua tela está desatualizada":** quando outro aparelho mexeu na sua conta, recarregar.

**Por área (um bloco curto cada):** Painel (Seu dia, Horas, Agenda, Sem data, "Rápidas primeiro", arrastar para reordenar) · Semana e Calendário · Hábitos e Dia a Dia (play e horas) · Registro do dia · Projetos (tarefas como etapas) · Reuniões (cliente e pautas) · Plano de Estudo (sessões e reajuste pela IA) · Livros/Filmes e séries (Enviar anotações para Estudos ou Nova Sinapse) · Novas Sinapses e Ideias e Estudos · Conhecendo você ("Para revisar", trazer o que a sua IA já sabe) · Manutenção (comprar, fazer, vencido, odômetro) · Medicamentos e Dieta (refeições e lembretes) · Compras e Checklists (duplicar, marcar para comprar, enviar a lista por WhatsApp) · Aniversários (lembrete anual às 9h, WhatsApp opcional, mensagens prontas) · Configurações (ligar e desligar painéis, status e tags da tarefa, cor do fundo, tema claro e escuro, Perfil e fuso).
**Deixar de fora do Tutorial por enquanto:** Cadastros e Clientes (só conta dona), Google Agenda (só conta dona até a verificação do Google), backup do Mac Mini.

## Manutenção em ciclos numerados: proposta desenhada, aguardando aprovação (26/10)
Pedido do Leandro (colchão): a linha do item e o item aberto estão embolados. Pediu: tirar o "a cada 3 meses" da linha; mostrar **Ciclo N com início e fim**; o "Início do novo ciclo" já com **data sugerida** (3 em 3 meses) e o botão **Feito** ao lado (Feito fecha o ciclo e cria o próximo); e uma lista **"Rodadas já feitas"** com as datas e o dia em que foi feito.
Desenho: página "5. Demais telas" do canvas Layouts FARO, quadro "Manutenção: ciclos (proposta)". **Não aplicado.** Notas para quando aprovar: os ciclos antigos saem de `maintenance_services` (cada serviço = fim de um ciclo; início = fim do anterior ou `cycleStartOn`); o item "Aguardando começar" vira o estado "Ciclo 1 aguardando começar" (o campo `waiting` continua no banco); o bloco Prazo e avisos não muda. Arquivos: `MaintenanceView.tsx`, `lib/board/maintenance*`.

## Estudos com partes (26/10)

- Em Ideias e Estudos, um item com a tag **Estudo** ganha "Visão geral" e **Partes** (encontro, aula, módulo, atividade): cada uma com nome, data e texto próprio. Tabela `synapse_parts` (RLS por usuário). Nome sugerido ("Encontro 3"); roteiro opcional (O que vi · Atividade · O que vou aplicar).
- Zip/backup de aprendizado: estudo com partes vira pasta `Estudos/<estudo>/00 - Visão geral.md`, `01 - <parte>.md`... O backup interno diário já pega a tabela sozinho.
- Conector (MCP): o estudo e cada parte são itens separados (`parte_de_estudo` em `faro_listar`/`faro_buscar`/`faro_ler`).
- Dados do Leandro: o item "Encontro MVE SOUL - Plano da Alme e Imersão VER" virou o estudo **MVE SOUL**, e o texto inteiro (10.521 caracteres) foi para a parte "Encontro 1 - Plano da Alme e Imersão VER" (17/10). Visão geral vazia, para ele preencher.
- Para terceiros a IA aprende pelo **conector do FARO** (Configurações → Conector com a IA): cada pessoa tem o próprio link e a IA lê direto do FARO dela, sem Drive. O zip serve de cópia.

## Metanoia: frases que voltam durante o dia (27/10)

- Menu **Metanoia** (inspirado no app Motivation): frases curtas que chegam por **notificação** (só push por padrão; WhatsApp só se ele ligar depois). 1 a 3 por dia, nos horários escolhidos em Configurações → Metanoia. A frase do dia também aparece sob a saudação do painel.
- Fila sem estado: `fraseDaVez(frases, dia, horario)` (src/lib/metanoia.ts) ordena por id, repete as favoritas e anda a posição `diaDoAno*3 + faixa`. Envio idempotente: PK (user_id, dia, horario) em `metanoia_envios`. O disparo roda no job de 1 em 1 minuto `api/whatsapp/dispatch-reminders` (src/lib/push/metanoia.ts).
- Tabelas: `metanoia_frases` (texto, autor, fonte, origem `meu|faro|print|ia`, origem_ref, status `pendente|aprovada|recusada`, favorita), `metanoia_envios`, e campos `metanoia_*` em `settings`. RLS por usuário. Índice único (user_id, lower(btrim(texto))): reimportar a mesma frase não duplica.
- Aprovação: frases novas entram **pendentes** e aparecem em "Para revisar" da própria tela (sim/não). Só as aprovadas entram na fila. O conector da IA tem `faro_propor_frases` (2 passos), que cai no mesmo "Para revisar" e avisa na caixa de Avisos.
- Dados do Leandro (27/10): 119 frases pendentes vindas do que ele escreveu e aprendeu no FARO (`origem=faro`, `origem_ref` = id do item) e **275 frases dos prints** da pasta do Drive (`origem=print`, `origem_ref` = nome do arquivo, autor quando está impresso na imagem). Total para aprovar: 394. Nenhuma foi aprovada ainda.
- Prints não lidos: IMG_5775, 5777, 5779, 5781 e 5782 (PNG enorme: derrubam o conector do Drive). Cópias "(1)", memes e prints de conversa/trabalho foram ignorados de propósito. Não inventamos autor: sem nome impresso, fica sem autor.
- Revisita da pasta: ler só os arquivos cujo nome ainda não está em `origem_ref` (`select distinct origem_ref from metanoia_frases where origem='print'`). Ele vai subindo prints novos; é só pedir "revê a pasta do Metanoia".
- Ainda não feito: varredura automática dos aprendizados novos para propor frases (por enquanto a IA dele propõe pelo conector), upload de prints pelo app, frases do outro app dele, canal WhatsApp.
- Verificação: telas conferidas só no harness (Playwright com dados de mentira). O push real no celular **não foi testado**.

## Metanoia: perguntas poderosas e pasta do Drive organizada (27/10)

- `metanoia_frases.tipo` = `frase` | `pergunta`. Perguntas têm fila própria, até **2 por dia** (`settings.metanoia_perguntas_vezes` / `_horarios`, padrão 12:00 e 18:00) e chegam por push com o título "Metanoia · pergunta". `metanoia_envios` ganhou `tipo` na chave primária (frase e pergunta no mesmo horário não se atropelam). Na tela há o seletor Frases | Perguntas; pergunta não tem autor nem aspas.
- Conector: `faro_propor_frases` aceita `tipo: "pergunta"` por item.
- Dados do Leandro: perguntas tiradas de `synapses.questions` (7 sinapses) e do "Teste do Orgulho" entraram como **pendentes** (origem `faro`, `origem_ref` = id do item). Limpeza que ficou pendente (o Supabase pediu confirmação e não respondeu): apagar as 3 perguntas de análise da série "Ted Lasso" e tirar as aspas das 3 de "Minha ativação de recurso natural". Ele revisa tudo em Para revisar, então não é urgente.
- Drive: os 312 prints já lidos foram para a subpasta **"Mapeados (já no Metanoia)"** dentro da pasta de prints; na raiz ficam só os próximos (e os 5 PNGs enormes que o conector não consegue ler: IMG_5775, 5777, 5779, 5781, 5782). Revisita = ler só o que está solto na raiz. O print `26c88f35-….JPG` era foto de reunião (não é frase) e foi guardado junto dos mapeados.
- Combinado com o Leandro, ainda não feito: varredura automática de aprendizados novos; subir prints pelo app **lendo o texto no próprio aparelho (OCR) e descartando a imagem** (nada de armazenar imagem, para não gerar custo); importar frases do outro app (ver jeito: colar a lista ou subir prints).

- Importar de fora (28/10 madrugada): na Metanoia, "Trazer frases/perguntas de fora" aceita lista colada ou prints. O OCR roda no aparelho (tesseract.js, idioma `por`), a imagem não sai nem é guardada, só o texto vai para "Para revisar" (`origem=print` ou `minha`). `separarFrases` (src/lib/metanoia.ts) tira numeração/aspas e reconhece "— Autor". **Não testado no navegador** (precisa baixar o idioma na primeira vez).
- Ainda sem aplicar: aparência da frase (claro/escuro/automático), cartão no painel e tela cheia ao tocar na notificação. Desenho mostrado ao Leandro, aguardando escolha. A notificação do celular usa o visual do sistema (não dá para pintar).
- Pendente de banco: 37 frases/perguntas de Ted Lasso, Bruce Lee e "perguntas para o filho" prontas em `scratchpad/meta/insert_mais.sql`; limpeza das 6 perguntas (Ted Lasso de análise e duplicadas com aspas). O Supabase ficou pedindo confirmação de DELETE sem resposta.
- Goodnotes: os arquivos `.goodnotes` (zip proprietário com escrita à mão) não são legíveis pelo conector do Drive. Precisa exportar em PDF/imagens.

## Metanoia: cartão na tela inicial e aparência (27/10)
- Tela inicial: cartão único abaixo da saudação (`FraseDoDia`), mostra o último que o FARO mandou hoje (frase ou pergunta, nos horários escolhidos). X fecha até a próxima frase (guardado no aparelho, `faro-metanoia-fechada`).
- Notificação (`?ver=metanoia`) abre a frase em tela cheia; tocar fecha e deixa o painel.
- Aparência em Metanoia → "Fundo branco / Fundo preto / Automático" (coluna `settings.metanoia_tema`, default `auto`, segue o tema do app). O fundo do pop-up do celular é do sistema, não dá para pintar.
- `creditoDaFrase` não mostra mais fontes que só dizem a origem (print, lista colada): autor/fonte desconhecidos ficam em branco, no cartão e na notificação.
- Banco: +34 itens do Ted Lasso/Bruce Lee/filhos/corrida (pendentes) e 6 perguntas ruins arquivadas (não apagadas).
- Falta testar em aparelho real (push + tela cheia). Aguardando a exportação do outro app.

## Metanoia: janela de horário, aprovar sem "excluir" e "não aparecer mais" (27/10)
- Horários: em vez de escolher cada hora, a pessoa escolhe quantas por dia e "a partir das / até as"; o FARO espalha por igual (`horariosDaJanela` em `lib/metanoia.ts`, usado no app e no servidor). Colunas novas `settings.metanoia_inicio/fim` e `metanoia_perguntas_inicio/fim`; as antigas `*_horarios` ficaram no banco sem uso.
- `askConfirm` aceita `{titulo, botao, perigo}`; antes toda confirmação dizia "Confirmar exclusão / Excluir", inclusive "Aprovar todas".
- Cartão da home, tela cheia e bloco "Hoje" ganharam "Não aparecer mais" (pergunta "Tem certeza que quer excluir…", arquiva a frase). Arquivar, e não apagar, impede que a mesma frase volte numa importação.

## Metanoia: backup no Drive e frases dos cursos (27/10)
- Nova área de backup **Metanoia (frases e perguntas)** em `learning-export.ts` (`arquivosDaMetanoia`): `Metanoia/Frases.md`, `Metanoia/Perguntas poderosas.md` (favoritas, aprovadas, para revisar) e `Metanoia/Metanoia - tudo.csv` (inclui as arquivadas, para não voltarem numa importação). Entra no padrão (`AREAS_PADRAO`), no zip das Configurações e no envio diário do computador para "Aprendizado (cópia automática)". O JSON completo (`montar.ts`) passou a levar a tabela `metanoia_frases`, que não estava lá.
- Banco: +76 itens dos PDFs (Plano da Alma, Códigos Titi, Aula Magna) e das subpastas Febracis (Mentoria Empresarial, Inteligência Financeira, Perfil Comportamental, BHP, Neurociência), origem "ia", pendentes, textos encurtados e sem o contexto que só quem fez o curso entende. Total pendente: 568 frases e 82 perguntas; nada aprovado ainda.

## Metanoia: buscar, editar, "não listar" e excluir só na edição (27/10)
- Campo de busca acima das abas (texto, autor e fonte, sem acento). O pop-up/cartão da tela inicial NÃO tem lápis: editar é só dentro da Metanoia.
- "Não listar" (olho riscado) arquiva sem apagar e sem pedir confirmação; vira a aba **Não listadas**, com "Voltar a listar" (volta como aprovada). No cartão da tela inicial, na tela cheia e no bloco "Hoje" ele ocupa o lugar da lixeira.
- **Excluir de vez** (apaga a linha do banco, com confirmação) só aparece com a frase aberta para editar. Coração continua em todos os lugares: tocar de novo desfavorita (a frase segue aparecendo, só deixa de contar em dobro).
- O olho riscado mostra, ao passar o mouse, "Não mostrar mais essa frase. Ela vai para a aba Não listadas, de onde dá para voltar depois."

## Metanoia: "Abrir" na mesma frase, cor no destaque e cachorrinho fechado no celular (27/10)
- `fraseEmDestaque` (`lib/metanoia.ts`) é a conta única do que está em destaque agora; o cartão da tela inicial e o bloco "Hoje" da Metanoia usam a mesma, e a Metanoia abre já na aba do tipo dela. Antes o "Hoje" mostrava sempre a frase do primeiro horário.
- O bloco "Hoje" tem lápis e usa o mesmo editor da lista (`EditorDaFrase`): texto, autor e "de onde saiu" (fonte); Excluir de vez continua só ali. Ele também segue a cor escolhida (branco ou preto, ou o tema do app no automático), via `useTemaDoCartao` (`use-tema-metanoia.ts`).
- `FaroMascot`: em telas de até 640px a janela do FARO (saudação do dia e avisos) não abre mais sozinha; fica só o cachorrinho, que abre ao toque. No computador segue como era.

## Metanoia: de 0 a 10 por dia, ordem aleatória e +200 frases (27/10)
- Quantas frases e quantas perguntas por dia: atalhos 0–3 e um campo numérico de 0 a 10 (`QuantasVezes` em `MetanoiaView`). `MAX_FRASES_POR_DIA` e `MAX_PERGUNTAS_POR_DIA` = 10; migração troca os checks de `settings.metanoia_vezes` e `metanoia_perguntas_vezes` para 0–10. Os horários seguem espalhados por igual entre "a partir das / até as" (5 em 5 min).
- A fila agora é **aleatória, sem estado**: `fraseDaVez(frases, dia, horario, tipo, porDia)` embaralha com semente fixa (tipo + número da volta, `mulberry32`), então app e servidor chegam na mesma frase; só repete depois de passar por todas, favoritas entram 2x por volta e nunca seguidas. A posição anda `porDia` por dia (a quantidade escolhida). Mudar a quantidade durante o dia muda a posição.
- Banco: +202 frases do CSV de varredura (Estoicos, Bíblia, Jocko, Ziglar etc., origem "ia", pendentes; atribuições incertas ficam como "Atribuída a X", "falsamente atribuída" usa o autor real, fonte omitida quando é "sem fonte"/paráfrase) e 2 do filme F1 (autor Leandro Garozi, origem "minha"). Ficaram de fora as 4 que o CSV marcava "Já no FARO" (Seja água, Seja curioso, Acredite, peixinho dourado).

## Metanoia: setinhas no cartão da tela inicial (27/10)
- O cartão ganhou ‹ › discretos no canto de cima (antes do ×): andam para trás e para frente na mesma fila aleatória da Metanoia (`fraseEmDestaque(..., passos)`), só na tela, sem mudar o que o FARO manda por notificação.
- **Correção (27/10):** as setinhas e o × não respondiam ao toque porque o rótulo do cartão (com `opacity`) pintava por cima delas. Elas ganharam `z-index`. Conferido num Chromium de verdade (harness em `scratchpad/rev`, hash `#frase`): avança, volta e fecha. Lição: botão em canto de cartão com texto de `opacity` por cima precisa de `z-index`.
- **Ajustes de 27/10 (noite):** (1) Criar conta: a senha com menos de 8 caracteres agora mostra "A senha precisa ter no mínimo 8 caracteres. Você digitou N." e há uma dica "Mínimo de 8 caracteres (N até agora)" sob o campo (antes só a validação do navegador). (2) O cartão da tela inicial voltou a ter o lápis, agora levando DIRETO ao editor daquela frase na Metanoia (`MetanoiaView alvo={id, editar}`); "Abrir" abre a Metanoia na frase que está no cartão, inclusive depois das setinhas. (3) "Trazer frases de fora" virou botão azul cheio (`btn btn-accent`), e "Subir prints" também.
- **Crédito só com o autor (27/10):** `creditoDaFrase` mostra apenas o autor; frase sem autor mostra "Autor desconhecido" (pergunta sem autor não mostra nada). A fonte ("de onde saiu") fica guardada, editável no editor, e segue no backup e na busca, mas não aparece nas frases, no cartão nem na notificação. Corrigido também o editor do bloco "Hoje", cujos botões Excluir/Cancelar/Salvar ficavam invisíveis (texto herdava a cor do tema) e agora o bloco perde a cor do tema enquanto edita.

## Criar conta: e-mail e link de confirmação (27/10)
- Sintoma: e-mail "Confirm your email address" de "Supabase Auth", em inglês; o link caía em `http://localhost:3000/?error=access_denied&error_code=otp_expired`. Causa: **Site URL do Supabase ainda é localhost** (e o link do e-mail usa isso) e o middleware barrava `/auth/*` para quem ainda não tinha sessão.
- Código: `/auth/confirm` (verifyOtp por `token_hash`, funciona em outro navegador/aparelho), `/auth/*` público no middleware, `?erro=link` explicado na tela de entrada (também quando o Supabase devolve `/?error_code=...`).
- **Falta o Leandro no painel do Supabase** (passo a passo e textos prontos em `docs/EMAILS-DO-SUPABASE.md`): Site URL + Redirect URLs, os 5 modelos de e-mail em português e, se quiser remetente "FARO", SMTP próprio (Resend).
- **Correção importante (27/10):** o envio de e-mail embutido do Supabase **só entrega para membros do time do projeto** (outros recebem `email_address_not_authorized`), e o painel pode travar a edição dos modelos até haver SMTP próprio. Então **SMTP próprio (Resend) é pré-requisito** para qualquer testador criar conta por e-mail; antes eu tinha anotado só "limite baixo por hora". Atalho para o ensaio sem e-mail: Authentication > Users > Add user > Create new user com "Auto Confirm User". Guia com botões de copiar: artifact "Guia dos e-mails do FARO".
- **Tela de entrada (27/10):** olhinho para mostrar/esconder a senha; erros do Supabase em português (e-mail não enviado = "Fale com quem te convidou", limite de e-mails, conta já existe, senha ou e-mail incorretos, e-mail não confirmado). O "Error sending confirmation email" de quem não é do time do projeto é o limite do envio embutido do Supabase (ver correção acima); só o SMTP próprio resolve.

## Rodada de testes com as 2 contas novas (27/10, tarde)
Feito a partir do que o Leandro viu usando as contas de teste:
- **Coração da Metanoia:** vermelho quando favorita; favoritar não troca mais a frase na tela (a fila muda quando uma favorita entra duas vezes, então o cartão e o bloco "Hoje" "fixam" a frase até a pessoa usar as setas).
- **Lembretes:** "Sem aviso" saiu; a primeira opção é **"No horário marcado"** (`alertMinutesBefore = 0`, vale por 5 min depois da hora para o agendador de cada minuto pegar). `null` antigo aparece como "No horário" e vira 0 ao salvar. WhatsApp e push seguem a mesma regra.
- **Campo de data:** novo `DateField` (dia/mês/ano inteiro, digita só os números, calendário no botão); usado em Perfil, Lembretes, Tarefas e Reuniões. Os outros `type="date"` ganharam largura mínima para não cortar o ano.
- **Configurações:** grupo novo **Painéis do menu** (liga/desliga cada item; flag `menu_<modo>` em `feature_flags`; Metanoia desligada também para o cartão e o push); **Canal de feedback** (antes "Ajuda e feedback") com atalho no menu; aviso no Custo da IA (só conta a IA própria depois de conectar); mensagem clara quando o push não ativa (aba anônima bloqueia).
- **Metanoia para conta nova:** tabela `metanoia_modelo` (155 frases e 1 pergunta verificadas, sem religiosas, sem atribuição incerta e sem material dos cursos) copiada como **aprovada** por `faro_semear_conta()` na primeira abertura; marca `metanoia_semeada` impede de voltar. As 2 contas de teste já receberam. Também: o app agora lê TODAS as frases (paginado, o banco corta em 1.000) e inclui as arquivadas, para a aba "Não listadas" funcionar depois de recarregar.
- **Tutorial / Como usar:** item no menu + "?" no canto de cada tela (evento `faro:tutorial`) levando ao bloco do assunto. Texto em `TutorialView.tsx`; quem mexer numa tela mexe no bloco dela.
- **Isolamento e backup (verificados):** conta "teste2" lê 0 linhas do dono; a cópia diária pega as 3 contas; WhatsApp do teste entregue (`whatsapp_sends.delivery_status = delivered`).

### Anotado para depois (pedido do Leandro, ainda NÃO feito)
- **IA do cliente em mais de um provedor** (Anthropic e GPT/OpenAI): hoje o app e o conector falam só com a Anthropic. Fazer uma conexão fácil: a pessoa escolhe o provedor, cola a chave, o custo passa a contar no painel "Custo da IA".
- **Backup no Drive da pessoa:** explicar na tela, passo a passo, como dar acesso ao Drive (hoje o envio automático é só do dono, pelo computador dele) e como a IA da pessoa lê esses arquivos. Se a IA dela já está conectada ao FARO pelo conector, ela lê tudo direto e o arquivo é só cópia.
- **WhatsApp de outras pessoas:** o número do FARO ainda é o de teste da Meta; só envia para destinatários cadastrados lá. Dá para ver falhas em `whatsapp_sends` (`ok`, `error`, `delivery_status`); liberar o número é no painel da Meta (cadastrar o destinatário) até a conta de produção.

## Reunião + lembrete + Google Agenda: o que existe, o que dá para fazer (27/10, pedido do Leandro)
**Pedido:** ao marcar uma reunião (que sobe para o Google Agenda) ele não quer abrir Lembretes para configurar de novo; quer um jeito fácil de ativar o lembrete ali mesmo (no horário, 10 min antes etc., com WhatsApp). E quer convidar pessoas pelo e-mail para o Google mandar o convite. Hoje cadastra em dois lugares.

**Feito (27/10):** em Reuniões > "Nova reunião" entrou o seletor **"Sem lembrete / Lembrar no horário / 10 min antes / ..."** (só liga depois de escolher a hora) e o botão **"Avisar no WhatsApp"**. Ao criar, o FARO já cria o lembrete da reunião (`board.setTaskReminder`, o mesmo de sempre, título "Reunião: nome") e a mensagem de confirmação diz o que foi ligado. Para uma reunião que já existe, o lembrete continua no popover da data (campo Lembrete da tarefa).

**Como o Google Agenda funciona hoje (para não confundir):** é **mão única FARO → Google**, só da conta dona (`modo_dono`), por uma **conta de serviço** (um robô com acesso à agenda dele). Sobem tarefas marcadas como EVENTO e reuniões. O que for criado direto no Google **não volta** para o FARO. Lembrete do FARO e evento do Google são coisas separadas (o lembrete é aviso do FARO por push/WhatsApp; o evento é só o compromisso na agenda).

**Convidados (e-mail) e convite do Google — o que dá e o que não dá:**
- **Com a conta de serviço atual NÃO dá.** O Google recusa `attendees` quando o evento é criado por conta de serviço, a menos que haja **delegação de domínio** (Google Workspace pago, com um administrador liberando o robô para agir como o Leandro). Pergunta aberta: o e-mail dele no `leandrogarozi.com.br` é Google Workspace ou só Gmail?
- **Caminho recomendado (resolve tudo): "Conectar com o Google" (OAuth) na conta dele.** Os eventos passam a ser criados COMO ele, aí o convite (`sendUpdates=all`) funciona, dá para ler/atualizar a resposta dos convidados e dá para puxar eventos do Google (mão dupla). É o mesmo caminho que os testadores vão precisar. Passos: (1) criar o "ID do cliente OAuth" no projeto Google Cloud "FARO" e a tela de consentimento (escopo `calendar.events`); (2) cadastrar o endereço de retorno `…/api/google/callback` e o Leandro como usuário de teste; (3) FARO guarda o token de renovação por pessoa (criptografado); (4) trocar o espelho para usar o token da pessoa; (5) campo **Convidados** (e-mails) na reunião e no evento. Tempo estimado: 2 a 3 dias de trabalho + o Leandro fazendo o Google Cloud (~15 min). Para a pessoa de fora usar sem o aviso "app não verificado" é preciso a verificação do Google (2 a 6 semanas), que já estava planejada. Para ele sozinho (e até 100 pessoas) funciona com o aviso.
- **Atalho sem OAuth (mais simples, menos bonito):** botão "Convidar por e-mail" que manda por e-mail (pelo Resend, depois que estiver ligado) um convite com o arquivo `.ics` anexo; o Gmail mostra "Adicionar à agenda". Não rastreia quem aceitou. Ou um link do Google Agenda já preenchido com os convidados (`calendar.google.com/calendar/render?action=TEMPLATE&add=email1,email2`): ele toca em Salvar e o Google manda o convite, mas isso cria um SEGUNDO evento além do que o robô já subiu (precisaria de uma marca "não espelhar esta reunião").
- **Mão dupla (Google → FARO):** o robô já enxerga a agenda compartilhada, então LER é possível. Fica para depois do OAuth: importar eventos do Google como tarefas-evento, com o vínculo em `google_eventos` para não duplicar nem entrar em loop (quem mexeu por último vence). Decisão de desenho pendente: importar tudo ou só o que tiver uma etiqueta.

**Decisões que dependem do Leandro:** (a) o e-mail dele é Workspace? (b) topa o caminho OAuth (recomendado) ou quer só o atalho do convite por e-mail? (c) mão dupla: quer que eventos criados no Google apareçam no FARO?

### Respostas do Leandro (27/10, noite) e o que ficou combinado
- **Como funciona o Google Agenda para o cliente:** hoje NÃO funciona: o espelho é só da conta dona (robô). Para qualquer cliente é o botão **"Conectar com o Google"** (OAuth), em que cada pessoa autoriza o FARO a criar eventos na própria agenda. Sem isso o cliente não tem Google Agenda no FARO.
- **E-mail dele é só Gmail** (não Workspace): então delegação de domínio está fora; o caminho é o OAuth. **Ele topa "Conectar com o Google"** e quer que se explique (para o cliente) que é **só ida** no começo (FARO → Google); o problema a resolver é a pessoa dar acesso à agenda para poder convidar os participantes.
- **Mão dupla:** ele quer que eventos criados no Google também apareçam no FARO, **sem duplicar**, ou pelo menos com **push** avisando. A pensar: importar com vínculo em `google_eventos`, etiqueta "veio do Google", e aviso push/Avisos quando entrar evento novo.
- **Mensagem de boas-vindas e acesso (a escrever):** texto para quem entra agora explicando que o FARO está em **teste inicial, para pessoas selecionadas**, que **pode haver erros**, e que a ideia é **melhorar com o feedback** (apontar o Canal de feedback). Entra na janela de boas-vindas (`WelcomeModal.tsx`) e/ou no e-mail "Bem-vindo ao FARO". Depois, para o **teste final**, detalhar acesso, limites (WhatsApp, IA) e o que muda.
- **Campo Convidados** na reunião só depois do OAuth.

### Ajustes de 27/10 (noite)
- **Lembretes:** botão de **enviar** (avião) ao lado do campo de adicionar, na página de Lembretes e no popover do sininho (no celular não precisa mais abrir o teclado para dar OK). `onMouseDown preventDefault` para o clique não fechar o teclado/disparar o "adicionar ao sair do campo" antes. A data da página de Lembretes passou a usar o `DateField`.
- **Metanoia:** fundo **preto** (`escuro`) como padrão para usuários novos (coluna `settings.metanoia_tema` default `escuro`; as 2 contas de teste foram ajustadas).
- **"Como funciona":** o "?" virou um botão de texto "? Como funciona" no canto de cima de cada tela (antes ficava escondido).

### Tutorial e Metanoia: pedidos de 27/10 (noite)
- **Tutorial:** nova aba **"Ícones: o que cada um significa"** (mesmos desenhos do app: selos da linha da tarefa, botões da linha e ícones do topo/telas; bandeira = vermelha alta, azul média, verde baixa). **Conhecendo você** agora diz que o FARO é o cérebro da pessoa, explica trazer o que a IA já sabe (copiar o pedido, colar na IA, trazer o .md), o Conector em Configurações > Conexões e "faça backups sempre". **A IA e o cachorrinho** reescrito: o FARO é feito para ficar ligado à IA da pessoa (lembretes mais rápidos, resumo da semana, perguntar se esqueceu algo, propor aprendizados). **A CONFIRMAR com o Leandro:** o texto diz que o cachorrinho "depende da IA conectada", mas hoje, no teste inicial, ele responde com a IA do FARO (chave do dono, teto mensal por pessoa); o texto avisa isso. Quando a IA própria do cliente existir, trocar a frase.
- **Metanoia > Cor:** botão "Cor" abre 13 cores + "Outra cor"; o texto do cartão ajusta sozinho (branco ou preto) pela luminosidade. Coluna `settings.metanoia_cor` (`#RRGGBB`, validada); vale no cartão da tela inicial, na tela cheia e no bloco "Hoje". Escolher Branco/Preto/Automático tira a cor.
- **Metanoia > Aparência simplificada (27/10):** só **Fundo branco, Fundo preto, Cor** (seletor de qualquer cor) e **Degradê** (duas cores, diagonal). Saiu a paleta de 13 cores e o "Automático" dos botões (o código ainda entende `auto`). `metanoia_cor` guarda `#RRGGBB` ou `#RRGGBB>#RRGGBB` (degradê); a leitura valida os dois formatos (`corValida`, `fundoDaCor`, `corEhEscura` em `lib/metanoia.ts`).

### Tutorial, Dashboard e o assistente ensinando (27/10, noite)
- O **texto do Tutorial** agora mora em `src/lib/tutorial.ts` (`TUTORIAL`, `manualDoFaro()`); `TutorialView` só desenha (e guarda os ícones em `ICONES_DO_TUTORIAL`). Quem mudar uma tela atualiza o bloco dela ali.
- **Cachorrinho ensina:** em `sistemaDaConversa(resumo, nome, ultimaFala)`, se a fala pede ajuda de uso (`pedeAjudaDeUso`: "como uso", "me ensina", "o que significa", "onde fica"...) o manual inteiro (~15 mil caracteres, ~4 mil tokens) entra na instrução daquela chamada; nas outras falas não entra, para não pesar no custo. A instrução ganhou o item 6 (ensinar a usar).
- **Ícones:** a aba ganhou Menu, Usar a tela toda, Calendário, Configurações, Perfil, Modo claro e Modo escuro; "Tópicos abertos" diz que o Dashboard soma e mostra a lista.
- **Dashboard:** o quadro "Tópicos abertos" ganhou o aviso amarelo (triângulo de atenção) depois do número quando há pendência.
- **Reuniões (Tutorial):** texto "Não deixe nada passar: faça as suas reuniões com o FARO aberto, anote as etapas..." e onde o pendente aparece.
- **Dashboard (27/10):** o quadro "Tópicos abertos" fica **amarelo** (`.dsh-kpi.atencao`, texto escuro nos dois temas) enquanto houver tópico aberto, como o das Concluídas é azul; com zero volta ao padrão e fica desabilitado.
- **Dashboard, Atrasadas (27/10):** sinal de atenção **vermelho** (`.dsh-kpi-aviso.perigo`, `var(--danger)`) depois do número quando há atrasadas; o quadro fica branco. Testada também a opção de quadro vermelho suave (`#C65D5D`, texto branco), não aplicada; se o Leandro preferir, é só uma classe a mais em `.dsh-kpi.alerta`.
- **A fazer, "Em breve" (pedido do Leandro, 27/10):** uma área **"Em breve"** com **prints do app financeiro dele**, dizendo que será **integrado ao FARO**. Aguarda os prints. Sugestão: card no menu (ou no fim do Painel) com carrossel de imagens e um texto curto; prints entram como arquivos do app (não no banco).

### Próximos passos (27/10, fim do dia), em ordem sugerida
1. **Leandro:** ligar o envio de e-mail (Resend no `soufaro.app.br`), colar os 5 e-mails em português e acertar Site URL/Redirect URL no Supabase (guia em artifact "Guia dos e-mails do FARO"); depois criar uma conta de fora para provar o e-mail.
2. **Claude:** escrever a **mensagem de boas-vindas** (teste inicial, pode haver erros, feedback) para o Leandro aprovar; entra no `WelcomeModal` e no e-mail "Bem-vindo".
3. **Claude + Leandro:** "Conectar com o Google" (OAuth): **código dos itens 1 e 2 feito (28/10); falta o Leandro seguir `docs/google-cloud-oauth.md` e pôr as 2 variáveis na Vercel**. Mão dupla (item 3) fica para depois. 2 a 3 dias de trabalho + ~15 min no Google Cloud.
4. ~~**restaurador de conta** a partir da cópia diária~~ **feito (28/10)**, só para o dono.
5. ~~card **"Em breve"** com os prints do app financeiro~~ **feito (28/10)**.
6. **Claude:** IA com a chave do cliente e mais de um provedor (Anthropic/GPT); explicar o backup no Drive da pessoa.
7. **Antes de abrir ao público:** e-mail de contato real nos Termos, revisão jurídica, tirar a faixa "teste fechado", verificação do Google, ligar `soufaro.app.br` na Vercel (antes de os testadores instalarem o app).
- **Atrasadas, decisão do Leandro (27/10):** vai o **quadro vermelho suave com texto branco** (`.dsh-kpi.alerta`: `#C65D5D` no claro, `#A94646` no escuro, sinal de atenção branco) enquanto houver atrasada. A opção só com o sinal vermelho ficou de lado. Em teste; se enjoar, voltar é trocar o CSS.

## Domínio próprio: soufaro.app.br na Vercel (27/10)
- Domínio adicionado ao projeto `core-app` pela API: `soufaro.app.br` (principal) e `www.soufaro.app.br` (redireciona 308 para o principal). Ambos "verificados", mas o DNS ainda NÃO aponta (`misconfigured: true`). O DNS do domínio é do **Registro.br** (servidores `a.auto.dns.br` e `b.auto.dns.br`).
- **Falta o Leandro no Registro.br** (Editar zona/DNS): `A` do domínio raiz → `216.198.79.1` e `64.29.17.1` (ou `76.76.21.21`); `CNAME www` → `cname.vercel-dns.com.`. Os registros do Resend (em `mail.soufaro.app.br`) são outros nomes e não conflitam.
- **Depois que o DNS pegar (minutos a horas; a Vercel emite o HTTPS sozinha):** (1) Supabase > Authentication > URL Configuration: Site URL `https://soufaro.app.br` e Redirect URLs com `https://soufaro.app.br/**` (manter o endereço antigo por um tempo); os e-mails já usam `{{ .SiteURL }}`; (2) Meta (WhatsApp): se o webhook estiver no endereço antigo, pode seguir (o `vercel.app` continua respondendo) ou trocar para o novo; (3) **cada pessoa precisa reinstalar o app na tela de início e religar as notificações** no endereço novo (PWA e push ficam presos ao endereço); fazer isso ANTES de convidar testadores; (4) trocar `core-app-seven-gamma.vercel.app` por `soufaro.app.br` em `src/lib/google/agenda.ts` (link do evento) e nos docs de cadastro; (5) atualizar o guia dos e-mails (artifact) com o endereço novo.
- **Tutorial, categorias (27/10):** bloco novo "Categorias (tags) das tarefas": até 2 por tarefa; a **primeira é a principal e é por ela que o Dashboard soma o tempo** (`task-time.ts` usa só `t.category`; a segunda só aparece na linha); sem categoria vira a fatia "Sem categoria"; "Trabalho" do Dashboard soma Trabalho+Pessoal e "Estudo" soma Estudo+Dev. pessoal; hábitos e blocos fixos com tag também somam. Se um dia a segunda categoria passar a dividir o tempo, mudar `task-time.ts` e este bloco.
- **Menos cadastro em dois lugares (27/10):** (1) Reuniões > Nova reunião já cria o lembrete junto (seletor + WhatsApp). (2) Em Lembretes, o cartão **"Lembrar de uma reunião ou tarefa que já está na agenda"** (`LembreteDeTarefa.tsx`) lista reuniões, eventos e tarefas com data e hora, ainda sem lembrete; escolhe, diz quanto antes e se é WhatsApp, e `setTaskReminder` cria o lembrete com o título/data/hora dela. (3) Dentro da tarefa, o campo **Lembrete** abre já com a data e a hora da tarefa (`sugestaoData/sugestaoHora` em `ReminderDateButton`). Ainda separados: o "Quando" (início/fim) e o "Lembrete" da tarefa são dois campos; juntá-los num bloco só fica como próxima melhoria se ainda incomodar.
- **Bloco único "Quando e lembrete" (27/10):** dentro da tarefa/reunião, o popover do "Quando" agora tem **Início, Duração, Fim e Lembrete** (Sem lembrete / No horário / 10 min antes... + WhatsApp). Saíram as linhas separadas "Duração" e "Lembrete". Ao salvar a tarefa, o lembrete vinculado é criado/atualizado na **mesma data e hora do início** (antes o lembrete era um campo à parte e ficava na hora errada quando o início mudava) ou apagado se escolher "Sem lembrete"; o resumo na linha mostra início, fim, duração e o aviso. Como esse bloco é o que o espelho do Google Agenda lê (data, hora, fim), ele também fica coerente com a agenda. **Ainda não cobre:** mover a tarefa de dia por arrastar/adiar fora do editor (o lembrete vinculado não é remarcado nesses caminhos; próxima melhoria).
- **Opções do lembrete dentro do bloco (27/10):** ao escolher "quando lembrar" no bloco "Quando e lembrete", abre uma caixinha compacta com **Sininho** (`inApp`, avisa dentro do app; o push no celular chega sempre), **WhatsApp**, **repetição do lembrete** (não repete, todo dia, semana, mês, ano) e **dias da semana** (D S T Q Q S S; usar os dias desliga o seletor de repetição). `setTaskReminder` ganhou `inApp`; a repetição vale só para o lembrete (a tarefa continua uma).

### DNS do soufaro.app.br e boas-vindas (28/10)
- **Registro.br:** o painel mostrou "domínio em transição" (~2h45m) e a zona DNS está **vazia**: nem os registros da Vercel (A `216.198.79.1` e `64.29.17.1`; CNAME `www` -> `cname.vercel-dns.com.`) nem os do Resend (`mail`) existem lá ainda. O editor se chama **Configurar endereçamento / Configurar zona DNS**; não aceita `@` nem `*` (usar nome em branco). O Leandro pediu lembrete; agendado para ~3h depois (28/10 03:16 UTC). **Conferir também que o Resend está "Verified"**: se os registros dele foram criados em outro provedor de DNS, não valem para o Registro.br.
- **Mensagem de boas-vindas:** o `WelcomeModal` ganhou uma tela inicial antes dos 3 passos: o que é o FARO, "pessoas selecionadas para o **teste inicial**", pode haver erros e mudanças, a ideia é melhorar com o uso; aponta para o Canal de feedback, o Como usar e os backups. Texto fácil de ajustar em `WelcomeModal.tsx`. Para o teste final, trocar por um texto com acesso, limites (WhatsApp e IA) e o que mudou. O e-mail "Bem-vindo ao FARO" (Supabase) ainda não menciona o teste inicial; se quiser, acrescentar uma linha no modelo "Confirm signup".

### "Em breve": vitrine do app Financeiro (28/10)
- Item **"Em breve"** no menu (rodapé, antes de "Como usar"), tela `EmBreveView.tsx` (modo `embreve`): texto de que o app financeiro (casa e empresa) será integrado ao FARO + três telas (Painel, Dashboard, Projeção) em `public/em-breve/*.jpg`.
- **Valores borrados** com ImageMagick (receitas, saldos, categorias, "Gasto do mês" etc.); ficaram nomes de menus e categorias e o "Olá, Leandro". Só vitrine: não lê nem grava dados. Para trocar um print, substituir o arquivo mantendo o nome.

### Restaurador de conta (28/10)
- **Banco:** função `public.faro_restaurar_conta(p_user, p_dia, p_simular)` (SQL em `docs/sql/faro_restaurar_conta.sql`; só `service_role` executa). Lê a cópia de `faro_backups_internos` e **só reinsere o que sumiu** (mesma chave); **nunca sobrescreve** o que existe hoje. Ordem das linhas resolvida por tentativas (linhas "mãe" primeiro). Colunas criadas depois da cópia ficam com o valor padrão. Ignora `push_subscriptions` e `active_timer`.
- **Simulação fiel:** com `p_simular = true` ela faz tudo, conta e desfaz (rollback). Teste real com a conta do dono, cópia de 25/10: voltariam 26 itens (2 lembretes, 4 avisos, 20 de atividade), 2.062 já existiam, 0 falhas.
- **App:** rota `/api/backup/restaurar-conta` (GET lista as cópias; POST `{dia, simular}`), só conta com `modo_dono`; restaura a **própria** conta de quem está logado. Em Configurações > Backup, bloco "Restaurar do backup diário" (área "Particular do dono"): escolhe o dia, **Simular**, e só então aparece **Restaurar de verdade** (com confirmação).
- **Limite:** restaurar conta de testador ainda é por SQL (`select faro_restaurar_conta('<user>', '<dia>', true)` no SQL Editor, simulando antes). Não desfaz **edições** (só traz de volta **linhas apagadas**).

### Tutorial: instalar o app + WhatsApp dos testadores (28/10)
- Tutorial ganhou o bloco **"Instalar o FARO no celular e no computador"** (`id: instalar`, em `src/lib/tutorial.ts`, depois do Painel): iPhone (Safari > Compartilhar > Adicionar à Tela de Início), Android (Chrome > Instalar app), computador (Chrome/Edge: ícone de instalar na barra de endereço ou menu > Instalar FARO) e Mac/Safari (Arquivo > Adicionar ao Dock). O assistente lê o mesmo texto.
- **WhatsApp dos testadores (pergunta do Leandro: "vamos cadastrar?"):** número de teste da Meta só envia para destinatários cadastrados (e tem limite pequeno de destinatários, ~5); para mais gente, usar o número de produção (já existe notas de que foi vinculado e registrado, com o modelo `faro_teste`; **conferir na Vercel qual `WHATSAPP_PHONE_NUMBER_ID` está valendo**). Decisão pendente: cadastrar os poucos testadores que usarão WhatsApp ou migrar para o número de produção.
- **Pendências para liberar o teste fechado (lista enviada ao Leandro):** DNS soufaro.app.br + registros do Resend, Google Cloud (OAuth + usuários de teste), WhatsApp, ensaio com 2 contas reais; depois: explicação do Google no Tutorial/boas-vindas, aviso de falha do backup, ICS opcional.

### Conectar com o Google, itens 1 e 2 (28/10)
- **Banco:** tabela `google_contas` (user_id PK, email, `refresh_token`, `calendar_id`, `calendar_nome`, `ultimo_erro`; RLS ligado **sem política**: só o servidor lê/escreve) e coluna `tasks.convidados text[]` (no app: `Task.guests`). **Atenção:** o refresh_token fica em texto no banco, protegido só por RLS; se um dia abrir ao público, avaliar criptografar.
- **Código:** `src/lib/google/oauth.ts` (OAuth, `state` assinado com HMAC e validade de 15 min, renovar token, listar agendas), rotas `/api/google/{conectar,callback,status,agenda,desconectar}`, `src/lib/convidados.ts`. Escopos pedidos desde já para a mão dupla não exigir reautorizar: `calendar.events` + `calendar.calendarlist.readonly`.
- **Sincronização (`src/lib/google/agenda.ts`):** agora atende **cada pessoa conectada** (na agenda escolhida por ela, com `attendees` e `sendUpdates=all`, então o Google manda convite/atualização/cancelamento) e, em paralelo, o espelho antigo do dono pela conta de serviço (só se o dono ainda não conectou a própria conta; a conta de serviço não pode convidar ninguém). Mesmas regras do que sobe (evento/reunião com data, nunca saúde). Trocar de agenda apaga o evento da antiga e recria na nova. Permissão retirada: `ultimo_erro` na conta e a tela pede para reconectar. Teto de 15 chamadas ao Google por pessoa por minuto.
- **Telas:** Configurações > Conexões > **Agenda do Google** (conectar, escolher agenda, desconectar; recado da volta via `?google=`); **Convidados** em Nova reunião e na edição de evento/reunião (TaskRow); Tutorial (Reuniões e Configurações) e Política de Privacidade (texto de Uso Limitado do Google) atualizados.
- **Não testado de ponta a ponta:** falta o cliente OAuth no Google Cloud + variáveis `GOOGLE_OAUTH_CLIENT_ID` e `GOOGLE_OAUTH_CLIENT_SECRET` na Vercel (guia em `docs/google-cloud-oauth.md`). Sem elas, o botão mostra "ainda não está ligado" e nada muda para ninguém.
- **Correção importante (28/10):** com o app do Google em modo **"Em teste"** a autorização de cada pessoa **vence em 7 dias**. O caminho certo para o teste fechado é **publicar o app (Em produção) sem pedir verificação**: vale até 100 pessoas, com o aviso "O Google não verificou este app" (Avançado > Acessar FARO) e **sem lista de usuários de teste**. Verificação só antes de abrir ao público.
- **Fora do escopo por ora:** convidados pelo assistente/conector (MCP) não existem; só pela tela. Mão dupla (Google → FARO) é o item 3.

### soufaro.app.br no ar (28/10)
- Leandro criou no Registro.br: `A` (nome em branco) `216.198.79.1` e `64.29.17.1`, e `CNAME www` -> `cname.vercel-dns.com.`. A Vercel passou a ver o domínio como configurado (`misconfigured: false`, `configuredBy: A`); HTTPS emitido pela Vercel. **Obs.:** o sandbox do Claude não resolve DNS; a fonte de verdade é `get_domain_config` da Vercel.
- Código/docs trocados para `soufaro.app.br` (`agenda.ts`, `docs/CADASTRO-DE-CLIENTES.md`, `docs/EMAILS-DO-SUPABASE.md`). O endereço antigo `core-app-seven-gamma.vercel.app` continua valendo como reserva.
- **Falta (Leandro):** (1) Supabase > Authentication > URL Configuration: Site URL `https://soufaro.app.br` + Redirect URLs `https://soufaro.app.br/**` e a antiga; (2) Google Cloud: redirect `https://soufaro.app.br/api/google/callback` (já no guia); (3) registros do Resend em `mail.soufaro.app.br` (ainda não criados) para o e-mail sair com remetente próprio; (4) reinstalar o app e religar as notificações nos aparelhos (instalação e push ficam presos ao endereço); (5) Meta: o webhook do WhatsApp pode ficar no endereço antigo, funciona nos dois.

### Logo na tela de entrada (28/10)
- Login e "Redefinir senha" mostram a logo do FARO (robô branco em fundo azul, versão A de `design/icone-app/`, copiada para `public/faro-logo.png`) ao lado do nome. Classes `.auth-brand` e `.auth-logo` em `globals.css`.
- **Marca na entrada (28/10, modelo do Leandro):** componente `src/components/AuthMarca.tsx` (login e redefinir senha): frase à esquerda ("Seu caminho para manter o foco, ação, rotina e objetivos", 10px, cinza, alinhada à direita), robô (`public/faro-logo.png`) e **FARO em Poppins ExtraBold (800) na cor do app (`--accent`, o mesmo roxo do ícone)**, tudo centralizado. Poppins vem do mesmo link do Google Fonts do `layout.tsx`. Se ele quiser mais pesado, trocar para 900 (Black) no link e em `.auth-marca-nome`.
- **Marca aprovada (28/10):** layout aprovado pelo Leandro na prancha "Layouts FARO" > página "6. Entrada e marca" (artboard `Entrada.dc.html`): 6 px entre o robô e o nome, FARO sem espaçamento extra entre letras; o olho da senha segue o ícone do app (`EyeIcon`). Links do rodapé centralizados.

### Painéis do menu em blocos (28/10)
- Configurações > "Painéis do menu": cada grupo (Hoje, Aprender, Pessoas, Saúde e casa) virou um bloco recolhível (`CollapsibleBox`), igual aos "Painéis da tela principal". Chave do grupo ("No menu" / "Fora do menu") liga ou desliga todos os painéis dele; por dentro, cada painel mantém a sua chave. Resumo: "N de M no menu". `CollapsibleBox` ganhou `textoLiga` (textos ao lado da chave). Não conferido em tela (precisa de login); interpretação do pedido: se ele quiser um bloco único "Painéis do menu" em vez de um por grupo, é trocar o wrapper.

### Google completo e roteiro do ensaio (28/10)
- **Testado pelo Leandro em produção:** "Conectar com o Google" (aviso de app não verificado, conexão, agenda escolhida), eventos criados na agenda dele (4 vínculos em `google_eventos`, 0 erros) e **convite por e-mail para um convidado: chegou**. Itens 1 e 2 do Google concluídos. Falta só a mão dupla (item 3) e, antes de abrir ao público, a verificação do app no Google.
- **Próximo:** ensaio com 2 contas, roteiro em `docs/ENSAIO-COM-2-CONTAS.md` (cadastro e e-mail, boas-vindas, lembrete com push, Google, assistente, WhatsApp, isolamento entre contas, backup e feedback).

### Cancelar reunião e remarcar com aviso aos convidados (28/10)
- Pedido do Leandro: botão claro de "agenda cancelada" que avisa o cliente, e remarcar avisando também. **Remarcar** já funcionava (editar dia/hora muda o evento no Google com `sendUpdates=all`); agora há aviso na tela de edição.
- **Cancelar reunião** (edição de reunião/evento > "Agenda"): coluna nova `tasks.cancelada` (`Task.cancelled`), `board.setCancelled(id, v)`. Cancelar marca também `done = true` (para não virar atrasada), remove o lembrete ligado e a linha fica riscada com o selo "Cancelada". `sobeParaOGoogle` ignora canceladas, então o motor apaga o evento da agenda (DELETE com `sendUpdates=all`) e o Google avisa os convidados. **Reativar reunião** desfaz (`done = false`) e o evento volta à agenda com convite novo. Excluir (Lixeira) continua tirando da agenda e avisando, mas some do FARO.
- Limite: concluir/cancelar usam o mesmo `done`; a reunião cancelada conta como concluída nas estatísticas.
- **Ajuste (28/10):** o botão "Cancelar reunião" saiu do bloco grande e virou um link discreto (vermelho, sublinhado) na linha "Agenda", logo depois de "Anexos" (preenche o espaço vazio da grade). "Reativar reunião" usa o mesmo estilo (`.link-acao`, azul). O aviso de remarcação ficou só no Tutorial.

### Ideia (28/10): gerenciador de senhas dentro do FARO (tipo NordPass)
- Pedido do Leandro: guardar site + usuário + senha e abrir/preencher com um clique. **Análise:** o preenchimento automático em outros sites é impossível para um app web/PWA (exige extensão de navegador ou autofill nativo do celular, projeto separado de semanas). Possível: cofre simples com "Abrir site" + "Copiar usuário/senha" (~1 dia), mas só com **criptografia no navegador (senha mestra, sem recuperação)**, fora do backup, do conector e da IA (a Política já diz que senhas e dados bancários não vão para a IA), e com a responsabilidade da LGPD.
- **Recomendação dada:** manter o NordPass para senhas e, se quiser algo no FARO, uma lista de "links úteis" sem senha (pode apontar para o item do NordPass). Decisão do Leandro pendente; não fazer antes do teste inicial.

### Checklist: carrinho pergunta quando lembrar de comprar (28/10)
- Ao tocar no carrinho de um item do checklist, abre uma caixinha: data, hora, Sininho e "Avisar no WhatsApp" (+ "Só marcar, sem lembrete", "Tirar o lembrete", "Desmarcar compra"). O lembrete nasce em **Lembretes** ("Comprar: item (checklist)", aviso no horário) e o id fica em `ChecklistItem.buyReminderId`; o item mostra um selo com a data. Excluir o item apaga o lembrete. `addReminder` ganhou o 4º parâmetro `opts` (id, aviso, whatsapp, inApp).
- **Testado pelo Leandro (28/10):** cancelar a reunião "Teste de convite" pelo FARO: o evento saiu da agenda e o convidado recebeu o aviso de cancelamento. Funcionou.

### Lista de compras simples + aviso Push/WhatsApp/Os dois (28/10)
- **Novo no banco:** `reminders.push boolean default true` (o envio de push em `src/lib/push/dispatch.ts` só pega `push = true`) e `shopping_lists.lembrete_id`. Por padrão tudo continua como era (push ligado).
- **Escolha de aviso:** componente `AvisoEscolha.tsx` (Push / WhatsApp / Os dois; o sininho dentro do app fica sempre ligado). Mapeamento: Push = whatsapp false + push true; WhatsApp = whatsapp true + push false; Os dois = ambos. Usado no carrinho do checklist e no lembrete da lista de compras. Os outros lembretes do app seguem com o zap/sininho de antes.
- **Compras (listas de compra):** produto virou linha simples (`ItemLinha`: marcar, nome editável, lixeira); lembrete **por lista** na barra do topo (cria o lembrete "Comprar: nome da lista" e guarda o id em `shopping_lists.lembrete_id`; excluir a lista apaga o lembrete); "Enviar a lista pro WhatsApp" (abre wa.me, já existia); "Desmarcar tudo (nova compra)". Links, anotação e "relembrar em X dias" saíram da tela das listas de compra (dados não apagados; lembretes antigos por produto continuam valendo). **Listas de desejos** ficaram iguais. Lembrete da lista é uma vez só (sem repetição).

### Como usar: atalhos com ícone e assunto em destaque (28/10, aprovado na prancha "7. Como usar")
- `TutorialView.tsx`: cada assunto tem um ícone (`ICONE_DO_ASSUNTO`, o mesmo no atalho e no cartão). O atalho escolhido fica roxo cheio; o cartão do assunto (vindo do "?" da tela ou do toque) ganha borda 2px, fundo tingido, brilho, ícone cheio, título roxo e a etiqueta "Você está aqui" (`.tut-sec.sel`, `.tut-chip.on` em `globals.css`). Cabeçalho do cartão no estilo das Configurações (quadradinho de ícone + título + "N dicas"). Substitui o contorno azul fino (`.em-foco`).
- Na prancha, dois ícones saíram quebrados na minha conversão automática (Falar e Projetos): só no desenho, no app usam os componentes reais.
- **Ajustes de layout (skill impeccable, 28/10):** cabeçalho do cartão sem clique em `div` (a seleção é pelos atalhos, acessível por teclado); `nav` com rótulo e `aria-labelledby` nos cartões; foco visível nos atalhos; no celular os atalhos viram uma faixa que rola de lado (e o escolhido é trazido à vista); subtítulo com mais contraste; "N ícones" na seção de ícones (antes dizia "1 dica"); `scroll-margin-top` maior para o brilho não cortar; `prefers-reduced-motion`. Conferido em tela: desktop, celular (390px) e escuro. Não há PRODUCT.md/DESIGN.md no repositório (a skill sugere `init` para criar).

### PRODUCT.md e DESIGN.md (skill impeccable, 28/10)
- Criados na raiz: `PRODUCT.md` (usuário, propósito, diferencial, limites do produto; respostas confirmadas pelo Leandro: profissionais e empreendedores; tarefas + aprendizado pessoal + IA que conhece a pessoa; saúde/senhas/bancário fora da IA, nada muda sem o OK, cada pessoa vê só os seus dados) e `DESIGN.md` (extraído do `globals.css`, dos tokens e do sistema em `design/sistema-de-design/`). São só documentação, não mudam o app. Servem para a skill (e qualquer sessão futura) ajustar o layout sem fugir da identidade.
- **Provisório no DESIGN.md:** o nome "O Caderno Calmo" (north star) foi inferido, não escolhido pelo Leandro; confirmar ou trocar. Não foi gerado o `.impeccable/design.json` (painel do modo live), porque o modo live não está configurado.
- Como rodar a skill aqui: o launcher dá "Permission denied" se chamado direto; funciona com `sh <skill>/scripts/impeccable context|detect ...`. Detector rodado nos arquivos alterados hoje: nenhum achado.

### Varredura do detector de design em todo o código de interface (28/10)
- `impeccable detect` em `src/components` + `src/app`: **421 achados, nenhum bloqueante** (sem erro; 7 avisos e 414 "advisory"). Nada foi alterado no app por causa disso.
- **Deriva do sistema de design (advisory):** 232 tamanhos de fonte fora da régua (17 valores diferentes; o mais usado é 11px, 81 vezes), 140 raios de canto fora da escala (11 valores; 7px aparece 36 vezes, 8px 31, 10px 24, enquanto a escala oficial é 6/9/13/17), 42 cores soltas (quase todas em `globals.css`): vários vermelhos quase iguais (#C65D5D, #d64545, #E5384F, #C0392B, #B94F4F, #A94646) e vários âmbares/amarelos (#f5a524, #D9A400, #F6C945, #F1BC2B, #f2b705, #e0b100, #e0a800, #9a7400).
- **Avisos (warning):** 4 listras coloridas de 3 a 4 px na borda esquerda (`globals.css` linhas 1540 `.task-row.challenging`, 2789, 3740, 3742: tarefa desafiadora, faixas de sucesso e de aviso), 2 de "Inter muito usada" (é a fonte do app, mantida) e 1 `Georgia` fora do DESIGN.md (linha 2792).
- **Decisão (conforme o processo do dono, "roupa nova, não cirurgia", print antes de publicar):** não unificar nada agora. Plano: (1) passo invisível: criar tokens para escala de raios, de fontes e de cores de aviso, sem mudar pixel; (2) trocar tela a tela, com print aprovado. Fazer depois do teste inicial.
- Não foi possível rodar a crítica visual tela a tela (as telas exigem login). Dá para fazer por tela com print dele ou com uma maquete.
- **Decisão do Leandro (28/10):** o exemplo de padronização de cores na prancha "8. Padrões de design (exemplo)" (Aniversários) **não agradou**; ele não quis unificar vermelhos e amarelos, e ficou em dúvida sobre tamanhos de letra e cantos. **Nada foi aplicado.** Os 6 vermelhos e 8 âmbares continuam como estão (cada um em uma tela: Atrasadas e Tópicos abertos no Dashboard, erro de formulário, microfone gravando, coração da Metanoia, faixa de dados desatualizados, bolinha Aguardando, Aniversários chegando). Corrigir pontualmente só se algo parecer errado no uso, sempre com print antes. Não retomar a padronização sem pedido dele.

### Botão "enviar" nos campos de adicionar, para o celular (29/10)
- Pedido do Leandro: no celular (ex.: adicionar livro) só dava para cadastrar apertando o Enter do teclado. Novo componente `EnviarBtn.tsx` (botão redondo com o aviãozinho, `.quickadd-enviar`, 40px no celular) colocado ao lado de todos os campos que criam algo com Enter: tarefas (dia e Semana), livros/filmes/séries, ideias, sinapses, projetos (projeto e etapa), checklists (checklist e item), Compras (lista e produto), Medicamentos (3 campos), Manutenção (item e cadastro), Plano de Estudo e Conhecendo você. Os campos que já tinham botão de texto ("Adicionar", "Lançar", "Criar") ficaram como estavam; Lembretes já tinha.
- Conferido em tela só numa página de teste no tamanho de celular (390px); não foi aberto o app logado.

### Metanoia: excluir direto na aba "Não listadas" (29/10)
- As frases marcadas como "não listar mais" já iam para a aba **Não listadas** (com "Voltar a listar"), mas excluir só existia dentro do editor. Agora cada cartão dessa aba tem a **lixeira "Excluir de vez"** (com confirmação, não dá para desfazer), ao lado de "Voltar a listar" e do lápis.

### Tela "Conta criada!" depois do cadastro (29/10)
- Ao criar a conta (quando falta confirmar o e-mail), o login troca para uma **tela nova**: logo e marca FARO em cima, selo verde de check, "Conta criada!", o e-mail digitado em negrito, "toque em confirmar", dica de spam/promoções, botão **"Já confirmei, quero entrar"** (volta à aba Entrar) e **"Reenviar o e-mail"** (`auth.resend`, com aviso de sucesso ou de limite). Substitui a frase verde solta embaixo do formulário. Código em `src/app/login/page.tsx` (`contaCriadaPara`) e classes `.auth-sucesso*` em `globals.css`. Conferido numa página de teste em 420px; o fluxo real com o Supabase não foi executado.
- **Tela "Conta criada!" (29/10), versão final do arquivo da prancha:** o Leandro editou `ContaCriada.dc.html` na prancha (página 6): sem a marca no topo (nem frase, nem nome, **nem o robô**), o selo verde de check em primeiro, e a dica em três linhas ("Não chegou? / Veja a caixa de spam e a de promoções. / Pode levar alguns minutos."). Aplicado igual em `src/app/login/page.tsx`. Se ele quiser o robô de volta no topo, é pôr `<AuthMarca />` (ou só o ícone `public/faro-logo.png`) antes do selo.

### Contas de teste apagadas (29/10)
- A pedido do Leandro (para reaproveitar os e-mails de teste), foram apagadas as contas `leandrogarozimktdigital@gmail.com` e `leandrogarozi360@hotmail.com` (eram de teste: 0 tarefas, só dados iniciais), junto com todos os dados delas e as cópias diárias internas. A conta do dono (`leandrogarozi@gmail.com`, 448 tarefas) ficou intacta. Esses e-mails podem criar conta de novo como novos. Lição: algumas tabelas não apagam sozinhas junto com a conta (ex.: frases da Metanoia, cópias internas); o apagamento correto percorre todas as tabelas com `user_id`.
- **Boas-vindas, passo 3 (29/10):** deixou de dizer "no computador não precisa instalar nada". Agora ensina a instalar no computador (Chrome/Edge: ícone de instalar na barra de endereço ou menu > Instalar FARO; Mac/Safari: Adicionar ao Dock), diz que dá para usar no navegador ou instalado, e aponta o Como usar > "Instalar o FARO no celular e no computador". Arquivo: `WelcomeModal.tsx`.

### Cachorrinho: ensina a usar o app com o manual do "Como usar" (29/10)
- Bug visto numa conta nova: "como instalar no meu desktop o app faro?" não recebeu o manual, porque `pedeAjudaDeUso` (`src/lib/ia/conversa.ts`) só reconhecia alguns verbos ("usar", "fazer"...). Agora reconhece **"como" + qualquer verbo** (instalar, cancelar, adicionar...), conjugações ("como instalo"), pedidos de ajuda ("passo a passo", "não sei como", "tem como", "dá pra") e "onde fica / o que significa". Testado com 11 perguntas que devem casar e 7 que não devem ("marca reunião amanhã", "gastei 40 reais", "como foi meu dia?"). O manual é o texto do `src/lib/tutorial.ts`, o mesmo da tela Como usar.
- A instrução também manda responder em passos numerados e **sem markdown** (a tela mostrava `**Como usar**` com os asteriscos).

### Feedbacks recebidos: lista guardada para o dono (29/10)
- Pergunta do Leandro: o feedback chegava só como aviso (sininho/push) e ele não achava onde ficava guardado. Resposta: **sempre ficou guardado** na tabela `faro_feedback` (só o servidor lê; a coluna `lido_em` já existia), mas não havia tela. Agora há o item **"Feedbacks recebidos"** no menu (grupo Pessoas, **só para o dono**), tela `FeedbacksView.tsx` com abas Novos / Lidos / Todos, tipo, e-mail de quem mandou, data, tela e aparelho, e "Marcar como lido" (nada some).
- API: `GET /api/feedback` (lista até 500, só dono, com e-mail via `auth.admin.listUsers`) e `PATCH /api/feedback` ({id, lido}). Novo helper `src/lib/supabase/dono.ts` (`donoLogado`), usado também pelo restaurador. Os avisos de feedback agora levam o botão "Ver feedbacks" (destino `feedbacks`).
- **Feedbacks recebidos, ajuste (29/10):** pedido do Leandro: estilo checklist. Cada feedback tem uma **caixinha "A resolver / Resolvido"** (usa `faro_feedback.lido_em`; marcada = resolvido, texto riscado), abas **A resolver / Resolvidos / Todos**, e a **lixeira com confirmação** ("Tem certeza que deseja excluir este feedback? Essa ação não pode ser desfeita."), que apaga de vez (`DELETE /api/feedback`, só dono).

### Metanoia: as setas alternam frase e pergunta pela agenda do dia (29/10)
- Problema visto na conta de teste (só 1 pergunta): quando o cartão estava numa pergunta, as setas ‹ › andavam só na fila de perguntas e pareciam travadas. Agora `fraseEmDestaque` (`src/lib/metanoia.ts`) anda pela **agenda inteira do dia** (frases e perguntas juntas, na ordem dos horários que a pessoa definiu em "Quantas vezes por dia"), e segue para os dias seguintes/anteriores. Ex.: 3 frases e 1 pergunta por dia: frase, pergunta, frase, frase, (dia seguinte) frase, pergunta... Se um tipo não tem nada aprovado, pula. Sem perguntas ou sem frases, anda só no tipo que existe. Testado com um script (alternância, só frases, só pergunta). O que chega por notificação não mudou.
- Conta de teste (`leandrogarozimktdigital@gmail.com`): recebeu as **107 perguntas aprovadas** da conta do dono (agora 154 frases + 107 perguntas). **Não** entraram no modelo das contas novas (`metanoia_modelo` tem 154 frases e 1 pergunta): pendente decidir se as perguntas do dono viram padrão dos testadores (muitas vêm dos cursos e anotações dele).

### Os 4 pilares do teste, segundo o Leandro (29/10)
- Para ele o que mais importa para o testador: **(1) conexão com a IA** (Conector FARO, disponível a todas as contas; precisa de Claude pago com conectores personalizados; o cachorrinho usa a IA do FARO, com teto mensal), **(2) WhatsApp** (já testado), **(3) Conhecendo você** (aprendizados aprovados, tela "Trazer o que minha IA já sabe") e **(4) backup do aprendizado** (.zip de Markdown em Configurações > Dados e backup, mais o cofre .json e a cópia diária interna), para levar tudo para Drive/Obsidian/outra IA. Tutorial > Backup ganhou o passo a passo de levar o aprendizado para outro lugar. Pendente: testar esses 4 numa conta de testador (a conta de teste hoje tem 0 conexões de conector).

### Feriados nacionais no FARO (30/10)
- Pedido do Leandro (não sabia que segunda-feira, 02/11, é Finados): o FARO mostra os feriados e pontos facultativos do Brasil e avisa na semana.
- **Cálculo local, sem internet** (`src/lib/feriados.ts`): fixos (Confraternização, Tiradentes, Trabalho, Independência, N. Sra. Aparecida, Finados, República, Consciência Negra desde 2024, Natal) e os que dependem da Páscoa (Sexta Santa feriado; Carnaval segunda/terça, Quarta de Cinzas e Corpus Christi como facultativos), mais facultativos 28/10 e vésperas de Natal/Ano Novo. Verificado para 2025–2027 (Páscoa 2026 = 05/04). **Estaduais e municipais não entram** (variam por lugar); possível evolução: escolher o estado.
- **Telas:** Calendário (nome do feriado na célula, vermelho = feriado, cinza = facultativo), Semana (selo no cabeçalho do dia), saudação do Painel (linha "Hoje / Amanhã / Segunda, 02/11: Finados", próximos 7 dias).
- **Aviso semanal:** `src/lib/push/feriados.ts`, chamado pelo cron por minuto (`dispatch-reminders`): no **domingo a partir das 18h** (fuso da pessoa), ou na **segunda a partir das 7h** se não avisou, manda aviso na caixa (botão "Ver a semana") + push com os feriados dos 7 dias seguintes. Tabela nova `feriados_avisados (user_id, semana)` trava para nunca repetir. Chave de desligar: `feature_flags.feriados` (Configurações > Painéis da tela principal > Feriados; ligado por padrão).
- Não foi gerado nada no banco por ano (nem tarefas): os feriados são calculados na hora, então valem para qualquer ano, sem "varredura" anual.

## Versões: "superado" em Conhecendo você (30/10/2026)

O FARO guarda a versão vigente de cada coisa; a antiga não é apagada nem vale como se fosse atual.

- **Banco** (`knowledge_items`): `substitui_id` (proposta pendente que vai trocar um item), `superado_por` e `superado_em` (item antigo). `status` ganhou o valor `superado`. Nada é apagado.
- **MCP escrita** (`faro_propor_aprendizado`): campo opcional `substitui_id` por item. Só aceita o id de um item **aprovado**; recusa id inexistente, já superado ou que já tem proposta de troca esperando. O título pode ser igual ao do antigo. A descrição da ferramenta e as instruções do conector dizem à IA: "quando algo que já existe no FARO mudar, proponha com substitui_id do item antigo".
- **Tela** (Conhecendo você): em "Para revisar", a proposta de troca mostra **ANTES** e **DEPOIS** e o botão vira "Aprovar e substituir". Ao aprovar (um ou "Aprovar os N") o novo vale e o antigo vira `superado`, ligado ao novo, com a data. No item aprovado aparece "Ver versões anteriores (N)" (cadeia inteira, com "Voltar a valer" para desfazer).
- **MCP leitura**: `faro_sobre_mim`, `faro_buscar`, `faro_listar` e `faro_novidades` ignoram superados; `incluir_superados=true` os traz (marcados "SUPERADO em … por …"). `faro_ler` com o id abre qualquer um, com aviso de versão antiga. O resumo geral (`/api/ia/resumo`) já só lia `aprovado`.
- **Cópia diária em .md** (`/api/backup/aprendizado`, zip das Configurações): superados vão para `Conhecendo você/_superados/` (com `status: superado`, `superado_em`, `superado_por`) e saem da lista do `00 — Índice.md` (fica só uma linha com a contagem).
- **Atenção (Drive):** o script do computador **nunca apaga**; então a cópia antiga que já estava em `Conhecendo você/` continua lá até ser movida à mão. O índice é a fonte de verdade (o que não está nele é ignorado).
- Pendente: revisar o acervo com o Leandro e marcar os duplicados (primeiro caso: LinkedIn abril/2026 → versão final).

## Ideias como proposta + "Criar perguntas poderosas" na sinapse (30/10/2026)

- **Conector:** a IA é instruída a ser **proativa** (varrer o acervo inteiro quando a conversa tocar em criar algo e trazer ideias pela visão do Leandro) e a **propor as ideias** com `faro_propor_aprendizado` (tipo `ideia`, `origem` = itens do acervo, `tags` = ebook/livro/conteudo/projeto). Caem em "Para revisar".
- **Botão na sinapse (e na ideia):** "Criar perguntas poderosas" → `POST /api/ia/perguntas` (IA lê só aquele texto, 5 a 7 perguntas, mesmo teto de gasto das outras IAs, `ia_uso.funcao = 'perguntas'`). Nada é gravado pela rota. Na tela, cada pergunta tem dois checks: **Na sinapse** (acrescenta ao campo de perguntas) e **Na Metanoia** (entra como pergunta, origem `ia`, já aprovada porque o check é a aprovação; ideia/estudo só tem o check da Metanoia). O que foi enviado sai da lista; o resto fica para decidir.
- **Sem pergunta repetida (30/10):** o botão manda para a IA as perguntas que a pessoa já tem (as do campo da sinapse + todas as perguntas da Metanoia, até 150 mais recentes) e a instrução proíbe criar qualquer uma com o mesmo sentido; pode voltar menos de 5, ou nenhuma ("Nada novo: este texto não abre nenhuma reflexão que você já não tenha"). Rede de segurança no servidor: descarta pergunta com 2 a cada 3 palavras de conteúdo iguais às de uma existente (`parecidaComAlguma`). Rodada de 30/10 testada só com frases de exemplo.

## Sinapse × Estudo (30/10/2026)

- **Regra:** *sinapse* = um aprendizado curto, com a pergunta que reconecta; *estudo* = um conteúdo com várias partes (série, documentário, mentoria, curso), cada parte com o próprio texto; *ideia* = insight rápido.
- **Limite na sinapse:** 3.000 caracteres de texto no aprendizado (a maior sinapse que funciona tinha ~2.400). Quem digita ou cola além disso é barrado (nada é cortado em silêncio) e a tela explica que conteúdo maior vira Estudo; contador "N de 3.000". Vale no campo e na caixa expandida (`maxChars` em `RichTextEditor`/`NoteField`/`CommentModal`). Texto que já existia acima do limite continua abrindo e pode ser apagado.
- **Perguntas poderosas em cada parte do estudo:** mesmo botão da sinapse (`PerguntasDaIA.tsx`), só com o check "Na Metanoia". A IA lê até 30 mil caracteres da parte. Botão **Editar** em cada pergunta antes de aprovar.
- **5 sinapses viraram estudo (30/10), sem perda:** "Como criar uma frequência inabalável - Metanoia", "Mentalidade Vencedora - Cão Pastor", "Seja água - Filosofia do Bruce Lee", "Sly - Documentário do Sylvester Stallone" e "Ted Lasso Série de Liderança". Mesmo id (Metanoia, anexos e conector seguem apontando para elas), `kind = ideia`, `tag = estudo`. O texto inteiro (e as perguntas que existiam) foi copiado para a parte **Conteúdo original**; a visão geral ganhou uma nota curta. A cópia exata das 5 linhas antigas está em `public.synapses_antes_da_conversao` (não apagar). Para voltar: copiar de lá `kind`, `tag`, `learning` e `questions` de volta e apagar a parte.
- **Campo de perguntas na parte do estudo (30/10):** `synapse_parts.perguntas` (HTML). Cada parte tem "Perguntas poderosas deste conteúdo": dá para escrever à mão ou criar com a IA (botão vira "Criar mais perguntas" quando o campo já tem texto; a IA recebe as perguntas do campo e as da Metanoia e não repete o sentido). Checks por pergunta: "Na parte" e "Na Metanoia". Entra no .md do estudo (seção "Perguntas poderosas") e na busca do conector.
- **Cabeçalho de Ideias e Estudos** reescrito: explica ideia × estudo × sinapse e as perguntas poderosas por parte.

## Ícone + filete de cor por tipo (30/10/2026)
Variação B aprovada na prancha ("Ideias e Estudos: ícones e cor"). Aplicada em Sinapses e em Ideias e Estudos: quadradinho com ícone e filete de 3px na esquerda do card; sinapse = raio (roxo do FARO), ideia = lâmpada (âmbar suave), estudo = livro aberto (azul suave). Cor por tipo em `.k-sinapse/.k-ideia/.k-estudo` (`--k`), a etiqueta IDEIA/ESTUDO usa a mesma cor, e os filtros "Ideias/Estudos" ganharam o ícone. Regra para as próximas telas: uma cor carrega **um** significado por tela (tipo OU status, não os dois). Configurações em grupos: desenhada, aguardando aprovação.
- **Filete + ícone aplicados (30/10), conforme a prancha:** `.com-filete` (barra de 3px, cor em `--k`) e `.tile-tipo` (quadradinho com ícone). **Livros/filmes/séries:** ícone e cor por tipo (livro verde-água, filme rosa, série terracota) nas linhas e nas abas, descrição nova ("Sua estante"), botão **Levar para…** em qualquer status quando há anotação (Sinapse só se couber em 3.000 caracteres; Estudo cria a parte "Conteúdo original" com o texto inteiro). **Reuniões:** filete pelo estado (hoje roxo, agendada azul, concluída verde). **Manutenção:** ícone pelo bem (carro, casa) + filete pela situação (vencido vermelho, chegando âmbar, em dia verde). **Projetos:** filete pelo andamento. **Checklists:** ícone (mala se o tipo for viagem) + filete pelo progresso. **Compras/Desejos:** filete da lista (verde-água / rosa). Ficaram de fora: Lembretes, Cadastros, Semana, Lixeira, Dashboard, Aniversários, Plano de estudo, Dieta, Medicamentos. Telas ainda **não conferidas visualmente com dados reais**.
- **Configurações em grupos (30/10):** os grupos que já existiam ganharam cor suave (ponto no título, filete e ícone dos blocos) e foram reordenados como na prancha: Assistente e avisos (verde-água), Conexões (roxo), Painéis da tela principal e do menu (âmbar), Tarefas e Aparência (rosa), Dados e backup (cinza), Canal de feedback (azul). Os ids dos grupos e dos blocos não mudaram, e nada foi removido. Não conferido visualmente com dados reais.
- **Livros/filmes/séries: "Levar para…" só com anotação de verdade (30/10):** a anotação aqui é, em geral, só "do que se trata" (a tela funciona como a lista do que ver/ler). Abaixo de **1.500 caracteres** o botão nem aparece; de 1.500 a 3.000 leva para **Sinapse**; acima de 3.000 leva para **Estudo** (parte "Conteúdo original"). A janela de anotação mostra o contador e explica isso; o texto da tela também.

## Manutenção: ciclos mais claros (30/10/2026)
- **Bug do "Início do ciclo 4 = início do ciclo 3":** a data digitada em "Início do novo ciclo" ficava guardada depois do Feito e aparecia no ciclo seguinte. Agora o rascunho vale só para o ciclo em que foi digitado e some ao fechar o ciclo; o próximo sugere o fim do anterior (início + intervalo cadastrado).
- **Feito não é mais um botão sempre ligado:** na linha do item, o último serviço é só informação ("último 30 out"). O botão **Feito** só aparece quando o ciclo está **vencido, chegando ou sem registro**; ao clicar (na linha ou em "Ciclo atual") o app **pergunta** ("Marcar o Ciclo N como feito em …? O Ciclo N+1 começa nessa data e vence em …") e, confirmado, já abre o próximo ciclo com o intervalo cadastrado, sem formulário. Km (o último lido, se for hoje) entra sozinho.
- **Editar ciclo:** botão discreto em "Ciclo atual" abre o formulário (km, valor, anotação) do último ciclo feito. O lápis das "Rodadas já feitas" agora pergunta antes: "Tem certeza que quer mudar o Ciclo N? Ele já passou. O seu ciclo atual é o Ciclo M".
- **Manutenção, item aberto (30/10):** ordem nova: **Rodadas já feitas** → **Ciclo atual** (com "Próximo ciclo (Ciclo N+1) começa em") → abas **Prazo · Anotações · Quando o FARO avisa** (uma aberta por vez; começa em Prazo).
- **Combinado, ainda não feito:** aba **Dispensa** (menu da Casa; desenho na prancha, página 5), com remédios que a pessoa tem em casa e validade. Ponto aberto: o cadastro por voz com a IA contraria a regra "saúde nunca vai para a IA"; sugestão = remédios fora do conector, do resumo e do Drive, e cadastro por formulário curto/ditado do aparelho.

## Estilo dos cartões (30/10/2026)
Escolha **neste aparelho** (como o tema), em Configurações > Aparência > **Estilo dos cartões**: **Clássico** (padrão, nada muda), **Suave** (vidro: translúcido, desfoque, cantos redondos, sombra roxa macia) e **Cartão flutuante** (cartões brancos com sombra funda; a Metanoia vira cartão roxo em destaque). No tema escuro os dois viram o "roxo profundo". Vale `data-estilo` no `<html>` (gravado em `localStorage` `faro-estilo`, lido por script antes do primeiro pixel). Troca só tokens (raio, sombra), o botão principal (degradê #4A47D5 → #7C4DF0) e a Metanoia quando ela segue o tema do app; o **fundo continua o de "Cor do fundo"** (botão "Usar fundo cinza liso" quando escolhe Suave ou Flutuante). Fora desta primeira versão: menu inferior flutuante do celular e as janelas (modais). O desfoque some com "reduzir transparência" do sistema.
- **Padrão para todos (30/10):** estilo **Cartão flutuante** e fundo **Sem cor** (cinza liso) para quem não escolheu nada; quem já escolheu "Roxo" etc. em Cor do fundo ou outro estilo mantém a escolha. (`TOM_PADRAO = SEM_COR` em `lib/board/fundo.ts`; o estilo padrão é decidido no script do `layout.tsx`.)
- **Metanoia > aparência do cartão:** agora são **amostras redondas** (Igual ao app, Preto, Branco, Escolher cor, Escolher degradê); cor e degradê abrem uma fileira de cores/degradês prontos e o seletor "Outra cor".
- **Padrão uniforme em todos os controles (30/10):** nos estilos Suave e Flutuante (o Flutuante é o padrão), chips, segmentos (`.note-chip`, `.meeting-modo-btn`, `.view-toggle-btn`), botões (`.btn`) e campos (`input`, `select`, `textarea`, seletor de hora) viram pílulas/cantos redondos, com o ativo em degradê roxo e foco roxo; vale para toda tela que usa essas classes. Metanoia: seções com título ("Quantas frases por dia", "Em que horário", "Cartão da tela inicial") e a cor atrás do botão recolhido **Configuração de cor**. Telas com controles próprios (não usam essas classes) ainda precisam ser conferidas uma a uma.
- **Organização por linhas (30/10, a partir dos prints do Leandro):** Medicamentos e Dieta ficaram como referência (linhas separando). **Metanoia > "Quando o FARO me lembra"** virou linhas com fio (rótulo + explicação à esquerda, controle à direita: quantas por dia, em que horário, notificação, cartão da tela inicial). **Estudo (partes):** corrigido o texto cortado sem aviso e a sobreposição com "Perguntas poderosas" (o `NoteField` media a altura antes do editor aparecer; agora um observador mede de novo, mostra o esmaecido e o "Exibir mais"), e as prévias fechadas mostram 2 linhas inteiras (o padding deixava a 3ª linha aparecer). Padrão a repetir nas outras telas: título + explicação curta à esquerda, controle à direita, fio entre as linhas.
- **Estudo: "conhecimentos" flutuantes (30/10):** o que era "partes" virou **Conhecimentos** (botão **+ Adicionar conhecimento**; cada um com o número, o título e a data, sem o selo "Encontro"). Os cartões de dentro flutuam (sombra leve, sem borda), no Flutuante e no Suave; "Perguntas poderosas" também. O nome interno (`synapse_parts`) não mudou.

## Layout novo do FARO: resumo do que mudou (30/10/2026)

**Princípios.** (1) Antes de aplicar, desenhar na prancha "Layouts FARO" e esperar o OK. (2) Uma cor diz **uma coisa só** por tela. (3) Organização por **linhas**: título e explicação curta à esquerda, controle à direita, fio entre as linhas (modelo: Medicamentos e Dieta). (4) Nada é apagado: o que muda de lugar é copiado (cópias em `synapses_antes_da_conversao` e `metanoia_frases_antes_das_aspas`).

**Estilo dos cartões** (Configurações > Aparência; `data-estilo` no `<html>`, `localStorage` `faro-estilo`, por aparelho). **Padrão: Cartão flutuante**; também **Suave** (vidro) e **Clássico** (o antigo). No tema escuro viram o "roxo profundo". Fundo padrão: **Sem cor** (cinza liso); quem escolheu outro mantém. O botão principal é degradê roxo (#4A47D5 → #7C4DF0).

**Aplicado nos estilos novos, em todo o app:**
- Chips, abas, segmentos, botões e campos: pílulas e cantos redondos; ativo em degradê roxo; foco roxo.
- Cartões: raio maior, sombra em camadas; vidro (translúcido) no Suave.
- **Ícone em quadradinho + filete de cor** por tipo/situação: Sinapses, Ideias e Estudos, Livros/filmes/séries, Reuniões, Manutenção (lista de bens), Projetos, Checklists, Compras/Desejos.
- **Configurações** em grupos coloridos (ponto, filete e ícone), na ordem: Assistente e avisos, Conexões, Painéis (tela e menu), Tarefas, Aparência, Dados e backup, Canal de feedback.
- **Tela do dia**: saudação numa linha ("Boa tarde, Leandro — nada atrasado… | Feriado …"); Metanoia como cartão em destaque (roxo no Flutuante; "Igual ao app" por padrão).
- **Metanoia**: ajustes em linhas com fio; cor atrás do botão "Configuração de cor", com amostras redondas (Igual ao app, Preto, Branco, Escolher cor, Escolher degradê).
- **Estudo**: "Partes" virou **Conhecimentos** (numerados, flutuantes, "+ Adicionar conhecimento"); texto longo com esmaecido e "Exibir mais" (corrigido o corte sem aviso).
- **Manutenção**: lista de bens com ícone e filete pela situação; item aberto com Rodadas → Ciclo atual → abas (Prazo, Anotações, Quando o FARO avisa); Feito pergunta e abre o próximo ciclo.
- **Entrada (login/cadastro) e janelas (modais)**: cartão flutuante, abas em pílula, campos redondos, botão em degradê. **Boas-vindas**: barra de progresso em 3 passos, cabeçalho curto, linhas com ícone, avisos em faixa; texto do passo 3 usa os nomes novos dos grupos.

**Ainda não aplicado:** menu inferior flutuante do celular; telas fora do pacote (Lembretes, Cadastros, Semana, Lixeira, Dashboard, Aniversários, Plano de estudo, Dieta, Medicamentos); troca do azul do logo da entrada pelo roxo (decisão do Leandro); Dispensa (combinada, desenhada na prancha, não construída).
- **Celular (30/10):** novo **menu inferior flutuante** (`MobileNav.tsx`, só até 720 px): Hoje, Semana, **Criar** (folha: nova tarefa, lembrete, ideia ou estudo, sinapse), **Aprender** (folha: Metanoia, Sinapses, Ideias e Estudos, Conhecendo você, Livros) e Menu (abre a gaveta). O assistente sobe para não ficar atrás da barra. **Hoje · Semana · Dashboard**: cantos menos redondos (como os chips de data) e texto centralizado (o preenchimento extra empurrava o nome para baixo). Barra de cima no celular: busca numa linha própria; saem "Hoje" e "usar tela toda" (a barra de baixo já tem Hoje); alvos de toque de 40 a 44 px; Reuniões/Lembretes e o seletor Hoje/Semana/Dashboard ocupam a largura toda.
- **Menu inferior do celular (30/10, ajustado):** Hoje · Criar · **FARO (no meio, em destaque)** · Aprender · Menu. O FARO abre a janela do assistente e já começa a ouvir (ditado), para pedir tarefa ou lembrete falando; o botão flutuante do assistente some no celular (o do menu faz o papel).
- **Menu do celular, versão 2 (30/10):** o FARO do meio ficou só com o símbolo (sem nome), bolinha elevada, com o mesmo degradê da barra e anel branco translúcido.
- **Sinapse no layout do estudo (30/10):** os campos do cartão da Sinapse viraram blocos flutuantes com espaçamento e rótulos legíveis (a pergunta fica num bloco com tom de destaque), igual a Estudos e Ideias. Só CSS (`.synapse-card-body .synapse-field`), nada de dados mexido.
- **Bolinha do FARO no computador (30/10, desenhada na prancha e aprovada):** `DockFaro.tsx` (só em tela acima de 720px). Fechada é só o símbolo no centro, embaixo; com o mouse em cima (ou Tab) abre uma barra roxa: **Hoje, Criar | FARO | Aprender, Lembretes** (o Menu do celular virou Lembretes). Criar e Aprender abrem uma lista curta (as mesmas opções do celular, em `opcoesDoMenu`). Clicar no meio abre o assistente e já começa a ouvir (evento `faro:falar`). Fecha ao tirar o mouse, com Esc ou clicando fora. Com a bolinha ligada, o botão do canto some e a janela do assistente abre em cima dela. Opção **Bolinha do FARO** em Configurações → Painéis da tela principal (chave `dock_faro`, ligada por padrão). O menu lateral não mudou. Conferido visualmente só com uma página de teste (fechada, aberta, lista do Criar); não conferido dentro do app com dados reais.
- **Dispensa construída (30/10), versão 1 para o teste:** menu da Casa ("Saúde e casa"), `DispensaView.tsx`. Tabela `pantry_items` (RLS por usuário; colunas: nome, quantidade, unidade, situação `ok|low|out` = Tenho/Acabando/Acabou, onde está, categoria, validade, `maintenance_item_id`, para vender + valor, anotações). Estado `pantryItems` em `use-board` (`addPantryItem`, `updatePantryItem`, `deletePantryItem`; apagar é definitivo, com confirmação; a tabela entra no backup). Tela: adicionar por nome + Enter, filtros Tudo/Comprar/Vence logo/Para vender, categorias, busca, linha com filete pela situação (verde tem, âmbar acabando, vermelho acabou ou vencido), quantidade com − e + (zerou = Acabou), botão **Colocar nas Compras** quando acabando/acabou, vínculo com item da Manutenção, validade (aviso 30 dias antes). **Compras** mostra "Você já tem em casa: …" ao digitar um produto parecido. **O FARO lê a Dispensa** (`resumo-do-dia.ts`, instrução 7 em `conversa.ts`): responde "eu tenho X na dispensa?" com quantidade, onde está e se está acabando ou vencendo. **Privacidade:** itens da categoria Remédios/Saúde aparecem na tela mas **nunca** vão para a IA (`ehRemedioOuSaude`). Fora do conector externo (MCP) por enquanto. **Ainda não feito:** baixar 1 da dispensa quando a Manutenção marca "Feito"; aviso automático de validade/acabando na caixa de Avisos; cadastro por voz pelo FARO ("comprei remédio X, vence dia Y") com cartão de confirmação; opção para o FARO ler medicamentos (decisão do Leandro pendente). Conferido visualmente em página de teste; não conferido no app com dados reais.
- **Dispensa: reposição (30/10, pedido do Leandro):** item acabando/acabou mostra **Criar lembrete para comprar** (dia e hora, cria "Comprar: nome" em Lembretes), **Colocar nas Compras** e **Comprei** (volta a "tenho", quantidade 1 se estava em zero, e conclui o lembrete "Comprar: nome" se existir). O FARO faz o mesmo por voz/texto: ferramenta `repor_dispensa` ("comprei o cloro"), com cartão de confirmação; remédio/saúde não passam por ela. Se o item está acabando, o FARO oferece criar o lembrete (`criar_lembrete`). Código: `lib/board/dispensa.ts` (`aposComprar`, `lembreteDeCompraPendente`, `acharUmItemPeloNome`). Testado com testes de mesa dos helpers; não conferido no app real.
- **Anotações construídas (30/10, pedido do Leandro para já anotar o que tem na dispensa):** menu "Hoje" > **Anotações** (`AnotacoesView.tsx`), tabela `quick_notes` (RLS por usuário; `body`, `tag`, `status new|archived`, `is_private`; entra no backup). Escrever ou ditar (com microfone), lista com filtros Para revisar / Todas / Arquivadas, editar tocando no texto, **Virar itens da Dispensa** (lê a lista: quantidade no começo, "cloro 2 kg", "acabando/acabou", "no armário…", "vence 12/12"; mostra prévia com caixinhas e só cria o marcado; depois arquiva a anotação, não apaga), "Só minha" (o FARO não lê), Revisada/arquivar, Apagar (com confirmação). **Dashboard:** painel "N anotações para revisar" no topo (`AnotacoesPainel.tsx`). **FARO:** ferramentas `anotar` (guarda na caixa) e `adicionar_na_dispensa` (vários itens de uma vez, com cartão de confirmação; remédio/saúde fica de fora e se cadastra à mão); instrução 8 em `conversa.ts` manda escolher o destino pelo assunto (tarefa/reunião, Dispensa, ou Anotações) e **perguntar quando houver dúvida**. As anotações novas (menos as "Só minha") entram no resumo do dia do FARO. Parser em `lib/board/dispensa.ts` (`itensDeUmTexto`), testado com texto de exemplo. **Falta (segunda rodada):** o FARO anotar direto em Manutenção, Checklist, Projeto e Livros; botão "Mover para…" (Manutenção/Checklist/Tarefa) e "Virar lembrete" na anotação; etiquetas editáveis. Conferido em página de teste, não no app real.
- **Ajustes de 30/10 (noite):** (1) **Lembretes:** saiu o bloco "Lembrar de uma reunião ou tarefa que já está na agenda" (reunião/tarefa se anota na própria reunião/tarefa; `LembreteDeTarefa.tsx` removido). Na criação do lembrete entraram **Avisar (no horário, 10 min antes...)** e **Avisar no WhatsApp**, no mesmo desenho do bloco que o Leandro gostou. (2) **Água na home:** a estratégia da pessoa (ex.: garrafa com borrachas) agora fica **escrita na frente do bloco**, como um lembrete, e se edita tocando nela (`waterStrategies`). (3) **Dispensa do Leandro:** 29 itens ditados por voz foram cadastrados direto no banco (piscina, sauna, moto, pintura, casa). Nível de frasco vai em **%** (unidade "%", botões − e + de 10 em 10); os que ele disse "quase vazio" ficaram como Acabando; nomes ditados com dúvida levam a nota "conferir" (Algicida de manutenção, Clarificante, Desaire Panty, Preservativo natural Stain, Ralo especial). O "Kit de filtro" está ligado à Manutenção "Filtro do purificador de água". O Preservativo natural Stain foi ditado como "vencido dezembro de 2026" (data futura): guardado com validade 31/12/2026 e situação Acabando; **perguntar ao Leandro se era 2025**.
- **Sinapses, Ideias e Estudos mais limpos (30/10):** a linha do cartão ficou mais alta (ícone 44 px), o título perdeu a borda (toca e edita; passando o mouse ganha só um fundo suave) e um único fio separa o título da descrição. É o mesmo cartão para Sinapses e Ideias e Estudos (`.synapse-card`, CSS no fim do `globals.css`).
- **Conhecendo você (30/10):** blocos de cima sem borda roxa (sombra, como o resto), resumo com os títulos "##" virando títulos, itens com filete (âmbar para revisar, verde aprovado, cinza recusado) e ícone. **Antes/Depois sem corte:** o texto aparece inteiro numa caixa com rolagem e o link "Ver o texto inteiro" (antes cortava em 600 caracteres, inclusive nas versões anteriores). Conferido em página de teste.
- **Ícone novo do FARO (30/10, aguardando escolha):** duas versões com o fundo em degradê roxo (#4A47D5 a #7C4DF0) e símbolo branco, em `public/marca/faro-icone-degrade-traco.svg` (A, igual à bolinha do menu) e `faro-icone-degrade-cheio.svg` (B, preenchido). Prancha "Ícone do FARO com degradê roxo" (página 6). Sugestão: B no app/aba/foto do WhatsApp e A dentro do app. **Quando o Leandro escolher:** gerar PNG 32/180/192/512 e trocar em `src/lib/icon-data.ts` (base64) e conferir `manifest.json`, `layout.tsx` (`?v=`) e a foto do WhatsApp.
- **Plano de Estudo, proposta na prancha (30/10, aguardando aprovação):** plano = estudo inteiro; módulo = parte com horas (e tópicos), em sequência ou ao mesmo tempo; sessão = pedaço do dia; **Salvar** antes de **Distribuir na agenda** (com prévia); abas como Projetos (ícone e cor); **barra de % em 3 opções (A embaixo, B na frente, C faixa colada)** aparecendo em Projetos e Plano de Estudo; **Reorganizar** quando pula dias (empurrar tudo, redistribuir o que falta ou deixar). Nada aplicado ainda; 4 perguntas ao Leandro na prancha.
- **Ícone novo A aplicado (30/10, escolha do Leandro):** símbolo branco com traço sobre o degradê roxo, em todos os tamanhos (`icon-data.ts` 32/180/192/512, versão `?v=3` no layout, manifest e sw), foto do WhatsApp (`public/faro-foto-whatsapp.png`, 640 px; a foto no painel da Meta o Leandro precisa trocar à mão) e logo da entrada (`faro-logo.png`). Fontes em `public/marca/` e `design/icone-app/A-degrade-*`. No Drive: `App faro > Icon do app > A-degrade-roxo.svg` (os antigos ficaram).
- **Lembretes (30/10):** na criação, **WhatsApp começa desligado** e há dois botões em pílula: **Avisar no app** (sininho, `inApp`, ligado) e **Avisar no WhatsApp** (desligado), mais "quanto antes avisar".
- **Conhecendo você (30/10):** o resumo ("O que o FARO sabe sobre você") abre recolhido com **Exibir mais**, e a atualização ("Você atualizou o resumo…", botão Atualizar) virou um bloco azulado à parte. Na aprovação de versão nova: **Antes em caixa branca, Depois em caixa azulada** (mesmo tom das perguntas da Sinapse).
- **Configurações (30/10):** "Painéis da tela principal" e "Painéis do menu" viraram **um grupo só com um bloco "Painéis"** (um ícone abre os dois).
- **Dispensa, proposta na prancha (30/10, aguardando escolha):** lista sem ícones e sem a etiqueta "Tenho" (só Acabando, Acabou, vence/vencido, à venda), e três controles de quantidade (A pílula discreta, B número em caixinha com balão de ajuste, C barrinha de nível para frascos). Nada aplicado ainda.
- **Plano de Estudo:** Leandro pediu para deixar em espera e continuar pensando (prancha "Plano de Estudo: salvar, módulos, barra e reorganizar" fica como rascunho).
- **Rodada de 30/10 (noite), aplicada:** (1) **Conhecendo você:** havia ido só o texto, sem o CSS; corrigido: resumo recolhido com Exibir mais, "Atualização do resumo" em bloco azulado separado, Antes em caixa branca e Depois em caixa azulada. (2) **Janela do FARO** (bolinha) no desenho da prancha: título "FARO" com ×, fala de abertura em balão lilás, microfone redondo grande (vermelho com halo ao ouvir), chips em pílula, campo de texto arredondado. (3) **Dispensa, versão C:** lista limpa (sem ícone e sem filete), etiqueta só quando pede atenção (Acabando, Acabou, vence em, vencido, à venda), barrinha de nível para frascos em % (tocar na barra escolhe 0/25/50/75/100) e **número solto que edita ao tocar**. (4) **Plano de Estudo no layout aprovado:** abas Em andamento / Pausados / Concluídos com ícone e cor; cartão com filete e ícone, módulo atual e % no topo, **barra de progresso de ponta a ponta** (opção A); campos viraram rascunho com **Salvar** e **Distribuir na agenda** só libera depois de salvo, com prévia ("Vai distribuir N sessões…"); aviso de atraso ("Você pulou N dias…") com **Empurrar tudo para frente**, **Deixar como está** e **Pausar**; **colar uma lista de módulos** ("Planejamento estratégico 3h" por linha). Ainda não feito: módulos "em sequência" gerando sessões por módulo e a mesma barra em Projetos. (5) **"Em construção" para quem testa:** aviso no topo da Dispensa e do Plano de Estudo e etiqueta "em obras" no menu (a conta do dono não vê; `EmConstrucao.tsx`, `emConstrucao` em `Sidebar.tsx`).
- **Ajustes de 30/10 (fim da noite):** Dispensa: a barra de nível **não é mais clicável** (só o número edita, com fundo cinza e sem borda); cores do nível **verde = cheio (60% ou mais), amarelo = atenção (30 a 59%), vermelho = acabando/acabou**. Entrada: o nome "FARO" ficou em roxo (#4A47D5 com degradê levíssimo para #6A49E8) combinando com o logo novo. Plano de Estudo: aba **Todos** e some o traço solto ao lado da lixeira (era a % quando o plano não tem total de horas).
- **Aguardando aprovação (30/10):** prancha "Camadas sobrepostas, sem linhas" (página 5): cartão branco com sombra, **bandeja de fundo cinza suave** dentro dele e, sobre ela, bloco branco e bloco azulado, cada um com sombra, **sem nenhuma borda ou linha em volta**. Vale para Sinapse, Ideias e Estudos e Conhecendo você (Antes/Depois). Hoje o corpo da Sinapse ainda tem a linha embaixo do título e os blocos brancos sobre o branco do cartão; só aplicar depois do OK.
- **Pranchas aguardando aprovação (30/10, fim da noite):** (1) **Camadas sobrepostas, versão mais suave** (página 5, "Camadas sobrepostas, sem linhas…"): o Leandro achou a primeira versão escura e com blocos "saltando"; agora bandeja quase branca (#F8F8FC), sombras leves, bloco azulado #F1F2FE. (2) **Padrão de botões e campos** (página 8, "Padrão de botões e campos"): 5 padrões (segmento em bandeja, pílula liga/desliga, dias da semana em pílulas redondas, campo cinza sem borda, três botões de ação). Inventário do que muda: `dsh-seg-btn` (Dashboard), `note-chip` (Ideias e Estudos, Livros, Manutenção, Aniversários, Sinapses), `reminder-zap-opcao` (Lembretes, Reuniões, TaskRow), `diet-meal-whatsapp` (Dieta), `weekday-picker` (Dieta, Medicamentos, Lembretes, TaskRow), `study-day` (Plano de Estudo), `aba-plano`/`disp-cat` (meus, a unificar), campos `budget-input`/`prop-row` (Plano, Lembretes, Compras, Manutenção, Aniversários, Perfil, Configurações). **Só aplicar depois do OK.** Ruído de ditado ignorado ("portão da garagem").
- **APLICADO (30/10, tudo aprovado pelo Leandro): padrão de controles + camadas sobrepostas.** No fim do `globals.css`, dois blocos (só em estilo suave e flutuante; o clássico não muda): **PADRÃO DE CONTROLES** (1 segmento em bandeja para `.view-toggle`, `.dsh-seg` do Dashboard, `.idea-filter`, `.book-kind-abas`, `.maint-abas`, abas do Plano e categorias da Dispensa; 2 pílula de ligar/desligar `.pill-liga` e `.reminder-zap-opcao`, `.note-options-chips .note-chip`, `.chip-btn`, `.meeting-modo-btn`, ligada em lilás e WhatsApp em verde suave; 3 dias da semana `.weekday-btn` e `.study-day` em pílulas redondas; 4 campos cinza sem borda de 36 px em `.budget-input`, `.prop-value`, `.edit-field`, `.cfg-bloco`, `.diet-page-card` etc.; 5 botões: `.btn-accent` degradê, `.btn-ghost` branco com sombra, `.danger-hover` em texto vermelho). Dieta "No app / No WhatsApp" trocou os interruptores por pílulas (`pill-liga`). **CAMADAS SOBREPOSTAS:** cartão branco com sombra, bandeja de fundo suave (`--bandeja-fundo`) e blocos brancos/azulado com sombra leve, sem bordas, em Sinapse, Ideias e Estudos (`.synapse-card-body`, `.study-parts`), Conhecendo você (`.know-troca`, `.know-body`), Manutenção (`.maint-items`, `.maint-item`, `.maint-register`) e Aniversários (`.bday-body`). Conferido em páginas de teste (Sinapse, Conhecendo você, Plano de Estudo); **Manutenção, Aniversários, Lembretes, Dieta, Medicamentos e Livros ainda não foram conferidos visualmente** com a mudança global. Lição: a página de teste com erro de hidratação perde o atributo `data-estilo` (as regras do estilo não aparecem); ao testar, definir `document.documentElement.dataset.estilo = "flutuante"`.
- **Ajustes de 30/10 (noite, depois do padrão de controles):** **Calendário no celular:** sete colunas iguais (`minmax(0,1fr)`), sem cortar o sábado; feriado vira um pontinho vermelho (facultativo cinza) ao lado do número, o nome só aparece no computador. **Menu lateral:** saiu o item "Semana" (a tela continua acessível pela Home). **Livros, filmes e séries:** sem o filete no canto de cada linha (`.book-row.com-filete::before`). **Segmentos e abas** ficaram **totalmente redondos**, como o botão "+ Novo link" (Cadastros) e o "Concluído" dos Lembretes, que o Leandro aponta como o melhor padrão. **Plano de Estudo:** "Colar uma lista de módulos" virou botão padrão; "Cancelar plano" tem a mesma sombra dos outros e fica vermelho ao passar o mouse. **Dispensa:** as duas filas de botões viraram **um botão "Filtrar" com setinha** (abre Situação e Categoria embaixo, como o botão de cor da Metanoia) e "Limpar filtro".
- **Filete padrão e marca (30/10, noite):** o filete de cor virou uma **borda esquerda de 4 px que acompanha a curva do cartão e vai até o fim dele** (pseudo-elemento `inset:0` com `border-radius:inherit` e `border-left`), no mesmo desenho em `.com-filete`, `.synapse-card` e `.cfg-grupo .cfg-bloco`; esses cartões ganharam cantos de 16 px (antes 22) para a faixa não ficar curta. Telas: Manutenção, Plano de Estudo, Sinapse, Ideias e Estudos, Conhecendo você, Configurações etc. Entrada: o nome **FARO** com o degradê do símbolo (#4A47D5 a #7C4DF0). Perfil: **Testar WhatsApp** é o botão verde em degradê (`.btn-zap`, `--grad-verde`).
- **Correção (30/10, noite):** Dispensa: a **situação** (Tudo, Comprar, Vence logo, Para vender) volta a ficar sempre visível, e logo **depois** vem o botão **Categoria** com setinha, que abre as categorias (Todas, Casa, Moto...); escolher uma fecha a lista. Plano de Estudo: "Colar uma lista de módulos" é o botão principal em degradê, igual ao "Distribuir na agenda". O padrão de linha (filete) dos blocos foi aprovado.
- **Degradê em tudo que é principal (30/10, noite):** o degradê do FARO (`--grad-roxo`) passou a pintar o dia selecionado (`.day-chip.selected`), o botão Hoje, os ícones das ações rápidas (Nova tarefa, Lembrete, Reunião, Ideia), o botão de enviar dos campos de adicionar, o KPI de destaque do Dashboard e as barras de progresso (água, dia, checklist, créditos de WhatsApp, estudo, boas-vindas) e as barras do gráfico. **Hoje não existe escolha de cor de destaque no app**; o degradê é um token só, então quando houver, tudo acompanha. **Aviso de versão nova:** `AtualizarApp.tsx` + `/api/versao`. O build grava `NEXT_PUBLIC_BUILD_ID` (commit da Vercel, `VERCEL_GIT_COMMIT_SHA`); a tela confere a cada 5 min, ao voltar para a aba e 15 s depois de abrir; se a versão no ar for outra, aparece no alto a pílula "Tem uma versão nova do FARO" com **Atualizar o aplicativo** (limpa os caches e recarrega), no celular e no computador. Depende de a Vercel expor as variáveis de sistema (padrão); fora da Vercel fica desligado. Testado simulando a versão nova.
- **Ícones brancos e avisos em degradê (30/10, noite):** em segmentos e abas o ícone acompanha o texto (branco no botão roxo, cinza nos outros): Livros, Filmes e Séries, Listas de compras e de desejos (nada de ícone verde/vermelho solto). Os avisos ligados nas linhas (sininho do app e WhatsApp) viraram círculos em degradê, **roxo** para o app e **verde** (`--grad-verde`, o mesmo do "Testar WhatsApp") para o WhatsApp, com ícone branco, em Dieta (`diet-meal-app-toggle`, `diet-meal-whatsapp`), Lembretes e criação de lembrete. "Confirmar" número na Dieta é `btn-zap`.
- **Liberação para os testadores (30/10):** o Leandro decidiu liberar já. **Pré-requisito que pode travar:** o e-mail de confirmação só chega a quem não é do time do Supabase se o SMTP próprio (Resend, `mail.soufaro.app.br`) estiver ligado; o Leandro disse que "não está chegando código" (qual código ainda não foi esclarecido: e-mail de confirmação ou Google). Testar com uma conta nova `+alias` antes de convidar. WhatsApp: se ainda for o número de teste da Meta, cada testador precisa estar cadastrado como destinatário. Google Agenda: o app precisa estar publicado em produção (ou o testador na lista de usuários de teste); aparece "o Google não verificou este app" (Avançado > continuar).
- **Ideias combinadas em 30/10, ainda não feitas:** (1) Metanoia: quem testa pode editar frases e perguntas e escolher a fonte (Todas, Só as do FARO, Só as minhas). **Decisão do Leandro:** ao criar uma frase, a pessoa marca **"somente uso particular"** ou **"tornar público"**; só se tornar público é que ela vai para o Leandro aprovar (aba Para revisar, "sugestão de [pessoa]"), e o aprovado entra no acervo central. Particular nunca sai da conta. Precisa de texto claro de consentimento (Termos) e fica **depois** de abrir o teste, junto da continuação da Dispensa; (2) projeto futuro: app de frases motivacionais barato (~R$ 5/mês), só registrado, sem decisão.
- **O FARO lê a Manutenção (30/10):** o resumo do dia que vai para a IA agora traz cada item de manutenção com o ciclo atual e quanto falta ("Filtro do purificador de água: Ciclo 3, vence em 30/01, faltam 92 dias"; vencido, "há N dias"; por km, "faltam N km"). **Combinado, ainda não feito:** o FARO ler a **Dispensa** ("você tem 2 refis") e **medicamentos**. Medicamentos contrariam a regra "saúde nunca vai para a IA" (Política de Privacidade e `resumo-do-dia.ts`): só entra com **opção ligada pela própria pessoa** em Configurações (desligada por padrão) e com o texto da política atualizado.
- **Celular legível (30/10, noite, após os testadores serem convidados):** (1) **Sinapses, Ideias e Estudos:** no celular o título ganha a linha de cima inteira (campo que cresce e **quebra em duas linhas**, em vez de ser cortado; Enter ainda salva) e a descrição aparece em até 2 linhas; etiqueta, data e botões (baixar, anexo, lixeira) descem para uma linha própria (`SynapsesView.tsx`, `.synapse-card-head` com `flex-wrap`). (2) **Projetos:** o nome do projeto ocupa a linha de cima (até 2 linhas); "N em andamento", "X de Y etapas" e a barra descem para uma linha embaixo, com a barra esticada (`.project-row-meta`, que no computador é `display:contents`, então nada muda lá). (3) **Topo da home:** linha 1 = menu, FARO e os ícones (avisos, aniversários, tema, calendário, configurações, foto); o **cronômetro ativo** ganha linha própria; a **busca** vem por último (`.topbar-right{display:contents}`). Conferido em página estática a 390 px; ainda falta o Leandro ver no iPhone e dizer quais telas continuam apertadas (Medicamentos, Lembretes, Manutenção, Dieta).
- **Contas (30/10, noite):** a conta de teste `leandrogarozimktdigital@gmail.com` (vazia) foi apagada; no banco ficou só a do Leandro. Convite aos testadores e passo da Meta (cadastrar os 3 números como destinatários): o Leandro verifica um número por vez; o WhatsApp dos testadores só liga depois.
- **Celular, rodada 2 (31/10, prints do Leandro em modo escuro):** (1) **Segmentos/abas** (`.view-toggle`, `.abas-plano`, `.idea-filter` etc.) ficam numa linha só e rolam de lado se não couberem (antes quebravam em duas linhas dentro de uma bandeja muito redonda); "Filtrar por:" dos Lembretes ganhou linha própria. (2) **Liga/desliga** (`.toggle-switch.on`) usa o roxo mais escuro do degradê (#4A47D5) em todos os temas. (3) **Enviar** sempre à vista: campos de adicionar com `min-width:0`; no Checklist o campo "tipo" desce para a linha de baixo; na **Dieta** a refeição ocupa a linha, e hora + "Adicionar" (agora botão degradê) ficam embaixo. (4) **Dispensa:** grade de duas colunas: nome e descrição à esquerda, situação (Acabando) embaixo do nome, **quantidade sempre na mesma coluna à direita** (barra de nível acima do número nos itens em %). (5) **Manutenção:** cabeçalho do item em linhas (toggle + nome + lápis; ciclo e situação; resumo em letra legível; WhatsApp e "último"); "Rodadas já feitas" em blocos (Ciclo, datas, feito/valor, nota); campos nunca passam da caixa (`box-sizing` e `max-width` no celular). (6) **Feedbacks:** a bandeja não encosta mais na caixa "Nada a resolver". (7) **Plano de Estudo:** Cancelar plano, Pausar e Salvo em três colunas e **Distribuir na agenda** na linha toda, sem quebrar texto. (8) **Partes de um estudo** (`.study-parts`) ficam recuadas com uma trilha roxa à esquerda para mostrar que estão dentro do estudo principal. Conferido em página estática no tema escuro a 390 px; falta o Leandro ver no iPhone (Lembretes e Medicamentos com o novo segmento, e as partes do estudo).
- **Celular, rodada 3 (31/10):** (1) **Como usar:** o botão "Como funciona" não descia até o assunto no celular (a tela ainda montava e a troca de tela voltava ao topo); agora a rolagem tenta de novo a 0, 120, 350 e 800 ms, sem animação, até o bloco ficar no alto (`rolarAte` em `TutorialView.tsx`). No celular a faixa de atalhos que rolava de lado saiu: entrou um botão **"Escolher o assunto"** que abre uma lista em folha (reaproveita `mnav-folha`), com o assunto atual em roxo; no computador a faixa continua. (2) **Tarefa com etiquetas:** o título não quebra mais letra por letra; no celular a linha vira três partes: **título inteiro**, **etiquetas** (cliente, checklist, comentário) e **hora/data**, depois a faixa de ações. (3) **Salvar e Cancelar** ficam centralizados e com tamanho de toque (`.edit-actions`, exceto o Plano de Estudo e as janelas de data). (4) **Partes do estudo:** "Adicionar conhecimento" não quebra mais e a data da parte não parte em duas linhas.
- **Estilo padrão e edição da tarefa no celular (31/10):** (1) **Estilo flutuante garantido:** o padrão já era o flutuante (o script do `layout.tsx` escreve `data-estilo` no `<html>` e usa flutuante quando não há nada guardado), mas se o React refizer a página inteira no navegador (erro de hidratação), os atributos `data-estilo` e `data-theme` se perdem e o app abre no visual antigo, sem os botões roxos, até a pessoa escolher o estilo em Configurações (foi o que os testadores e o Leandro viram no celular). Novo `GuardaDoEstilo` (`src/components/GuardaDoEstilo.tsx`, no `layout.tsx`): ao abrir e sempre que o atributo some, recoloca estilo e tema a partir do que está guardado no aparelho (padrão flutuante e tema do sistema). **Causa do erro de hidratação ainda não achada**; se o visual antigo voltar a aparecer, ver o console no celular. (2) **Estudo, "Adicionar conhecimento":** botões em pílula de 38 px sem quebrar; formulário (tipo, nome, data) com campos cinza no padrão e, no celular, empilhado, com Criar e Cancelar lado a lado. (3) **Janela de edição da tarefa no celular:** cada propriedade é uma linha com divisória; Evento, Rastrear e Desafiadora têm o liga/desliga à direita do nome e a explicação embaixo em letra pequena; campos com 44 px de altura e largura toda; o ID mostra o código inteiro.
- **Estilo flutuante sempre na abertura (31/10, noite):** o Leandro viu, depois de atualizar, a home no visual antigo (ícones das ações rápidas pretos, dia e abas sem degradê) e tinha de ir em Configurações escolher "flutuante" de novo. Todo aparelho agora **começa no Cartão flutuante**: a escolha passou a ser guardada na chave **`faro-estilo-v2`** (antes `faro-estilo`), então valores antigos ou por engano (como "classico") são ignorados; a escolha vai também para um **cookie** (`src/lib/estilo.ts`, usado pelo script do `layout.tsx`, por `GuardaDoEstilo` e por Configurações). Testado: chave antiga "classico" → abre flutuante; v2 "suave" → abre suave; atributo removido → recolocado. **Consequência:** quem tinha escolhido Suave ou Clássico precisa escolher de novo uma vez. Se ainda aparecer o visual antigo depois de "Atualizar o aplicativo" (e fechar e abrir de novo), ver se o aparelho apaga armazenamento e cookies do site.
- **Celular, rodada 4 (31/10, 23h40):** (1) **Reuniões:** a busca ocupa a linha toda; "Por data / Por cliente" virou segmento em bandeja com o escolhido em degradê roxo (`.meeting-modo`), e "Só com pauta em aberto" desce para a própria linha. (2) **Lembretes:** cada linha tem o título inteiro em cima, depois status e data/aviso em texto, e uma linha só para os ícones (sino do app, WhatsApp, comentário, expandir, lixeira), com alvo de toque de 38 px. (3) **Projetos:** Excluir, Atualizar nomenclatura, Cancelar projeto e Salvo em grade de duas colunas dentro da caixa (`edit-actions-grade`). (4) **Tag Ideia/Estudo** (edição da sinapse) usa o mesmo segmento dos filtros (`idea-filter`): o escolhido fica em degradê roxo.
- **Lembretes legíveis e fim do zoom no iPhone (31/10, 23h50):** (1) o título do lembrete (tela de Lembretes) virou campo que **cresce e quebra em várias linhas**, então aparece inteiro (Enter ainda sai do campo e salva ao sair); (2) o botão de abrir o lembrete completo, que era um ícone discreto entre os outros, é agora **"Abrir"** (botão com nome, em pílula), embaixo do texto, do lado esquerdo, e os ícones de avisar ficam do lado direito; (3) **zoom ao tocar num campo:** o Safari do iPhone amplia a página quando o campo tem letra menor que 16 px e ela fica ampliada. Agora, só no iOS (`@supports (-webkit-touch-callout:none)`) e em tela de até 900 px, todo `input`, `select`, `textarea` e editor de texto usa 16 px. Não testado em aparelho real; se ainda ampliar, anotar em qual campo.
- **Livros, Estudos e padrão dos avisos (31/10, madrugada):** (1) **Livros, filmes e séries:** o título virou campo que cresce e quebra em linhas; no celular a linha tem duas partes: título (com o ícone e a bolinha de status) e, embaixo, os botões (prioridade, resumo, levar anotações, anexo, baixar, excluir). (2) **Estudos (Plano):** nome e descrição do cartão aparecem inteiros no celular. (3) **Padrão dos avisos em todas as telas** (`.zap-btn` = WhatsApp, `.bell-btn` = sino do app): quadradinho de 32 px (38 no celular), desligado cinza suave, **ligado em degradê, roxo para o sino e verde para o WhatsApp**, ícone branco, igual aos Lembretes. Vale para Lembretes, Compras, Manutenção (todos os momentos), Medicamentos e Aniversários; a Dieta continua com os círculos já aprovados e a Reunião com a pílula "Avisar no WhatsApp". Em Aniversários o sino usava a classe do WhatsApp (ficava verde); agora é `bell-btn`.
- **Celular, rodada 5 (01/11, 00h):** (1) **Sino e WhatsApp redondos em todo o app** (modelo da Dieta e do "novo lembrete"): `.bell-btn` (sino do app) e `.zap-btn` (WhatsApp), mais `.diet-meal-app-toggle` e `.diet-meal-whatsapp`; 36 px (40 no celular), desligado cinza suave, ligado em degradê roxo (sino) ou verde (WhatsApp) com ícone branco. Os sinos dos Lembretes ganharam a classe `bell-btn`. Vale para Lembretes, Dieta, Aniversários, Compras, Manutenção e Medicamentos. (2) **Topo da home:** o vão entre o ícone de avisos e o de aniversários era um `margin-left:auto` duplicado; agora só o primeiro ícone empurra o grupo. **Saudação:** o feriado virou um bloco próprio embaixo (sem a barra), sem quebrar no meio. **Dashboard:** o número de tarefas atrasadas não é cortado (a bandeja do Hoje/Semana/Dashboard deixa sobrar). (3) **Zoom no iPhone, sem engordar os campos:** a regra de 16 px ficou só para campos de texto e editores (os "Avisar" e outras listas voltaram ao tamanho normal) e, no iPhone, o app acrescenta `maximum-scale=1` ao viewport (em `GuardaDoEstilo`). Se ainda ampliar ao tocar numa lista, voltar a 16 px nos selects. (4) **Aniversários:** nome em cima; categoria, sino, WhatsApp, editar e excluir numa linha embaixo. (5) **Medicamentos:** nome do remédio e do tratamento viram campo que cresce e quebra (`TituloQueCresce.tsx`); horário e botões numa linha própria; o WhatsApp à direita. (6) **Manutenção:** o nome do ativo (ex.: Moto) ocupa a linha de cima quando aberto, e km, tipo e lixeira descem; no item, o nome ocupa a linha de cima, "último" fica à esquerda e o WhatsApp à direita (igual aos Lembretes). Livros: o título já quebra em linhas desde a rodada anterior.
- **Celular, rodada 6 (01/11, 00h20):** a tela de **Projetos** é a referência de letra no celular; os **nomes dos itens** (lembretes, remédios e tratamentos, livros, sinapses/ideias/estudos, manutenção, plano de estudo, tarefas) ficam em **14 px**, com o subtexto em 12 px. Para isso saiu a regra de 16 px dos campos no iPhone (ela engordava os títulos); o zoom ao tocar é evitado só pelo `maximum-scale=1` que o app põe no viewport do iPhone (`GuardaDoEstilo`); o editor de texto continua em 16 px. **Medicamentos:** o campo "Adicionar remédio" fica **em cima** da lista de cada tratamento, como nas outras telas. **Plano de Estudo:** a linha "0 s feitos…" some no celular (`.study-bar-feitos`). **Livros:** no celular sem bolinhas; o **ícone do livro é o botão de status**, colorido: verde concluído, amarelo lendo, azul para ler (toque abre o menu de status); a alça de arrastar e o número saem, e "Para ler" fica organizado como "Lendo" (ícone e título em cima, botões embaixo).
- **Saudação da home (01/11, 00h30):** no Safari do iPhone a frase "Bom dia, Leandro Garozi — você tem 2 tarefas atrasadas" quebrava em linhas curtas, usando só uma parte da largura (o `text-wrap:balance` do título e o bloco do feriado dentro dele). No celular a saudação e o feriado agora usam quebra normal de linha e a largura toda.
- **Topo da home (01/11, 00h40):** no celular os ícones (avisos, aniversários, tema, calendário, configurações e foto) são **distribuídos por igual** entre o FARO e a quina direita (cada ícone com `margin-left:auto`), e o nome FARO ganhou afastamento da quina (padding de 6 px na barra, 10 px antes do nome, letra 17 px).
- **Livros, botões alinhados (01/11, 00h50):** no celular, em todas as listas (Lendo, Para ler, Finalizado), os botões de cada livro ficam na mesma linha, **todos encostados à direita** e do **mesmo tamanho** (38 px, ícone de 19 px); o primeiro item depois do título recebe o `margin-left:auto`, tenha ele a data de início ou não (antes, em "Lendo" o grupo ia para a direita e em "Para ler" ficava à esquerda).
- **Livros, ícones iguais (01/11, 01h):** no celular todos os botões da linha (data de início, prioridade, observação, anexo, baixar, excluir) têm **36 px com ícone de 17 px**; a data de início deixou de ter o calendário menor que os outros. **"Levar para…"** virou só o ícone de enviar no celular (o texto aparece só no computador; antes ele se sobrepunha ao ícone de observação). A **bolinha de "tem anotação"** e o **contador de anexos** ficam no canto de cima do ícone, e não no meio.
- **"Limpar" nas datas e horários do celular (01/11):** (1) o seletor de hora (roleta) agora tem **Limpar** em todos os lugares que não tinham: Medicamentos (horário e "+ horário"), Dieta (nova refeição) e Sono (acordou/dormiu no Painel do dia). (2) No quadro de data e hora (tarefa, lembrete), o botão de borracha era só um ícone pequeno e, no celular, o quadro passava da altura da tela e **os botões de baixo (Limpar, Cancelar, Salvar) ficavam escondidos**. Agora o quadro é uma folha acima do menu de baixo, que rola, com os botões sempre visíveis no fim; cada borracha ganhou o nome **"Limpar"**. Ainda sem "Limpar" (não lidos): Metanoia (início e fim do horário) e Compras (hora do lembrete, que tem "Limpar" na data).
- **Dispensa e Plano de Estudo liberados (01/11):** o Leandro testou a Dispensa (comprou um item mandando áudio para o FARO, que registrou e salvou) e liberou as duas telas para os testadores. Saíram o aviso "em construção" no topo das telas e a etiqueta "em obras" do menu. O componente `EmConstrucao.tsx` e o campo `emConstrucao` do `Sidebar.tsx` continuam disponíveis para a próxima tela nova.
- **FARO cadastra manutenção por voz ou texto (01/11):** pedido do Leandro: "adicionar limpeza do dente 6 em 6 meses, feito em outubro" não fazia nada (o FARO não tinha ferramenta de manutenção). Nova ação `adicionar_manutencao` (`src/lib/ia/ferramentas.ts`, `executar.ts`, instrução 10 em `conversa.ts`): o FARO **pergunta o que faltar numa mensagem só** (em qual bem fica, de quanto em quanto tempo ou km, quando foi a última vez; se disse só o mês, pergunta o dia) e então propõe o cartão de confirmação; ao confirmar: usa o bem que já existe com esse nome ou **cria o bem** (Saúde, Casa, Moto…), cria o item com o intervalo e, se houve última vez, **registra o serviço nessa data** (o próximo ciclo já começa dali). Não duplica item com o mesmo nome no mesmo bem. O resumo que vai para a IA agora traz a lista de **bens da Manutenção** (mesmo vazios) para ele escolher o nome certo. Testado com quadro de mentira (bem novo + item + última vez; repetido é recusado); falta o Leandro testar de verdade pelo FARO. **Ainda não existe no conector externo (Claude/MCP)**: só no FARO do app.
- **Vídeos do "Como usar" (01/11, ideia do Leandro):** vídeo de boas-vindas (~55 s) + 12 capítulos de 30 a 40 s, só motion graphics com narração (voz gerada à parte), feitos num projeto de edição separado. Roteiros, identidade visual e plano de telas reais em `docs/VIDEO-COMO-USAR.md`. **Pendências:** o Leandro escrever a frase "por que criei o FARO"; escolher formato (9:16 sugerido) e voz; dar OK para criar uma **conta de demonstração com dados fictícios** e capturar as telas reais em `design/video/telas/` (390×844 a 3×); decidir onde os vídeos entram no app (botão "Ver em vídeo" em cada assunto do Como usar).
- **Site de apresentação do FARO (01/11, ideia do Leandro):** site com o vídeo de boas-vindas no topo e uma seção por assunto (os mesmos capítulos do "Como usar"), com a cara do FARO, feito **fora do Code** no projeto onde ele tem as skills de site. Briefing completo e texto para colar em `docs/SITE-FARO.md`. **Decisões dele:** endereço (não trocar o `soufaro.app.br`, que é o app instalado pelos testadores), o que faz o botão "Quero testar", e-mail de contato real. Criado também o `docs/INDICE.md`, que lista onde está cada documento e cada parte do código.
- **Pacote do projeto de comunicação (01/11):** o Leandro vai criar um projeto novo só para a comunicação do FARO (vídeos, site, redes). Criada a pasta `docs/comunicacao/` com: `00-LEIA-ME` (como configurar o projeto e o texto das instruções), `01` visão geral do FARO (objetivos, o que entrega, por que nasceu — **[DONO]** responder), `02` vídeos, `03` site, `04` mapa de branding, `05` funcionalidades (texto do Como usar), `06` novidades do produto, e o **`FARO-pacote-comunicacao.zip`** com tudo mais a marca. **Decisão de endereço:** site em `www.soufaro.app.br`; login depois em `www.soufaro.app.br/login`. Hoje o app é `soufaro.app.br` e o `www` só redireciona para ele; mover o app de origem obriga os testadores a reinstalar e religar notificações, então a recomendação é **redirecionar** `www/login` para `soufaro.app.br/login` por enquanto (detalhes no `03`). Não ligar o conector "FARO" pessoal no projeto de comunicação (traz dados pessoais do dono). **Regra:** a cada mudança visível, atualizar `06-NOVIDADES-DO-PRODUTO.md` e gerar novo `.zip`.
- **Proposta de layout "Conecta com a sua IA" (01/11, aguardando aprovação):** o Leandro gostou do cartão de hero que o projeto do site desenhou e pediu para pensar em usá-lo na página de conectar a IA. **Nada foi alterado no app.** Proposta em `design/propostas/conectar-ia-proposta.png`: (A) o cartão grande roxo no topo de Configurações › Conexões, em cima da caixa "Conector FARO"; (B) uma faixa menor "Conecte a sua IA" com botão **Conectar** no topo de Conhecendo você. Dúvida de conteúdo: o chip "ChatGPT" só deve aparecer se o conector funcionar mesmo com o ChatGPT (hoje o texto do app só garante o Claude).
- **Metanoia: não listadas do dono somem dos convidados (01/11, NÃO aplicado):** o dono pediu que o que ele marca como "não listada" também saia do modelo das contas novas e dos convidados. A mudança no banco (gatilho + limpeza do modelo + arquivar nas contas dos convidados o que veio do modelo e não foi favoritado) travou pedindo confirmação no Supabase e **não foi confirmada**; verificar antes de repetir se algo chegou a gravar.
- **"Conecta com a sua IA" APLICADO (01/11):** layout aprovado pelo Leandro ("gostei demais"). (A) **Cartão grande** no topo do bloco do Conector FARO em Configurações › Conexões (`ConectarIACartao`, id `cfg-conectar-ia`); (B) **faixa "Conecte a sua IA" com botão Conectar** no topo de Conhecendo você (`ConectarIAFaixa`), que **some quando o conector já foi criado** e, ao tocar, abre Configurações e desce até o cartão (evento `faro:conectar-ia` tratado no `BoardApp`). Arquivos: `ConectarIA.tsx`, trecho no fim do `globals.css`. **Só o chip "Claude"**: o chip "ChatGPT" do desenho ficou de fora porque o conector ainda não foi testado com o ChatGPT; basta acrescentar o chip quando for testado.
- **Testar WhatsApp também em Custo do WhatsApp; cartão da IA na largura toda (01/11):** (1) o botão **Testar WhatsApp** (verde) agora aparece também em Configurações › Custo do WhatsApp, logo abaixo do aceite e do saldo (pedido de feedback de quem testou); continua no Perfil. Sem número no Perfil, a caixa diz "Para testar, coloque o seu número (com DDD) no Perfil". O teste custa uma mensagem e segue as regras de aceite e crédito do servidor. (2) O cartão "Conecta com a sua IA" ocupava só parte da largura no computador (`max-width`); agora ocupa a mesma largura das caixas do grupo Conexões.
- **Investigação: o app do iPhone pede senha toda hora (01/11, não resolvido):** o Leandro relatou que no celular o app volta para a tela de senha. O que se viu no banco (31/10, 18h BRT): das sessões da conta dele só existem **duas**: **Mac** (criada 19:53 UTC, renovada 20:51) e **iPhone no Safari** (criada 20:25 UTC; o texto do aparelho traz "Safari/604.1", ou seja, **não é o app instalado na tela inicial**). **Não há nenhuma sessão do app instalado** e **zero aparelhos de push** (antes havia 1, o iPhone). Ou seja, as sessões antigas (do app instalado, vistas logadas na madrugada de 31/10) foram **apagadas** em algum momento, e o aparelho do push também. Não há código do app que faça isso, a não ser o botão **Sair** do Perfil, que pelo padrão do Supabase **sai de todos os aparelhos**. Mudança segura feita: o Sair agora só sai **deste aparelho** (`scope: local`). **A causa real ainda não foi achada.** Hipóteses: (a) o app instalado foi reinstalado/recriado (ícone novo) e o iOS zerou o armazenamento dele; (b) configuração de sessão no Supabase (Authentication › Sessions: limite de uma sessão por usuário, tempo máximo ou inatividade) e a validade do JWT; (c) renovação de sessão disputada entre o servidor e o navegador. **Conferir com o Leandro:** quando acontece (ao abrir depois de horas? ao tocar em "Atualizar o aplicativo"? ao trocar de aba?), se abre pelo ícone da tela inicial ou pelo Safari, e o que está em Supabase › Authentication › Sessions. Runtime logs da Vercel só guardam 1 hora no plano Hobby.
- **FARO resolve feedbacks por voz (01/11):** o Leandro mandou "o feedback X foi resolvido, marque como concluído" e o FARO não entendia (não havia ferramenta nem acesso à lista). Agora: (1) só na conta do dono, ao enviar cada fala o app lê `/api/feedback` e põe no resumo a seção **FEEDBACKS A RESOLVER** (numerados, até 15, 160 caracteres cada), no **começo** do resumo para não ser cortado; (2) nova ação `resolver_feedback` (número e/ou trecho do texto; `reabrir` para voltar a "a resolver"), com cartão de confirmação; ao confirmar chama `PATCH /api/feedback` (só o dono pode). Se houver mais de um parecido, o FARO pergunta; nada é apagado. Código: `src/lib/ia/feedbacks.ts`, `ferramentas.ts`, `executar.ts`, `conversa.ts` (instrução 11), `FaroMascot.tsx`. Testado com lista de mentira; falta testar falando de verdade. **Ainda não existe no conector externo.** Próximas coisas a "ensinar" ao FARO por voz (para o caminho do áudio): ver/ler feedbacks, excluir feedback, responder a quem mandou, marcar item de Aniversário, concluir lembrete.
- **Metanoia nos backups, com "Não listadas" (01/11):** conferido que a Metanoia entra em **todos** os backups: (1) o **JSON completo** (`montar.ts`, tabela `metanoia_frases`, lida em páginas de 1.000); (2) a **cópia automática de aprendizado** para o computador (`/api/backup/aprendizado`) e o **zip das Configurações**, ambos pela área "Metanoia", que está no padrão (as 3 contas têm `backup_areas` vazio = padrão). **Falha corrigida:** a cópia automática lia as frases **sem paginar** e o banco corta em 1.000 linhas calado; a conta do dono já tem 969 (806 frases + 147 perguntas aprovadas e 16 não listadas), então logo cortaria sem avisar. Agora lê em páginas. **Novo:** `Frases.md` e `Perguntas poderosas.md` ganharam a seção **"Não listadas"** (as que a pessoa mandou não aparecer mais), e no `Metanoia - tudo.csv` a situação aparece como "não listada". **Excluídas:** como cada cópia reescreve os arquivos inteiros, uma frase excluída no app **some do Frases.md, das Perguntas e do CSV na cópia seguinte**; só ficam nos backups em JSON antigos (que são fotografias datadas). **Pendente (precisa do OK do dono):** fazer o que ele marca como "não listada" também sair do modelo das contas novas e ir para "Não listadas" nos convidados (a mudança no banco que travou pedindo confirmação no Supabase).
- **FARO muda a quantidade da Dispensa por voz (01/11):** o Leandro pediu "gastei mais, muda a % do produto" e o FARO disse que não conseguia (só havia "repor" ao comprar e "adicionar"). Nova ação `atualizar_dispensa` (`ferramentas.ts`, `executar.ts`, regra `aposAjuste` em `lib/board/dispensa.ts`, instrução 7 em `conversa.ts`): aceita **quanto tem agora** ("está em 40%") ou **quanto gastou** ("gastei 10%", o app desconta do atual) e a **situação** (tem, acabando, acabou). Itens em % ficam entre 0 e 100; zerou = acabou; voltou a ter depois de acabado = tem de novo. Mostra cartão de confirmação; remédios não entram. Testado com dados de mentira. Não existe no conector externo.
- **Proposta "Média de uso" na Dispensa (01/11, aguardando aprovação; nada aplicado):** o Leandro pediu que o FARO calcule quanto tempo cada produto dura, registrando o uso ao longo do tempo. Proposta em `design/propostas/dispensa-media-de-uso-proposta.png`: (A) bloco **"Média de uso"** dentro do item aberto (quanto dura 1 frasco, quanto gasta por semana, quando acaba no ritmo atual, nº de compras e mini-gráfico de usos e recompras); (B) uma linha pequena na lista ("dura ~3 meses · acaba ~03/01"; em vermelho se faltar pouco). **Precisa:** tabela nova de histórico (cada mudança de quantidade: antes, depois, tipo uso/compra/ajuste, data), com RLS; o histórico só começa a ser guardado depois de aplicado. Só calcula depois de 2 usos em pelo menos 7 dias. O FARO também poderia responder "quanto dura o cloro?".

## 04/11/2026 — Anotações em cartões com categoria automática
- `AnotacoesView.tsx` virou grade de cartões pequenos (fonte e cores do FARO; cor = categoria, via `--cat-*-text`). Filtro por categoria + busca + "Arquivadas". Tocar no cartão abre: editar texto, trocar categoria, só minha, arquivar, apagar.
- Saiu o botão "Virar itens da Dispensa": itens de casa dizem-se ao FARO (`adicionar_na_dispensa`), que já vai direto para a Dispensa.
- Categoria automática: rota `/api/ia/categoria` (+ `src/lib/ia/categoria.ts`), gasto em `ia_uso` com funcao "categoria". Texto de saúde NÃO vai à IA (vira "Saúde" localmente), nem anotação "só minha". A ferramenta `anotar` agora sempre manda `etiqueta`.

## 04/11/2026 — Propostas da IA não duplicam assunto
`proporAprendizado` (`src/lib/conector/faro-escrita.ts`) agora usa `itensDoMesmoAssunto`: se a proposta não traz `substitui_id` e há item aprovado/pendente com palavras em comum (>=4 e >=35% do menor texto), o envio é recusado com o id do parecido; a IA reenvia com `substitui_id` (atualização com ANTES/DEPOIS) ou `assunto_novo: true`. Repositório do conector passou a trazer `conteudo`. Descrição da ferramenta diz que desfecho (desafio cumprido, contrato fechado) é atualização. Limite: depende de palavras em comum (não entende sinônimos); o que a IA do próprio FARO propõe em outras telas não passa por aqui.

## 06/11/2026 — Aviso "anotações para revisar" que não sumia
Causa: o aviso do Dashboard (`AnotacoesPainel.tsx`) contava `status = new`, e na tela nova de cartões o único jeito de mudar isso era "Revisada, arquivar" dentro do cartão aberto. Correção: coluna nova `quick_notes.revisada_em` (migração `quick_notes_revisada_em`; as existentes foram marcadas como revisadas). Abrir o cartão grava `reviewedAt`; o aviso conta `new` E sem `reviewedAt`; cartão não revisado mostra pontinho azul. "Voltar para revisar" zera `reviewedAt`.

## 09/11/2026 — Lembrete da tarefa: aviso personalizado e vários avisos

No bloco "Quando e lembrete" da tarefa: opção "Personalizado…" (número + minutos/horas/dias antes, até 60 dias) e "+ Adicionar outro lembrete" (até 5 avisos). Cada aviso extra é um lembrete irmão (mesmo taskId), então WhatsApp, push e sininho funcionam sem mudança no motor. Sem mudança de banco. Código: `AvisoSeletor` em TaskRow.tsx, `extraAvisos` em `setTaskReminder`, `rotuloDoAviso`/`minutosDoPersonalizado` em reminder-alerts.ts.

## 10/11/2026 — "Me lembra no WhatsApp" liga o botão do WhatsApp

No cachorrinho, criar lembrete e criar reunião ganharam `no_whatsapp`. O lembrete nasce com aviso na hora marcada e WhatsApp ligado (antes não ligava o aviso, então o botão não acendia). Sem pedir WhatsApp, o lembrete nasce com WhatsApp desligado. Reunião só liga o zap se tiver hora. Tarefa comum (sem ser reunião) não tem essa opção ainda.

## 11/11/2026 — "Você ainda está aí?" no cronômetro

Regra em `src/lib/board/timer-pergunta.ts` (usada pela tela e pelo servidor): 1ª pergunta no fim do tempo previsto (expected_duration_min, duração ou início-fim) ou em 30 min; "Continuar" grava `active_timer.confirmado_em` e recomeça os 30 min; "Pausar" para contando só até a hora da pergunta (se respondeu em até 5 min, conta até agora). Aviso na tela: `TimerNudges.tsx`. Push: `src/lib/push/cronometros.ts` chamado pelo agendador de minuto em dispatch-reminders (marca `perguntado_para` antes de enviar; repete a cada 30 min, máx. 3). Migração `active_timer_confirmacao`. Vale para tarefa, hábito e bloco. Substitui o antigo aviso "já passou dos X min previstos. Terminou?" (Concluir / +15min).

## 11/11/2026 — Emojis no editor de texto e seletor Texto/Título

Botão 🙂 na barra do RichTextEditor abre um seletor com 6 grupos (mais usados com 💡, rostos, gestos, trabalho, símbolos, natureza); fica aberto para pôr vários. Corrigido o seletor "Texto/Título 1-3", que não abria porque a barra dava preventDefault no mousedown de tudo (agora ignora o select).

## 11/11/2026 — Botão "Por prioridades"

Segundo botão ao lado de "Rápidas primeiro" (bandeirinha). Independentes: rápidas ordena por raios; prioridades por bandeira (alta, média, baixa); ligados juntos, raios primeiro e bandeira desempata. Liga sozinho ao marcar uma bandeira diferente de média (clique na bandeira ou na edição). Preferência salva em `faro-sort-by-priority`. Antes, "Rápidas primeiro" já usava a bandeira como desempate; agora isso só vale com "Por prioridades" ligado.

## 12/11/2026 — Eventos no Calendário e na saudação

Calendário: compromissos do dia (reunião, evento ou "compromisso", via `eventosDoDia` em `src/lib/board/eventos-do-dia.ts`) aparecem em azul (`--info`) com hora e nome, até 2 por dia e "+N eventos"; célula mais alta (84px); no celular, pontinho azul. Saudação (`DayGreeting`): nova linha azul "Hoje: ... · Amanhã: ...". Cancelados e apagados ficam de fora. Push dedicado para eventos de amanhã NÃO foi feito (a mensagem do pedido veio cortada).

## 12/11/2026 — Feedbacks: sininho de Lembretes e logo

Na caixinha de Lembretes (sino), o nome do lembrete agora aparece inteiro, quebrando linha, e tocar nele abre o lembrete na tela cheia (via requestFocus) em vez de virar um campo editável; a edição fica na tela cheia. O logo FARO da barra de cima virou botão que leva à página inicial (Hoje).

## 12/11/2026 — Resolver feedback avisa quem mandou

PATCH /api/feedback: ao marcar resolvido pela primeira vez, insere em `faro_avisos` (tipo `feedback_resolvido`, destino null) + push para o autor: "<nome do dono> disse que resolveu o que você enviou: “trecho”. Confere se está tudo certo agora?" (+ recado opcional). `avisar:false` resolve em silêncio. Não avisa se o autor é o próprio dono, nem ao reabrir/re-resolver. Vale também quando o dono resolve pelo cachorrinho. FeedbacksView: campo "Recado" e caixinha "Avisar quem mandou ao resolver".

## 13/11/2026 — Dashboard: aviso de anotação sem senha e coluna do meio sem buraco

AnotacoesPainel: nota com senha/login/usuário/token/cartão ou assunto de saúde (pareceSaude) mostra "Texto oculto" no aviso do Dashboard (tela pode estar compartilhada). Dashboard: gráfico por dia, hábitos e horas por cliente agora ficam empilhados na coluna do meio (`.dsh-coluna-meio`), Humor/Sono na 3ª; em telas ≤1040px volta à ordem normal. Aprovado dos 7 itens da revisão: só 1 e 4.

## FARO só enxergava 3 dos 14 dias (14/11)

- **Causa:** o resumo que vai para a IA é cortado em `LIMITE_DO_RESUMO` caracteres (`conversa.ts`) e o PANORAMA era a última seção, depois de estudos, manutenção e dispensa. O corte levava embora quase todo o panorama (sobravam ~3 dias).
- **Correção:** o panorama sobe para antes dessas seções; o limite foi de 8000 para 12000.
- **Cruzamento de volta:** cada dia do panorama agora traz `estudo` (cronômetro dos planos de estudo) e `marcou:` (hábitos e blocos da rotina marcados: Leitura, Gratidão, Crossfit, Corrida, Lazer...). Há também a linha `DIAS MARCADOS NOS ÚLTIMOS 30 DIAS` (X/30 por hábito). A instrução manda cruzar isso com tarefas, cronômetro, humor e sono, dizendo "parece" (correlação, não prova).

## FARO: relatório de produtividade organizado, com cruzamentos e janela ampliável (14/11)

- **Resposta cortada ("D…"):** `MAX_TOKENS_DA_RESPOSTA` era 1024; agora 2048. Limite do resumo 16000.
- **Cruzamentos prontos:** `cruzamentosDosPeriodos` (resumo-do-dia.ts) calcula, para este mês / 30 / 90 dias (hoje fora), total e média de tarefas, cronômetro, humor, sono e, por hábito/bloco (Leitura, Gratidão, exercício...), além de "dormiu 7h+" e "estudou", os números COM vs SEM a marca (só com 3+ dias de cada lado). A conta é do código, não da IA.
- **Formato e período:** pergunta geral de produtividade sem período → o FARO pergunta "este mês, 30 dias ou 3 meses?"; depois responde em RESUMO / O QUE ANDA JUNTO / O QUE NÃO MOSTROU DIFERENÇA / SUGESTÃO, em texto puro.
- **Janela ampliável:** botão ▲▼ no topo da janela do FARO (`ampliado` em FaroMascot.tsx; CSS `.faro-ampliado`): 680px de largura e lista mais alta.

## Avisos de atualização, ícone de ampliar e só hábitos no cruzamento (14/11)

- **Ícone de ampliar:** agora são os dois cantos (↗ e ↙), como o ícone de tela cheia; quando ampliado, os cantos apontam para dentro.
- **"O FARO foi atualizado":** `src/lib/novidades.ts` é a lista do que mudou (a mais nova em cima). Ao abrir o app, `AvisosButton` chama `POST /api/novidades`, que grava na caixa de Avisos (`faro_avisos`, tipo `novidade:<id>`) cada novidade que a pessoa ainda não recebeu (só as dos últimos 30 dias e posteriores à criação da conta). "Limpar tudo" não apaga as novidades (só marca como lidas), porque a linha é a prova de "já entregue".
  - **Feedback:** uma entrada pode ter `feedbackIds`; quem mandou esses feedbacks já recebe o aviso "feedback resolvido" e NÃO recebe o aviso geral. Os demais recebem.
  - **REGRA:** toda mudança visível ganha uma entrada em `NOVIDADES` no mesmo commit.
  - O FARO conversacional lê as novidades (seção NOVIDADES DO FARO do resumo) e explica "o que mudou?".
- **Cruzamento só com a aba Hábitos** (Leitura, Gratidão, Crossfit, Corrida...), mais sono 7h+ e estudo. Os **blocos fixos** do dia a dia (piscina, deslocamento do cross...) saíram do panorama e dos cruzamentos principais; ficam numa seção própria no fim do resumo (30 dias), que o FARO só usa se perguntarem pelos blocos.

## Respostas do FARO mais objetivas e com negrito (14/11)

- Cada comparação já sai pronta do código: "com X · sem Y → diferença (MAIS / MENOS / IGUAL)"; limites de "igual": 0,5 tarefa, 0,3 de humor, 0,5 h de cronômetro. Humor quase não muda: a instrução manda resumir numa linha, não repetir por hábito.
- Formato do relatório: **RESUMO**, **O QUE MAIS AJUDA**, **SEM DIFERENÇA**, **ATENÇÃO** (só se houver), **SUGESTÃO** ("Tente..."), máximo ~12 linhas.
- A tela aceita só **negrito** (`comNegrito` em FaroMascot.tsx), sem biblioteca de markdown.

## Histórico de conversas do FARO (14/11)

- Relógio ao lado do nome FARO na janela de conversa: abre a lista das conversas (agrupadas Hoje/Ontem/data, com hora e o primeiro pedido); tocar numa conversa mostra as falas (com negrito). "Apagar histórico deste aparelho" e "Fechar histórico".
- `src/lib/ia/historico.ts`: guarda em localStorage (`faro-historico-v1`), só neste aparelho, 14 dias, máx. 40 conversas. Salva quando uma resposta termina; cartões de ação entram como linha com o desfecho. Nada vai para o servidor.
- Limite conhecido: a chave é por navegador (não por usuário); em aparelho compartilhado, quem entra depois vê o histórico de quem usou antes (dá para apagar pelo botão).

## "Como foi sua semana": push semanal (14/11)

- **Quando:** domingo às 19h no fuso da pessoa (semana segunda a domingo); se falhar, na segunda entre 7h e 12h. Escolhido domingo (e não sexta) para a semana vir fechada, com o treino do fim de semana.
- **O quê:** `src/lib/push/resumo-semanal.ts` (busca) + `resumo-semanal-texto.ts` (texto puro, sem IA): tarefas, tempo cronometrado, estudo, hábitos que subiram/caíram/ficaram iguais (só aba Hábitos) e humor/sono médios, sempre contra a semana anterior. Caixa de Avisos (tipo `resumo_semana`, destino Dashboard) + push (versão curta).
- **Trava:** tabela `resumo_semanal_enviado (user_id, semana)` (migração `resumo_semanal_enviado`, RLS ligada, `grant ... to service_role`); marca antes de enviar. Chamado pelo `dispatch-reminders` (canal próprio, campo `resumoSemana` na resposta).
- **Liga/desliga:** Configurações > "Resumo da semana" (flag `resumo_semana`, ligado por padrão).
- Primeiro envio: domingo 15/11, 19h.

## FARO lança hábito e lazer por voz (14/11)

- **Ferramenta `registrar_habito`** (`src/lib/ia/ferramentas.ts`, `executar.ts`): nome do hábito/bloco, minutos, anotação e data (padrão hoje; dia futuro é recusado). Procura primeiro na aba Hábitos e depois nos blocos fixos, sem ligar para acento; se o nome combina com mais de um, devolve a dúvida.
- **Bloco com opções cadastradas** (ex.: Lazer): vira uma entrada (tipo + minutos) pelo `addBlockLogEntry`; sem tipo ou sem tempo, o FARO pergunta. **Hábito ou bloco simples:** `commitRecurringDay` com o tempo SOMADO ao que já havia no dia (nada é apagado) e a anotação acrescentada.
- **Perguntas:** o resumo do dia ganhou a seção "HÁBITOS E BLOCOS DA ROTINA" (nome exato, meta, OPÇÕES e o que já foi lançado hoje); o prompt (item 13) manda perguntar UMA coisa curta (tempo ou opção) quando faltar.
- Continua com cartão de confirmação; a tela revalida tudo antes de gravar. "Como usar" e Novidades atualizados.
- Pendente: testar no celular com o Lazer real do Leandro (nome exato e opções cadastradas).

- **Todos os hábitos e blocos (14/11, mesma data):** `registrar_habito` vale para qualquer item de "HÁBITOS E BLOCOS DA ROTINA". Novo campo `opcao_nova`: se o item já tem opções e a anotação não é nenhuma, o app cadastra a opção (`updateRecurringNoteOptions`) e lança, avisando na mensagem. Item sem opções: o FARO faz uma pergunta de contexto (Corrida/Crossfit "Como você se sentiu?", Estudos "O que você estudou?", Leitura "Qual livro?") e a resposta vira a anotação do dia; deslocamento, almoço e Gratidão não perguntam nada.

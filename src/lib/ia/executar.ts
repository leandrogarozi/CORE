import type { Birthday, RecurringItem, Checklist, MaintenanceAsset, MaintenanceItem, ChecklistExpense, DailyLog, PantryItem, Priority, Reminder, ShoppingItem, StudyPlan, Task, TaskStatus } from "@/lib/types";
import { acharUmItemPeloNome, aposAjuste, aposComprar, ehRemedioOuSaude, lembreteDeCompraPendente } from "@/lib/board/dispensa";
import { descreverAcao, duracaoCurta, validarAcao, type AcaoProposta } from "./ferramentas";
import { fmtBRL } from "@/lib/money";
import { acharDesejoPeloNome } from "@/lib/board/compras";
import type { PedidoDeRegistro } from "@/lib/proposito";
import { acharFeedback, type FeedbackDoDono } from "./feedbacks";

/**
 * Grava no app o que a IA propôs e ele confirmou. Recebe só as funções de que
 * precisa (o `board`), então dá para testar com um quadro de mentira.
 *
 * Revalida tudo: o que veio do servidor passou por validarAcao, mas a tela é a
 * última porta antes do banco e não confia em ninguém.
 */
export interface QuadroParaAcoes {
  /** Só o dono tem o Mapa de Propósito. */
  gravarNoMapa?: (pedido: PedidoDeRegistro) => Promise<ResultadoDaExecucao>;
  checklists: Checklist[];
  addReminder: (titulo: string, data: string | null, hora: string | null, opts?: { alertMinutesBefore?: number | null; whatsapp?: boolean }) => Promise<boolean>;
  addTask: (
    data: string,
    titulo: string,
    extras?: { time?: string; priority?: Priority; note?: string }
  ) => Promise<boolean>;
  updateChecklist: (id: string, patch: { expenses?: ChecklistExpense[]; notes?: string }) => void;
  tasks: Task[];
  taskStatuses: TaskStatus[];
  setTaskStatus: (id: string, statusId: string) => void;
  addMeeting: (campos: { title: string; client: string | null; date: string; time: string | null }) => string | null;
  setTaskReminder: (taskId: string, fields: { date: string | null; time: string | null; repeat: "none"; weekDays: null; alertMinutesBefore: number | null; whatsapp?: boolean }) => void;
  updateTaskNote: (id: string, note: string) => void;
  birthdays: Birthday[];
  addBirthday: (campos: Pick<Birthday, "name" | "month" | "day" | "year" | "category">) => Promise<string | null>;
  updateBirthday: (id: string, patch: Partial<Birthday>) => void;
  updateDailyLog: (data: string, patch: Partial<DailyLog>) => void;
  studyPlans: StudyPlan[];
  updateStudyPlan: (id: string, patch: Partial<StudyPlan>) => void;
  generateStudySessions: (planId: string) => Promise<number>;
  pantryItems: PantryItem[];
  /** Lista de desejos: o produto fica na lista e só vira "comprado". */
  shoppingItems: ShoppingItem[];
  toggleShoppingBought: (id: string, comprou: boolean) => void;
  addPantryItem: (name: string, extra?: Partial<Omit<PantryItem, "id" | "name">>) => void;
  addQuickNote: (body: string, extra?: { tag?: string }) => string | null;
  updatePantryItem: (id: string, patch: Partial<Omit<PantryItem, "id">>) => void;
  reminders: Reminder[];
  completeReminder: (id: string) => void;
  /** Só o dono: os feedbacks recebidos (lista lida quando o assistente abriu a conversa) e como marcá-los. */
  feedbacks: FeedbackDoDono[];
  marcarFeedback: (id: string, resolvido: boolean) => Promise<boolean>;
  addMetanoiaFrase: (extra: { texto: string; autor?: string | null; fonte?: string | null; tipo?: "frase" | "pergunta"; origem?: "minha" | "faro" | "ia" }) => string | null;
  maintenanceAssets: MaintenanceAsset[];
  maintenanceItems: MaintenanceItem[];
  addMaintenanceAsset: (name: string, kind: MaintenanceAsset["kind"]) => Promise<string | null>;
  addMaintenanceItem: (assetId: string, name: string, intervalMonths: number | null, intervalDistance: number | null) => Promise<string | null>;
  registerMaintenanceService: (itemId: string, doneOn: string, odometer: number | null, costCents: number | null, note: string) => void;
  /** Hábitos e blocos da rotina, e como lançar um dia neles. */
  habits: RecurringItem[];
  fixedBlocks: RecurringItem[];
  commitRecurringDay: (kind: "habit" | "block", id: string, iso: string, minutes: number, note?: string) => void;
  updateRecurringNoteOptions: (kind: "habit" | "block", id: string, noteOptions: string[]) => void;
  addBlockLogEntry: (blockId: string, iso: string, note: string, minutes: number) => void;
  /** O registro de hoje, para somar água em cima do que já tem. */
  logDeHoje: DailyLog | undefined;
}

export interface ResultadoDaExecucao {
  ok: boolean;
  mensagem: string;
}

const semAcento = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/\s+/g, " ").trim();

/** Acha o checklist pelo nome (sem ligar para acento ou maiúscula), só entre os que têm Gastos ligado. */
export function acharChecklistDeGastos(checklists: Checklist[], nome: string): Checklist | null {
  const r = procurarChecklistDeGastos(checklists, nome);
  return "lista" in r ? r.lista : null;
}

const PALAVRAS_SOLTAS = new Set(["viagem", "checklist", "lista", "para", "com", "dos", "das", "semana", "de", "da", "do", "em", "na", "no"]);

/**
 * Como acharChecklistDeGastos, mas com um passo a mais para quem fala de memória ("viagem Vitória"): se o nome não bate
 * por inteiro, procura pelas palavras que ele disse. Só aceita quando UMA lista combina; se mais de uma combina, devolve
 * o erro com as opções (marcar o gasto na viagem errada é pior do que perguntar).
 */
export function procurarChecklistDeGastos(checklists: Checklist[], nome: string, soComGastos = true): { lista: Checklist } | { erro: string; opcoes: string[] } {
  const alvo = semAcento(nome);
  const candidatos = soComGastos ? checklists.filter((c) => c.expensesEnabled) : checklists;
  const certa =
    candidatos.find((c) => semAcento(c.title) === alvo) ??
    candidatos.find((c) => semAcento(c.title).includes(alvo) || alvo.includes(semAcento(c.title)));
  if (certa) return { lista: certa };
  const palavras = alvo.split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !PALAVRAS_SOLTAS.has(w));
  if (palavras.length) {
    const combinam = candidatos.filter((c) => {
      const titulo = semAcento(c.title);
      return palavras.every((w) => titulo.includes(w));
    });
    if (combinam.length === 1) return { lista: combinam[0] };
    if (combinam.length > 1) {
      const opcoes = [...combinam].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).map((c) => c.title);
      return { erro: `Mais de um checklist combina com "${nome}". Diga qual: ${opcoes.join("; ")}.`, opcoes };
    }
  }
  const ligados = candidatos.map((c) => c.title);
  return {
    erro: soComGastos
      ? `Não achei o checklist "${nome}" com a aba Gastos ligada.${ligados.length ? ` Com Gastos: ${ligados.join(", ")}.` : " Nenhum checklist tem Gastos ligado ainda."}`
      : `Não achei o checklist "${nome}".${ligados.length ? ` Checklists: ${ligados.join(", ")}.` : ""}`,
    opcoes: ligados,
  };
}

/**
 * Acha a tarefa pelo título (sem ligar para acento ou maiúscula). Dá a resposta
 * certa quando não acha ou quando há mais de uma: a IA nunca "adivinha" qual
 * tarefa marcar, porque marcar a errada é pior do que perguntar.
 */
export function acharTarefa(
  tarefas: Task[],
  titulo: string,
  data: string | null,
  soAbertas: boolean
): { tarefa: Task } | { erro: string } {
  const alvo = semAcento(titulo);
  const vivas = tarefas.filter((t) => !t.deletedAt && (!soAbertas || !t.done));
  const exatas = vivas.filter((t) => semAcento(t.title) === alvo);
  let achadas = exatas.length ? exatas : vivas.filter((t) => semAcento(t.title).includes(alvo) || alvo.includes(semAcento(t.title)));
  if (data && achadas.length > 1) {
    const naData = achadas.filter((t) => t.date === data);
    if (naData.length) achadas = naData;
  }
  if (!achadas.length) return { erro: `Não achei a tarefa "${titulo}"${soAbertas ? " em aberto" : ""}.` };
  if (achadas.length > 1) {
    const exemplos = achadas
      .slice(0, 4)
      .map((t) => `"${t.title}"${t.date ? ` (${t.date.split("-").reverse().join("/")})` : ""}`)
      .join(", ");
    return { erro: `Achei mais de uma (${exemplos}). Diga qual, com a data.` };
  }
  return { tarefa: achadas[0] };
}

const escaparHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function executarAcao(acaoBruta: AcaoProposta, quadro: QuadroParaAcoes, hoje: string): Promise<ResultadoDaExecucao> {
  const v = validarAcao(acaoBruta.tipo, converterParaEntrada(acaoBruta));
  if (!v.ok) return { ok: false, mensagem: `Não gravei: ${v.motivo}.` };
  const acao = v.acao;

  switch (acao.tipo) {
    case "mapa_de_proposito":
      if (!quadro.gravarNoMapa) return { ok: false, mensagem: "O Mapa de Propósito não está disponível nesta conta." };
      return quadro.gravarNoMapa({ caderno: acao.caderno, texto: acao.texto, titulo: acao.titulo, tipo: acao.categoria, perguntas: acao.perguntas, data: acao.data, fonte: "assistente do FARO" });
    case "criar_lembrete": {
      const ok = await quadro.addReminder(acao.titulo, acao.data, acao.hora, acao.whatsapp ? { alertMinutesBefore: 0, whatsapp: true } : { whatsapp: false });
      return ok ? { ok: true, mensagem: "Lembrete criado." } : { ok: false, mensagem: "Não consegui criar o lembrete." };
    }
    case "criar_tarefa": {
      const ok = await quadro.addTask(acao.data ?? "", acao.titulo, {
        time: acao.hora ?? undefined,
        priority: acao.prioridade ?? undefined,
        note: acao.observacao ?? undefined,
      });
      return ok ? { ok: true, mensagem: "Tarefa criada." } : { ok: false, mensagem: "Não consegui criar a tarefa." };
    }
    case "anotar_gasto": {
      const achado = procurarChecklistDeGastos(quadro.checklists, acao.checklist);
      if (!("lista" in achado)) return { ok: false, mensagem: achado.erro };
      const lista = achado.lista;
      const gasto: ChecklistExpense = {
        id: crypto.randomUUID(),
        label: acao.descricao,
        amountCents: acao.valorCentavos,
        date: acao.data ?? hoje,
      };
      quadro.updateChecklist(lista.id, { expenses: [...lista.expenses, gasto] });
      const total = lista.expenses.reduce((s, g) => s + g.amountCents, 0) + acao.valorCentavos;
      return { ok: true, mensagem: `Gasto anotado em "${lista.title}". Total da lista: ${fmtBRL(total)}${lista.budgetCents ? ` de ${fmtBRL(lista.budgetCents)} planejados` : ""}.` };
    }
    case "adicionar_aniversario": {
      // Mesmo nome (sem contar acento ou maiúscula) já está na lista: não duplica.
      if (quadro.birthdays.some((b) => semAcento(b.name) === semAcento(acao.nome))) {
        return { ok: false, mensagem: `"${acao.nome}" já está na lista de aniversários.` };
      }
      const id = await quadro.addBirthday({ name: acao.nome, month: acao.mes, day: acao.dia, year: acao.ano, category: acao.categoria });
      if (!id) return { ok: false, mensagem: "Não consegui adicionar o aniversário." };
      if (acao.telefone) quadro.updateBirthday(id, { phone: acao.telefone });
      if (acao.lembrarNoWhatsapp) quadro.updateBirthday(id, { remind: true, remindWhatsapp: true });
      return {
        ok: true,
        mensagem: `${acao.nome} entrou na lista de aniversários, com lembrete às 9h${acao.lembrarNoWhatsapp ? " e no WhatsApp" : ""}.`,
      };
    }
    case "lembrete_de_aniversario": {
      const alvo = semAcento(acao.nome);
      const pessoa =
        quadro.birthdays.find((b) => semAcento(b.name) === alvo) ??
        quadro.birthdays.find((b) => semAcento(b.name).includes(alvo) || alvo.includes(semAcento(b.name)));
      if (!pessoa) return { ok: false, mensagem: `Não achei "${acao.nome}" na lista de aniversários.` };
      // Zap exige o lembrete ligado; sem lembrete, não há o que mandar no WhatsApp.
      const whatsapp = acao.lembrar === false ? false : acao.whatsapp;
      const lembrar = whatsapp === true ? true : acao.lembrar;
      quadro.updateBirthday(pessoa.id, {
        ...(lembrar !== null ? { remind: lembrar } : {}),
        ...(whatsapp !== null ? { remindWhatsapp: whatsapp } : {}),
      });
      const estado = [
        lembrar === null ? null : `lembrete ${lembrar ? "ligado" : "desligado"}`,
        whatsapp === null ? null : `WhatsApp ${whatsapp ? "ligado" : "desligado"}`,
      ].filter(Boolean);
      return { ok: true, mensagem: `${pessoa.name}: ${estado.join(", ")}.` };
    }
    case "marcar_tarefa_feita": {
      const r = acharTarefa(quadro.tasks, acao.titulo, acao.data, true);
      if ("erro" in r) return { ok: false, mensagem: r.erro };
      const feito = quadro.taskStatuses.find((s) => s.isDone);
      if (!feito) return { ok: false, mensagem: "Não achei o status de concluído." };
      quadro.setTaskStatus(r.tarefa.id, feito.id);
      return { ok: true, mensagem: `"${r.tarefa.title}" marcada como feita.` };
    }
    case "criar_reuniao": {
      const id = quadro.addMeeting({ title: acao.titulo, client: acao.cliente, date: acao.data, time: acao.hora });
      if (!id) return { ok: false, mensagem: "Não consegui criar a reunião." };
      // "Me lembra no WhatsApp": liga o botão do WhatsApp (precisa da hora, que é quando o aviso sai).
      if (acao.whatsapp && acao.hora) {
        quadro.setTaskReminder(id, { date: acao.data, time: acao.hora, repeat: "none", weekDays: null, alertMinutesBefore: 0, whatsapp: true });
        return { ok: true, mensagem: "Reunião criada, com aviso no WhatsApp na hora marcada." };
      }
      return { ok: true, mensagem: acao.whatsapp ? "Reunião criada. Sem hora, não dá para avisar no WhatsApp." : "Reunião criada." };
    }
    case "anotar_em_tarefa": {
      const r = acharTarefa(quadro.tasks, acao.titulo, acao.data, false);
      if ("erro" in r) return { ok: false, mensagem: r.erro };
      // Só acrescenta: o que já estava escrito fica exatamente como está.
      const novo = `<p>${escaparHtml(acao.texto).replace(/\n/g, "<br>")}</p>`;
      quadro.updateTaskNote(r.tarefa.id, `${r.tarefa.note ?? ""}${novo}`);
      return { ok: true, mensagem: `Anotação acrescentada em "${r.tarefa.title}".` };
    }
    case "anotar_em_checklist": {
      const achado = procurarChecklistDeGastos(quadro.checklists, acao.checklist, false);
      if (!("lista" in achado)) return { ok: false, mensagem: achado.erro };
      // Só acrescenta no fim: o que já estava nas observações fica exatamente como está.
      const novo = `<p>${escaparHtml(acao.texto).replace(/\n/g, "<br>")}</p>`;
      quadro.updateChecklist(achado.lista.id, { notes: `${achado.lista.notes ?? ""}${novo}` });
      return { ok: true, mensagem: `Observação acrescentada em "${achado.lista.title}".` };
    }
    case "registrar_humor": {
      quadro.updateDailyLog(hoje, { mood: acao.nivel, ...(acao.emocao ? { moodEmotion: acao.emocao } : {}) });
      return { ok: true, mensagem: "Humor de hoje registrado." };
    }
    case "registrar_sono": {
      quadro.updateDailyLog(hoje, {
        ...(acao.acordou ? { wokeAt: acao.acordou } : {}),
        ...(acao.dormiu ? { sleptAt: acao.dormiu } : {}),
      });
      return { ok: true, mensagem: "Sono de hoje registrado." };
    }
    case "registrar_agua": {
      const atual = quadro.logDeHoje?.waterMl ?? 0;
      quadro.updateDailyLog(hoje, { waterMl: atual + acao.ml });
      return { ok: true, mensagem: `Água somada: ${atual + acao.ml} ml hoje.` };
    }
    case "registrar_habito": {
      const dia = acao.data ?? hoje;
      if (dia > hoje) return { ok: false, mensagem: "Não lanço hábito em dia que ainda não chegou." };
      const alvo = semAcento(acao.nome);
      const todos = [
        ...quadro.habits.map((item) => ({ kind: "habit" as const, item })),
        ...quadro.fixedBlocks.map((item) => ({ kind: "block" as const, item })),
      ];
      const exatos = todos.filter((x) => semAcento(x.item.name) === alvo);
      const achados = exatos.length ? exatos : todos.filter((x) => semAcento(x.item.name).includes(alvo) || alvo.includes(semAcento(x.item.name)));
      if (!achados.length) return { ok: false, mensagem: `Não achei o hábito "${acao.nome}". Confira o nome na aba Hábitos.` };
      if (achados.length > 1) return { ok: false, mensagem: `Achei mais de um (${achados.map((x) => `"${x.item.name}"`).join(", ")}). Diga qual.` };
      const { kind, item } = achados[0];
      const opcoes = item.noteOptions ?? [];
      const dataTxt = dia === hoje ? "hoje" : dia.split("-").reverse().join("/");
      // Opção cadastrada que combina com o que ele disse; se não combina, vale o texto dele.
      const nota = acao.anotacao;
      const opcao = nota ? opcoes.find((o) => semAcento(o) === semAcento(nota)) ?? opcoes.find((o) => semAcento(nota).includes(semAcento(o)) || semAcento(o).includes(semAcento(nota))) : undefined;
      // Item que já usa opções e a anotação é algo novo: cadastra como opção nova (nunca troca nem apaga as existentes).
      let opcaoNovaCadastrada = false;
      let anotacao = opcao ?? nota ?? "";
      if (!opcao && nota && opcoes.length > 0 && acao.novaOpcao) {
        anotacao = nota.charAt(0).toUpperCase() + nota.slice(1);
        quadro.updateRecurringNoteOptions(kind, item.id, [...opcoes, anotacao]);
        opcaoNovaCadastrada = true;
      }
      const aviso = opcaoNovaCadastrada ? ` A opção "${anotacao}" não existia: cadastrei em ${item.name}.` : "";
      const antes = item.logs[dia];

      // Bloco com opções: cada lançamento é uma entrada (tipo + minutos) e precisa dos dois.
      if (kind === "block" && opcoes.length > 0) {
        if (!anotacao) return { ok: false, mensagem: `"${item.name}" pede o tipo (${opcoes.join(", ")}). Diga qual foi.` };
        const min = acao.minutos ?? item.durationMin;
        if (!min) return { ok: false, mensagem: `Quanto tempo foi em "${item.name}"?` };
        quadro.addBlockLogEntry(item.id, dia, anotacao, min);
        return { ok: true, mensagem: `${item.name} (${dataTxt}): ${duracaoCurta(min)} de ${anotacao} lançados.${aviso}` };
      }

      // Hábito ou bloco simples: soma ao que já estava no dia, nunca apaga o que havia.
      const minutosAntes = antes?.checked ? Math.round(antes.trackedSeconds / 60) : 0;
      const minutosAgora = acao.minutos ?? (antes?.checked ? 0 : item.durationMin ?? 0);
      const total = minutosAntes + minutosAgora;
      const notaAntes = antes?.note?.trim() ?? "";
      const notaFinal = [notaAntes, anotacao].filter((t, i, v) => t && v.indexOf(t) === i).join(", ");
      quadro.commitRecurringDay(kind, item.id, dia, total, notaFinal || undefined);
      const soma = minutosAntes > 0 && minutosAgora > 0 ? ` (somou ao que já tinha: ${duracaoCurta(minutosAntes)})` : "";
      return { ok: true, mensagem: `${item.name} (${dataTxt}) lançado${total ? `: ${duracaoCurta(total)}` : ""}${notaFinal ? `, ${notaFinal}` : ""}${soma}.${aviso}` };
    }
    case "registrar_dieta": {
      quadro.updateDailyLog(hoje, { dietPct: acao.percentual });
      return { ok: true, mensagem: "Dieta de hoje registrada." };
    }
    case "marcar_desejo_comprado": {
      // Quem pede para marcar procura entre os que faltam; quem pede para desfazer, entre os já comprados.
      const achou = acharDesejoPeloNome(quadro.shoppingItems, acao.produto, acao.desfazer);
      if ("opcoes" in achou) {
        return {
          ok: false,
          mensagem: achou.opcoes.length
            ? `Há mais de um parecido com "${acao.produto}": ${achou.opcoes.map((i) => i.name).join(", ")}. Diga qual.`
            : `Não achei "${acao.produto}" na lista de desejos${acao.desfazer ? " entre os já comprados" : " entre os que faltam comprar"}.`,
        };
      }
      quadro.toggleShoppingBought(achou.item.id, !acao.desfazer);
      return { ok: true, mensagem: acao.desfazer ? `"${achou.item.name}" voltou para "para comprar".` : `"${achou.item.name}" marcado como comprado (continua na lista, em "Já comprados").` };
    }
    case "repor_dispensa": {
      // Remédio e saúde nunca passam pela IA: não repõe por aqui.
      const candidatos = quadro.pantryItems.filter((i) => !ehRemedioOuSaude(i));
      const item = acharUmItemPeloNome(candidatos, acao.item);
      if (!item) return { ok: false, mensagem: `Não achei "${acao.item}" na dispensa (ou há mais de um parecido). Abra a Dispensa para ajustar.` };
      quadro.updatePantryItem(item.id, aposComprar(item, acao.quantidade));
      const lembrete = lembreteDeCompraPendente(quadro.reminders, item.name);
      if (lembrete) quadro.completeReminder(lembrete.id);
      return { ok: true, mensagem: `"${item.name}" voltou para a dispensa${lembrete ? " e o lembrete de compra foi concluído" : ""}.` };
    }
    case "atualizar_dispensa": {
      const candidatos = quadro.pantryItems.filter((i) => !ehRemedioOuSaude(i));
      const item = acharUmItemPeloNome(candidatos, acao.item);
      if (!item) return { ok: false, mensagem: `Não achei "${acao.item}" na dispensa (ou há mais de um parecido). Abra a Dispensa para ajustar.` };
      const novo = aposAjuste(item, { quantidade: acao.quantidade, consumido: acao.consumido, situacao: acao.situacao });
      quadro.updatePantryItem(item.id, novo);
      const un = item.unit === "%" ? "%" : item.unit ? ` ${item.unit}` : "";
      const estado = novo.status === "out" ? " (acabou)" : novo.status === "low" ? " (acabando)" : "";
      return { ok: true, mensagem: `"${item.name}": agora ${novo.quantity}${un}${estado}.` };
    }
    case "anotar": {
      const id = quadro.addQuickNote(acao.texto, { tag: acao.etiqueta ?? undefined });
      return id ? { ok: true, mensagem: "Guardei em Anotações, para você revisar depois." } : { ok: false, mensagem: "Não consegui guardar a anotação." };
    }
    case "adicionar_na_dispensa": {
      let criados = 0;
      const jaTinha: string[] = [];
      for (const i of acao.itens) {
        if (acharUmItemPeloNome(quadro.pantryItems, i.nome)?.name.toLowerCase() === i.nome.toLowerCase()) {
          jaTinha.push(i.nome);
          continue;
        }
        quadro.addPantryItem(i.nome, {
          quantity: i.quantidade,
          unit: i.unidade,
          place: i.onde,
          category: i.categoria,
          status: i.situacao,
          expiresOn: i.validade,
        });
        criados++;
      }
      const resto = jaTinha.length ? ` Já estavam lá: ${jaTinha.join(", ")}.` : "";
      return criados > 0 ? { ok: true, mensagem: `${criados} ${criados === 1 ? "item entrou" : "itens entraram"} na Dispensa.${resto}` } : { ok: false, mensagem: `Nada novo para a Dispensa.${resto}` };
    }
    case "adicionar_frase_metanoia": {
      const id = quadro.addMetanoiaFrase({ texto: acao.texto, autor: acao.autor, fonte: acao.fonte, tipo: acao.ehPergunta ? "pergunta" : "frase", origem: "minha" });
      return id
        ? { ok: true, mensagem: `${acao.ehPergunta ? "Pergunta" : "Frase"} lançada na Metanoia${acao.autor ? ` (${acao.autor})` : ""}.` }
        : { ok: false, mensagem: "Essa já está na Metanoia (ou não consegui gravar)." };
    }
    case "resolver_feedback": {
      const r = acharFeedback(quadro.feedbacks, { numero: acao.numero, trecho: acao.trecho }, acao.reabrir);
      if ("erro" in r) return { ok: false, mensagem: r.erro };
      const ok = await quadro.marcarFeedback(r.feedback.id, !acao.reabrir);
      const resumo = r.feedback.texto.replace(/\s+/g, " ").slice(0, 60);
      return ok
        ? { ok: true, mensagem: `Feedback "${resumo}${r.feedback.texto.length > 60 ? "…" : ""}" ${acao.reabrir ? "voltou para a resolver" : "marcado como resolvido"}.` }
        : { ok: false, mensagem: "Não consegui atualizar o feedback agora (só a conta do dono pode)." };
    }
    case "adicionar_manutencao": {
      // O bem: o que já existe com esse nome; se não existe, cria (só depois do OK dele no cartão).
      const alvoBem = semAcento(acao.bem);
      const bem =
        quadro.maintenanceAssets.find((a) => semAcento(a.name) === alvoBem) ??
        quadro.maintenanceAssets.find((a) => semAcento(a.name).includes(alvoBem) || alvoBem.includes(semAcento(a.name)));
      let bemId = bem?.id ?? null;
      let criouBem = false;
      if (!bemId) {
        bemId = await quadro.addMaintenanceAsset(acao.bem, acao.tipoDoBem);
        if (!bemId) return { ok: false, mensagem: `Não consegui criar o bem "${acao.bem}" na Manutenção.` };
        criouBem = true;
      }
      const nomeDoBem = bem?.name ?? acao.bem;
      const alvoItem = semAcento(acao.item);
      const repetido = quadro.maintenanceItems.some((i) => i.assetId === bemId && semAcento(i.name) === alvoItem);
      if (repetido) return { ok: false, mensagem: `"${acao.item}" já está na Manutenção de ${nomeDoBem}.` };
      const itemId = await quadro.addMaintenanceItem(bemId, acao.item, acao.intervaloMeses, acao.intervaloKm);
      if (!itemId) return { ok: false, mensagem: "Não consegui adicionar o item de manutenção." };
      if (acao.ultimaVez) quadro.registerMaintenanceService(itemId, acao.ultimaVez, null, null, "");
      return {
        ok: true,
        mensagem: `"${acao.item}" entrou na Manutenção de ${nomeDoBem}${criouBem ? " (bem novo)" : ""}${acao.ultimaVez ? ", com a última vez registrada" : ""}.`,
      };
    }
    case "ajustar_plano_de_estudo": {
      const alvo = semAcento(acao.plano);
      const plano =
        quadro.studyPlans.find((p) => semAcento(p.name) === alvo) ??
        quadro.studyPlans.find((p) => semAcento(p.name).includes(alvo) || alvo.includes(semAcento(p.name)));
      if (!plano) return { ok: false, mensagem: `Não achei o plano de estudo "${acao.plano}".` };
      const patch: Partial<StudyPlan> = {};
      if (acao.horasTotais !== null) patch.totalMinutes = Math.round(acao.horasTotais * 60);
      if (acao.minutosPorSessao !== null) patch.sessionMinutes = acao.minutosPorSessao;
      if (acao.prazo) patch.deadline = acao.prazo;
      if (acao.diasDaSemana) patch.weekDays = acao.diasDaSemana;
      quadro.updateStudyPlan(plano.id, patch);
      if (!acao.redistribuir) return { ok: true, mensagem: `Plano "${plano.name}" ajustado.` };
      // As sessões feitas e o tempo registrado ficam: só o que ainda não foi feito é refeito.
      const n = await quadro.generateStudySessions(plano.id);
      return { ok: true, mensagem: `Plano "${plano.name}" ajustado${n > 0 ? `; ${n} sessões futuras refeitas na agenda` : ""}.` };
    }
  }
}

/** A ação já validada volta ao formato de entrada da ferramenta, para passar de novo pelo mesmo validador. */
function converterParaEntrada(a: AcaoProposta): Record<string, unknown> {
  switch (a.tipo) {
    case "mapa_de_proposito":
      return { ...a };
    case "criar_lembrete":
      return { titulo: a.titulo, data: a.data, hora: a.hora, observacao: a.observacao ?? undefined, no_whatsapp: a.whatsapp };
    case "criar_tarefa":
      return { titulo: a.titulo, data: a.data ?? undefined, hora: a.hora ?? undefined, prioridade: a.prioridade ?? undefined, observacao: a.observacao ?? undefined };
    case "anotar_gasto":
      return { checklist: a.checklist, descricao: a.descricao, valor_reais: a.valorCentavos / 100, data: a.data ?? undefined };
    case "adicionar_aniversario":
      return {
        nome: a.nome,
        dia: a.dia,
        mes: a.mes,
        ano: a.ano ?? undefined,
        categoria: a.categoria,
        telefone: a.telefone ?? undefined,
        lembrar_no_whatsapp: a.lembrarNoWhatsapp,
      };
    case "lembrete_de_aniversario":
      return { nome: a.nome, lembrar: a.lembrar ?? undefined, whatsapp: a.whatsapp ?? undefined };
    case "marcar_tarefa_feita":
      return { titulo: a.titulo, data: a.data ?? undefined };
    case "criar_reuniao":
      return { titulo: a.titulo, cliente: a.cliente ?? undefined, data: a.data, hora: a.hora ?? undefined, no_whatsapp: a.whatsapp };
    case "anotar_em_tarefa":
      return { titulo: a.titulo, data: a.data ?? undefined, texto: a.texto };
    case "anotar_em_checklist":
      return { checklist: a.checklist, texto: a.texto };
    case "registrar_humor":
      return { nivel: a.nivel, emocao: a.emocao ?? undefined };
    case "registrar_sono":
      return { dormiu: a.dormiu ?? undefined, acordou: a.acordou ?? undefined };
    case "registrar_agua":
      return { ml: a.ml };
    case "registrar_habito":
      return { nome: a.nome, minutos: a.minutos ?? undefined, anotacao: a.anotacao ?? undefined, opcao_nova: a.novaOpcao, data: a.data ?? undefined };
    case "registrar_dieta":
      return { percentual: a.percentual };
    case "marcar_desejo_comprado":
      return { produto: a.produto, desfazer: a.desfazer || undefined };
    case "repor_dispensa":
      return { item: a.item, quantidade: a.quantidade ?? undefined };
    case "atualizar_dispensa":
      return { item: a.item, quantidade: a.quantidade ?? undefined, consumido: a.consumido ?? undefined, situacao: a.situacao ?? undefined };
    case "anotar":
      return { texto: a.texto, etiqueta: a.etiqueta ?? undefined };
    case "adicionar_na_dispensa":
      return {
        itens: a.itens.map((i) => ({
          nome: i.nome,
          quantidade: i.quantidade,
          unidade: i.unidade || undefined,
          onde: i.onde || undefined,
          categoria: i.categoria || undefined,
          situacao: i.situacao,
          validade: i.validade ?? undefined,
        })),
      };
    case "adicionar_frase_metanoia":
      return { texto: a.texto, autor: a.autor ?? undefined, fonte: a.fonte ?? undefined, pergunta: a.ehPergunta };
    case "resolver_feedback":
      return { numero: a.numero ?? undefined, trecho: a.trecho ?? undefined, reabrir: a.reabrir };
    case "adicionar_manutencao":
      return {
        item: a.item,
        bem: a.bem,
        tipo_do_bem: a.tipoDoBem,
        intervalo_meses: a.intervaloMeses ?? undefined,
        intervalo_km: a.intervaloKm ?? undefined,
        ultima_vez: a.ultimaVez ?? undefined,
      };
    case "ajustar_plano_de_estudo":
      return {
        plano: a.plano,
        horas_totais: a.horasTotais ?? undefined,
        minutos_por_sessao: a.minutosPorSessao ?? undefined,
        prazo: a.prazo ?? undefined,
        dias_da_semana: a.diasDaSemana ?? undefined,
        redistribuir: a.redistribuir,
      };
  }
}

export { descreverAcao };

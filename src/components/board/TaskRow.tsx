"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useBoardCtx } from "./board-context";
import { useClampedPopoverPos } from "@/lib/board/use-clamped-popover-pos";
import { tagsParaCompromisso } from "@/lib/board/reunioes";
import { AttachmentsButton } from "./AttachmentsButton";
import { TimerButton } from "./TimerButton";
import { StatusPicker } from "./StatusPicker";
import { MinutesPicker, TimePicker } from "./TimePicker";
import { NoteField } from "./NoteField";
import {
  BellIcon,
  BoltIcon,
  BookOpenIcon,
  ClockIcon,
  CommentIcon,
  DragGripIcon,
  DuplicateIcon,
  EraserIcon,
  FlagIcon,
  ChecklistIcon,
  CheckIcon,
  FolderIcon,
  HashIcon,
  PaperclipIcon,
  PlayCircleIcon,
  CalendarCheckIcon,
  ChevronIcon,
  RepeatIcon,
  ShieldWarningIcon,
  FollowIcon,
  TagIcon,
  TrashIcon,
  UserIcon,
  UsersGroupIcon,
  WarningIcon,
  WeekIcon,
  WhatsAppIcon,
} from "./icons";
import { DAY_NAMES, fmtDayMonth, fmtShortDate, fmtTempoCurto, todayISO } from "@/lib/date-utils";
import { REMINDER_ALERT_PRESETS, minutosDoPersonalizado, rotuloDoAviso } from "@/lib/board/reminder-alerts";
import { minutosDigitados } from "@/lib/board/conta-em";
import { taskEntriesOf } from "@/lib/board/task-time";
import { PostponeModal } from "./PostponeModal";
import { ToggleSwitch } from "./ToggleSwitch";
import { countOpenChecklistItems } from "@/lib/rich-text";
import { convidadosInvalidos, separarConvidados } from "@/lib/convidados";
import { CATEGORY_LABEL, faltaTagReuniao, isMeetingTask, type Category, type Priority, type Repeat, type Task } from "@/lib/types";
import { oZapVaiSair } from "@/lib/board/reminder-alerts";
import type { TaskEditFields } from "@/lib/board/use-board";
import { DateField } from "./DateField";

const CATEGORIES = Object.keys(CATEGORY_LABEL) as Category[];
const PRIORITIES: { v: Priority; l: string }[] = [
  { v: "alta", l: "Alta" },
  { v: "media", l: "Média" },
  { v: "baixa", l: "Baixa" },
];
const REPEATS: { v: Repeat; l: string }[] = [
  { v: "none", l: "Não repete" },
  { v: "daily", l: "Todo dia" },
  { v: "weekly", l: "Toda semana" },
  { v: "monthly", l: "Mensalmente" },
  { v: "yearly", l: "Anualmente" },
];

function isOverdue(t: Task) {
  return !t.done && t.date && t.date < todayISO();
}

function quickTitle(val: number) {
  if (val > 0) return `Velocidade ${val}/3 — clique num raio pra mudar, ou no mesmo pra tirar.`;
  return "Marcar velocidade de execução (1 a 3 raios)";
}

function QuickBolts({ value, onSet }: { value: number; onSet: (v: 0 | 1 | 2 | 3) => void }) {
  return (
    <div className="quick-bolts" title={quickTitle(value)}>
      {([1, 2, 3] as const).map((n) => (
        <button
          key={n}
          type="button"
          className={"quick-bolt" + (n <= value ? " filled" : "")}
          aria-label={`Velocidade ${n}`}
          onClick={(e) => {
            e.stopPropagation();
            onSet(n === value ? 0 : n);
          }}
        >
          <BoltIcon filled={n <= value} />
        </button>
      ))}
    </div>
  );
}

// Alterna a categoria clicada: se já era a 1ª ou 2ª, tira (promovendo a 2ª pra
// 1ª quando a 1ª sai); se não tinha nenhuma, vira a 1ª; se já tinha as duas,
// substitui a 2ª pela nova escolha.
function categoryToggleResult(
  category: Category,
  category2: Category | null,
  c: Category
): { category: Category; category2: Category | null } {
  if (category === c) return { category: category2 ?? "sem_categoria", category2: null };
  if (category2 === c) return { category, category2: null };
  if (category === "sem_categoria") return { category: c, category2: null };
  return { category, category2: c };
}

function CategoryMenu({
  anchorRect,
  category,
  category2,
  onToggle,
  onClose,
}: {
  anchorRect: DOMRect;
  category: Category;
  category2: Category | null;
  onToggle: (c: Category) => void;
  onClose: () => void;
}) {
  const { board } = useBoardCtx();
  const ref = useRef<HTMLDivElement>(null);
  const pos = useClampedPopoverPos(anchorRect, ref);

  useEffect(() => {
    function onDocPointerDown(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    }
    window.addEventListener("mousedown", onDocPointerDown);
    return () => window.removeEventListener("mousedown", onDocPointerDown);
  }, [onClose]);

  return createPortal(
    <div className="status-menu" ref={ref} style={{ top: pos.top, left: pos.left }}>
      {CATEGORIES.filter((c) => c !== "sem_categoria").map((c) => {
        const cfg = board.state.settings.tagColors[c];
        const order = c === category ? 1 : c === category2 ? 2 : null;
        return (
          <button
            type="button"
            key={c}
            className={"status-menu-item" + (order ? " active" : "")}
            onClick={() => onToggle(c)}
          >
            <span className="status-menu-dot" style={{ background: cfg.hex }} />
            {CATEGORY_LABEL[c]}
            {order && <span className="category-order-badge">{order}</span>}
          </button>
        );
      })}
    </div>,
    document.body
  );
}

function CategoryChipVisual({ category }: { category: Category }) {
  const { board } = useBoardCtx();
  if (category === "sem_categoria") {
    return (
      <span className="chip chip-warning">
        <WarningIcon /> Sem categoria
      </span>
    );
  }
  const cfg = board.state.settings.tagColors[category];
  const style = { background: hexToRgba(cfg.hex, cfg.alpha), color: cfg.hex };
  return (
    <span className="chip" style={style}>
      {CATEGORY_LABEL[category]}
    </span>
  );
}

export function CategoryChip({ category }: { category: Category }) {
  return <CategoryChipVisual category={category} />;
}

// Escolha de até 2 categorias num clique só: abre um menu com todas, marcando
// 1/2 conforme a ordem escolhida — usado na linha compacta e na edição.
export function CategoryPicker({
  category,
  category2,
  onChange,
}: {
  category: Category;
  category2: Category | null;
  onChange: (category: Category, category2: Category | null) => void;
}) {
  const [anchorRect, setAnchorRect] = useState<DOMRect | null>(null);

  function toggle(c: Category) {
    const next = categoryToggleResult(category, category2, c);
    onChange(next.category, next.category2);
  }

  return (
    <>
      <button
        type="button"
        className="category-picker-btn"
        title="Categorias (até 2) — clique pra escolher"
        onClick={(e) => {
          e.stopPropagation();
          setAnchorRect(anchorRect ? null : e.currentTarget.getBoundingClientRect());
        }}
      >
        <CategoryChipVisual category={category} />
        {category2 && <CategoryChipVisual category={category2} />}
      </button>
      {anchorRect && (
        <CategoryMenu
          anchorRect={anchorRect}
          category={category}
          category2={category2}
          onToggle={toggle}
          onClose={() => setAnchorRect(null)}
        />
      )}
    </>
  );
}

/**
 * Tipo da tarefa: um por tarefa. As opções são os hábitos e os blocos do dia a dia, para onde vai o tempo dela.
 */
export function TipoPicker({ taskId }: { taskId: string }) {
  const { board } = useBoardCtx();
  const [anchorRect, setAnchorRect] = useState<DOMRect | null>(null);
  const t = board.state.tasks.find((x) => x.id === taskId);
  const marcado = t?.habitId
    ? board.state.habits.find((h) => h.id === t.habitId)
    : board.state.fixedBlocks.find((b) => b.id === t?.blockId);

  return (
    <>
      <button
        type="button"
        className={"category-picker-btn tipo-picker-btn" + (marcado ? "" : " vazio")}
        title="Tipo — clique pra escolher"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setAnchorRect(anchorRect ? null : e.currentTarget.getBoundingClientRect());
        }}
      >
        <span className="chip chip-tipo">{marcado?.name ?? "Nenhum"}</span>
      </button>
      {anchorRect && <TipoMenu anchorRect={anchorRect} taskId={taskId} marcadoId={marcado?.id ?? ""} onClose={() => setAnchorRect(null)} />}
    </>
  );
}

function TipoMenu({ anchorRect, taskId, marcadoId, onClose }: { anchorRect: DOMRect; taskId: string; marcadoId: string; onClose: () => void }) {
  const { board } = useBoardCtx();
  const ref = useRef<HTMLDivElement>(null);
  const pos = useClampedPopoverPos(anchorRect, ref);
  const porOrdem = <T extends { order: number }>(lista: T[]) => [...lista].sort((a, b) => a.order - b.order);
  const opcoes = [
    { id: "", name: "Nenhum", habitId: null, blockId: null },
    ...porOrdem(board.state.habits).map((i) => ({ id: i.id, name: i.name, habitId: i.id, blockId: null })),
    ...porOrdem(board.state.fixedBlocks).map((i) => ({ id: i.id, name: i.name, habitId: null, blockId: i.id })),
  ];

  useEffect(() => {
    function onDocPointerDown(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    }
    window.addEventListener("mousedown", onDocPointerDown);
    return () => window.removeEventListener("mousedown", onDocPointerDown);
  }, [onClose]);

  return createPortal(
    <div className="status-menu tipo-menu" ref={ref} style={{ top: pos.top, left: pos.left }}>
      {opcoes.map((o) => (
        <button
          type="button"
          key={o.id || "nenhum"}
          className={"status-menu-item" + (marcadoId === o.id ? " active" : "")}
          aria-pressed={marcadoId === o.id}
          onClick={(e) => {
            e.stopPropagation();
            board.setContaEm(taskId, o.habitId, o.blockId);
            onClose();
          }}
        >
          {o.name}
          {marcadoId === o.id && <CheckIcon />}
        </button>
      ))}
      {opcoes.length === 1 && <div className="hint-text tipo-menu-dica">Cadastre hábitos ou blocos em Configurações para ter tipos.</div>}
    </div>,
    document.body
  );
}

function hexToRgba(hex: string, alpha: number) {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const r = parseInt(full.substring(0, 2), 16) || 153;
  const g = parseInt(full.substring(2, 4), 16) || 153;
  const b = parseInt(full.substring(4, 6), 16) || 153;
  return `rgba(${r},${g},${b},${alpha})`;
}

export function priorityColor(p: Priority) {
  return p === "alta" ? "var(--flag-alta)" : p === "media" ? "var(--flag-media)" : "var(--flag-baixa)";
}

export function priorityLabel(p: Priority) {
  return p === "alta" ? "Alta prioridade" : p === "media" ? "Média prioridade" : "Baixa prioridade";
}

export function nextPriority(p: Priority): Priority {
  if (p === "media") return "alta";
  if (p === "alta") return "baixa";
  return "media";
}

interface TaskRowProps {
  task: Task;
  draggable: boolean;
  onDragStart?: (id: string) => void;
  onDragOverRow?: (id: string) => void;
  onDrop?: () => void;
  onDragEnd?: () => void;
  dragging?: boolean;
  dropTarget?: boolean;
  gridTemplate: string;
  position?: number; // quando definido, mostra 1/2/3... no lugar dos pontinhos de arrastar (ex.: etapas de um Projeto)
}

export function TaskRow({
  task: t,
  draggable,
  onDragStart,
  onDragOverRow,
  onDrop,
  onDragEnd,
  dragging,
  dropTarget,
  gridTemplate,
  position,
}: TaskRowProps) {
  const { board, askScope, askConfirm, openProject, setSortByPriority, focusRequest, consumeFocusRequest } = useBoardCtx();
  const [editing, setEditing] = useState(false);
  // O lembrete da tarefa interessa duas vezes: pra mostrar o sininho e pra
  // dizer se o zap vai sair. Ele pediu os dois selos juntos *"assim como mostra
  // o sininho... mostra o íconezinho do WhatsApp também pequenininho, que a
  // gente tem uma leitura rápida de como está configurada essa task"*.
  const lembreteDaTarefa = board.state.reminders.find((r) => r.taskId === t.id) ?? null;
  const hasReminder = lembreteDaTarefa !== null;
  // Mesma regra da lista de lembretes: só pinta se a mensagem realmente sai.
  // Um selo que aparece por estar "marcado" mentiria, porque sem antecedência o
  // motor nunca pega a linha.
  const zapDaTarefaVaiSair = lembreteDaTarefa !== null && oZapVaiSair(lembreteDaTarefa);
  const hasAttachment = board.state.attachmentKeys.has(`task:${t.id}`);
  // Tópico em aberto é caixinha não marcada na observação — vale pra qualquer
  // tarefa, não só reunião (antes só reunião mostrava o selo).
  const openTopics = countOpenChecklistItems(t.note);
  const isMeeting = isMeetingTask(t);
  const adiamentos = board.state.taskPostponements.filter((p) => p.taskId === t.id).length;

  useEffect(() => {
    if (focusRequest?.kind === "task" && focusRequest.id === t.id) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reagindo a um pedido de foco vindo da busca (sistema externo)
      setEditing(true);
      consumeFocusRequest("task", t.id);
    }
  }, [focusRequest, consumeFocusRequest, t.id]);

  useEffect(() => {
    if (!editing) return;
    document.querySelector(`[data-id="${t.id}"]`)?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [editing, t.id]);

  if (editing) {
    return <TaskEditRow task={t} onDone={() => setEditing(false)} />;
  }

  function handleDelete(e: React.MouseEvent) {
    e.stopPropagation();
    function doDelete(scope: "esta" | "proximas" | "todas" | null) {
      board.deleteTask(t.id, scope);
    }
    if (t.seriesId) {
      askScope("Essa tarefa faz parte de uma repetição. Apagar:", doDelete);
    } else if (t.projectId) {
      const project = board.state.projects.find((p) => p.id === t.projectId);
      askConfirm(
        `Essa tarefa está dentro do projeto "${project?.name ?? "sem nome"}". Tem certeza que deseja apagá-la?`,
        () => doDelete(null),
        <FolderIcon />
      );
    } else {
      askConfirm(`Excluir a tarefa "${t.title}"? Essa ação não pode ser desfeita.`, () => doDelete(null));
    }
  }

  const itemQueConta = t.habitId
    ? board.state.habits.find((h) => h.id === t.habitId)
    : board.state.fixedBlocks.find((b) => b.id === t.blockId);
  const semTempo = !minutosDigitados(t) && taskEntriesOf(board.state, t.id).every((e) => e.seconds <= 0);

  return (
    <div
      className={
        "task-row" +
        (t.done ? " done" : "") +
        (t.cancelled ? " cancelled" : "") +
        (t.challenging && !t.done ? " challenging" : "") +
        (t.isEvent && !t.done ? " is-event" : "") +
        (isOverdue(t) ? " overdue" : "") +
        (dragging ? " dragging" : "") +
        (dropTarget ? " drop-target" : "")
      }
      style={{ gridTemplateColumns: gridTemplate }}
      draggable={draggable}
      data-id={t.id}
      onDragStart={() => onDragStart?.(t.id)}
      onDragOver={(e) => {
        e.preventDefault();
        onDragOverRow?.(t.id);
      }}
      onDrop={(e) => {
        e.preventDefault();
        onDrop?.();
      }}
      onDragEnd={() => onDragEnd?.()}
    >
      <span className="row-lead-cell">
        {position !== undefined ? (
          <span className="task-row-order" title="Arraste pra reordenar">
            <DragGripIcon />
            <span className="task-row-order-num mono">{position}</span>
          </span>
        ) : (
          <span
            className={"drag-handle" + (draggable ? "" : " disabled")}
            title={
              draggable
                ? "Arraste pra reordenar"
                : "Com \u26a1 Rápidas primeiro ou \u2691 Por prioridades ligado, a posição de algumas tarefas vem da regra — as outras continuam livres pra arrastar"
            }
          >
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i} />
            ))}
          </span>
        )}
        {t.projectId && (
          <button
            type="button"
            className="task-project-folder"
            title="Tarefa de um projeto — clique pra abrir o projeto"
            onClick={(e) => {
              e.stopPropagation();
              openProject(t.projectId!);
            }}
          >
            <FolderIcon filled />
          </button>
        )}
      </span>
      <StatusPicker
        statuses={board.state.taskStatuses}
        currentId={t.statusId}
        onSelect={(statusId) => board.setTaskStatus(t.id, statusId)}
      />
      <QuickBolts value={t.quick || 0} onSet={(v) => board.setQuick(t.id, v)} />
      <div className="row-desc-cell">
        <button type="button" className="row-title" title={t.title} onClick={() => setEditing(true)}>
          {t.title}
        </button>
        {(t.cancelled || t.isEvent || (itemQueConta && t.done && semTempo) || t.client || t.challenging || t.follows || openTopics > 0 || hasReminder || t.note.trim() || hasAttachment) && (
          <span className="row-badges">
            {t.cancelled && (
              <span className="task-badge task-cancelada-badge" title="Cancelada. Saiu da agenda do Google e os convidados foram avisados.">
                Cancelada
              </span>
            )}
            {/* Só o ícone: o horário já aparece do lado do sininho, e repetir
                o mesmo 15:00 duas vezes na linha é ruído. */}
            {t.isEvent && (
              <span className="task-badge task-event-badge" title="Evento — compromisso com hora marcada">
                <CalendarCheckIcon />
              </span>
            )}
            {/* Compromisso sem a tag Reunião nem Evento: ele entra na tela Reuniões do mesmo jeito,
                mas a linha avisa e um clique escolhe qual é (workshop é Evento, não Reunião). */}
            {faltaTagReuniao(t) && (
              <span className="task-badge task-falta-reuniao" title="Compromisso sem tag. Escolha: Reunião ou Evento.">
                <UsersGroupIcon />
                <span className="task-client-name">falta a tag:</span>
                {(["reuniao", "evento"] as const).map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    className="falta-tag-opcao"
                    onClick={(e) => {
                      e.stopPropagation();
                      const nova = tagsParaCompromisso(t, tag);
                      const aplicar = () => board.setCategory(t.id, nova.category, nova.category2);
                      if (nova.trocaDe) {
                        askConfirm(`Trocar a tag "${CATEGORY_LABEL[nova.trocaDe]}" por "${CATEGORY_LABEL[tag]}" em "${t.title}"?`, aplicar);
                      } else {
                        aplicar();
                      }
                    }}
                  >
                    {CATEGORY_LABEL[tag]}
                  </button>
                ))}
              </span>
            )}
            {/* Mesma pílula do cliente, mas com livrinho e em amarelo: olhando o
                dia ele vê de relance que ali tem hora marcada pra estudar. */}
            {t.studyPlanId && (
              <span className="task-badge task-study-badge" title="Sessão de um plano de estudo">
                <BookOpenIcon />
                <span className="task-client-name">Plano de estudo</span>
              </span>
            )}
            {/* Concluída sem tempo nenhum: o dia fica marcado no hábito, mas sem horas. Pergunta aqui mesmo. */}
            {itemQueConta && t.done && semTempo && (
              <span className="task-badge task-conta-tempo" onClick={(e) => e.stopPropagation()}>
                <span>quanto tempo?</span>
                <MinutesPicker minutes={null} placeholder="hh:mm" onChange={(m) => m > 0 && board.setDurationMin(t.id, m)} />
              </span>
            )}
            {t.follows && (
              <span className="task-badge task-follow-badge" title="O FARO está rastreando esta tarefa">
                <FollowIcon />
              </span>
            )}
            {t.client && (
              <span className="task-badge task-client-badge" title={`Cliente: ${t.client}`}>
                <UserIcon />
                <span className="task-client-name">{t.client}</span>
              </span>
            )}
            {t.challenging && (
              <span
                className="task-badge task-challenging-badge"
                title={
                  adiamentos > 0
                    ? `Tarefa desafiadora — já adiada ${adiamentos}x`
                    : "Tarefa desafiadora — dessa você não corre"
                }
              >
                <ShieldWarningIcon />
                {adiamentos > 0 ? ` ${adiamentos}x` : ""}
              </span>
            )}
            {openTopics > 0 && (
              <span
                className="task-badge task-pautas-badge"
                title={
                  isMeeting
                    ? `${openTopics} pauta(s) em aberto nessa reunião`
                    : `${openTopics} tópico(s) em aberto nessa tarefa`
                }
              >
                {isMeeting ? <UsersGroupIcon /> : <ChecklistIcon />} {openTopics}
              </span>
            )}
            {hasReminder && (
              <span className="task-badge task-reminder-badge" title="Tarefa com lembrete">
                <BellIcon filled />
              </span>
            )}
            {zapDaTarefaVaiSair && (
              <span className="task-badge task-zap-badge" title="Avisa no WhatsApp">
                <WhatsAppIcon filled />
              </span>
            )}
            {t.note.trim() && (
              <span className="task-badge task-note-badge" title="Observação na tarefa">
                <CommentIcon />
              </span>
            )}
            {hasAttachment && (
              <span className="task-badge task-attachment-badge" title="Tarefa com anexo">
                <PaperclipIcon />
              </span>
            )}
          </span>
        )}
        {t.time && <span className="row-time mono">{t.time}</span>}
        {(t.endDate || t.endTime) && (
          <span className="row-time mono row-end-range" title="Data/hora de término">
            → {t.endDate && t.endDate !== t.date ? fmtDayMonth(t.endDate) : ""}
            {t.endTime ? ` ${t.endTime}` : ""}
          </span>
        )}
      </div>
      <div className="row-category-cell">
        {t.seriesId && (
          <span className="flag" title="Tarefa recorrente">
            <RepeatIcon />
          </span>
        )}
        <CategoryPicker
          category={t.category}
          category2={t.category2}
          onChange={(category, category2) => board.setCategory(t.id, category, category2)}
        />
      </div>
      <div className="row-type-cell">
        <TipoPicker taskId={t.id} />
      </div>
      <button
        type="button"
        className="flag flag-btn"
        title={`${priorityLabel(t.priority)} — clique pra mudar`}
        onClick={(e) => {
          e.stopPropagation();
          const proxima = nextPriority(t.priority);
          board.setPriority(t.id, proxima);
          // Marcou uma prioridade diferente da padrão: o filtro "Por prioridades" liga e mostra elas primeiro.
          if (proxima !== "media") setSortByPriority(true);
        }}
      >
        <FlagIcon color={priorityColor(t.priority)} />
      </button>
      <TimerButton kind="task" id={t.id} logDate={todayISO()} />
      <button
        className="icon-btn"
        type="button"
        title="Copiar tarefa"
        onClick={(e) => {
          e.stopPropagation();
          board.duplicateTask(t.id);
        }}
      >
        <DuplicateIcon />
      </button>
      <button className="icon-btn danger-hover" type="button" title="Excluir" onClick={handleDelete}>
        <TrashIcon />
      </button>
    </div>
  );
}

interface TaskWhenFields {
  date: string | null;
  time: string;
  endDate: string | null;
  endTime: string | null;
}

// Um menu só pro "quando" da tarefa: início (data + hora) e fim (data + hora)
// juntos, em vez de 4 campos soltos espalhados pelo formulário.
/** O bloco único de "quando": início, duração, fim e o lembrete que avisa dele (sempre na data e hora do início). */
interface TaskWhenBlock extends TaskWhenFields {
  durationMin: number | null;
  /** Minutos antes de avisar; 0 = no horário; null = sem lembrete. */
  aviso: number | null;
  /** Avisos a mais (minutos antes), além do principal. */
  extras: number[];
  zap: boolean;
  /** Sininho: avisa dentro do app. O push no celular chega de qualquer jeito. */
  sino: boolean;
  repeat: Repeat;
  weekDays: number[];
}

const REPETICOES: { v: Repeat; l: string }[] = [
  { v: "none", l: "Não repete" },
  { v: "daily", l: "Todo dia" },
  { v: "weekly", l: "Toda semana" },
  { v: "monthly", l: "Todo mês" },
  { v: "yearly", l: "Todo ano" },
];
const REPETE_CURTO: Record<Repeat, string> = { none: "", daily: "todo dia", weekly: "toda semana", monthly: "todo mês", yearly: "todo ano" };

const PERSONALIZADO = "personalizado";

/** Escolha de quando avisar: atalhos prontos ou "Personalizado…" (número + minutos/horas/dias). */
function AvisoSeletor({ valor, onChange, comSemLembrete, rotulo }: { valor: number | null; onChange: (v: number | null) => void; comSemLembrete: boolean; rotulo: string }) {
  const ehAtalho = valor === null || REMINDER_ALERT_PRESETS.some((p) => p.v === valor);
  const [personalizando, setPersonalizando] = useState(!ehAtalho);
  const [num, setNum] = useState(() => (valor && !ehAtalho ? String(valor % 1440 === 0 ? valor / 1440 : valor % 60 === 0 ? valor / 60 : valor) : ""));
  const [unidade, setUnidade] = useState<"min" | "h" | "dia">(() => (valor && !ehAtalho ? (valor % 1440 === 0 ? "dia" : valor % 60 === 0 ? "h" : "min") : "h"));
  function aplicar(n: string, u: "min" | "h" | "dia") {
    const min = minutosDoPersonalizado(Number(n.replace(",", ".")), u);
    if (min > 0) onChange(min);
  }
  return (
    <div className="aviso-seletor">
      <select
        className="reminder-repeat-select"
        aria-label={rotulo}
        value={personalizando ? PERSONALIZADO : valor === null ? "" : String(valor)}
        onChange={(e) => {
          const v = e.target.value;
          if (v === PERSONALIZADO) {
            setPersonalizando(true);
            if (num) aplicar(num, unidade);
            return;
          }
          setPersonalizando(false);
          onChange(v === "" ? null : Number(v));
        }}
      >
        {comSemLembrete && <option value="">Sem lembrete</option>}
        {REMINDER_ALERT_PRESETS.map((p) => (
          <option key={p.l} value={String(p.v ?? 0)}>
            {p.v === 0 ? "No horário" : p.l}
          </option>
        ))}
        <option value={PERSONALIZADO}>Personalizado…</option>
      </select>
      {personalizando && (
        <div className="aviso-personalizado">
          <input
            type="number"
            min={1}
            inputMode="decimal"
            className="reminder-repeat-select aviso-num"
            aria-label="Quanto tempo antes"
            placeholder="2"
            value={num}
            onChange={(e) => {
              setNum(e.target.value);
              aplicar(e.target.value, unidade);
            }}
          />
          <select
            className="reminder-repeat-select"
            aria-label="Unidade"
            value={unidade}
            onChange={(e) => {
              const u = e.target.value as "min" | "h" | "dia";
              setUnidade(u);
              if (num) aplicar(num, u);
            }}
          >
            <option value="min">minutos antes</option>
            <option value="h">horas antes</option>
            <option value="dia">dias antes</option>
          </select>
        </div>
      )}
    </div>
  );
}

function TaskWhenButton({ date, time, endDate, endTime, durationMin, aviso, extras, zap, sino, repeat, weekDays, onSave }: TaskWhenBlock & { onSave: (f: TaskWhenBlock) => void }) {
  const [anchorRect, setAnchorRect] = useState<DOMRect | null>(null);
  const open = anchorRect !== null;
  const [dateDraft, setDateDraft] = useState(date ?? "");
  const [timeDraft, setTimeDraft] = useState(time ?? "");
  const [endDateDraft, setEndDateDraft] = useState(endDate ?? "");
  const [endTimeDraft, setEndTimeDraft] = useState(endTime ?? "");
  const [durDraft, setDurDraft] = useState<number | null>(durationMin);
  const [avisoDraft, setAvisoDraft] = useState<number | null>(aviso);
  const [extrasDraft, setExtrasDraft] = useState<number[]>(extras);
  const [zapDraft, setZapDraft] = useState(zap);
  const [sinoDraft, setSinoDraft] = useState(sino);
  const [repeatDraft, setRepeatDraft] = useState<Repeat>(repeat);
  const [weekDraft, setWeekDraft] = useState<number[]>(weekDays);
  const [erro, setErro] = useState<string | null>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const popRef = useRef<HTMLDivElement>(null);
  const pos = useClampedPopoverPos(anchorRect, popRef);

  useEffect(() => {
    if (!open) return;
    function onDocPointerDown(e: MouseEvent) {
      if (popRef.current?.contains(e.target as Node) || btnRef.current?.contains(e.target as Node)) return;
      if ((e.target as HTMLElement).closest?.(".time-picker-pop")) return;
      setAnchorRect(null);
    }
    window.addEventListener("mousedown", onDocPointerDown);
    return () => window.removeEventListener("mousedown", onDocPointerDown);
  }, [open]);

  function toggleOpen(e: React.MouseEvent) {
    e.stopPropagation();
    if (open) {
      setAnchorRect(null);
      return;
    }
    setDateDraft(date ?? "");
    setTimeDraft(time ?? "");
    setEndDateDraft(endDate ?? "");
    setEndTimeDraft(endTime ?? "");
    setDurDraft(durationMin);
    setAvisoDraft(aviso);
    setExtrasDraft(extras);
    setZapDraft(zap);
    setSinoDraft(sino);
    setRepeatDraft(repeat);
    setWeekDraft(weekDays);
    setErro(null);
    if (btnRef.current) setAnchorRect(btnRef.current.getBoundingClientRect());
  }

  function save() {
    // O lembrete avisa sempre da data e hora do início: sem elas não há quando avisar.
    if (avisoDraft !== null && (!dateDraft || !timeDraft)) {
      setErro("Para lembrar, escolha a data e a hora de início.");
      return;
    }
    onSave({
      date: dateDraft || null,
      time: timeDraft,
      endDate: endDateDraft || null,
      endTime: endTimeDraft || null,
      durationMin: durDraft,
      aviso: avisoDraft,
      extras: avisoDraft !== null ? extrasDraft : [],
      zap: avisoDraft !== null && zapDraft,
      sino: sinoDraft,
      repeat: avisoDraft !== null && weekDraft.length === 0 ? repeatDraft : "none",
      weekDays: avisoDraft !== null && weekDraft.length < 7 ? [...weekDraft].sort((a, b) => a - b) : [],
    });
    setAnchorRect(null);
  }

  function clearAll() {
    setDateDraft("");
    setTimeDraft("");
    setEndDateDraft("");
    setEndTimeDraft("");
    setDurDraft(null);
    setAvisoDraft(null);
    setExtrasDraft([]);
    setZapDraft(false);
    setSinoDraft(true);
    setRepeatDraft("none");
    setWeekDraft([]);
  }

  const startLabel = date ? fmtDayMonth(date) + (time ? ` às ${time}` : "") : null;
  const endLabel = endDate || endTime
    ? `${endDate && endDate !== date ? fmtDayMonth(endDate) : ""}${endTime ? ` ${endTime}` : ""}`.trim()
    : null;
  const avisoLabel =
    aviso === null
      ? null
      : [aviso, ...extras].map((m) => (m === 0 ? "no horário" : rotuloDoAviso(m))).join(" e ").replace(/^/, "lembra ");
  const label =
    [
      startLabel,
      endLabel ? `até ${endLabel}` : null,
      durationMin ? fmtTempoCurto(durationMin * 60) : null,
      avisoLabel ? avisoLabel + (zap ? " + WhatsApp" : "") : null,
      aviso !== null && weekDays.length > 0 && weekDays.length < 7
        ? weekDays.map((d) => DAY_NAMES[d]).join(",")
        : aviso !== null && repeat !== "none"
          ? REPETE_CURTO[repeat]
          : null,
    ]
      .filter(Boolean)
      .join(" · ") || null;

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        className={"reminder-date-btn" + (label ? " has-date" : "")}
        title={label ?? "Definir data e horário"}
        onClick={toggleOpen}
      >
        <WeekIcon />
        <span className={label ? undefined : "reminder-date-empty"}>{label ?? "Sem data"}</span>
      </button>
      {open &&
        createPortal(
          <div className="daylog-popover" ref={popRef} style={{ top: pos.top, left: pos.left }}>
            <div className="edit-field">
              <span className="edit-field-label">Início</span>
              <div className="reminder-datetime-row">
                <DateField
                  autoFocus
                  ariaLabel="Data de início"
                  value={dateDraft}
                  onChange={setDateDraft}
                  onKeyDown={(e) => e.key === "Escape" && setAnchorRect(null)}
                />
                <TimePicker value={timeDraft} onChange={setTimeDraft} onClear={() => setTimeDraft("")} />
                <button
                  type="button"
                  className="icon-btn reminder-clear-btn"
                  disabled={!dateDraft && !timeDraft}
                  title="Limpar início"
                  onClick={() => {
                    setDateDraft("");
                    setTimeDraft("");
                  }}
                >
                  <EraserIcon />
                  <span className="reminder-clear-rotulo">Limpar</span>
                </button>
              </div>
            </div>
            <div className="edit-field">
              <span className="edit-field-label">Duração</span>
              <div className="reminder-datetime-row">
                <MinutesPicker minutes={durDraft} placeholder="Vazio" onChange={setDurDraft} onClear={() => setDurDraft(null)} />
              </div>
            </div>
            <div className="edit-field">
              <span className="edit-field-label">Fim (opcional — evento que passa de um dia)</span>
              <div className="reminder-datetime-row">
                <DateField ariaLabel="Data de fim" value={endDateDraft} onChange={setEndDateDraft} />
                <TimePicker value={endTimeDraft} onChange={setEndTimeDraft} onClear={() => setEndTimeDraft("")} />
                <button
                  type="button"
                  className="icon-btn reminder-clear-btn"
                  disabled={!endDateDraft && !endTimeDraft}
                  title="Limpar fim"
                  onClick={() => {
                    setEndDateDraft("");
                    setEndTimeDraft("");
                  }}
                >
                  <EraserIcon />
                  <span className="reminder-clear-rotulo">Limpar</span>
                </button>
              </div>
            </div>
            <div className="edit-field">
              <span className="edit-field-label">Lembrete (avisa da data e hora do início)</span>
              <AvisoSeletor
                key={String(avisoDraft === null) + String(open)}
                valor={avisoDraft}
                comSemLembrete
                rotulo="Quando lembrar"
                onChange={(v) => {
                  setAvisoDraft(v);
                  setErro(null);
                }}
              />
              {avisoDraft !== null &&
                extrasDraft.map((m, i) => (
                  <div className="aviso-extra" key={i}>
                    <AvisoSeletor
                      valor={m}
                      comSemLembrete={false}
                      rotulo={`Outro lembrete ${i + 1}`}
                      onChange={(v) => setExtrasDraft((cur) => cur.map((x, j) => (j === i ? (v ?? x) : x)))}
                    />
                    <button
                      type="button"
                      className="icon-btn"
                      title="Tirar este lembrete"
                      aria-label="Tirar este lembrete"
                      onClick={() => setExtrasDraft((cur) => cur.filter((_, j) => j !== i))}
                    >
                      ×
                    </button>
                  </div>
                ))}
              {avisoDraft !== null && extrasDraft.length < 4 && (
                <button
                  type="button"
                  className="btn btn-ghost aviso-mais"
                  onClick={() => setExtrasDraft((cur) => [...cur, cur.length === 0 ? 60 : 180])}
                >
                  + Adicionar outro lembrete
                </button>
              )}
              {avisoDraft !== null && (
                <div className="lembrete-config">
                  <div className="lembrete-canais">
                    <button
                      type="button"
                      className={"reminder-zap-opcao sino" + (sinoDraft ? " ativo" : "")}
                      aria-pressed={sinoDraft}
                      title="Avisa dentro do app. O aviso no celular (push) chega de qualquer jeito."
                      onClick={() => setSinoDraft((v) => !v)}
                    >
                      <BellIcon filled={sinoDraft} />
                      <span>Sininho</span>
                    </button>
                    <button type="button" className={"reminder-zap-opcao" + (zapDraft ? " ativo" : "")} aria-pressed={zapDraft} onClick={() => setZapDraft((v) => !v)}>
                      <WhatsAppIcon filled={zapDraft} />
                      <span>WhatsApp</span>
                    </button>
                  </div>
                  <select
                    className="reminder-repeat-select"
                    aria-label="O lembrete se repete?"
                    value={weekDraft.length > 0 ? "none" : repeatDraft}
                    disabled={weekDraft.length > 0}
                    title={weekDraft.length > 0 ? "Já repete nos dias da semana marcados" : "Só o lembrete se repete; a tarefa continua uma só"}
                    onChange={(e) => setRepeatDraft(e.target.value as Repeat)}
                  >
                    {REPETICOES.map((x) => (
                      <option key={x.v} value={x.v}>
                        {x.l}
                      </option>
                    ))}
                  </select>
                  <div className="weekday-picker" role="group" aria-label="Repetir nestes dias da semana">
                    {DAY_NAMES.map((nome, d) => (
                      <button
                        key={d}
                        type="button"
                        className={"weekday-btn" + (weekDraft.includes(d) ? " active" : "")}
                        title={nome}
                        aria-pressed={weekDraft.includes(d)}
                        onClick={() => setWeekDraft((cur) => (cur.includes(d) ? cur.filter((x) => x !== d) : [...cur, d]))}
                      >
                        {nome[0]}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
            {erro && <div className="reminder-zap-erro">{erro}</div>}
            <div className="edit-actions edit-actions-split">
              <button
                type="button"
                className="btn btn-ghost"
                disabled={!dateDraft && !timeDraft && !endDateDraft && !endTimeDraft && durDraft === null && avisoDraft === null}
                title="Limpar datas e horários"
                onClick={clearAll}
              >
                <EraserIcon /> Limpar
              </button>
              <button type="button" className="btn btn-ghost" onClick={() => setAnchorRect(null)}>
                Cancelar
              </button>
              <button type="button" className="btn btn-accent" onClick={save}>
                Salvar
              </button>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}

// Uma linha da lista de tempo por dia. O seletor de horas:minutos (o mesmo roleta
// do resto do app) grava a cada escolha; zerar apaga o dia.
function TaskTimeDayRow({
  dateISO,
  seconds,
  onCommit,
}: {
  dateISO: string;
  seconds: number;
  onCommit: (minutes: number) => void;
}) {
  const minutes = Math.round(seconds / 60);

  return (
    <div className="task-time-row">
      <span className="task-time-day mono">{fmtDayMonth(dateISO)}</span>
      <MinutesPicker minutes={minutes} onChange={onCommit} className="task-time-pick mono" />
      <span className="task-time-unit">h:min</span>
      <span className="task-time-hm mono">{fmtTempoCurto(seconds)}</span>
      <button
        type="button"
        className="icon-btn danger-hover"
        title="Apagar o tempo desse dia"
        onClick={() => onCommit(0)}
      >
        <TrashIcon />
      </button>
    </div>
  );
}

// Tempo trabalhado na tarefa, dia a dia. É a resposta pro caso de trabalhar
// hoje, não terminar e jogar a tarefa pra amanhã: cada dia guarda as suas
// horas, e mover a tarefa não mexe no que já passou.
function TaskTimeButton({ taskId }: { taskId: string }) {
  const { board } = useBoardCtx();
  const [anchorRect, setAnchorRect] = useState<DOMRect | null>(null);
  // O lançamento novo já vem no dia da tarefa (se ele já chegou). Antes vinha sempre "hoje", e quem lançava depois
  // as horas de um sábado via o tempo cair na segunda.
  const dataDaTarefa = board.state.tasks.find((t) => t.id === taskId)?.date;
  const diaPadrao = dataDaTarefa && dataDaTarefa < todayISO() ? dataDaTarefa : todayISO();
  const [dataEscolhida, setNewDate] = useState<string | null>(null);
  const newDate = dataEscolhida ?? diaPadrao;
  const [newMinutes, setNewMinutes] = useState<number | null>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const popRef = useRef<HTMLDivElement>(null);
  const pos = useClampedPopoverPos(anchorRect, popRef);
  const open = anchorRect !== null;

  const entries = taskEntriesOf(board.state, taskId);
  const totalSeg = entries.reduce((sum, e) => sum + e.seconds, 0);

  useEffect(() => {
    if (!open) return;
    function onDocPointerDown(e: MouseEvent) {
      const alvo = e.target as Element;
      // O roleta de horas abre num portal próprio, fora deste popover: clicar nele não pode fechar a lista.
      if (popRef.current?.contains(alvo) || btnRef.current?.contains(alvo) || alvo.closest?.(".time-picker-pop")) return;
      setAnchorRect(null);
    }
    window.addEventListener("mousedown", onDocPointerDown);
    return () => window.removeEventListener("mousedown", onDocPointerDown);
  }, [open]);

  function lancar() {
    const min = newMinutes ?? 0;
    if (!newDate || min <= 0) return;
    // Soma no dia em vez de substituir: lançar 30min num dia que já tem 1h vira
    // 1h30, que é o que se espera de quem está registrando mais uma sessão.
    const atual = entries.find((e) => e.date === newDate);
    board.setTaskTimeMinutes(taskId, newDate, Math.round((atual?.seconds ?? 0) / 60) + min);
    setNewMinutes(null);
  }

  const label = totalSeg > 0 ? `${fmtTempoCurto(totalSeg)} em ${entries.length} dia${entries.length > 1 ? "s" : ""}` : null;

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        className={"reminder-date-btn" + (label ? " has-date" : "")}
        title="Tempo trabalhado, dia a dia"
        onClick={() => setAnchorRect(anchorRect ? null : btnRef.current?.getBoundingClientRect() ?? null)}
      >
        <ClockIcon />
        <span className={label ? undefined : "reminder-date-empty"}>{label ?? "Nenhum tempo lançado"}</span>
      </button>
      {open &&
        createPortal(
          <div className="daylog-popover task-time-pop" ref={popRef} style={{ top: pos.top, left: pos.left }}>
            <span className="edit-field-label">Tempo por dia</span>
            {!entries.length && <div className="hp-empty">Nada lançado ainda.</div>}
            {entries.map((e) => (
              <TaskTimeDayRow
                key={e.id}
                dateISO={e.date}
                seconds={e.seconds}
                onCommit={(min) => board.setTaskTimeMinutes(taskId, e.date, min)}
              />
            ))}
            <div className="task-time-row task-time-add">
              <DateField className="task-time-date" ariaLabel="Dia do lançamento" value={newDate} onChange={setNewDate} />
              <MinutesPicker
                minutes={newMinutes}
                onChange={setNewMinutes}
                onClear={() => setNewMinutes(null)}
                placeholder="h:min"
                className="task-time-pick mono"
              />
              <button type="button" className="btn btn-accent task-time-add-btn" onClick={lancar}>
                Lançar
              </button>
            </div>
            {totalSeg > 0 && (
              <div className="task-time-total">
                <span>Total</span>
                <strong className="mono">{fmtTempoCurto(totalSeg)}</strong>
              </div>
            )}
            <div className="edit-actions">
              <button type="button" className="btn btn-ghost" onClick={() => setAnchorRect(null)}>
                Fechar
              </button>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}

// O código curto da tarefa. Serve pra colar num lembrete ou numa anotação e
// depois achar a tarefa pela busca — por isso é só leitura (quem gera é a
// criação da tarefa) e fica selecionável, pra funcionar mesmo se o navegador
// negar a área de transferência.
function TaskCodeField({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  if (!code) return <span className="task-code-empty">tarefa antiga, sem ID</span>;

  // Guardado em maiúscula no banco, mostrado e copiado em minúscula — é pra ser
  // discreto na tela. A busca compara sem diferenciar caixa, então tanto faz.
  const shown = code.toLowerCase();

  async function copy() {
    inputRef.current?.select();
    try {
      await navigator.clipboard.writeText(shown);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Sem permissão pra área de transferência: o texto fica selecionado pra
      // copiar pelo teclado.
    }
  }

  return (
    <span className="task-code-field">
      <input
        ref={inputRef}
        type="text"
        className="task-code-input mono"
        value={shown}
        readOnly
        aria-label="ID da tarefa"
        onFocus={(e) => e.currentTarget.select()}
      />
      <button
        type="button"
        className={"icon-btn" + (copied ? " task-code-copied" : "")}
        title="Copiar o ID pra colar num lembrete ou numa anotação"
        onClick={copy}
      >
        {copied ? <CheckIcon /> : <DuplicateIcon />}
      </button>
      {copied && <span className="task-code-copied-hint">Copiado</span>}
    </span>
  );
}

function escapeHtml(t: string): string {
  return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function TaskEditRow({ task: t, onDone }: { task: Task; onDone: () => void }) {
  const { board, askScope, askConfirm, setSortByPriority } = useBoardCtx();
  const currentSeries = t.seriesId ? board.state.taskSeries.find((s) => s.id === t.seriesId) : null;
  const lembretesDaTarefa = board.state.reminders.filter((r) => r.taskId === t.id);
  const lembretesAbertos = lembretesDaTarefa.filter((r) => !r.done);
  const irmaos = lembretesAbertos.length > 0 ? lembretesAbertos : lembretesDaTarefa.slice(0, 1);
  const linkedReminder = irmaos[0] ?? null;
  const clientListId = useId();
  const clientOptions = Array.from(
    new Set(board.state.tasks.filter((x) => x.client).map((x) => x.client as string))
  ).sort();
  const [postponing, setPostponing] = useState<TaskEditFields | null>(null);
  const [tirandoDesafio, setTirandoDesafio] = useState(false);
  const adiamentos = board.state.taskPostponements.filter((p) => p.taskId === t.id).length;
  // O lembrete da tarefa vive no mesmo bloco do "Quando": avisa sempre da data e hora do início.
  const [lembrete, setLembrete] = useState<{ aviso: number | null; extras: number[]; zap: boolean; sino: boolean; repeat: Repeat; weekDays: number[] }>({
    aviso: linkedReminder ? (linkedReminder.alertMinutesBefore ?? 0) : null,
    extras: irmaos.slice(1).map((r) => r.alertMinutesBefore ?? 0),
    zap: linkedReminder?.whatsapp ?? false,
    sino: linkedReminder ? linkedReminder.inApp !== false : true,
    repeat: linkedReminder?.repeat ?? "none",
    weekDays: linkedReminder?.weekDays ?? [],
  });
  const [vals, setVals] = useState<TaskEditFields>({
    title: t.title,
    category: t.category,
    category2: t.category2,
    priority: t.priority,
    date: t.date,
    time: t.time,
    endDate: t.endDate,
    endTime: t.endTime,
    durationMin: t.durationMin,
    note: t.note,
    repeat: currentSeries ? currentSeries.repeat : "none",
    projectId: t.projectId,
    client: t.client,
    guests: t.guests,
  });
  // Convidados: o texto fica solto enquanto a pessoa digita; vira lista de e-mails só ao salvar.
  const [convidadosTexto, setConvidadosTexto] = useState(t.guests.join(", "));
  const convidadosErrados = convidadosInvalidos(convidadosTexto);

  // Aplica a edição e, se a data andou pra frente (ou sumiu), registra o
  // adiamento. Em tarefa desafiadora o registro vem com o motivo e a
  // historinha — por isso a pergunta acontece ANTES de salvar.
  function aplicar(finalVals: TaskEditFields, reason: string | null) {
    onDone();
    function doApply(scope: "esta" | "proximas" | "todas" | null) {
      board.saveTaskEdit(t.id, finalVals, scope);
      if (finalVals.priority !== t.priority && finalVals.priority !== "media") setSortByPriority(true);
      board.logPostponement(t.id, t.date, finalVals.date, reason);
      // O lembrete segue a tarefa: mesma data e hora do início, o aviso e o WhatsApp do bloco.
      if (lembrete.aviso !== null && finalVals.date) {
        board.setTaskReminder(t.id, {
          date: finalVals.date,
          time: finalVals.time || null,
          repeat: lembrete.repeat,
          weekDays: lembrete.weekDays.length > 0 ? lembrete.weekDays : null,
          alertMinutesBefore: lembrete.aviso,
          extraAvisos: lembrete.extras,
          whatsapp: lembrete.zap,
          inApp: lembrete.sino,
        });
      } else if (linkedReminder) {
        board.setTaskReminder(t.id, { date: null, time: null, repeat: "none", weekDays: null, alertMinutesBefore: null });
      }
    }
    if (t.seriesId) {
      askScope("Essa tarefa faz parte de uma repetição. Aplicar a mudança em:", doApply);
    } else {
      doApply(null);
    }
  }

  function save() {
    const finalVals: TaskEditFields = { ...vals, title: vals.title.trim() || t.title, note: vals.note.trim(), guests: separarConvidados(convidadosTexto) };
    const adiando = t.date !== null && (finalVals.date === null || finalVals.date > t.date);
    if (adiando && t.challenging) {
      setPostponing(finalVals);
      return;
    }
    aplicar(finalVals, null);
  }

  return (
    <div className="edit-row" data-id={t.id}>
      {/* Salvar e fechar no TOPO também: antes só existia lá embaixo, e quem
          abria uma tarefa longa tinha que rolar a tela inteira só pra fechar. */}
      <div className="edit-title-row">
        {/* O mesmo status de sempre, lá em cima: muda na hora, sem fechar a edição. */}
        <StatusPicker
          statuses={board.state.taskStatuses}
          currentId={t.statusId}
          onSelect={(statusId) => board.setTaskStatus(t.id, statusId)}
        />
        <input
          type="text"
          className="edit-title-input"
          value={vals.title}
          autoFocus
          placeholder="Título da tarefa"
          onChange={(e) => setVals((v) => ({ ...v, title: e.target.value }))}
          onKeyDown={(e) => e.key === "Enter" && save()}
        />
        <button
          type="button"
          className="icon-btn edit-collapse-btn"
          title="Salvar e recolher"
          aria-label="Salvar e recolher a tarefa"
          onClick={save}
        >
          <ChevronIcon />
        </button>
      </div>
      {/* Lista de propriedades no estilo "ícone + nome + valor", em duas colunas:
          os campos ficam alinhados e discretos, sem virar um monte de caixas. */}
      <div className="prop-list">
        <div className="prop-row">
          <span className="prop-label">
            <HashIcon /> ID
          </span>
          <div className="prop-value">
            <TaskCodeField code={t.code} />
          </div>
        </div>
        <div className="prop-row">
          <span className="prop-label">
            <WeekIcon /> Quando e lembrete
          </span>
          <div className="prop-value">
            <TaskWhenButton
              date={vals.date}
              time={vals.time}
              endDate={vals.endDate}
              endTime={vals.endTime}
              durationMin={vals.durationMin}
              aviso={lembrete.aviso}
              extras={lembrete.extras}
              zap={lembrete.zap}
              sino={lembrete.sino}
              repeat={lembrete.repeat}
              weekDays={lembrete.weekDays}
              onSave={(f) => {
                const { aviso, extras, zap, sino, repeat, weekDays, ...quando } = f;
                setVals((v) => ({ ...v, ...quando }));
                setLembrete({ aviso, extras, zap, sino, repeat, weekDays });
              }}
            />
          </div>
        </div>
        <label className="prop-row">
          <span className="prop-label">
            <FlagIcon color="currentColor" /> Prioridade
          </span>
          <div className="prop-value">
            <select value={vals.priority} onChange={(e) => setVals((v) => ({ ...v, priority: e.target.value as Priority }))}>
              {PRIORITIES.map((p) => (
                <option key={p.v} value={p.v}>
                  {p.l}
                </option>
              ))}
            </select>
          </div>
        </label>
        <div className="prop-row">
          <span className="prop-label">
            <CalendarCheckIcon /> Evento
          </span>
          <div className="prop-value">
            <label className="challenging-toggle">
              <ToggleSwitch
                checked={t.isEvent}
                ariaLabel="Marcar como evento"
                onChange={(v) => board.setIsEvent(t.id, v)}
              />
              <span className="challenging-hint">
                {t.isEvent ? "Compromisso com hora marcada" : "Tarefa comum, posso mover"}
              </span>
            </label>
          </div>
        </div>
        <div className="prop-row">
          <span className="prop-label has-explain" tabIndex={0}>
            <FollowIcon /> Rastrear
            {/* Abre ao passar o mouse (e ao focar, pra quem usa teclado). No
                celular não existe hover: o texto ao lado do botão diz o estado. */}
            <span className="explain-pop" role="tooltip">
              <strong>Faro, rastreia!</strong>
              Pra tarefa que dura vários dias. Se o dia virar e ela não estiver concluída, o FARO
              leva ela pra hoje, mantendo o status e o horário. Não conta como adiamento e não
              fica atrasada. Ele para de rastrear quando você conclui a tarefa ou desliga aqui.
            </span>
          </span>
          <div className="prop-value">
            <label className="challenging-toggle">
              <ToggleSwitch
                checked={t.follows}
                disabled={t.challenging}
                ariaLabel="Pedir pro FARO rastrear esta tarefa"
                onChange={(v) => board.setFollows(t.id, v)}
              />
              <span className="challenging-hint">
                {t.challenging
                  ? "Desafiadora não rastreia: a data só muda por você, com justificativa"
                  : t.follows
                    ? "O FARO rastreia: ela te segue até você concluir"
                    : "Peça pro FARO rastrear"}
              </span>
            </label>
          </div>
        </div>
        <div className="prop-row">
          <span className="prop-label">
            <ShieldWarningIcon /> Desafiadora
          </span>
          <div className="prop-value">
            <label className="challenging-toggle">
              <ToggleSwitch
                checked={t.challenging}
                ariaLabel="Marcar como tarefa desafiadora"
                onChange={(v) => (v ? board.setChallenging(t.id, true) : setTirandoDesafio(true))}
              />
              <span className="challenging-hint">
                {t.challenging
                  ? adiamentos > 0
                    ? `Adiar pede justificativa — já adiada ${adiamentos}x`
                    : "Adiar pede justificativa"
                  : "Dessa eu fujo"}
              </span>
            </label>
          </div>
        </div>
        <div className="prop-row">
          <span className="prop-label">
            <TagIcon /> Categorias
          </span>
          <div className="prop-value">
            <CategoryPicker
              category={vals.category}
              category2={vals.category2}
              onChange={(category, category2) => setVals((v) => ({ ...v, category, category2 }))}
            />
          </div>
        </div>
        <div className="prop-row">
          <span className="prop-label">
            <ClockIcon /> Tipo
          </span>
          <div className="prop-value">
            <TipoPicker taskId={t.id} />
          </div>
        </div>
        <div className="prop-row">
          <span className="prop-label">
            <PlayCircleIcon /> Tempo
          </span>
          <div className="prop-value">
            <TaskTimeButton taskId={t.id} />
          </div>
        </div>
        <label className="prop-row">
          <span className="prop-label">
            <UserIcon /> Cliente
          </span>
          <div className="prop-value">
            <input
              type="text"
              list={clientListId}
              value={vals.client ?? ""}
              placeholder="Vazio"
              onChange={(e) => setVals((v) => ({ ...v, client: e.target.value || null }))}
            />
            <datalist id={clientListId}>
              {clientOptions.map((c) => (
                <option key={c} value={c} />
              ))}
            </datalist>
          </div>
        </label>
        {(t.isEvent || isMeetingTask(vals)) && (
          <label className="prop-row">
            <span className="prop-label">
              <UsersGroupIcon /> Convidados
            </span>
            <div className="prop-value">
              <input
                type="text"
                value={convidadosTexto}
                placeholder="e-mails, separados por vírgula"
                title="Com o Google conectado (Configurações), o convite sai do Google para esses e-mails"
                onChange={(e) => setConvidadosTexto(e.target.value)}
              />
              {convidadosErrados.length > 0 && <div className="hint-text">Não parece e-mail: {convidadosErrados.join(", ")}</div>}
            </div>
          </label>
        )}
        <label className="prop-row">
          <span className="prop-label">
            <RepeatIcon /> Repete
          </span>
          <div className="prop-value">
            <select value={vals.repeat} onChange={(e) => setVals((v) => ({ ...v, repeat: e.target.value as Repeat }))}>
              {REPEATS.map((r) => (
                <option key={r.v} value={r.v}>
                  {r.l}
                </option>
              ))}
            </select>
          </div>
        </label>
        <label className="prop-row">
          <span className="prop-label">
            <FolderIcon /> Projeto
          </span>
          <div className="prop-value">
            <select
              value={vals.projectId ?? ""}
              onChange={(e) => setVals((v) => ({ ...v, projectId: e.target.value || null }))}
            >
              <option value="">Sem projeto</option>
              {board.state.projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>
        </label>
        <div className="prop-row">
          <span className="prop-label">
            <PaperclipIcon /> Anexos
          </span>
          <div className="prop-value">
            <AttachmentsButton variant="field" entityType="task" entityId={t.id} ariaLabel="Anexos da tarefa" />
          </div>
        </div>
        {(t.isEvent || isMeetingTask(vals)) && (
          <div className="prop-row">
            <span className="prop-label">
              <UsersGroupIcon /> Agenda
            </span>
            <div className="prop-value">
              {t.cancelled ? (
                <button
                  type="button"
                  className="link-acao"
                  onClick={() => {
                    board.setCancelled(t.id, false);
                    onDone();
                  }}
                >
                  Reativar reunião
                </button>
              ) : (
                <button
                  type="button"
                  className="link-acao perigo"
                  title="Sai da agenda do Google e os convidados recebem o aviso de cancelamento. Continua aqui no FARO, riscada."
                  onClick={() =>
                    askConfirm(
                      `Cancelar "${t.title}"? Ela sai da agenda do Google e os convidados recebem o aviso de cancelamento. Continua aqui no FARO, riscada.`,
                      () => {
                        board.setCancelled(t.id, true);
                        // Cancelada não lembra mais ninguém.
                        if (linkedReminder) board.setTaskReminder(t.id, { date: null, time: null, repeat: "none", weekDays: null, alertMinutesBefore: null });
                        onDone();
                      }
                    )
                  }
                >
                  Cancelar reunião
                </button>
              )}
            </div>
          </div>
        )}
      </div>
      <div className="edit-note">
        <span className="prop-label">
          <CommentIcon /> Observação
        </span>
        <NoteField
          value={vals.note}
          placeholder="Escreva ou cole um texto aqui..."
          ariaLabel="Observação da tarefa"
          onChange={(html) => setVals((v) => ({ ...v, note: html }))}
          onPersist={(html) => board.updateTaskNote(t.id, html)}
        />
      </div>
      <div className="edit-actions">
        <button className="btn btn-ghost" type="button" onClick={onDone}>
          Cancelar
        </button>
        <button className="btn btn-accent" type="button" onClick={save}>
          Salvar
        </button>
      </div>
      {tirandoDesafio && (
        <PostponeModal
          modo="desmarcar"
          taskTitle={t.title}
          jaAdiada={adiamentos}
          onCancel={() => setTirandoDesafio(false)}
          onConfirm={(reason) => {
            setTirandoDesafio(false);
            board.setChallenging(t.id, false);
            // O registro vai para a anotação (a que está aberta, com o que já foi digitado), na tela e no banco.
            const nota = `${vals.note}<p><strong>Tirou o desafio em ${fmtShortDate(todayISO())}.</strong>${
              reason ? ` ${escapeHtml(reason).replace(/\n/g, " · ")}` : ""
            }</p>`;
            setVals((v) => ({ ...v, note: nota }));
            board.updateTaskNote(t.id, nota);
          }}
        />
      )}
      {postponing && (
        <PostponeModal
          taskTitle={t.title}
          fromDate={t.date!}
          toDate={postponing.date}
          jaAdiada={adiamentos}
          onCancel={() => setPostponing(null)}
          onConfirm={(reason) => {
            const finalVals = postponing;
            setPostponing(null);
            aplicar(finalVals, reason);
          }}
        />
      )}
    </div>
  );
}

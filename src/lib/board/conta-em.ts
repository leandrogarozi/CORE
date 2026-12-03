import type { BoardState, RecurringItem, Task } from "@/lib/types";

/**
 * "Conta em": uma tarefa ou evento pode apontar para um hábito ou bloco do dia a dia (ex.: um jogo conta em Lazer).
 * Nada é copiado para os registros do hábito: a soma é feita na hora, a partir da tarefa. Assim desmarcar, mudar de dia ou
 * excluir a tarefa já ajusta o hábito, e o total do dia continua contando esse tempo uma vez só (como tarefa).
 */

export type TipoDeItem = "habit" | "block";
type Estado = Pick<BoardState, "tasks"> & Partial<Pick<BoardState, "taskTimeEntries">>;

const emMinutos = (hhmm: string) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3, 5));

/**
 * Minutos de uma tarefa concluída que não tem tempo lançado por dia: a duração digitada ou, quando ela conta num hábito
 * e começa e termina no mesmo dia, a diferença entre o horário de início e o de término.
 */
export function minutosDigitados(t: Task): number {
  if (t.durationMin) return t.durationMin;
  if (!t.habitId && !t.blockId) return 0;
  if (!t.time || !t.endTime || (t.endDate && t.endDate !== t.date)) return 0;
  return Math.max(0, emMinutos(t.endTime) - emMinutos(t.time));
}

export interface DiaDasTarefas {
  min: number;
  titulos: string[];
}

/** Por dia, o que as tarefas somam em um hábito ou bloco. Mesma regra de tempo de task-time.ts. */
export function diasDasTarefas(estado: Estado, tipo: TipoDeItem, itemId: string): Record<string, DiaDasTarefas> {
  const ligadas = new Map(
    estado.tasks.filter((t) => !t.deletedAt && (tipo === "habit" ? t.habitId : t.blockId) === itemId).map((t) => [t.id, t])
  );
  const dias: Record<string, DiaDasTarefas> = {};
  if (!ligadas.size) return dias;
  const somar = (iso: string, min: number, titulo: string) => {
    const dia = (dias[iso] ??= { min: 0, titulos: [] });
    dia.min += min;
    if (!dia.titulos.includes(titulo)) dia.titulos.push(titulo);
  };
  const comTempo = new Set<string>();
  for (const e of estado.taskTimeEntries ?? []) {
    const t = ligadas.get(e.taskId);
    if (!t || e.seconds <= 0) continue;
    comTempo.add(t.id);
    somar(e.date, Math.round(e.seconds / 60), t.title);
  }
  for (const t of ligadas.values()) {
    if (t.done && t.date && !comTempo.has(t.id)) somar(t.date, minutosDigitados(t), t.title);
  }
  return dias;
}

/** Os hábitos ou blocos com os dias das tarefas já somados: para marcar, contar dias e mostrar o tempo de cada um. */
export function comTarefas(estado: Estado, tipo: TipoDeItem, itens: RecurringItem[]): RecurringItem[] {
  return itens.map((item) => {
    const dias = Object.entries(diasDasTarefas(estado, tipo, item.id));
    if (!dias.length) return item;
    const logs = { ...item.logs };
    for (const [iso, dia] of dias) {
      const log = logs[iso];
      const manual = log?.checked ? log.trackedSeconds : 0;
      logs[iso] = { ...log, checked: true, trackedSeconds: manual + dia.min * 60 };
    }
    return { ...item, logs };
  });
}

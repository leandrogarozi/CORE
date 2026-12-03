"use client";

import { useState, type ReactNode } from "react";
import { useBoardCtx } from "./board-context";
import { fmtDayMonth, fmtHM, longLabel, todayISO } from "@/lib/date-utils";
import { CATEGORY_LABEL, type Category } from "@/lib/types";
import { minutosDigitados } from "@/lib/board/conta-em";
import { taskMinutesInRange } from "@/lib/board/task-time";

export function minutesForDate(
  state: ReturnType<typeof useBoardCtx>["board"]["state"],
  iso: string
) {
  // Tempo de tarefa vem da regra única (ver task-time.ts): o que foi lançado
  // NESSE dia — mesmo que a tarefa ainda esteja em aberto ou tenha sido movida
  // pra outro dia depois — mais a duração digitada de tarefa concluída que não
  // tem tempo lançado nenhum.
  const taskTime = taskMinutesInRange(state, iso, iso);
  const taskMin = taskTime.total;
  const byCategory: Partial<Record<Category, number>> = taskTime.byCategory;

  const dayTasks = state.tasks.filter((t) => t.date === iso);
  const semTempoLancado = (id: string) => !state.taskTimeEntries.some((e) => e.taskId === id && e.seconds > 0);
  const pendingWithDuration = dayTasks.filter((t) => !t.done && t.durationMin && semTempoLancado(t.id)).length;
  // Concluídas deste dia que não somam nada nele: ou não têm tempo nenhum, ou o tempo foi lançado em outro dia.
  const foraDaConta = dayTasks
    .filter((t) => t.done && !taskTime.partes.some((p) => p.taskId === t.id))
    .map((t) => ({ task: t, outrosDias: state.taskTimeEntries.filter((e) => e.taskId === t.id && e.date !== iso && e.seconds > 0) }))
    .filter((x) => x.outrosDias.length > 0 || !minutosDigitados(x.task));
  const trackedMinutesFor = (item: { logs: Record<string, { checked: boolean; trackedSeconds: number }> }) => {
    const log = item.logs[iso];
    if (!log?.checked) return 0;
    return Math.round(log.trackedSeconds / 60);
  };
  const blockMin = state.fixedBlocks.reduce((s, b) => s + trackedMinutesFor(b), 0);
  const habitMin = state.habits.reduce((s, h) => s + trackedMinutesFor(h), 0);
  return {
    taskMin,
    blockMin,
    habitMin,
    total: taskMin + blockMin + habitMin,
    foraDaConta,
    pendingWithDuration,
    byCategory,
    partes: taskTime.partes,
  };
}

/** Uma linha do painel: toque para ver do que ela é feita. */
function Linha({ cor, rotulo, min, aberta, onToggle, children }: { cor: string; rotulo: string; min?: number; aberta: boolean; onToggle: () => void; children: ReactNode }) {
  return (
    <>
      <button type="button" className="hp-row hp-row-btn" aria-expanded={aberta} onClick={onToggle}>
        <span className="hp-dot" style={{ background: cor }} />
        <span className="hp-row-label">
          {rotulo} <span className="hp-seta">{aberta ? "▾" : "▸"}</span>
        </span>
        {min !== undefined && <span className="mono">{fmtHM(min)}</span>}
      </button>
      {aberta && <div className="hp-itens">{children}</div>}
    </>
  );
}

export function HoursPanel({ selectedDate }: { selectedDate: string }) {
  const { board, openTaskInDay } = useBoardCtx();
  // Qual linha está aberta mostrando do que ela é feita.
  const [aberta, setAberta] = useState<string | null>(null);
  const stats = minutesForDate(board.state, selectedDate);
  const budgetH = board.state.settings.dailyBudgetHours || 12;
  const budgetMin = budgetH * 60;
  const freeMin = budgetMin - stats.total;
  const over = freeMin < 0;
  const pct = budgetMin > 0 ? Math.min(100, (stats.total / budgetMin) * 100) : 0;
  const label = selectedDate === todayISO() ? "Hoje" : longLabel(selectedDate);
  const catKeys = Object.keys(stats.byCategory) as Category[];
  const showBreakdown = catKeys.length > 0 || stats.blockMin > 0 || stats.habitMin > 0;

  return (
    <div className="section hours-section">
      <div className="section-head">
        <span className="section-pill accent">Horas · {label}</span>
      </div>
      <div className="hours-panel">
        <div className="hp-total">
          {fmtHM(stats.total)} <span className="hp-of">de {budgetH}h</span>
        </div>
        <div className="hp-bar">
          <div className={"hp-bar-fill" + (over ? " over" : "")} style={{ width: `${pct}%` }} />
        </div>
        <div className={"hp-free" + (over ? " over" : "")}>
          {over ? `${fmtHM(-freeMin)} acima do previsto` : `${fmtHM(freeMin)} livres`}
        </div>
        {showBreakdown && (
          <div className="hp-breakdown">
            {catKeys.map((cat) => (
              <Linha
                key={cat}
                cor={`var(--cat-${cat}-text, var(--text-faint))`}
                rotulo={CATEGORY_LABEL[cat]}
                min={stats.byCategory[cat] || 0}
                aberta={aberta === cat}
                onToggle={() => setAberta((a) => (a === cat ? null : cat))}
              >
                {stats.partes
                  .filter((p) => p.category === cat)
                  .sort((a, b) => b.min - a.min)
                  .map((p) => {
                    const t = board.state.tasks.find((x) => x.id === p.taskId);
                    if (!t) return null;
                    const horario = [t.time, t.endTime].filter(Boolean).join(" às ");
                    return (
                      <button type="button" key={`${p.taskId}-${p.origem}`} className="hp-item" title="Abrir a tarefa para conferir" onClick={() => openTaskInDay(t)}>
                        <span className="hp-item-nome">
                          {t.title}
                          <span className="hp-item-detalhe">
                            {[horario, p.origem === "lancado" ? "tempo lançado (cronômetro ou manual)" : "duração da tarefa"].filter(Boolean).join(" · ")}
                          </span>
                        </span>
                        <span className="mono">{fmtHM(p.min)}</span>
                      </button>
                    );
                  })}
              </Linha>
            ))}
            {(
              [
                ["habitos", "Hábitos", stats.habitMin, board.state.habits],
                ["blocos", "Blocos fixos", stats.blockMin, board.state.fixedBlocks],
              ] as const
            ).map(
              ([chave, rotulo, min, itens]) =>
                min > 0 && (
                  <Linha
                    key={chave}
                    cor="var(--text-faint)"
                    rotulo={rotulo}
                    min={min}
                    aberta={aberta === chave}
                    onToggle={() => setAberta((a) => (a === chave ? null : chave))}
                  >
                    {itens.map((i) => {
                      const log = i.logs[selectedDate];
                      if (!log?.checked || log.trackedSeconds <= 0) return null;
                      return (
                        <div key={i.id} className="hp-item parado">
                          <span className="hp-item-nome">
                            {i.name}
                            <span className="hp-item-detalhe">{[log.note, "para corrigir, toque no dia na aba do item"].filter(Boolean).join(" · ")}</span>
                          </span>
                          <span className="mono">{fmtHM(Math.round(log.trackedSeconds / 60))}</span>
                        </div>
                      );
                    })}
                  </Linha>
                )
            )}
          </div>
        )}
        {!showBreakdown && (
          <div className="hp-empty">
            O painel conta o tempo cronometrado ou lançado nesse dia, tarefas concluídas com duração e
            hábitos/blocos fixos marcados no dia.
          </div>
        )}
        {stats.foraDaConta.length > 0 && (
          <div className="hp-breakdown">
            <Linha
              cor="var(--danger)"
              rotulo={`Concluídas fora da conta (${stats.foraDaConta.length})`}
              aberta={aberta === "fora"}
              onToggle={() => setAberta((a) => (a === "fora" ? null : "fora"))}
            >
              {stats.foraDaConta.map(({ task: t, outrosDias }) => (
                <button type="button" key={t.id} className="hp-item" title="Abrir a tarefa para corrigir" onClick={() => openTaskInDay(t)}>
                  <span className="hp-item-nome">
                    {t.title}
                    <span className="hp-item-detalhe">
                      {outrosDias.length > 0
                        ? `o tempo está lançado em outro dia: ${outrosDias.map((e) => `${fmtDayMonth(e.date)} (${fmtHM(Math.round(e.seconds / 60))})`).join(", ")}`
                        : t.time && t.endTime
                          ? `tem horário (${t.time} às ${t.endTime}), mas sem duração preenchida`
                          : "sem duração preenchida"}
                    </span>
                  </span>
                </button>
              ))}
            </Linha>
          </div>
        )}
        {stats.pendingWithDuration > 0 && (
          <div className="hp-note">
            {stats.pendingWithDuration}
            {stats.pendingWithDuration === 1
              ? " tarefa com duração ainda não concluída — entra na conta quando marcar como feita."
              : " tarefas com duração ainda não concluídas — entram na conta quando marcar como feitas."}
          </div>
        )}
      </div>
    </div>
  );
}

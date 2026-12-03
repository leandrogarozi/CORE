"use client";

import { AnotacoesPainel } from "./AnotacoesPainel";
import { useMemo, useState } from "react";
import { useBoardCtx } from "./board-context";
import {
  DAY_NAMES,
  MONTH_NAMES_FULL,
  dateFromISO,
  fmtDayMonth,
  fmtHM,
  isoAddDays,
  isoFromDate,
  mondayOf,
  monthAnchorOf,
  todayISO,
  weekDatesFrom,
} from "@/lib/date-utils";
import { CATEGORY_LABEL, DEFAULT_TAG_COLORS, isFeatureEnabled, type Category, type Priority, type Task } from "@/lib/types";
import { moodByValue } from "@/lib/mood";
import { countOpenChecklistItems } from "@/lib/rich-text";
import { useIaCost } from "@/lib/board/use-ia-cost";
import { useWhatsAppCost } from "@/lib/board/use-whatsapp-cost";
import { fmtBRL } from "@/lib/money";
import { comTarefas } from "@/lib/board/conta-em";
import { taskMinutesInRange } from "@/lib/board/task-time";
import { fmtHorasMin, resumoDoSono } from "@/lib/board/sono";
import { MoodFaceIcon, WarningIcon } from "./icons";
import { TaskListModal } from "./TaskListModal";

type Period = "day" | "week" | "month";

// Paleta pra hábitos e blocos fixos na pizza. Eles não têm categoria, mas
// ocupam tempo real do dia (Lazer, Crossfit, Corrida) — sem eles o gráfico
// mostrava só metade da vida.
const EXTRA_COLORS = ["#4C8C7B", "#8A6FB0", "#C0803A", "#5B84B1", "#A45C6E", "#6B8E3D"];

function rangeForPeriod(period: Period, dayAnchor: string, weekAnchor: Date, monthAnchor: Date) {
  if (period === "day") return { fromISO: dayAnchor, toISO: dayAnchor };
  if (period === "week") {
    const dates = weekDatesFrom(weekAnchor);
    return { fromISO: isoFromDate(dates[0]), toISO: isoFromDate(dates[6]) };
  }
  const y = monthAnchor.getFullYear();
  const m = monthAnchor.getMonth();
  const lastDay = new Date(y, m + 1, 0).getDate();
  return { fromISO: isoFromDate(new Date(y, m, 1)), toISO: isoFromDate(new Date(y, m, lastDay)) };
}

function rangeLabel(period: Period, dayAnchor: string, weekAnchor: Date, monthAnchor: Date) {
  if (period === "day") {
    const d = dateFromISO(dayAnchor);
    return `${DAY_NAMES[d.getDay()]}, ${fmtDayMonth(dayAnchor)}`;
  }
  if (period === "month") return `${MONTH_NAMES_FULL[monthAnchor.getMonth()]} ${monthAnchor.getFullYear()}`;
  const dates = weekDatesFrom(weekAnchor);
  const a = dates[0];
  const b = dates[6];
  return `${a.getDate()}/${a.getMonth() + 1} – ${b.getDate()}/${b.getMonth() + 1}`;
}

/**
 * "24h 56min" vira 24<small>h</small> 56<small>min</small>.
 *
 * O número é o dado; a unidade é só a régua. Separando os dois no tamanho, o
 * olho pega a grandeza antes de ler — que é o serviço de um painel.
 */
function Tempo({ min }: { min: number }) {
  return (
    <>
      {fmtHM(min)
        .split(" ")
        .map((parte, i) => {
          const casa = /^(\d+)(\D*)$/.exec(parte);
          return (
            <span key={i}>
              {i > 0 ? " " : ""}
              {casa ? casa[1] : parte}
              {casa && casa[2] ? <small>{casa[2]}</small> : null}
            </span>
          );
        })}
    </>
  );
}

function eachDateInRange(fromISO: string, toISO: string): string[] {
  const out: string[] = [];
  let cur = fromISO;
  let guard = 0;
  while (cur <= toISO && guard < 400) {
    out.push(cur);
    cur = isoAddDays(cur, 1);
    guard++;
  }
  return out;
}

/** O período imediatamente anterior, do mesmo tamanho: ontem, a semana passada ou o mês passado. */
function intervaloAnterior(period: Period, fromISO: string, toISO: string) {
  if (period === "day") return { fromISO: isoAddDays(fromISO, -1), toISO: isoAddDays(toISO, -1) };
  if (period === "week") return { fromISO: isoAddDays(fromISO, -7), toISO: isoAddDays(toISO, -7) };
  const d = dateFromISO(fromISO);
  const y = d.getFullYear();
  const m = d.getMonth() - 1;
  const ultimo = new Date(y, m + 1, 0).getDate();
  return { fromISO: isoFromDate(new Date(y, m, 1)), toISO: isoFromDate(new Date(y, m, ultimo)) };
}

/**
 * Os números que ganham comparação (concluídas, tempo total, trabalho, estudo) para um
 * intervalo qualquer. Mesma conta do período atual: o tempo vem da regra única de task-time.ts e
 * hábito ou bloco com tag soma na categoria dele (sem contar duas vezes no total).
 */
function numerosDoIntervalo(s: ReturnType<typeof useBoardCtx>["board"]["state"], fromISO: string, toISO: string) {
  const days = eachDateInRange(fromISO, toISO);
  const taskTime = taskMinutesInRange(s, fromISO, toISO);
  const byCategory: Partial<Record<Category, number>> = { ...taskTime.byCategory };
  let extra = 0;
  for (const item of [...s.habits, ...s.fixedBlocks]) {
    const min = days.reduce((sum, iso) => sum + (item.logs[iso]?.checked ? Math.round(item.logs[iso].trackedSeconds / 60) : 0), 0);
    extra += min;
    if (item.category && min > 0) byCategory[item.category] = (byCategory[item.category] || 0) + min;
  }
  return {
    done: s.tasks.filter((t) => t.done && t.date && t.date >= fromISO && t.date <= toISO).length,
    totalMin: taskTime.total + extra,
    workMin: (byCategory.trabalho || 0) + (byCategory.pessoal || 0),
    studyMin: (byCategory.estudo || 0) + (byCategory.dev || 0),
  };
}

/** "▲ 12%" / "▼ 5%" em relação ao período anterior; sem pílula quando não há com o que comparar. */
function Variacao({ atual, antes }: { atual: number; antes: number }) {
  if (antes <= 0) return null;
  const pct = Math.round(((atual - antes) / antes) * 100);
  if (pct === 0) return <span className="dsh-delta igual">= igual</span>;
  return <span className={"dsh-delta " + (pct > 0 ? "sobe" : "desce")}>{pct > 0 ? "▲" : "▼"} {Math.abs(pct)}%</span>;
}

export function Dashboard({ abrirAtrasadas = false, onAbrirAnotacoes }: { abrirAtrasadas?: boolean; onAbrirAnotacoes?: () => void }) {
  const { board, openTaskInDay } = useBoardCtx();
  const [period, setPeriod] = useState<Period>("week");
  const [dayAnchor, setDayAnchor] = useState(() => todayISO());
  const [weekAnchor, setWeekAnchor] = useState(() => mondayOf(new Date()));
  const [monthAnchor, setMonthAnchor] = useState(() => monthAnchorOf(new Date()));

  const { fromISO, toISO } = rangeForPeriod(period, dayAnchor, weekAnchor, monthAnchor);
  const today = todayISO();

  // Vindo do "N tarefas atrasadas" da saudação, o Dashboard já abre com a lista das atrasadas.
  const [modal, setModal] = useState<{ title: string; tasks: Task[] } | null>(() =>
    abrirAtrasadas
      ? { title: "Atrasadas", tasks: board.state.tasks.filter((t) => !t.done && t.date && t.date < todayISO()) }
      : null
  );

  const stats = useMemo(() => {
    const s = board.state;
    const overdueTasks = s.tasks.filter((t) => !t.done && t.date && t.date < today);
    const overdueCount = overdueTasks.length;

    // Tópico em aberto = caixinha não marcada na observação da tarefa (pauta de
    // reunião ou lista de qualquer tarefa). Mais antigas primeiro — são as que
    // estão esperando há mais tempo; as sem data vão pro fim.
    const withTopics = s.tasks
      .map((t) => ({ task: t, open: countOpenChecklistItems(t.note) }))
      .filter((x) => x.open > 0)
      .sort((a, b) => (a.task.date ?? "9999-99-99").localeCompare(b.task.date ?? "9999-99-99"));
    const openTopicTasks = withTopics.map((x) => x.task);
    const openTopicTotal = withTopics.reduce((sum, x) => sum + x.open, 0);
    const doneInPeriod = s.tasks.filter((t) => t.done && t.date && t.date >= fromISO && t.date <= toISO);
    const pendingInPeriod = s.tasks.filter((t) => !t.done && t.date && t.date >= fromISO && t.date <= toISO);

    // Mesma regra do Painel de Horas (task-time.ts): o tempo entra no período em
    // que foi trabalhado, não no dia em que a tarefa está marcada. Antes, mover
    // uma tarefa de dia mudava de lugar todo o histórico dela.
    const taskTime = taskMinutesInRange(s, fromISO, toISO);
    const byCategory: Partial<Record<Category, number>> = taskTime.byCategory;
    const taskMinTotal = taskTime.total;

    const days = eachDateInRange(fromISO, toISO);

    // Bloco COM tag soma na categoria dela; sem tag, segue com fatia própria.
    // Ele marcou "Lazer" como Família e esperava ver aquele tempo em Família no
    // relatório — e aparecia como uma terceira coisa ao lado. Somar nos dois
    // lugares seria pior: o total do período contaria o mesmo tempo duas vezes.
    const minutosDoItem = (item: { logs: Record<string, { checked: boolean; trackedSeconds: number }> }) =>
      days.reduce(
        (sum, iso) => sum + (item.logs[iso]?.checked ? Math.round(item.logs[iso].trackedSeconds / 60) : 0),
        0
      );
    for (const item of [...s.habits, ...s.fixedBlocks]) {
      if (!item.category) continue;
      const min = minutosDoItem(item);
      if (min > 0) byCategory[item.category] = (byCategory[item.category] || 0) + min;
    }

    const habitStats = comTarefas(s, "habit", s.habits)
      .map((h, i) => ({
        id: h.id,
        name: h.name,
        category: h.category,
        min: days.reduce((sum, iso) => sum + (h.logs[iso]?.checked ? Math.round(h.logs[iso].trackedSeconds / 60) : 0), 0),
        // Só o que foi lançado no próprio item: o tempo das tarefas já entra no total e na categoria delas.
        proprio: minutosDoItem(s.habits[i]),
        count: days.filter((iso) => h.logs[iso]?.checked).length,
      }))
      .filter((x) => x.min > 0 || x.count > 0);
    const blockStats = comTarefas(s, "block", s.fixedBlocks)
      .map((b, i) => ({
        id: b.id,
        name: b.name,
        category: b.category,
        min: days.reduce((sum, iso) => sum + (b.logs[iso]?.checked ? Math.round(b.logs[iso].trackedSeconds / 60) : 0), 0),
        // Só o que foi lançado no próprio item: o tempo das tarefas já entra no total e na categoria delas.
        proprio: minutosDoItem(s.fixedBlocks[i]),
        count: days.filter((iso) => b.logs[iso]?.checked).length,
      }))
      .filter((x) => x.min > 0 || x.count > 0);

    const habitMinTotal = habitStats.reduce((sum, h) => sum + h.proprio, 0);
    const blockMinTotal = blockStats.reduce((sum, b) => sum + b.proprio, 0);

    const priorityPending: Record<Priority, number> = { alta: 0, media: 0, baixa: 0 };
    s.tasks.forEach((t) => {
      if (!t.done) priorityPending[t.priority]++;
    });

    // Horas por cliente: do maior pro menor, que é a ordem da pergunta que ele
    // faz ("quanto eu estou gastando com aquele cliente"). Cliente com zero fica
    // fora — linha com 0h não informa nada e só empurra as outras pra baixo.
    const clientStats = Object.entries(taskTime.byClient)
      .filter(([, min]) => min > 0)
      .map(([nome, min]) => ({ nome, min }))
      .sort((a, b) => b.min - a.min);
    const clientMinTotal = clientStats.reduce((sum, c) => sum + c.min, 0);

    const workMin = (byCategory.trabalho || 0) + (byCategory.pessoal || 0);
    const studyMin = (byCategory.estudo || 0) + (byCategory.dev || 0);

    const statusBuckets: Record<string, Task[]> = {};
    s.taskStatuses.forEach((st) => {
      statusBuckets[st.id] = s.tasks.filter((t) => t.statusId === st.id);
    });

    const ant = intervaloAnterior(period, fromISO, toISO);
    const anterior = numerosDoIntervalo(s, ant.fromISO, ant.toISO);
    const porDia = days.map((iso) => ({
      iso,
      done: s.tasks.filter((t) => t.date === iso && t.done).length,
      pending: s.tasks.filter((t) => t.date === iso && !t.done).length,
    }));

    const moodDays = days.map((iso) => ({ iso, mood: s.dailyLogs[iso]?.mood ?? null }));
    // "Doente" (v:0) é um estado físico, não um nível de humor — fica fora da média.
    const moodValues = moodDays.map((d) => d.mood).filter((v): v is number => v !== null && v !== 0);
    const moodAvg = moodValues.length ? moodValues.reduce((a, b) => a + b, 0) / moodValues.length : null;

    return {
      overdueCount,
      overdueTasks,
      openTopicTasks,
      openTopicTotal,
      doneCount: doneInPeriod.length,
      pendingCount: pendingInPeriod.length,
      totalMin: taskMinTotal + habitMinTotal + blockMinTotal,
      workMin,
      studyMin,
      byCategory,
      clientStats,
      clientMinTotal,
      habitStats,
      blockStats,
      // Quantos dias o período tem — é o denominador do "1/7d".
      diasNoPeriodo: days.length,
      daysInPeriod: days.length,
      priorityPending,
      statusBuckets,
      taskStatuses: [...s.taskStatuses].sort((a, b) => a.order - b.order),
      moodDays,
      moodAvg,
      anterior,
      porDia,
    };
  }, [board.state, fromISO, toISO, today, period]);

  // A cor da fatia é a MESMA que o usuário configura nas tags, em Configurações
  // — antes a pizza tinha uma paleta própria, fixa no código, e não dava pra
  // trocar uma cor feia sem mexer no código.
  const tagColors = board.state.settings.tagColors;
  const corDaCategoria = (c: Category) => tagColors[c]?.hex ?? DEFAULT_TAG_COLORS[c].hex;

  const pieEntries = [
    ...(Object.keys(stats.byCategory) as Category[])
      .map((c) => ({ key: `cat-${c}`, label: CATEGORY_LABEL[c], min: stats.byCategory[c] || 0, color: corDaCategoria(c) }))
      .filter((e) => e.min > 0),
    // Hábitos e blocos entram como fatias próprias: Lazer é bloco fixo e
    // Corrida/Crossfit são hábitos, então nenhum deles tem categoria de tarefa.
    // Com tag, o tempo já entrou na categoria acima — repetir aqui seria contar
    // duas vezes no mesmo gráfico.
    ...stats.habitStats
      .filter((h) => h.min > 0 && !h.category)
      .map((h, i) => ({ key: `hab-${h.id}`, label: h.name, min: h.min, color: EXTRA_COLORS[i % EXTRA_COLORS.length] })),
    ...stats.blockStats
      .filter((b) => b.min > 0 && !b.category)
      .map((b, i) => ({
        key: `blk-${b.id}`,
        label: b.name,
        min: b.min,
        color: EXTRA_COLORS[(i + 3) % EXTRA_COLORS.length],
      })),
  ].sort((a, b) => b.min - a.min);

  const catTotal = pieEntries.reduce((s, e) => s + e.min, 0);
  const pieGradient = (() => {
    if (!catTotal) return "var(--surface-2)";
    let acc = 0;
    const stops = pieEntries.map(({ color, min }) => {
      const start = (acc / catTotal) * 360;
      acc += min;
      const end = (acc / catTotal) * 360;
      return `${color} ${start}deg ${end}deg`;
    });
    return `conic-gradient(${stops.join(", ")})`;
  })();

  const maxPriority = Math.max(1, ...Object.values(stats.priorityPending));
  // Custo do WhatsApp: o hook devolve as contagens, a tarifa e o câmbio vêm
  // das Configurações. Ele é explícito que o FARO só REGISTRA o valor — nada
  // aqui vira análise de despesa, que é assunto do outro app dele.
  const zap = useWhatsAppCost();
  const ia = useIaCost();
  const { whatsappMsgCostUsd, whatsappUsdBrl, whatsappMonthlyCapBrl, iaMonthlyCapBrl } = board.state.settings;
  const custoZapMesBrl = (zap?.noMes ?? 0) * whatsappMsgCostUsd * whatsappUsdBrl;
  const pctDoTetoZap = whatsappMonthlyCapBrl
    ? Math.min(100, (custoZapMesBrl / whatsappMonthlyCapBrl) * 100)
    : 0;

  const doneTotal = stats.doneCount + stats.pendingCount;
  const rotuloAnterior = period === "day" ? "vs dia anterior" : period === "week" ? "vs semana passada" : "vs mês passado";
  const maxPorDia = Math.max(1, ...stats.porDia.map((d) => d.done + d.pending));

  const moodOn = isFeatureEnabled(board.state.settings.featureFlags, "mood");
  const sleepOn = isFeatureEnabled(board.state.settings.featureFlags, "sleep");
  // Painel desligado em Configurações some também daqui; os dados continuam guardados.
  const habitosOn = isFeatureEnabled(board.state.settings.featureFlags, "panel_habitos");
  const diaADiaOn = isFeatureEnabled(board.state.settings.featureFlags, "panel_diadia");
  const diasDeSono = period === "month" ? 30 : 14;
  const sono = useMemo(
    () => (sleepOn ? resumoDoSono(board.state.dailyLogs, board.state.tasks, today, diasDeSono) : null),
    [sleepOn, board.state.dailyLogs, board.state.tasks, today, diasDeSono]
  );

  function shiftPeriod(dir: 1 | -1) {
    if (period === "day") {
      setDayAnchor((iso) => isoAddDays(iso, dir));
    } else if (period === "week") {
      const d = new Date(weekAnchor);
      d.setDate(d.getDate() + dir * 7);
      setWeekAnchor(d);
    } else {
      setMonthAnchor(monthAnchorOf(new Date(monthAnchor.getFullYear(), monthAnchor.getMonth() + dir, 1)));
    }
  }

  return (
    <div className="section">
      <div className="dsh-head">
        <span className="dsh-title">{rangeLabel(period, dayAnchor, weekAnchor, monthAnchor)}</span>
        <button className="dsh-nav-btn" type="button" aria-label="período anterior" onClick={() => shiftPeriod(-1)}>
          ‹
        </button>
        <button className="dsh-nav-btn" type="button" aria-label="próximo período" onClick={() => shiftPeriod(1)}>
          ›
        </button>
        <span className="dsh-head-space" />
        <div className="dsh-seg">
          <button type="button" className={"dsh-seg-btn" + (period === "day" ? " on" : "")} onClick={() => setPeriod("day")}>
            Dia
          </button>
          <button type="button" className={"dsh-seg-btn" + (period === "week" ? " on" : "")} onClick={() => setPeriod("week")}>
            Semana
          </button>
          <button type="button" className={"dsh-seg-btn" + (period === "month" ? " on" : "")} onClick={() => setPeriod("month")}>
            Mês
          </button>
        </div>
      </div>

      {onAbrirAnotacoes && <AnotacoesPainel onAbrir={onAbrirAnotacoes} />}

      {/* Uma faixa só, dividida por linha de 1px — não sete cartões soltos.
          Os números são irmãos: separá-los em cartões fazia cada um pedir
          atenção por conta própria. */}
      <div className="dsh-kpis">
        <div className="dsh-kpi destaque">
          <span className="dsh-kpi-n">{stats.doneCount}</span>
          <span className="dsh-kpi-l">Concluídas no período</span>
          <span className="dsh-kpi-cmp">
            <Variacao atual={stats.doneCount} antes={stats.anterior.done} />
            {stats.anterior.done > 0 && <em>{rotuloAnterior}</em>}
          </span>
        </div>
        <button
          type="button"
          className={"dsh-kpi" + (stats.overdueCount > 0 ? " alerta" : "")}
          title={stats.overdueCount > 0 ? "Ver as tarefas atrasadas" : undefined}
          disabled={stats.overdueCount === 0}
          onClick={() => setModal({ title: "Atrasadas", tasks: stats.overdueTasks })}
        >
          <span className="dsh-kpi-n">
            {stats.overdueCount}
            {stats.overdueCount > 0 && (
              <span className="dsh-kpi-aviso perigo" role="img" aria-label="atenção: há tarefas atrasadas">
                <WarningIcon />
              </span>
            )}
          </span>
          <span className="dsh-kpi-l">Atrasadas</span>
        </button>
        <button
          type="button"
          className={"dsh-kpi" + (stats.openTopicTotal > 0 ? " atencao" : "")}
          title={
            stats.openTopicTotal > 0
              ? `${stats.openTopicTotal} tópico(s) em aberto em ${stats.openTopicTasks.length} tarefa(s) — clique pra ver a lista`
              : undefined
          }
          disabled={stats.openTopicTotal === 0}
          onClick={() => setModal({ title: "Tarefas com tópicos abertos", tasks: stats.openTopicTasks })}
        >
          <span className="dsh-kpi-n">
            {stats.openTopicTotal}
            {stats.openTopicTotal > 0 && (
              <span className="dsh-kpi-aviso" role="img" aria-label="atenção: há tópicos sem concluir">
                <WarningIcon />
              </span>
            )}
          </span>
          <span className="dsh-kpi-l">Tópicos abertos</span>
        </button>
        <div className="dsh-kpi">
          <span className="dsh-kpi-n">
            <Tempo min={stats.totalMin} />
          </span>
          <span className="dsh-kpi-l">Tempo total</span>
          <span className="dsh-kpi-cmp">
            <Variacao atual={stats.totalMin} antes={stats.anterior.totalMin} />
            {stats.anterior.totalMin > 0 && <em>{rotuloAnterior}</em>}
          </span>
        </div>
        <div className="dsh-kpi">
          <span className="dsh-kpi-n">
            <Tempo min={stats.workMin} />
          </span>
          <span className="dsh-kpi-l">Horas trabalhadas</span>
          <span className="dsh-kpi-cmp">
            <Variacao atual={stats.workMin} antes={stats.anterior.workMin} />
            {stats.anterior.workMin > 0 && <em>{rotuloAnterior}</em>}
          </span>
        </div>
        <div className="dsh-kpi">
          <span className="dsh-kpi-n">
            <Tempo min={stats.studyMin} />
          </span>
          <span className="dsh-kpi-l">Estudo e dev. pessoal</span>
          <span className="dsh-kpi-cmp">
            <Variacao atual={stats.studyMin} antes={stats.anterior.studyMin} />
            {stats.anterior.studyMin > 0 && <em>{rotuloAnterior}</em>}
          </span>
        </div>
      </div>

      {/* Três colunas fixas, e assunto irmão dentro do MESMO cartão.
          O `column-count` de antes reordenava os blocos sozinho conforme a
          altura de cada um: o painel mudava de arrumação a cada semana, e
          nunca dava pra decorar onde as coisas ficam. */}
      <div className="dsh-grid">
        <div className="dsh-card">
          <div className="dsh-card-title">Tarefas</div>
          {stats.taskStatuses.map((st) => (
            <button
              type="button"
              key={st.id}
              className="dsh-row"
              onClick={() => setModal({ title: st.label, tasks: stats.statusBuckets[st.id] || [] })}
            >
              <span className="dsh-dot" style={{ background: st.color }} />
              <span className="dsh-row-name">{st.label}</span>
              <span className="dsh-row-n">{(stats.statusBuckets[st.id] || []).length}</span>
            </button>
          ))}
          <button
            type="button"
            className="dsh-row"
            onClick={() => setModal({ title: "Atrasadas", tasks: stats.overdueTasks })}
          >
            <span className="dsh-dot" style={{ background: "var(--danger)" }} />
            <span className="dsh-row-name">Atrasadas</span>
            <span className="dsh-row-n">{stats.overdueCount}</span>
          </button>

          <div className="dsh-sep" />

          <div className="dsh-sub">Concluídas × pendentes</div>
          <div className="dsh-bar">
            {doneTotal > 0 && <span style={{ width: `${(stats.doneCount / doneTotal) * 100}%` }} />}
          </div>
          <div className="dsh-hint">
            {stats.doneCount} concluídas · {stats.pendingCount} pendentes
          </div>

          <div className="dsh-sep" />

          <div className="dsh-sub">Prioridade das pendentes</div>
          {(["alta", "media", "baixa"] as Priority[]).map((p) => (
            <div className="dsh-prio" key={p}>
              <span className="dsh-prio-l">{p === "alta" ? "Alta" : p === "media" ? "Média" : "Baixa"}</span>
              <div className="dsh-bar">
                <span
                  style={{
                    width: `${(stats.priorityPending[p] / maxPriority) * 100}%`,
                    background:
                      p === "alta" ? "var(--flag-alta)" : p === "media" ? "var(--flag-media)" : "var(--flag-baixa)",
                  }}
                />
              </div>
              <span className="dsh-prio-n">{stats.priorityPending[p]}</span>
            </div>
          ))}
        </div>

        <div className="dsh-card dsh-card-humor">
          {moodOn && (
            <>
              <div className="dsh-card-title">Humor</div>
              {stats.moodAvg === null ? (
                <div className="dsh-empty">Nenhum humor registrado no período.</div>
              ) : (
                <>
                  <div className="dsh-mood">
                    <span className="dsh-mood-emoji" style={{ color: moodByValue(Math.round(stats.moodAvg))?.color }}>
                      <MoodFaceIcon value={Math.round(stats.moodAvg)} size={22} />
                    </span>
                    <span className="dsh-mood-n">{stats.moodAvg.toFixed(1).replace(".", ",")}</span>
                    <span className="dsh-mood-l">
                      {moodByValue(Math.round(stats.moodAvg))?.label}
                      <em>média do período</em>
                    </span>
                  </div>
                  <div className="dsh-mood-days">
                    {stats.moodDays.map((d) => (
                      <span
                        key={d.iso}
                        className="dsh-mood-day"
                        title={`${d.iso}${d.mood !== null ? " — " + moodByValue(d.mood)?.label : ""}`}
                        style={d.mood !== null ? { background: moodByValue(d.mood)?.color } : undefined}
                      />
                    ))}
                  </div>
                </>
              )}
              <div className="dsh-sep" />
            </>
          )}

          {sono && (
            <>
              <div className="dsh-card-title">
                Sono <span className="dsh-card-tag">últimos {diasDeSono} dias</span>
              </div>
              <div className="dsh-sleep">
                <span className="dsh-sleep-n">{fmtHorasMin(sono.mediaMin)}</span>
                <span className="dsh-sleep-l">
                  por noite em média
                  <em>
                    {sono.noites} noites registradas · deita por volta de {sono.deitarMedio}
                  </em>
                </span>
              </div>
              <div className="dl-sleep-tip dsh-sleep-tip">{sono.dica}</div>
              <div className="dsh-sep" />
            </>
          )}

          <div className="dsh-card-title">Onde foi o tempo</div>
          {!pieEntries.length && <div className="dsh-empty">Nada com tempo registrado no período.</div>}
          {!!pieEntries.length && (
            <div className="dsh-donut-wrap">
              <div className="dsh-donut" style={{ background: pieGradient }} />
              <div className="dsh-legend">
                {pieEntries.map(({ key, label, min, color }) => (
                  <div className="dsh-legend-row" key={key}>
                    <span className="dsh-dot" style={{ background: color }} />
                    <span className="dsh-legend-name">{label}</span>
                    <span className="dsh-legend-n">{Math.round((min / catTotal) * 100)}%</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Hábitos e Dia a Dia voltam ao Dashboard, mas só como RESUMO: as
            linhas com tempo e dias ativos, que foi o que ele apontou no print.
            Os blocos da home, com play, check por dia da semana e edição,
            continuam fora — ele foi explícito que ali no Dashboard não quer
            aquilo, e já tinha pedido pra remover. Resumo lê; a home é onde se
            mexe. */}
        {/* Coluna do meio: gráfico, hábitos e horas por cliente empilhados. Assim "Horas por cliente" não fica sozinho com a linha vazia ao lado, e o gráfico não estica por causa do vizinho. */}
        <div className="dsh-coluna-meio">
        {stats.porDia.length > 1 && (
          <div className="dsh-card">
            <div className="dsh-card-title">
              Concluídas e pendentes por dia
            </div>
            <div className="dsh-dia-chart" role="img" aria-label="Tarefas concluídas e pendentes em cada dia do período">
              {stats.porDia.map((d) => (
                <div className="dsh-dia-col" key={d.iso} title={`${fmtDayMonth(d.iso)}: ${d.done} concluídas, ${d.pending} pendentes`}>
                  <span className="dsh-dia-n">{d.done + d.pending > 0 ? d.done + d.pending : ""}</span>
                  <span className="dsh-dia-pend" style={{ height: `${(d.pending / maxPorDia) * 96}px` }} />
                  <span className="dsh-dia-done" style={{ height: `${(d.done / maxPorDia) * 96}px` }} />
                </div>
              ))}
            </div>
            <div className="dsh-dia-eixo">
              {stats.porDia.map((d) => (
                <span key={d.iso} className={d.iso === today ? "hoje" : undefined}>
                  {period === "month" ? dateFromISO(d.iso).getDate() : DAY_NAMES[dateFromISO(d.iso).getDay()].slice(0, 3)}
                </span>
              ))}
            </div>
            <div className="dsh-hint">
              <span className="dsh-legenda-quad done" /> concluídas <span className="dsh-legenda-quad pend" /> pendentes
            </div>
          </div>
        )}

        {((habitosOn && stats.habitStats.length > 0) || (diaADiaOn && stats.blockStats.length > 0)) && (
          <div className="dsh-card">
            {habitosOn && stats.habitStats.length > 0 && (
              <>
                <div className="dsh-card-title">
                  Hábitos <span className="dsh-card-tag">tempo e dias ativos</span>
                </div>
                {stats.habitStats.map((h) => (
                  <LinhaDeHabito key={h.id} nome={h.name} min={h.min} dias={h.count} de={stats.diasNoPeriodo} />
                ))}
              </>
            )}
            {habitosOn && diaADiaOn && stats.habitStats.length > 0 && stats.blockStats.length > 0 && <div className="dsh-sep" />}
            {diaADiaOn && stats.blockStats.length > 0 && (
              <>
                <div className="dsh-card-title">
                  Dia a Dia <span className="dsh-card-tag">tempo e dias ativos</span>
                </div>
                {stats.blockStats.map((b) => (
                  <LinhaDeHabito key={b.id} nome={b.name} min={b.min} dias={b.count} de={stats.diasNoPeriodo} />
                ))}
              </>
            )}
          </div>
        )}

        {/* Horas por cliente. Só aparece quando existe tempo em tarefa COM
            cliente preenchido — num período sem isso, o cartão seria uma caixa
            vazia ocupando uma coluna da grade.

            A barra mede a fatia de cada cliente no tempo de cliente do período,
            não no tempo total: comparar com o total do período faria todas as
            barras parecerem curtas por causa das tarefas sem cliente, e a
            pergunta dele é como o tempo de cliente se reparte. */}
        {stats.clientStats.length > 0 && (
          <div className="dsh-card">
            <div className="dsh-card-title">
              Horas por cliente <span className="dsh-card-tag">no período</span>
            </div>
            {stats.clientStats.map((c) => (
              <div className="dsh-hab" key={c.nome}>
                <div className="dsh-hab-topo">
                  <span className="dsh-hab-nome">{c.nome}</span>
                  <span className="mono dsh-hab-n">
                    <Tempo min={c.min} />
                  </span>
                  <span className="mono dsh-hab-d">
                    {Math.round((c.min / stats.clientMinTotal) * 100)}%
                  </span>
                </div>
                <div className="dsh-bar">
                  <span style={{ width: `${(c.min / stats.clientMinTotal) * 100}%` }} />
                </div>
              </div>
            ))}
            <div className="dsh-sep" />
            <div className="dsh-row">
              <span className="dsh-row-name">Total com clientes</span>
              <span className="mono dsh-row-n">
                <Tempo min={stats.clientMinTotal} />
              </span>
            </div>
          </div>
        )}

        </div>

        {/* Faixa de largura inteira, não um terceiro cartão na grade de duas
            colunas: um cartão sozinho na segunda linha deixaria metade da linha
            vazia, que é exatamente o buraco que ele reclamou nas Configurações.
            E os números aqui são poucos e largos — faixa serve melhor que caixa.
            A conta vem do mesmo hook das Configurações: um número só. */}
        {zap && (
          <div className="dsh-card dsh-card-largo">
            <div className="dsh-card-title">Custo do WhatsApp</div>
            <div className="dsh-wa-row">
              <div className="dsh-wa-item">
                <span className="dsh-wa-n">{zap.noMes}</span>
                <span className="dsh-wa-l">Mensagens no mês</span>
              </div>
              <div className="dsh-wa-item">
                <span className="dsh-wa-n">{fmtBRL(Math.round(custoZapMesBrl * 100))}</span>
                <span className="dsh-wa-l">Gasto no mês</span>
              </div>
              <div className="dsh-wa-item">
                <span className="dsh-wa-n">{zap.entregues}</span>
                <span className="dsh-wa-l">Entregues</span>
              </div>
              {zap.semConfirmacao > 0 && (
                <div className="dsh-wa-item">
                  <span className="dsh-wa-n">{zap.semConfirmacao}</span>
                  <span className="dsh-wa-l">Sem confirmação</span>
                </div>
              )}
            </div>
            {/* A comparação com o mês passado em uma linha. O Dashboard é de
                leitura rápida; o mês a mês completo fica nas Configurações. */}
            {zap.anterior && (
              <div className="dsh-hint" style={{ marginBottom: "var(--sp-2)" }}>
                {zap.anterior.rotulo}: {zap.anterior.enviadas}{" "}
                {zap.anterior.enviadas === 1 ? "mensagem" : "mensagens"} ·{" "}
                {fmtBRL(Math.round(zap.anterior.enviadas * whatsappMsgCostUsd * whatsappUsdBrl * 100))}
              </div>
            )}
            {whatsappMonthlyCapBrl !== null && (
              <>
                <div className="dsh-bar">
                  <span
                    style={{
                      width: `${pctDoTetoZap}%`,
                      // Vermelho só quando estourou. Amarelo "quase lá" viraria
                      // um alerta permanente, e alerta permanente ninguém lê.
                      background: pctDoTetoZap >= 100 ? "var(--danger)" : "var(--accent)",
                    }}
                  />
                </div>
                <div className="dsh-hint">
                  {fmtBRL(Math.round(custoZapMesBrl * 100))} de {fmtBRL(Math.round(whatsappMonthlyCapBrl * 100))} do teto
                </div>
              </>
            )}
          </div>
        )}

        {ia && ia.noMes.conversas > 0 && (
          <div className="dsh-card dsh-card-largo">
            <div className="dsh-card-title">Custo da IA</div>
            <div className="dsh-wa-row">
              <div className="dsh-wa-item">
                <span className="dsh-wa-n">{ia.noMes.conversas}</span>
                <span className="dsh-wa-l">Respostas no mês</span>
              </div>
              <div className="dsh-wa-item">
                <span className="dsh-wa-n">{fmtBRL(Math.round(ia.noMes.custoBrl * 100))}</span>
                <span className="dsh-wa-l">Gasto no mês</span>
              </div>
            </div>
            <div className="dsh-bar">
              <span
                style={{
                  width: `${iaMonthlyCapBrl > 0 ? Math.min(100, (ia.noMes.custoBrl / iaMonthlyCapBrl) * 100) : 100}%`,
                  background: ia.noMes.custoBrl >= iaMonthlyCapBrl ? "var(--danger)" : "var(--accent)",
                }}
              />
            </div>
            <div className="dsh-hint">
              {fmtBRL(Math.round(ia.noMes.custoBrl * 100))} de {fmtBRL(Math.round(iaMonthlyCapBrl * 100))} do teto
            </div>
          </div>
        )}

      </div>

      {modal && (
        <TaskListModal
          title={modal.title}
          tasks={modal.tasks}
          onSelect={openTaskInDay}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}

/** Uma linha do resumo: nome, tempo no período, dias ativos e a barra da razão. */
function LinhaDeHabito({ nome, min, dias, de }: { nome: string; min: number; dias: number; de: number }) {
  // A barra mede CONSTÂNCIA (dias feitos sobre dias do período), não tempo.
  // Medir tempo exigiria uma meta por hábito que ele nunca definiu, e barra sem
  // denominador combinado não quer dizer nada.
  const pct = de > 0 ? Math.min(100, (dias / de) * 100) : 0;
  return (
    <div className="dsh-hab">
      <div className="dsh-hab-topo">
        <span className="dsh-hab-nome">{nome}</span>
        <span className="mono dsh-hab-n">
          <Tempo min={min} />
        </span>
        <span className="mono dsh-hab-d">
          {dias}/{de}d
        </span>
      </div>
      <div className="dsh-bar">
        <span style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

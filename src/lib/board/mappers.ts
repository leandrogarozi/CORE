import { lerOpcoesDoDia } from "./opcoes-do-dia";
import type { Json, Tables, TablesInsert, TablesUpdate } from "@/lib/database.types";
import type {
  ActiveTimer,
  Attachment,
  AttachmentEntityType,
  BirthdayPhrase,
  Book,
  BookStatus,
  Category,
  Checklist,
  ChecklistExpense,
  ChecklistItem,
  SynapsePart,
  MetanoiaFrase,
  MetanoiaTema,
  MetanoiaOrigem,
  MetanoiaStatus,
  DailyLog,
  DayLog,
  DietMeal,
  MaintenanceAsset,
  MaintenanceItem,
  MaintenanceService,
  Medication,
  PantryItem,
  PantryUsage,
  PantryStatus,
  QuickNote,
  OdometerReading,
  MedicationGroup,
  MedicationTimeMode,
  Priority,
  Project,
  Repeat,
  RecurringItem,
  Reminder,
  ReminderStatus,
  Settings,
  StudyModule,
  StudyPlan,
  Synapse,
  ShoppingItem,
  ShoppingLink,
  ShoppingList,
  Birthday,
  KnowledgeItem,
  Task,
  TaskSeries,
  TaskStatus,
  TaskPostponement,
  TaskTimeEntry,
  TimerKind,
} from "@/lib/types";
import { DEFAULT_TAG_COLORS } from "@/lib/types";
import { corValida } from "@/lib/metanoia";

type TaskRow = Tables<"tasks">;
type HabitRow = Tables<"habits">;
type BlockRow = Tables<"fixed_blocks">;
type HabitLogRow = Tables<"habit_logs">;
type BlockLogRow = Tables<"fixed_block_logs">;
type BlockLogEntryRow = Tables<"fixed_block_log_entries">;
type SeriesRow = Tables<"task_series">;
type TaskTimeEntryRow = Tables<"task_time_entries">;
type StudyPlanRow = Tables<"study_plans">;
type MaintenanceAssetRow = Tables<"maintenance_assets">;
type OdometerReadingRow = Tables<"maintenance_odometer_readings">;
type MaintenanceItemRow = Tables<"maintenance_items">;
type MaintenanceServiceRow = Tables<"maintenance_services">;
type TaskPostponementRow = Tables<"task_postponements">;
type TaskStatusRow = Tables<"task_statuses">;
type SettingsRow = Tables<"settings">;
type ActiveTimerRow = Tables<"active_timer">;
type DailyLogRow = Tables<"daily_logs">;
type BookRow = Tables<"books">;
type ReminderRow = Tables<"reminders">;
type MedicationRow = Tables<"medications">;
type PantryItemRow = Tables<"pantry_items">;
type QuickNoteRow = Tables<"quick_notes">;
type MedicationGroupRow = Tables<"medication_groups">;
type ChecklistRow = Tables<"checklists">;
type DietMealRow = Tables<"diet_meals">;
type ProjectRow = Tables<"projects">;
type AttachmentRow = Tables<"attachments">;

export function rowToTask(row: TaskRow): Task {
  return {
    id: row.id,
    code: row.code ?? "",
    title: row.title,
    category: row.category as Category,
    category2: row.category2 as Category | null,
    priority: row.priority as Priority,
    date: row.date,
    time: row.time ?? "",
    endDate: row.end_date,
    endTime: row.end_time,
    durationMin: row.duration_minutes,
    expectedDurationMin: row.expected_duration_min,
    note: row.note ?? "",
    done: row.done,
    order: row.sort_order,
    seriesId: row.series_id,
    studyPlanId: row.study_plan_id,
    habitId: row.habit_id ?? null,
    blockId: row.block_id ?? null,
    challenging: row.challenging,
    follows: row.follows,
    isEvent: row.is_event,
    trackedSeconds: row.tracked_seconds,
    quick: row.quick,
    statusId: row.status_id,
    deletedAt: row.deleted_at,
    projectId: row.project_id,
    client: row.client,
    cancelled: row.cancelada ?? false,
    guests: row.convidados ?? [],
  };
}

export function taskToRow(t: Partial<Task> & { id: string }, userId: string): TablesUpdate<"tasks"> {
  const row: TablesUpdate<"tasks"> = { user_id: userId };
  if (t.title !== undefined) row.title = t.title;
  if (t.category !== undefined) row.category = t.category;
  if (t.category2 !== undefined) row.category2 = t.category2;
  if (t.priority !== undefined) row.priority = t.priority;
  if (t.date !== undefined) row.date = t.date;
  if (t.time !== undefined) row.time = t.time || null;
  if (t.endDate !== undefined) row.end_date = t.endDate;
  if (t.endTime !== undefined) row.end_time = t.endTime;
  if (t.durationMin !== undefined) row.duration_minutes = t.durationMin;
  if (t.expectedDurationMin !== undefined) row.expected_duration_min = t.expectedDurationMin;
  if (t.note !== undefined) row.note = t.note;
  if (t.done !== undefined) row.done = t.done;
  if (t.order !== undefined) row.sort_order = t.order;
  if (t.seriesId !== undefined) row.series_id = t.seriesId;
  if (t.studyPlanId !== undefined) row.study_plan_id = t.studyPlanId;
  if (t.habitId !== undefined) row.habit_id = t.habitId;
  if (t.blockId !== undefined) row.block_id = t.blockId;
  if (t.isEvent !== undefined) row.is_event = t.isEvent;
  if (t.challenging !== undefined) row.challenging = t.challenging;
  if (t.follows !== undefined) row.follows = t.follows;
  // tracked_seconds de propósito FORA daqui: ele é espelho da soma do tempo por
  // dia e quem escreve é writeTaskTime. Se a edição da tarefa também mandasse
  // esse campo, um total velho em memória poderia sobrescrever o certo.
  if (t.quick !== undefined) row.quick = t.quick;
  if (t.statusId !== undefined) row.status_id = t.statusId;
  if (t.deletedAt !== undefined) row.deleted_at = t.deletedAt;
  if (t.projectId !== undefined) row.project_id = t.projectId;
  if (t.client !== undefined) row.client = t.client;
  if (t.guests !== undefined) row.convidados = t.guests;
  if (t.cancelled !== undefined) row.cancelada = t.cancelled;
  return row;
}

export function taskToInsertRow(t: Task, userId: string): TablesInsert<"tasks"> {
  return {
    id: t.id,
    user_id: userId,
    // Sem código no objeto (tarefa antiga), deixa o banco aplicar o default em
    // vez de gravar vazio — assim toda tarefa nova tem código de qualquer jeito.
    code: t.code || undefined,
    title: t.title,
    category: t.category,
    category2: t.category2,
    priority: t.priority,
    date: t.date,
    time: t.time || null,
    end_date: t.endDate,
    end_time: t.endTime,
    duration_minutes: t.durationMin,
    expected_duration_min: t.expectedDurationMin,
    note: t.note,
    done: t.done,
    sort_order: t.order,
    series_id: t.seriesId,
    study_plan_id: t.studyPlanId,
    habit_id: t.habitId,
    block_id: t.blockId,
    challenging: t.challenging,
    follows: t.follows,
    is_event: t.isEvent,
    tracked_seconds: t.trackedSeconds,
    quick: t.quick,
    status_id: t.statusId,
    deleted_at: t.deletedAt,
    project_id: t.projectId,
    client: t.client,
    convidados: t.guests,
    cancelada: t.cancelled,
  };
}

export function rowToTaskTimeEntry(row: TaskTimeEntryRow): TaskTimeEntry {
  return {
    id: row.id,
    taskId: row.task_id,
    date: row.log_date,
    seconds: row.seconds,
  };
}

export function rowToTaskPostponement(row: TaskPostponementRow): TaskPostponement {
  return {
    id: row.id,
    taskId: row.task_id,
    fromDate: row.from_date,
    toDate: row.to_date,
    reason: row.reason,
    createdAt: row.created_at,
  };
}

export function rowToMaintenanceAsset(row: MaintenanceAssetRow): MaintenanceAsset {
  return {
    id: row.id,
    name: row.name,
    kind: row.kind as MaintenanceAsset["kind"],
    tracksOdometer: row.tracks_odometer,
    odometerUnit: row.odometer_unit,
    odometerReminderDays: row.odometer_reminder_days,
    order: row.sort_order,
  };
}

export function rowToOdometerReading(row: OdometerReadingRow): OdometerReading {
  return { id: row.id, assetId: row.asset_id, reading: row.reading, readOn: row.read_on };
}

export function rowToMaintenanceItem(row: MaintenanceItemRow): MaintenanceItem {
  return {
    id: row.id,
    assetId: row.asset_id,
    name: row.name,
    intervalMonths: row.interval_months,
    intervalDistance: row.interval_distance,
    alertDaysBefore: row.alert_days_before,
    alertDistanceBefore: row.alert_distance_before,
    lastDoneOn: row.last_done_on,
    lastDoneOdometer: row.last_done_odometer,
    note: row.note,
    observation: row.observation ?? "",
    waiting: row.waiting ?? false,
    cycleStartOn: row.cycle_start_on ?? null,
    active: row.active,
    order: row.sort_order,
    whatsapp: row.whatsapp ?? false,
    buyDaysBefore: row.buy_days_before,
    boughtOn: row.bought_on,
    whatsappBuy: row.whatsapp_buy ?? false,
    whatsappOverdue: row.whatsapp_overdue ?? false,
    appBuy: row.app_buy ?? true,
    appDo: row.app_do ?? true,
    appOverdue: row.app_overdue ?? true,
    overdueFrom: row.overdue_from,
  };
}

export function maintenanceItemToUpdateRow(i: Partial<MaintenanceItem>): TablesUpdate<"maintenance_items"> {
  const row: TablesUpdate<"maintenance_items"> = {};
  if (i.name !== undefined) row.name = i.name;
  if (i.intervalMonths !== undefined) row.interval_months = i.intervalMonths;
  if (i.intervalDistance !== undefined) row.interval_distance = i.intervalDistance;
  if (i.alertDaysBefore !== undefined) row.alert_days_before = i.alertDaysBefore;
  if (i.alertDistanceBefore !== undefined) row.alert_distance_before = i.alertDistanceBefore;
  if (i.lastDoneOn !== undefined) row.last_done_on = i.lastDoneOn;
  if (i.lastDoneOdometer !== undefined) row.last_done_odometer = i.lastDoneOdometer;
  if (i.note !== undefined) row.note = i.note;
  if (i.observation !== undefined) row.observation = i.observation;
  if (i.waiting !== undefined) row.waiting = i.waiting;
  if (i.cycleStartOn !== undefined) row.cycle_start_on = i.cycleStartOn;
  if (i.active !== undefined) row.active = i.active;
  if (i.whatsapp !== undefined) row.whatsapp = i.whatsapp;
  if (i.buyDaysBefore !== undefined) row.buy_days_before = i.buyDaysBefore;
  if (i.boughtOn !== undefined) row.bought_on = i.boughtOn;
  if (i.whatsappBuy !== undefined) row.whatsapp_buy = i.whatsappBuy;
  if (i.whatsappOverdue !== undefined) row.whatsapp_overdue = i.whatsappOverdue;
  if (i.appBuy !== undefined) row.app_buy = i.appBuy;
  if (i.appDo !== undefined) row.app_do = i.appDo;
  if (i.appOverdue !== undefined) row.app_overdue = i.appOverdue;
  if (i.overdueFrom !== undefined) row.overdue_from = i.overdueFrom;
  return row;
}

export function rowToMaintenanceService(row: MaintenanceServiceRow): MaintenanceService {
  return {
    id: row.id,
    itemId: row.item_id,
    doneOn: row.done_on,
    odometer: row.odometer,
    costCents: row.cost_cents,
    note: row.note,
  };
}

export function rowToStudyPlan(row: StudyPlanRow): StudyPlan {
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    totalMinutes: row.total_minutes,
    sessionMinutes: row.session_minutes,
    weekDays: row.week_days ?? [],
    startDate: row.start_date,
    deadline: row.deadline,
    status: row.status as StudyPlan["status"],
    category: row.category as Category,
    category2: row.category2 as Category | null,
    createdAt: row.created_at.slice(0, 10),
    modules: ((row.modules as unknown as StudyModule[] | null) ?? []),
  };
}

export function studyPlanToInsertRow(p: StudyPlan, userId: string): TablesInsert<"study_plans"> {
  return {
    id: p.id,
    user_id: userId,
    name: p.name,
    description: p.description,
    total_minutes: p.totalMinutes,
    session_minutes: p.sessionMinutes,
    week_days: p.weekDays,
    start_date: p.startDate,
    deadline: p.deadline,
    status: p.status,
    category: p.category,
    category2: p.category2,
    modules: p.modules as unknown as Json,
  };
}

export function studyPlanToUpdateRow(p: Partial<StudyPlan>): TablesUpdate<"study_plans"> {
  const row: TablesUpdate<"study_plans"> = {};
  if (p.name !== undefined) row.name = p.name;
  if (p.description !== undefined) row.description = p.description;
  if (p.totalMinutes !== undefined) row.total_minutes = p.totalMinutes;
  if (p.sessionMinutes !== undefined) row.session_minutes = p.sessionMinutes;
  if (p.weekDays !== undefined) row.week_days = p.weekDays;
  if (p.startDate !== undefined) row.start_date = p.startDate;
  if (p.deadline !== undefined) row.deadline = p.deadline;
  if (p.status !== undefined) row.status = p.status;
  if (p.category !== undefined) row.category = p.category;
  if (p.category2 !== undefined) row.category2 = p.category2;
  if (p.modules !== undefined) row.modules = p.modules as unknown as Json;
  row.updated_at = new Date().toISOString();
  return row;
}

export function rowToTaskStatus(row: TaskStatusRow): TaskStatus {
  return {
    id: row.id,
    label: row.label,
    color: row.color,
    isDone: row.is_done,
    isScheduled: row.is_scheduled,
    order: row.sort_order,
  };
}

export function taskStatusToInsertRow(s: TaskStatus, userId: string): TablesInsert<"task_statuses"> {
  return {
    id: s.id,
    user_id: userId,
    label: s.label,
    color: s.color,
    is_done: s.isDone,
    is_scheduled: s.isScheduled,
    sort_order: s.order,
  };
}

export function taskStatusToUpdateRow(s: Partial<TaskStatus>): TablesUpdate<"task_statuses"> {
  const row: TablesUpdate<"task_statuses"> = {};
  if (s.label !== undefined) row.label = s.label;
  if (s.color !== undefined) row.color = s.color;
  if (s.isDone !== undefined) row.is_done = s.isDone;
  if (s.order !== undefined) row.sort_order = s.order;
  return row;
}

export function rowToSeries(row: SeriesRow): TaskSeries {
  return {
    id: row.id,
    title: row.title,
    category: row.category as Category,
    category2: row.category2 as Category | null,
    priority: row.priority as Priority,
    note: row.note ?? "",
    time: row.time ?? "",
    repeat: row.repeat as Repeat,
    startDate: row.start_date,
    skippedDates: row.skipped_dates ?? [],
    habitId: row.habit_id ?? null,
    blockId: row.block_id ?? null,
  };
}

export function seriesToInsertRow(s: TaskSeries, userId: string): TablesInsert<"task_series"> {
  return {
    id: s.id,
    user_id: userId,
    title: s.title,
    category: s.category,
    category2: s.category2,
    priority: s.priority,
    note: s.note,
    time: s.time || null,
    repeat: s.repeat,
    start_date: s.startDate,
    skipped_dates: s.skippedDates,
    habit_id: s.habitId,
    block_id: s.blockId,
  };
}

export function seriesToUpdateRow(s: Partial<TaskSeries>): TablesUpdate<"task_series"> {
  const row: TablesUpdate<"task_series"> = {};
  if (s.title !== undefined) row.title = s.title;
  if (s.category !== undefined) row.category = s.category;
  if (s.category2 !== undefined) row.category2 = s.category2;
  if (s.priority !== undefined) row.priority = s.priority;
  if (s.note !== undefined) row.note = s.note;
  if (s.time !== undefined) row.time = s.time || null;
  if (s.repeat !== undefined) row.repeat = s.repeat;
  if (s.startDate !== undefined) row.start_date = s.startDate;
  if (s.skippedDates !== undefined) row.skipped_dates = s.skippedDates;
  if (s.habitId !== undefined) row.habit_id = s.habitId;
  if (s.blockId !== undefined) row.block_id = s.blockId;
  return row;
}

export function buildRecurring(
  items: (HabitRow | BlockRow)[],
  logs: (HabitLogRow | BlockLogRow)[],
  logKeyField: "habit_id" | "block_id",
  entryRows?: BlockLogEntryRow[]
): RecurringItem[] {
  return items
    .map((item) => {
      const itemLogs: Record<string, DayLog> = {};
      logs
        .filter((l) => (l as Record<string, unknown>)[logKeyField] === item.id)
        .forEach((l) => {
          itemLogs[l.log_date] = { checked: l.checked, trackedSeconds: l.tracked_seconds, note: l.note };
        });
      entryRows
        ?.filter((e) => e.block_id === item.id)
        .forEach((e) => {
          const log = itemLogs[e.log_date] ?? { checked: true, trackedSeconds: 0 };
          const entries = [...(log.entries ?? []), { id: e.id, note: e.note, minutes: e.minutes }];
          itemLogs[e.log_date] = { ...log, entries };
        });
      const noteOptions = "note_options" in item ? ((item.note_options as string[] | null) ?? []) : undefined;
      // A coluna nasceu depois: linha antiga vem sem ela e fica sem tag, que é
      // exatamente o comportamento de antes.
      const category = (item as { category?: string | null }).category ?? null;
      return {
        id: item.id,
        name: item.name,
        durationMin: item.duration_minutes,
        order: item.sort_order,
        logs: itemLogs,
        noteOptions,
        category: (category as Category | null) ?? null,
      };
    })
    .sort((a, b) => a.order - b.order);
}

export function rowToSettings(row: SettingsRow | null): Settings {
  const tagColors = { ...DEFAULT_TAG_COLORS };
  if (row?.tag_colors && typeof row.tag_colors === "object") {
    Object.assign(tagColors, row.tag_colors as object);
  }
  return {
    tagColors,
    dailyBudgetHours: row?.daily_budget_hours ?? 12,
    waterGoalMl: row?.water_goal_ml ?? 2000,
    featureFlags: (row?.feature_flags as Record<string, boolean> | null) ?? {},
    avatarUrl: row?.avatar_url ?? null,
    preferredName: row?.preferred_name ?? null,
    birthDate: row?.birth_date ?? null,
    notifyPhone: row?.notify_phone ?? null,
    timezone: row?.timezone ?? null,
    waterStrategies: row?.water_strategies ?? null,
    dietPlan: row?.diet_plan ?? null,
    metanoiaVezes: row?.metanoia_vezes ?? 1,
    metanoiaInicio: row?.metanoia_inicio ?? "09:00",
    metanoiaFim: row?.metanoia_fim ?? "20:00",
    metanoiaPush: row?.metanoia_push ?? true,
    metanoiaTema: (row?.metanoia_tema as MetanoiaTema | undefined) ?? "auto",
    metanoiaCor: corValida(row?.metanoia_cor) ? (row?.metanoia_cor as string) : null,
    metanoiaPerguntasVezes: row?.metanoia_perguntas_vezes ?? 1,
    metanoiaPerguntasInicio: row?.metanoia_perguntas_inicio ?? "12:00",
    metanoiaPerguntasFim: row?.metanoia_perguntas_fim ?? "18:00",
    dietAppOptIn: row?.diet_app_opt_in ?? true,
    dietWhatsappOptIn: row?.diet_whatsapp_opt_in ?? false,
    whatsappMsgCostUsd: Number(row?.whatsapp_msg_cost_usd ?? 0.0068),
    iaMonthlyCapBrl: Number(row?.ia_monthly_cap_brl ?? 20),
    whatsappMonthlyCapBrl:
      row?.whatsapp_monthly_cap_brl === null || row?.whatsapp_monthly_cap_brl === undefined
        ? null
        : Number(row.whatsapp_monthly_cap_brl),
    whatsappUsdBrl: Number(row?.whatsapp_usd_brl ?? 5.1),
    bgTone: row?.bg_tone ?? null,
    bgIntensity: row?.bg_intensity ?? null,
    backupAreas: row?.backup_areas ?? null,
    backupName: row?.backup_name ?? null,
    birthdayMessages: lerFrases(row?.birthday_messages),
    dayOptions: lerOpcoesDoDia(row?.day_options),
  };
}

export function rowToDailyLog(row: DailyLogRow): DailyLog {
  return {
    waterMl: row.water_ml,
    dietPct: row.diet_pct,
    dietNote: row.diet_note,
    dietMealsChecked: row.diet_meals_checked ?? [],
    dietMealNotes: (row.diet_meal_notes as Record<string, string> | null) ?? {},
    sleptAt: row.slept_at ? row.slept_at.slice(0, 5) : null,
    wokeAt: row.woke_at ? row.woke_at.slice(0, 5) : null,
    mood: row.mood,
    moodNote: row.mood_note,
    moodEmotion: row.mood_emotion,
  };
}

export function rowToDietMeal(row: DietMealRow): DietMeal {
  return {
    id: row.id,
    name: row.name,
    time: row.meal_time,
    message: row.message,
    active: row.active,
    notifyWhatsapp: row.notify_whatsapp,
    weekDays: row.week_days,
  };
}

export function dietMealToInsertRow(m: DietMeal, userId: string): TablesInsert<"diet_meals"> {
  return {
    id: m.id,
    user_id: userId,
    name: m.name,
    meal_time: m.time,
    message: m.message,
    active: m.active,
    notify_whatsapp: m.notifyWhatsapp,
    week_days: m.weekDays,
  };
}

export function dietMealToUpdateRow(m: Partial<DietMeal>): TablesUpdate<"diet_meals"> {
  const row: TablesUpdate<"diet_meals"> = {};
  if (m.name !== undefined) row.name = m.name;
  if (m.time !== undefined) row.meal_time = m.time;
  if (m.message !== undefined) row.message = m.message;
  if (m.active !== undefined) row.active = m.active;
  if (m.notifyWhatsapp !== undefined) row.notify_whatsapp = m.notifyWhatsapp;
  if (m.weekDays !== undefined) row.week_days = m.weekDays;
  return row;
}

export function rowToActiveTimer(row: ActiveTimerRow): ActiveTimer {
  return {
    id: row.id,
    kind: row.kind as TimerKind,
    itemId: row.item_id,
    logDate: row.log_date,
    startedAt: new Date(row.started_at).getTime(),
    confirmedAt: row.confirmado_em ? new Date(row.confirmado_em).getTime() : null,
  };
}

export function rowToSynapse(row: Tables<"synapses">): Synapse {
  return {
    id: row.id,
    title: row.title,
    learning: row.learning,
    questions: row.questions,
    source: row.source,
    createdAt: row.created_at,
    kind: row.kind === "ideia" ? "ideia" : "sinapse",
    tag: row.tag === "estudo" ? "estudo" : "ideia",
    titleAuto: row.title_auto ?? false,
  };
}

export function synapseToInsertRow(sy: Synapse, userId: string): TablesInsert<"synapses"> {
  return {
    id: sy.id,
    user_id: userId,
    title: sy.title,
    learning: sy.learning,
    questions: sy.questions,
    source: sy.source,
    kind: sy.kind,
    tag: sy.tag,
    title_auto: sy.titleAuto,
  };
}

export function rowToSynapsePart(row: Tables<"synapse_parts">): SynapsePart {
  return {
    id: row.id,
    synapseId: row.synapse_id,
    title: row.title,
    kind: row.part_kind,
    date: row.part_date,
    body: row.body,
    perguntas: row.perguntas,
    source: row.source ?? "",
    dicas: row.dicas ?? "",
    order: row.sort_order,
    createdAt: row.created_at,
  };
}

export function synapsePartToInsertRow(p: SynapsePart, userId: string): TablesInsert<"synapse_parts"> {
  return {
    id: p.id,
    user_id: userId,
    synapse_id: p.synapseId,
    title: p.title,
    part_kind: p.kind,
    part_date: p.date,
    body: p.body,
    perguntas: p.perguntas,
    source: p.source,
    dicas: p.dicas,
    sort_order: p.order,
  };
}

export function rowToMetanoiaFrase(row: Tables<"metanoia_frases">): MetanoiaFrase {
  return {
    id: row.id,
    texto: row.texto,
    autor: row.autor,
    fonte: row.fonte,
    tipo: row.tipo === "pergunta" ? "pergunta" : "frase",
    origem: row.origem as MetanoiaOrigem,
    origemRef: row.origem_ref,
    status: row.status as MetanoiaStatus,
    favorita: row.favorita,
    createdAt: row.created_at,
  };
}

export function metanoiaFraseToInsertRow(f: MetanoiaFrase, userId: string): TablesInsert<"metanoia_frases"> {
  return {
    id: f.id,
    user_id: userId,
    texto: f.texto,
    autor: f.autor,
    fonte: f.fonte,
    tipo: f.tipo,
    origem: f.origem,
    origem_ref: f.origemRef,
    status: f.status,
    favorita: f.favorita,
  };
}

/** Links gravados como texto puro (antes de terem título) viram link sem título. */
function lerLinks(raw: unknown): ShoppingLink[] {
  if (!Array.isArray(raw)) return [];
  return raw.flatMap((x): ShoppingLink[] => {
    if (typeof x === "string") return x ? [{ title: "", url: x }] : [];
    if (x && typeof x === "object" && typeof (x as { url?: unknown }).url === "string") {
      const o = x as { title?: unknown; url: string };
      return [{ title: typeof o.title === "string" ? o.title : "", url: o.url }];
    }
    return [];
  });
}

export function rowToShoppingItem(row: Tables<"shopping_items">): ShoppingItem {
  return {
    id: row.id,
    listId: row.list_id,
    kind: row.kind === "desejo" ? "desejo" : "compra",
    name: row.name,
    note: row.note,
    links: lerLinks(row.links),
    done: row.done,
    doneOn: row.done_on,
    repeatDays: row.repeat_days,
    remindOn: row.remind_on,
    remindTime: row.remind_time,
    whatsapp: row.whatsapp,
    inApp: row.in_app,
    order: row.sort_order,
    createdAt: row.created_at,
  };
}

export function rowToKnowledgeItem(row: Tables<"knowledge_items">): KnowledgeItem {
  return {
    id: row.id,
    tipo: row.tipo,
    titulo: row.titulo,
    conteudo: row.conteudo,
    dataRef: row.data_ref,
    origem: row.origem,
    tags: row.tags ?? [],
    status:
      row.status === "aprovado" ? "aprovado" : row.status === "descartado" ? "descartado" : row.status === "superado" ? "superado" : "pendente",
    fonte: row.fonte === "manual" ? "manual" : row.fonte === "conector" ? "conector" : "importacao",
    lote: row.lote,
    replacesId: row.substitui_id,
    supersededBy: row.superado_por,
    supersededAt: row.superado_em,
    createdAt: row.created_at,
    updatedAt: row.updated_at ?? row.created_at,
  };
}

export function rowToShoppingList(row: Tables<"shopping_lists">): ShoppingList {
  return {
    id: row.id,
    kind: row.kind === "desejo" ? "desejo" : "compra",
    name: row.name,
    order: row.sort_order,
    reminderId: row.lembrete_id,
  };
}

export function shoppingToInsertRow(i: ShoppingItem, userId: string): TablesInsert<"shopping_items"> {
  return {
    id: i.id,
    user_id: userId,
    list_id: i.listId,
    kind: i.kind,
    name: i.name,
    note: i.note,
    links: i.links as unknown as Json,
    done: i.done,
    done_on: i.doneOn,
    repeat_days: i.repeatDays,
    remind_on: i.remindOn,
    remind_time: i.remindTime,
    whatsapp: i.whatsapp,
    in_app: i.inApp,
    sort_order: i.order,
  };
}

export function shoppingToUpdateRow(i: Partial<ShoppingItem>): TablesUpdate<"shopping_items"> {
  const row: TablesUpdate<"shopping_items"> = {};
  if (i.name !== undefined) row.name = i.name;
  if (i.listId !== undefined) row.list_id = i.listId;
  if (i.kind !== undefined) row.kind = i.kind;
  if (i.note !== undefined) row.note = i.note;
  if (i.links !== undefined) row.links = i.links as unknown as Json;
  if (i.done !== undefined) row.done = i.done;
  if (i.doneOn !== undefined) row.done_on = i.doneOn;
  if (i.repeatDays !== undefined) row.repeat_days = i.repeatDays;
  if (i.remindOn !== undefined) row.remind_on = i.remindOn;
  if (i.remindTime !== undefined) row.remind_time = i.remindTime;
  if (i.whatsapp !== undefined) row.whatsapp = i.whatsapp;
  if (i.inApp !== undefined) row.in_app = i.inApp;
  if (i.order !== undefined) row.sort_order = i.order;
  return row;
}

export function rowToBook(row: BookRow): Book {
  return {
    id: row.id,
    kind: row.kind === "filme" || row.kind === "serie" ? row.kind : "livro",
    title: row.title,
    status: row.status as BookStatus,
    priority: row.priority as Priority,
    insights: row.insights,
    startedAt: row.started_at,
    order: row.sort_order,
  };
}

export function bookToInsertRow(b: Book, userId: string): TablesInsert<"books"> {
  return {
    id: b.id,
    user_id: userId,
    kind: b.kind,
    title: b.title,
    status: b.status,
    priority: b.priority,
    insights: b.insights,
    started_at: b.startedAt,
    sort_order: b.order,
  };
}

export function bookToUpdateRow(b: Partial<Book>): TablesUpdate<"books"> {
  const row: TablesUpdate<"books"> = {};
  if (b.title !== undefined) row.title = b.title;
  if (b.status !== undefined) row.status = b.status;
  if (b.priority !== undefined) row.priority = b.priority;
  if (b.insights !== undefined) row.insights = b.insights;
  if (b.startedAt !== undefined) row.started_at = b.startedAt;
  if (b.order !== undefined) row.sort_order = b.order;
  return row;
}

export function rowToReminder(row: ReminderRow): Reminder {
  return {
    id: row.id,
    title: row.title,
    date: row.remind_date,
    time: row.remind_time,
    repeat: (row.repeat as Repeat) ?? "none",
    weekDays: row.week_days,
    alertMinutesBefore: row.alert_minutes_before,
    note: row.note,
    done: row.done,
    status: (row.status as ReminderStatus) ?? (row.done ? "done" : "pending"),
    deletedAt: row.deleted_at,
    taskId: row.task_id,
    sourceKind: (row.source_kind as Reminder["sourceKind"]) ?? null,
    sourceId: row.source_id,
    sourceStage: row.source_stage,
    inApp: row.in_app ?? true,
    push: row.push ?? true,
    whatsapp: row.whatsapp ?? true,
  };
}

export function reminderToInsertRow(r: Reminder, userId: string): TablesInsert<"reminders"> {
  return {
    id: r.id,
    user_id: userId,
    title: r.title,
    remind_date: r.date,
    remind_time: r.time,
    repeat: r.repeat === "none" ? null : r.repeat,
    week_days: r.weekDays,
    alert_minutes_before: r.alertMinutesBefore,
    note: r.note,
    done: r.done,
    status: r.status,
    deleted_at: r.deletedAt,
    task_id: r.taskId,
    source_kind: r.sourceKind,
    source_id: r.sourceId,
    source_stage: r.sourceStage,
    in_app: r.inApp ?? true,
    push: r.push ?? true,
    whatsapp: r.whatsapp,
  };
}

export function reminderToUpdateRow(r: Partial<Reminder>): TablesUpdate<"reminders"> {
  const row: TablesUpdate<"reminders"> = {};
  if (r.push !== undefined) row.push = r.push;
  if (r.title !== undefined) row.title = r.title;
  if (r.date !== undefined) row.remind_date = r.date;
  if (r.time !== undefined) row.remind_time = r.time;
  if (r.repeat !== undefined) row.repeat = r.repeat === "none" ? null : r.repeat;
  if (r.weekDays !== undefined) row.week_days = r.weekDays;
  if (r.alertMinutesBefore !== undefined) row.alert_minutes_before = r.alertMinutesBefore;
  if (r.note !== undefined) row.note = r.note;
  if (r.done !== undefined) row.done = r.done;
  if (r.status !== undefined) row.status = r.status;
  if (r.deletedAt !== undefined) row.deleted_at = r.deletedAt;
  if (r.taskId !== undefined) row.task_id = r.taskId;
  if (r.sourceKind !== undefined) row.source_kind = r.sourceKind;
  if (r.sourceId !== undefined) row.source_id = r.sourceId;
  if (r.sourceStage !== undefined) row.source_stage = r.sourceStage;
  if (r.inApp !== undefined) row.in_app = r.inApp;
  if (r.whatsapp !== undefined) row.whatsapp = r.whatsapp;
  return row;
}

export function rowToMedication(row: MedicationRow): Medication {
  return {
    id: row.id,
    groupId: row.group_id,
    name: row.name,
    time: row.med_time,
    notes: row.notes,
    startDate: row.start_date,
    durationDays: row.duration_days,
    weekDays: row.week_days,
    extraTimes: row.extra_times ?? [],
    intervalHours: row.interval_hours ?? null,
    active: row.active,
    // Coluna nova: linha antiga vem sem ela e o zap nasce apagado.
    whatsapp: row.whatsapp ?? false,
  };
}

export function medicationToInsertRow(m: Medication, userId: string): TablesInsert<"medications"> {
  return {
    id: m.id,
    user_id: userId,
    group_id: m.groupId,
    name: m.name,
    med_time: m.time,
    notes: m.notes,
    start_date: m.startDate,
    duration_days: m.durationDays,
    week_days: m.weekDays,
    extra_times: m.extraTimes,
    interval_hours: m.intervalHours,
    active: m.active,
    whatsapp: m.whatsapp,
  };
}

export function medicationToUpdateRow(m: Partial<Medication>): TablesUpdate<"medications"> {
  const row: TablesUpdate<"medications"> = {};
  if (m.groupId !== undefined) row.group_id = m.groupId;
  if (m.name !== undefined) row.name = m.name;
  if (m.time !== undefined) row.med_time = m.time;
  if (m.notes !== undefined) row.notes = m.notes;
  if (m.startDate !== undefined) row.start_date = m.startDate;
  if (m.durationDays !== undefined) row.duration_days = m.durationDays;
  if (m.weekDays !== undefined) row.week_days = m.weekDays;
  if (m.extraTimes !== undefined) row.extra_times = m.extraTimes;
  if (m.intervalHours !== undefined) row.interval_hours = m.intervalHours;
  if (m.active !== undefined) row.active = m.active;
  if (m.whatsapp !== undefined) row.whatsapp = m.whatsapp;
  return row;
}

export function rowToQuickNote(row: QuickNoteRow): QuickNote {
  return {
    id: row.id,
    body: row.body,
    tag: row.tag,
    status: row.status === "archived" ? "archived" : "new",
    isPrivate: row.is_private,
    createdAt: row.created_at,
    reviewedAt: row.revisada_em,
    learningId: row.virou_aprendizado_id ?? null,
  };
}

export function quickNoteToInsertRow(n: QuickNote, userId: string): TablesInsert<"quick_notes"> {
  return { id: n.id, user_id: userId, body: n.body, tag: n.tag, status: n.status, is_private: n.isPrivate, created_at: n.createdAt, revisada_em: n.reviewedAt, virou_aprendizado_id: n.learningId };
}

export function quickNoteToUpdateRow(n: Partial<QuickNote>): TablesUpdate<"quick_notes"> {
  const row: TablesUpdate<"quick_notes"> = {};
  if (n.body !== undefined) row.body = n.body;
  if (n.tag !== undefined) row.tag = n.tag;
  if (n.status !== undefined) row.status = n.status;
  if (n.isPrivate !== undefined) row.is_private = n.isPrivate;
  if (n.reviewedAt !== undefined) row.revisada_em = n.reviewedAt;
  if (n.learningId !== undefined) row.virou_aprendizado_id = n.learningId;
  return row;
}

export function rowToPantryItem(row: PantryItemRow): PantryItem {
  return {
    id: row.id,
    name: row.name,
    quantity: row.quantity,
    unit: row.unit,
    status: (["ok", "low", "out"].includes(row.status) ? row.status : "ok") as PantryStatus,
    place: row.place,
    category: row.category,
    expiresOn: row.expires_on,
    maintenanceItemId: row.maintenance_item_id,
    forSale: row.for_sale,
    salePriceCents: row.sale_price_cents,
    note: row.note,
  };
}

export function rowToPantryUsage(row: Tables<"pantry_usage">): PantryUsage {
  return {
    id: row.id,
    itemId: row.item_id,
    at: row.at,
    before: Number(row.qty_before),
    after: Number(row.qty_after),
    kind: row.kind === "compra" || row.kind === "ajuste" ? row.kind : "uso",
  };
}

export function pantryItemToInsertRow(i: PantryItem, userId: string): TablesInsert<"pantry_items"> {
  return {
    id: i.id,
    user_id: userId,
    name: i.name,
    quantity: i.quantity,
    unit: i.unit,
    status: i.status,
    place: i.place,
    category: i.category,
    expires_on: i.expiresOn,
    maintenance_item_id: i.maintenanceItemId,
    for_sale: i.forSale,
    sale_price_cents: i.salePriceCents,
    note: i.note,
  };
}

export function pantryItemToUpdateRow(i: Partial<PantryItem>): TablesUpdate<"pantry_items"> {
  const row: TablesUpdate<"pantry_items"> = {};
  if (i.name !== undefined) row.name = i.name;
  if (i.quantity !== undefined) row.quantity = i.quantity;
  if (i.unit !== undefined) row.unit = i.unit;
  if (i.status !== undefined) row.status = i.status;
  if (i.place !== undefined) row.place = i.place;
  if (i.category !== undefined) row.category = i.category;
  if (i.expiresOn !== undefined) row.expires_on = i.expiresOn;
  if (i.maintenanceItemId !== undefined) row.maintenance_item_id = i.maintenanceItemId;
  if (i.forSale !== undefined) row.for_sale = i.forSale;
  if (i.salePriceCents !== undefined) row.sale_price_cents = i.salePriceCents;
  if (i.note !== undefined) row.note = i.note;
  return row;
}

export function rowToMedicationGroup(row: MedicationGroupRow): MedicationGroup {
  return {
    id: row.id,
    name: row.name,
    notes: row.notes,
    timeMode: (row.time_mode as MedicationTimeMode) ?? "shared",
    sharedTime: row.shared_time,
    startDate: row.start_date,
    durationDays: row.duration_days,
    active: row.active,
  };
}

export function medicationGroupToInsertRow(g: MedicationGroup, userId: string): TablesInsert<"medication_groups"> {
  return {
    id: g.id,
    user_id: userId,
    name: g.name,
    notes: g.notes,
    time_mode: g.timeMode,
    shared_time: g.sharedTime,
    start_date: g.startDate,
    duration_days: g.durationDays,
    active: g.active,
  };
}

export function medicationGroupToUpdateRow(g: Partial<MedicationGroup>): TablesUpdate<"medication_groups"> {
  const row: TablesUpdate<"medication_groups"> = {};
  if (g.name !== undefined) row.name = g.name;
  if (g.notes !== undefined) row.notes = g.notes;
  if (g.timeMode !== undefined) row.time_mode = g.timeMode;
  if (g.sharedTime !== undefined) row.shared_time = g.sharedTime;
  if (g.startDate !== undefined) row.start_date = g.startDate;
  if (g.durationDays !== undefined) row.duration_days = g.durationDays;
  if (g.active !== undefined) row.active = g.active;
  return row;
}

export function rowToChecklist(row: ChecklistRow): Checklist {
  return {
    id: row.id,
    title: row.title,
    type: row.type,
    items: ((row.items as unknown as ChecklistItem[] | null) ?? []),
    createdAt: row.created_at.slice(0, 10),
    expensesEnabled: row.expenses_enabled,
    expenses: ((row.expenses as unknown as ChecklistExpense[] | null) ?? []),
    budgetCents: row.expenses_budget_cents,
    durationDays: row.duration_days,
    tag: row.tag,
    // Linha salva antes da ordem manual existir vem com null; ela vai pro fim da
    // lista em vez de brigar pela primeira posição com as que têm ordem 0.
    order: row.sort_order ?? Number.MAX_SAFE_INTEGER,
    notes: row.notes ?? "",
  };
}

export function checklistToInsertRow(c: Checklist, userId: string): TablesInsert<"checklists"> {
  return {
    id: c.id,
    user_id: userId,
    title: c.title,
    type: c.type,
    items: c.items as unknown as Json,
    expenses_enabled: c.expensesEnabled,
    expenses: c.expenses as unknown as Json,
    expenses_budget_cents: c.budgetCents,
    duration_days: c.durationDays,
    tag: c.tag,
    sort_order: c.order,
    notes: c.notes || null,
  };
}

export function checklistToUpdateRow(c: Partial<Checklist>): TablesUpdate<"checklists"> {
  const row: TablesUpdate<"checklists"> = {};
  if (c.title !== undefined) row.title = c.title;
  if (c.type !== undefined) row.type = c.type;
  if (c.items !== undefined) row.items = c.items as unknown as Json;
  if (c.expensesEnabled !== undefined) row.expenses_enabled = c.expensesEnabled;
  if (c.expenses !== undefined) row.expenses = c.expenses as unknown as Json;
  if (c.budgetCents !== undefined) row.expenses_budget_cents = c.budgetCents;
  if (c.durationDays !== undefined) row.duration_days = c.durationDays;
  if (c.tag !== undefined) row.tag = c.tag;
  if (c.notes !== undefined) row.notes = c.notes || null;
  return row;
}

export function rowToProject(row: ProjectRow): Project {
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    status: row.status as Project["status"],
    createdAt: row.created_at.slice(0, 10),
    defaultCategory: row.default_category as Category | null,
    defaultCategory2: row.default_category2 as Category | null,
    namingTemplate: row.naming_template,
    deadline: row.deadline,
  };
}

export function projectToInsertRow(p: Project, userId: string): TablesInsert<"projects"> {
  return {
    id: p.id,
    user_id: userId,
    name: p.name,
    description: p.description,
    status: p.status,
    default_category: p.defaultCategory,
    default_category2: p.defaultCategory2,
    naming_template: p.namingTemplate,
    deadline: p.deadline,
  };
}

export function projectToUpdateRow(p: Partial<Project>): TablesUpdate<"projects"> {
  const row: TablesUpdate<"projects"> = {};
  if (p.name !== undefined) row.name = p.name;
  if (p.description !== undefined) row.description = p.description;
  if (p.status !== undefined) row.status = p.status;
  if (p.defaultCategory !== undefined) row.default_category = p.defaultCategory;
  if (p.defaultCategory2 !== undefined) row.default_category2 = p.defaultCategory2;
  if (p.namingTemplate !== undefined) row.naming_template = p.namingTemplate;
  if (p.deadline !== undefined) row.deadline = p.deadline;
  return row;
}

export function rowToAttachment(row: AttachmentRow): Attachment {
  return {
    id: row.id,
    entityType: row.entity_type as AttachmentEntityType,
    entityId: row.entity_id,
    fileName: row.file_name,
    filePath: row.file_path,
    mimeType: row.mime_type,
    sizeBytes: row.size_bytes,
    extractedText: row.extracted_text,
    createdAt: row.created_at,
  };
}

export function attachmentToInsertRow(
  a: Pick<Attachment, "id" | "entityType" | "entityId" | "fileName" | "filePath" | "mimeType" | "sizeBytes">,
  userId: string
): TablesInsert<"attachments"> {
  return {
    id: a.id,
    user_id: userId,
    entity_type: a.entityType,
    entity_id: a.entityId,
    file_name: a.fileName,
    file_path: a.filePath,
    mime_type: a.mimeType,
    size_bytes: a.sizeBytes,
  };
}

/** As frases de aniversário vêm de uma coluna JSON: confere o formato antes de usar. */
function lerFrases(bruto: unknown): BirthdayPhrase[] | null {
  if (!Array.isArray(bruto)) return null;
  const lista = bruto.flatMap((x): BirthdayPhrase[] => {
    if (!x || typeof x !== "object") return [];
    const o = x as { titulo?: unknown; texto?: unknown };
    return typeof o.texto === "string" ? [{ titulo: typeof o.titulo === "string" ? o.titulo : "", texto: o.texto }] : [];
  });
  return lista.length ? lista.slice(0, 4) : null;
}

export function rowToBirthday(row: Tables<"birthdays">): Birthday {
  return {
    id: row.id,
    name: row.name,
    month: row.month,
    day: row.day,
    year: row.year,
    category: row.category === "cliente" || row.category === "familiar" ? row.category : "amigo",
    phone: row.phone,
    message: row.message,
    autoMessage: row.auto_message,
    remind: row.remind,
    remindWhatsapp: row.remind_whatsapp,
    noSend: row.nao_enviar,
    pending: row.aguardando_confirmacao,
    messageSlot: row.message_slot,
    lastSentYear: row.last_sent_year,
    lastSentSlot: row.last_sent_slot,
    note: row.note,
    order: row.sort_order,
  };
}

export function birthdayToInsertRow(b: Birthday, userId: string): TablesInsert<"birthdays"> {
  return {
    id: b.id,
    user_id: userId,
    name: b.name,
    month: b.month,
    day: b.day,
    year: b.year,
    category: b.category,
    phone: b.phone,
    message: b.message,
    auto_message: b.autoMessage,
    remind: b.remind,
    remind_whatsapp: b.remindWhatsapp,
    nao_enviar: b.noSend,
    aguardando_confirmacao: b.pending,
    message_slot: b.messageSlot,
    last_sent_year: b.lastSentYear,
    last_sent_slot: b.lastSentSlot,
    note: b.note,
    sort_order: b.order,
  };
}

export function birthdayToUpdateRow(b: Partial<Birthday>): TablesUpdate<"birthdays"> {
  const row: TablesUpdate<"birthdays"> = {};
  if (b.name !== undefined) row.name = b.name;
  if (b.month !== undefined) row.month = b.month;
  if (b.day !== undefined) row.day = b.day;
  if (b.year !== undefined) row.year = b.year;
  if (b.category !== undefined) row.category = b.category;
  if (b.phone !== undefined) row.phone = b.phone;
  if (b.message !== undefined) row.message = b.message;
  if (b.autoMessage !== undefined) row.auto_message = b.autoMessage;
  if (b.remind !== undefined) row.remind = b.remind;
  if (b.remindWhatsapp !== undefined) row.remind_whatsapp = b.remindWhatsapp;
  if (b.noSend !== undefined) row.nao_enviar = b.noSend;
  if (b.pending !== undefined) row.aguardando_confirmacao = b.pending;
  if (b.messageSlot !== undefined) row.message_slot = b.messageSlot;
  if (b.lastSentYear !== undefined) row.last_sent_year = b.lastSentYear;
  if (b.lastSentSlot !== undefined) row.last_sent_slot = b.lastSentSlot;
  if (b.note !== undefined) row.note = b.note;
  return row;
}

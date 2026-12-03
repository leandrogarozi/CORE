-- "Conta em": tarefa (e série) ligada a um hábito OU a um bloco do dia a dia.
alter table public.tasks
  add column if not exists habit_id uuid references public.habits(id) on delete set null,
  add column if not exists block_id uuid references public.fixed_blocks(id) on delete set null,
  add constraint tasks_conta_em_um_so check (habit_id is null or block_id is null);
alter table public.task_series
  add column if not exists habit_id uuid references public.habits(id) on delete set null,
  add column if not exists block_id uuid references public.fixed_blocks(id) on delete set null,
  add constraint task_series_conta_em_um_so check (habit_id is null or block_id is null);
create index if not exists tasks_habit_id_idx on public.tasks (habit_id) where habit_id is not null;
create index if not exists tasks_block_id_idx on public.tasks (block_id) where block_id is not null;

-- Quantos dias durou a viagem ou o evento do checklist (opcional): dá o gasto por dia.
alter table public.checklists
  add column if not exists duration_days integer check (duration_days between 1 and 999);

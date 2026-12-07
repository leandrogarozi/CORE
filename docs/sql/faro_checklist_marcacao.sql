-- Marcação do checklist (Curso, Pessoal...), para separar o total dos gastos.
alter table public.checklists
  add column if not exists tag text check (char_length(tag) between 1 and 30);

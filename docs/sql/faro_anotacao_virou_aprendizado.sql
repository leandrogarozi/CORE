-- Anotação que virou aprendizado (Conhecendo você): guarda o id do item criado, para mostrar a etiqueta
-- "Adicionado como aprendizado" e o botão "Ver em Conhecendo você". Sem apagar nem mudar dado existente.
alter table public.quick_notes
  add column if not exists virou_aprendizado_id uuid;

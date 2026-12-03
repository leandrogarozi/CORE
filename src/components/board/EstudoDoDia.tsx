"use client";

import { useEffect } from "react";
import { useBoardCtx } from "./board-context";
import { MinutesPicker } from "./TimePicker";
import { ajusteDoDiario, fontesDeEstudo, habitoPrincipalDeEstudo } from "@/lib/board/estudo-do-proposito";
import { comTarefas } from "@/lib/board/conta-em";
import { fmtHM } from "@/lib/date-utils";
import { texto, type Colecao, type Dados } from "@/lib/proposito";

type Salvar = (colecao: Colecao, docId: string, campos: Dados) => void;

/** Mantém o diário do caderno igual aos Hábitos nos dias que estão na tela. */
export function useEstudoSincronizado(dias: Dados[], isos: string[], salvar: Salvar, pronto: boolean) {
  const { board } = useBoardCtx();
  const habitos = comTarefas(board.state, "habit", board.state.habits);
  const ajustes = !pronto || board.loading
    ? []
    : isos.flatMap((iso) => {
        const campos = ajusteDoDiario(dias.find((d) => d.id === iso) ?? {}, fontesDeEstudo(habitos, iso));
        return campos ? [{ iso, campos }] : [];
      });
  const chave = JSON.stringify(ajustes);
  useEffect(() => {
    // Um dia por vez: cada gravação refaz a conta, e o próximo ajuste sai na volta seguinte.
    if (ajustes[0]) salvar("diario", ajustes[0].iso, ajustes[0].campos);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- a chave resume o que há para ajustar
  }, [chave]);
  return habitos;
}

/** O estudo de um dia: marcar aqui lança no hábito Estudos; o que foi marcado nos hábitos já aparece aqui. */
export function EstudoDoDia({ iso, dia, salvar }: { iso: string; dia: Dados; salvar: Salvar }) {
  const { board, askConfirm } = useBoardCtx();
  const habitos = comTarefas(board.state, "habit", board.state.habits);
  const fontes = fontesDeEstudo(habitos, iso);
  const principal = habitoPrincipalDeEstudo(board.state.habits);
  const lancado = principal?.logs[iso]?.checked ? principal.logs[iso] : null;
  const feito = !!dia.estudo || fontes.length > 0;
  // Marca que veio só da Leitura ou de uma tarefa: é lá que se desmarca.
  const soDeOutroLugar = fontes.length > 0 && !lancado;
  const nota = texto(dia.estudoNota) || lancado?.note || "";

  function marcar(sim: boolean) {
    if (sim) {
      salvar("diario", iso, { estudo: true, estudoAuto: !!principal });
      if (principal && !lancado) board.commitRecurringDay("habit", principal.id, iso, principal.durationMin ?? 0, nota || undefined);
      return;
    }
    const desmarcar = () => {
      if (principal && lancado) board.clearRecurringDay("habit", principal.id, iso);
      salvar("diario", iso, { estudo: false, estudoAuto: false });
    };
    if (principal && lancado) askConfirm(`Desmarcar também o hábito "${principal.name}" neste dia?`, desmarcar, undefined, { titulo: "Estudo", botao: "Desmarcar", perigo: false });
    else desmarcar();
  }

  return (
    <>
      <label className="prop-check">
        <input type="checkbox" checked={feito} disabled={soDeOutroLugar} onChange={(e) => marcar(e.target.checked)} />
        Estudei neste dia
      </label>
      {fontes.length > 0 && <small>Nos hábitos: {fontes.map((f) => `${f.nome}${f.min ? ` ${fmtHM(f.min)}` : ""}`).join(" · ")}</small>}
      {principal && lancado && (
        <div className="prop-tempo">
          <span>Quanto tempo em {principal.name}?</span>
          <MinutesPicker
            minutes={Math.round(lancado.trackedSeconds / 60) || null}
            onChange={(min) => board.commitRecurringDay("habit", principal.id, iso, min, lancado.note ?? undefined)}
          />
        </div>
      )}
      <textarea
        key={iso + nota}
        className="prop-campo"
        rows={2}
        aria-label="O que estudei"
        placeholder="O que estudei ou percebi (opcional)"
        defaultValue={nota}
        onBlur={(e) => {
          const v = e.target.value;
          if (v === nota) return;
          salvar("diario", iso, { estudoNota: v });
          if (principal && lancado) board.commitRecurringDay("habit", principal.id, iso, Math.round(lancado.trackedSeconds / 60), v);
        }}
      />
    </>
  );
}

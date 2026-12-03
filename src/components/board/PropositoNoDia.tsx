"use client";

import { useState } from "react";
import { CheckIcon } from "./icons";
import { useProposito } from "@/lib/board/use-proposito";
import { estadoDoMapa, texto, type Dados } from "@/lib/proposito";
import { dateFromISO, fmtDayLabel, isoFromDate, todayISO, weekDatesFrom } from "@/lib/date-utils";

const LINHAS = [
  { id: "ato", nome: "Ato do dia", campo: "ato", nota: "ato", dica: "Um momento em que usei meu talento a serviço de alguém." },
  { id: "estudo", nome: "Estudo", campo: "estudo", nota: "estudoNota", dica: "O que li ou percebi (opcional)" },
  { id: "noite", nome: "Aproximou ou afastou?", campo: "noite", nota: "noiteNota", dica: "Por quê? Uma ou duas frases." },
] as const;

/** O resumo do caderno na tela do dia: o que se preenche todo dia, no mesmo desenho dos Hábitos. Só na conta do dono. */
export function PropositoNoDia({ weekAnchor, onAbrir }: { weekAnchor: Date; onAbrir: () => void }) {
  const { docs, estado, salvar } = useProposito();
  const [aberto, setAberto] = useState<{ linha: (typeof LINHAS)[number]["id"]; iso: string } | null>(null);
  if (estado !== "pronto") return null;
  const mapa = estadoDoMapa(docs);
  const dias = mapa.diario;
  const hoje = todayISO();
  const doDia = (iso: string): Dados => dias.find((d) => d.id === iso) ?? {};
  const faltam = LINHAS.filter((l) => !doDia(hoje)[l.campo]).length;

  return (
    <div className="prop prop-area">
      <div className="ia-hero prop-hero">
        <div className="ia-hero-chips"><span>Propósito</span></div>
        <h2>
          Meu alvo
          <br />de hoje.
        </h2>
        <p>{texto(mapa.meta.proposito) || "Escreva o seu propósito vigente no caderno."}</p>
        <button type="button" className="ia-hero-selo" onClick={onAbrir}>
          <span className="ia-hero-ok" aria-hidden="true"><CheckIcon /></span>
          <span><b>Abrir o caderno</b> · {faltam ? `falta${faltam > 1 ? "m" : ""} ${faltam} hoje` : "hoje está em dia"}</span>
        </button>
      </div>
      <div className="habit-strip prop-dia">
      {LINHAS.map((l) => (
        <div key={l.id}>
          <div className="habit-row">
            <div className="habit-name-wrap"><span className="habit-name">{l.nome}</span></div>
            <div className="habit-cells">
              {weekDatesFrom(weekAnchor).map((d) => {
                const iso = isoFromDate(d);
                const v = doDia(iso)[l.campo];
                return (
                  <button
                    key={iso}
                    type="button"
                    className={"habit-cell" + (v ? " done" : "") + (v === "afastou" ? " afastou" : "") + (iso === hoje ? " today" : "")}
                    aria-label={`${l.nome} ${iso}`}
                    aria-expanded={aberto?.linha === l.id && aberto.iso === iso}
                    title={texto(doDia(iso)[l.nota]) || undefined}
                    onClick={() => setAberto(aberto?.linha === l.id && aberto.iso === iso ? null : { linha: l.id, iso })}
                  >
                    {v === "aproximou" ? "↑" : v === "afastou" ? "↓" : fmtDayLabel(d)[0]}
                  </button>
                );
              })}
            </div>
          </div>
          {aberto?.linha === l.id && (
            <div className="prop-editor">
              <small>{dateFromISO(aberto.iso).toLocaleDateString("pt-BR", { weekday: "long", day: "2-digit", month: "2-digit" })}</small>
              {l.id === "estudo" && (
                <label className="prop-check">
                  <input type="checkbox" checked={!!doDia(aberto.iso).estudo} onChange={(e) => salvar("diario", aberto.iso, { estudo: e.target.checked })} />
                  Fiz meus 15 minutos
                </label>
              )}
              {l.id === "noite" && (
                <div className="note-options-chips idea-filter">
                  {(["aproximou", "afastou"] as const).map((n) => (
                    <button key={n} type="button" className={"note-chip" + (doDia(aberto.iso).noite === n ? " active" : "")} onClick={() => salvar("diario", aberto.iso, { noite: n })}>
                      {n === "aproximou" ? "Aproximou" : "Afastou"}
                    </button>
                  ))}
                </div>
              )}
              <textarea
                key={aberto.iso + l.id}
                className="prop-campo"
                rows={2}
                aria-label={l.nome}
                placeholder={l.dica}
                defaultValue={texto(doDia(aberto.iso)[l.nota])}
                onBlur={(e) => {
                  if (e.target.value !== texto(doDia(aberto.iso)[l.nota])) salvar("diario", aberto.iso, { [l.nota]: e.target.value });
                }}
              />
              <div className="prop-linha">
                <button type="button" className="btn btn-accent" onClick={() => setAberto(null)}>Pronto</button>
              </div>
            </div>
          )}
        </div>
      ))}
      </div>
    </div>
  );
}

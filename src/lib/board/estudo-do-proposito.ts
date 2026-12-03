/**
 * O "Estudo" do caderno de propósito e os Hábitos são a mesma coisa vista de dois lugares: marcou num, vale no
 * outro. Puro (sem tela e sem banco), para dar para testar.
 */
import type { Dados } from "@/lib/proposito";
import type { RecurringItem } from "@/lib/types";

/** Contam como estudo no caderno. */
export const ehHabitoDeEstudo = (nome: string) => /estud|leitur/i.test(nome);
/** Onde o FARO lança quando a pessoa marca o estudo pelo caderno. */
export const habitoPrincipalDeEstudo = (habitos: RecurringItem[]) => habitos.find((h) => /estud/i.test(h.name)) ?? null;

export interface FonteDeEstudo {
  nome: string;
  min: number;
  nota: string;
}

/** O que já está marcado nos hábitos naquele dia. `habitos` já deve vir com o tempo das tarefas somado. */
export function fontesDeEstudo(habitos: RecurringItem[], iso: string): FonteDeEstudo[] {
  return habitos
    .filter((h) => ehHabitoDeEstudo(h.name) && h.logs[iso]?.checked)
    .map((h) => ({ nome: h.name, min: Math.round(h.logs[iso].trackedSeconds / 60), nota: h.logs[iso].note?.trim() ?? "" }));
}

/**
 * O que precisa mudar no diário para ele acompanhar os hábitos (é o que vai para a cópia do Drive).
 * `estudoAuto` guarda que a marca veio dos hábitos: se desmarcarem lá, sai daqui também.
 */
export function ajusteDoDiario(dia: Dados, fontes: FonteDeEstudo[]): Dados | null {
  if (fontes.length) {
    const nota = fontes.map((f) => f.nota).filter(Boolean).join(" · ");
    const campos: Dados = {};
    if (!dia.estudo) Object.assign(campos, { estudo: true, estudoAuto: true });
    if (nota && !dia.estudoNota) campos.estudoNota = nota;
    return Object.keys(campos).length ? campos : null;
  }
  return dia.estudo && dia.estudoAuto ? { estudo: false, estudoAuto: false } : null;
}

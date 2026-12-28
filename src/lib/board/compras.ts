import { isoAddDays } from "@/lib/date-utils";
import { stripHtml } from "@/lib/rich-text";
import type { ShoppingItem } from "@/lib/types";

/**
 * Compra pendente = ainda não comprei, OU já comprei mas chegou o dia de
 * comprar de novo (o "relembrar em X dias"). Nada é gravado quando o dia chega:
 * o item volta pra lista só por essa regra, e o lembrete do dia sai sozinho.
 */
export function compraPendente(i: Pick<ShoppingItem, "done" | "repeatDays" | "remindOn">, hojeISO: string): boolean {
  if (!i.done) return true;
  return !!i.repeatDays && !!i.remindOn && i.remindOn <= hojeISO;
}

/** Produto da lista de desejos que já comprei: continua na lista, só passa para "Já comprados". */
export function desejoComprado(i: Pick<ShoppingItem, "kind" | "done">): boolean {
  return i.kind === "desejo" && i.done;
}

/** O que muda quando marco "comprei" (ou desmarco). */
export function aoMarcarComprado(
  i: Pick<ShoppingItem, "repeatDays" | "remindOn">,
  hojeISO: string,
  comprou: boolean
): Pick<ShoppingItem, "done" | "doneOn" | "remindOn"> {
  if (!comprou) return { done: false, doneOn: null, remindOn: i.remindOn };
  // Com "relembrar em X dias", a próxima data nasce de hoje. Sem isso, um lembrete
  // avulso já usado deixa de valer.
  return {
    done: true,
    doneOn: hojeISO,
    remindOn: i.repeatDays && i.repeatDays > 0 ? isoAddDays(hojeISO, i.repeatDays) : null,
  };
}

/** O lembrete do item, ou null quando não há o que lembrar. */
export function lembreteDaCompra(
  i: Pick<ShoppingItem, "kind" | "name" | "done" | "remindOn" | "remindTime">,
  hojeISO: string
): { title: string; date: string; time: string } | null {
  if (!i.remindOn || i.remindOn < hojeISO) return null;
  const titulo =
    i.kind === "desejo" ? `Lembrete da lista de desejos: ${i.name}` : i.done ? `Comprar de novo: ${i.name}` : `Comprar: ${i.name}`;
  return { title: titulo, date: i.remindOn, time: i.remindTime || "09:00" };
}

/** Uma lista em tópicos, pro WhatsApp (o link wa.me aceita quebra de linha). */
export function textoDaLista(itens: ShoppingItem[], kind: "compra" | "desejo", hojeISO: string, nomeDaLista: string): string {
  const doTipo = itens.filter((i) => i.kind === kind);
  if (kind === "compra") {
    const pend = doTipo.filter((i) => compraPendente(i, hojeISO));
    return [`🛒 *${nomeDaLista}*`, "", ...pend.map((i) => `• ${i.name}`)].join("\n");
  }
  const linhas = [`⭐ *${nomeDaLista}*`, ""];
  // Quem já foi comprado fica de fora do que se manda pelo WhatsApp.
  for (const i of doTipo.filter((x) => !desejoComprado(x))) {
    linhas.push(`• ${i.name}`);
    const nota = stripHtml(i.note).replace(/\s+/g, " ").trim();
    if (nota) linhas.push(`   ${nota}`);
    for (const l of i.links) linhas.push(`   ${l.title.trim() ? `${l.title.trim()}: ` : ""}${l.url}`);
  }
  return linhas.join("\n");
}

const semAcento = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

/**
 * Acha UM produto da lista de desejos pelo nome (para "comprei a caixinha de som"): nome igual, senão nome que contém o
 * que foi dito, senão todas as palavras ditas dentro do nome. Se houver mais de um parecido, devolve a lista para perguntar.
 */
export function acharDesejoPeloNome(
  itens: ShoppingItem[],
  nome: string,
  comprado: boolean
): { item: ShoppingItem } | { opcoes: ShoppingItem[] } {
  const q = semAcento(nome);
  const base = itens.filter((i) => i.kind === "desejo" && i.done === comprado);
  if (!q) return { opcoes: [] };
  const exato = base.filter((i) => semAcento(i.name) === q);
  if (exato.length === 1) return { item: exato[0] };
  const contem = base.filter((i) => semAcento(i.name).includes(q));
  if (contem.length === 1) return { item: contem[0] };
  const palavras = q.split(/\s+/).filter((w) => w.length > 2);
  const todas = palavras.length ? base.filter((i) => palavras.every((w) => semAcento(i.name).includes(w))) : [];
  if (todas.length === 1) return { item: todas[0] };
  return { opcoes: contem.length ? contem : todas };
}

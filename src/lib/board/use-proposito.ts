"use client";

import { useCallback, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Json } from "@/lib/database.types";
import { montarRegistro, type Colecao, type Dados, type DocDoMapa, type PedidoDeRegistro } from "@/lib/proposito";
import { reportSaveError } from "./error-toast";
import { todayISO } from "@/lib/date-utils";

/** Pede a cópia no Drive: o script do computador vê o pedido em até 15 minutos. Junta várias edições num pedido só. */
let relogio: ReturnType<typeof setTimeout> | null = null;
export function pedirCopiaNoDrive(espera = 20000) {
  if (relogio) clearTimeout(relogio);
  relogio = setTimeout(() => {
    void fetch("/api/backup/pedido", { method: "POST" }).catch(() => {});
  }, espera);
}

export const sufixoNovo = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 5);

async function gravarDoc(colecao: Colecao, docId: string, dados: Dados, atualizadoEm: string): Promise<boolean> {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return false;
  const { error } = await supabase
    .from("proposito_docs")
    .upsert({ user_id: user.id, colecao, doc_id: docId, dados: dados as Json, updated_at: atualizadoEm }, { onConflict: "user_id,colecao,doc_id" });
  if (error) {
    reportSaveError("mapaDeProposito", error);
    return false;
  }
  pedirCopiaNoDrive();
  return true;
}

/** Para quem está fora da tela do caderno (assistente e aprovações): junta com o que já houver no documento. */
export async function registrarNoMapa(pedido: PedidoDeRegistro): Promise<{ ok: boolean; mensagem: string }> {
  const r = montarRegistro(pedido, todayISO(), sufixoNovo());
  if ("erro" in r) return { ok: false, mensagem: `Não gravei no mapa: ${r.erro}.` };
  const { data, error } = await createClient().from("proposito_docs").select("dados").eq("colecao", r.colecao).eq("doc_id", r.docId).maybeSingle();
  if (error) return { ok: false, mensagem: "Não consegui ler o mapa agora." };
  const ok = await gravarDoc(r.colecao, r.docId, { ...((data?.dados as Dados) ?? {}), ...r.dados }, new Date().toISOString());
  return ok ? { ok: true, mensagem: `No Mapa de Propósito: ${r.descricao}` } : { ok: false, mensagem: "Não consegui gravar no mapa." };
}

export function useProposito() {
  const [docs, setDocs] = useState<DocDoMapa[]>([]);
  const [estado, setEstado] = useState<"carregando" | "pronto" | "erro">("carregando");

  const carregar = useCallback(async () => {
    const { data, error } = await createClient().from("proposito_docs").select("colecao, doc_id, dados, updated_at").range(0, 4999);
    if (error) return setEstado("erro");
    setDocs((data ?? []).map((l) => ({ colecao: l.colecao as Colecao, docId: l.doc_id, dados: l.dados as Dados, atualizadoEm: l.updated_at })));
    setEstado("pronto");
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- carga inicial vinda do banco
    void carregar();
  }, [carregar]);

  /** Junta os campos no documento (cria se não existir). */
  const salvar = useCallback(
    (colecao: Colecao, docId: string, campos: Dados) => {
      const agora = new Date().toISOString();
      const atual = docs.find((d) => d.colecao === colecao && d.docId === docId);
      const dados = { ...(atual?.dados ?? {}), ...campos };
      setDocs((l) => [...l.filter((d) => !(d.colecao === colecao && d.docId === docId)), { colecao, docId, dados, atualizadoEm: agora }]);
      void gravarDoc(colecao, docId, dados, agora);
    },
    [docs]
  );

  /** Traz os dados do painel. O que já existe no FARO não é tocado. */
  const importar = useCallback(
    async (novos: { colecao: Colecao; docId: string; dados: Dados }[]) => {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return null;
      const faltam = novos.filter((n) => !docs.some((d) => d.colecao === n.colecao && d.docId === n.docId));
      if (faltam.length) {
        const { error } = await supabase.from("proposito_docs").upsert(
          faltam.map((n) => ({ user_id: user.id, colecao: n.colecao, doc_id: n.docId, dados: n.dados as Json })),
          { onConflict: "user_id,colecao,doc_id", ignoreDuplicates: true }
        );
        if (error) {
          reportSaveError("mapaDeProposito", error);
          return null;
        }
        pedirCopiaNoDrive(1000);
        await carregar();
      }
      return { novos: faltam.length, mantidos: novos.length - faltam.length };
    },
    [docs, carregar]
  );

  return { docs, estado, salvar, importar };
}

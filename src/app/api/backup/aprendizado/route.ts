import { NextRequest, NextResponse } from "next/server";
import JSZip from "jszip";
import type { Tables } from "@/lib/database.types";
import { createServiceClient } from "@/lib/supabase/service";
import { donoDaChave } from "@/lib/backup/dono-da-chave";
import { rowToBirthday, rowToBook, rowToKnowledgeItem, rowToMetanoiaFrase, rowToSynapse, rowToSynapsePart } from "@/lib/board/mappers";
import { AREAS_PADRAO, arquivosDoBackup, ehAreaDeBackup } from "@/lib/learning-export";
import { conhecimentoParaExportar } from "@/lib/conhecimento";
import { arquivoDoResumo } from "@/lib/ia/resumo";
import { arquivosDoMapa, type Colecao, type Dados } from "@/lib/proposito";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

/** O banco entrega no máximo 1.000 linhas por consulta, calado: a Metanoia já passa de 950, então lê em páginas até vir uma incompleta. */
async function lerFrasesDaMetanoia(supabase: ReturnType<typeof createServiceClient>, usuario: string) {
  const todas: Tables<"metanoia_frases">[] = [];
  for (let de = 0; ; de += 1000) {
    const { data, error } = await supabase.from("metanoia_frases").select("*").eq("user_id", usuario).order("id").range(de, de + 999);
    if (error) return { data: null, error };
    todas.push(...(data ?? []));
    if ((data ?? []).length < 1000) break;
  }
  return { data: todas, error: null };
}

/**
 * Textos de aprendizado (sinapses e resumos de livro) para o script do
 * computador gravar na pasta do Drive. Mesmo gerador do botão "Baixar .zip" das
 * Configurações, só que lendo do banco com a chave de backup.
 *
 * GET entrega o .zip. POST registra que o script gravou os arquivos (e encerra
 * o pedido feito pelo botão). Só lê dados do dono da chave.
 */
export async function GET(req: NextRequest) {
  const usuario = await donoDaChave(req);
  if (!usuario) return NextResponse.json({ error: "chave inválida" }, { status: 401 });

  const supabase = createServiceClient();
  const [livros, sinapses, partesRes, config, conhecimento, aniversarios, clientesCrm, linksCrm, metanoia] = await Promise.all([
    // A tabela de livros não tem exclusão suave (deleted_at): apagar é apagar.
    supabase.from("books").select("*").eq("user_id", usuario).eq("kind", "livro"),
    supabase.from("synapses").select("*").eq("user_id", usuario).is("deleted_at", null),
    supabase.from("synapse_parts").select("*").eq("user_id", usuario).order("sort_order"),
    supabase.from("settings").select("backup_areas, backup_name, faro_resumo, faro_resumo_em").eq("user_id", usuario).maybeSingle(),
    supabase
      .from("knowledge_items")
      .select("*")
      .eq("user_id", usuario)
      .in("status", ["aprovado", "superado"])
      .is("deleted_at", null),
    supabase.from("birthdays").select("*").eq("user_id", usuario).is("deleted_at", null),
    supabase.from("clientes_cadastro").select("*").eq("user_id", usuario).order("criado_em"),
    supabase.from("cadastro_links").select("*").eq("user_id", usuario).order("criado_em"),
    lerFrasesDaMetanoia(supabase, usuario),
  ]);
  const erro = livros.error ?? sinapses.error ?? partesRes.error ?? conhecimento.error ?? aniversarios.error ?? clientesCrm.error ?? linksCrm.error ?? metanoia.error;
  if (erro) return NextResponse.json({ error: erro.message }, { status: 500 });

  const areas = (config.data?.backup_areas ?? AREAS_PADRAO).filter(ehAreaDeBackup);
  const todas = (sinapses.data ?? []).map(rowToSynapse);
  const itensDeConhecimento = (conhecimento.data ?? []).map(rowToKnowledgeItem);
  const vigentes = itensDeConhecimento.filter((k) => k.status === "aprovado");
  // Versão antiga vai para `_superados/`, com a data e o item que a substituiu.
  const superados = itensDeConhecimento
    .filter((k) => k.status === "superado")
    .map((k) => {
      const novo = itensDeConhecimento.find((x) => x.id === k.supersededBy);
      return { ...conhecimentoParaExportar(k), superadoEm: k.supersededAt ?? "", superadoPor: novo ? { id: novo.id, titulo: novo.titulo } : null };
    });
  const arquivos = arquivosDoBackup(
    {
      livros: (livros.data ?? []).map(rowToBook),
      sinapses: todas.filter((s) => s.kind !== "ideia"),
      ideias: todas.filter((s) => s.kind === "ideia"),
      partesDeEstudo: (partesRes.data ?? []).map(rowToSynapsePart),
      conhecendo: vigentes.map(conhecimentoParaExportar),
      conhecendoSuperados: superados,
      aniversarios: (aniversarios.data ?? []).map(rowToBirthday),
      crm: { clientes: clientesCrm.data ?? [], links: linksCrm.data ?? [] },
      metanoia: (metanoia.data ?? []).map(rowToMetanoiaFrase),
    },
    areas,
    config.data?.backup_name ?? "",
    new Date().toISOString()
  );

  // O resumo "O que o FARO sabe sobre você" acompanha a área Conhecendo você.
  const resumo = config.data?.faro_resumo?.trim();
  if (resumo && areas.includes("conhecendo")) arquivos.push(arquivoDoResumo(resumo, config.data?.faro_resumo_em ?? null));

  // Mapa de Propósito (quando a pessoa tem um): pasta própria, com os dados, o que mudou e a estrutura.
  const mapa = await supabase.from("proposito_docs").select("colecao, doc_id, dados, updated_at").eq("user_id", usuario).range(0, 4999);
  if (mapa.error) return NextResponse.json({ error: mapa.error.message }, { status: 500 });
  arquivos.push(...arquivosDoMapa((mapa.data ?? []).map((l) => ({ colecao: l.colecao as Colecao, docId: l.doc_id, dados: l.dados as Dados, atualizadoEm: l.updated_at }))));

  const zip = new JSZip();
  for (const a of arquivos) zip.file(a.nome, a.conteudo);
  const bytes = await zip.generateAsync({ type: "uint8array" });
  return new NextResponse(bytes as BodyInit, {
    headers: {
      "Content-Type": "application/zip",
      "Cache-Control": "no-store",
      "X-Faro-Arquivos": String(arquivos.length),
    },
  });
}

export async function POST(req: NextRequest) {
  const usuario = await donoDaChave(req);
  if (!usuario) return NextResponse.json({ error: "chave inválida" }, { status: 401 });
  const corpo = (await req.json().catch(() => null)) as { arquivos?: number } | null;
  const { error } = await createServiceClient()
    .from("backup_status")
    .update({
      aprendizado_enviado_em: new Date().toISOString(),
      aprendizado_arquivos: Number.isFinite(corpo?.arquivos) ? Math.round(corpo!.arquivos!) : null,
      aprendizado_pedido_em: null,
    })
    .eq("user_id", usuario);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}

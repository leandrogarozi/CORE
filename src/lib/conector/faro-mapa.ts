/**
 * O Mapa de Propósito no conector. Só entra para a conta do dono (a rota decide). Ler é livre; gravar tem
 * dois passos (prévia e confirmado=true), como o resto do FARO.
 */
import { COLECOES, CADERNOS, dadosDoMapa, estadoDoMapa, montarRegistro, resumoDoMapa, type Caderno, type Colecao, type Dados, type DocDoMapa, type Registro } from "@/lib/proposito";
import type { Resposta } from "./faro-escrita";

export interface RepositorioDoMapa {
  ler(): Promise<DocDoMapa[]>;
  gravar(colecao: Colecao, docId: string, dados: Dados): Promise<void>;
}

export const INSTRUCOES_DO_MAPA = `MAPA DE PROPÓSITO: o usuário tem no FARO o caderno de propósito (ganhos, gratidão, quem eu sou, perguntas, pistas, diário). Quando ele contar algo que caiba ali (uma conquista, um elogio que recebeu, uma ficha que caiu, uma gratidão, algo sobre quem é ou quer ser, um ato do dia, estudo, se o dia aproximou ou afastou), pergunte em uma linha: "Quer que eu atualize no Mapa de Propósito?". Se ele pedir para anotar, ou disser sim, use faro_gravar_no_mapa (prévia primeiro). Antes de ligar um ganho a uma pergunta, leia o mapa com faro_ler_mapa. Rascunho e sugestão nunca são palavra dele. Nada de saúde, medicação, senha ou dado bancário no mapa.`;

export const FERRAMENTAS_DO_MAPA = [
  {
    name: "faro_ler_mapa",
    description: "Lê o Mapa de Propósito do usuário. parte=resumo (padrão) devolve o texto; parte=dados devolve o JSON completo, com coleções e ids iguais aos do painel.",
    inputSchema: { type: "object", properties: { parte: { type: "string", enum: ["resumo", "dados"] } } },
  },
  {
    name: "faro_gravar_no_mapa",
    description:
      "Grava no Mapa de Propósito. Sem confirmado=true nada é gravado: devolve a prévia, que você mostra ao usuário. Use 'registros' para anotar algo novo e 'documentos' para levar ao FARO um item que já existe no painel (mesma coleção e id).",
    inputSchema: {
      type: "object",
      properties: {
        registros: {
          type: "array",
          maxItems: 30,
          items: {
            type: "object",
            properties: {
              caderno: { type: "string", enum: [...CADERNOS] },
              texto: { type: "string", description: "Nas palavras do usuário." },
              titulo: { type: "string", description: "Só ganho: título curto." },
              tipo: { type: "string", description: "ganho: ganho | feedback | ficha. identidade: sou | quero. noite: aproximou | afastou." },
              perguntas: { type: "string", description: "Só ganho: ids ligados, ex. 'q08,q11'." },
              data: { type: "string", description: "AAAA-MM-DD; padrão hoje." },
            },
            required: ["caderno"],
          },
        },
        documentos: {
          type: "array",
          maxItems: 50,
          items: {
            type: "object",
            properties: { colecao: { type: "string", enum: [...COLECOES] }, id: { type: "string" }, campos: { type: "object", description: "Campos a juntar no documento." } },
            required: ["colecao", "id", "campos"],
          },
        },
        confirmado: { type: "boolean", description: "Só true depois de mostrar a prévia e o usuário dizer que pode." },
      },
    },
  },
];

export const ehFerramentaDoMapa = (nome: string) => FERRAMENTAS_DO_MAPA.some((f) => f.name === nome);

export async function executarNoMapa(nome: string, args: Record<string, unknown>, repo: RepositorioDoMapa, hoje: string, sufixo: () => string): Promise<Resposta> {
  const docs = await repo.ler();
  if (nome === "faro_ler_mapa") {
    return { texto: args.parte === "dados" ? JSON.stringify(dadosDoMapa(docs)) : resumoDoMapa(estadoDoMapa(docs)) };
  }
  const lista: Registro[] = [];
  const problemas: string[] = [];
  for (const bruto of Array.isArray(args.registros) ? args.registros.slice(0, 30) : []) {
    const p = (bruto ?? {}) as Record<string, string>;
    const r = montarRegistro({ caderno: p.caderno as Caderno, texto: p.texto, titulo: p.titulo, tipo: p.tipo, perguntas: p.perguntas, data: p.data, fonte: "conector (IA)" }, hoje, sufixo());
    if ("erro" in r) problemas.push(`${p.caderno}: ${r.erro}`);
    else lista.push(r);
  }
  for (const bruto of Array.isArray(args.documentos) ? args.documentos.slice(0, 50) : []) {
    const d = (bruto ?? {}) as { colecao?: Colecao; id?: unknown; campos?: unknown };
    if (!COLECOES.includes(d.colecao as Colecao) || typeof d.id !== "string" || !d.id || !d.campos || typeof d.campos !== "object") {
      problemas.push("documento sem coleção, id ou campos");
      continue;
    }
    lista.push({ colecao: d.colecao as Colecao, docId: d.id.slice(0, 80), dados: d.campos as Dados, descricao: `${d.colecao}/${d.id}: ${JSON.stringify(d.campos).slice(0, 200)}` });
  }
  const avisos = problemas.length ? ["", "Ficam de fora:", ...problemas.map((p) => `- ${p}`)] : [];
  if (!lista.length) return { texto: ["Nada para gravar.", ...avisos].join("\n"), erro: true };
  if (args.confirmado !== true) {
    return { texto: ["PRÉVIA (nada foi gravado). Mostre ao usuário e só chame de novo com confirmado=true se ele disser que pode:", ...lista.map((r) => `- ${r.descricao}`), ...avisos].join("\n") };
  }
  const feitos = new Map<string, Dados>(docs.map((d) => [`${d.colecao}/${d.docId}`, d.dados]));
  for (const r of lista) {
    const chave = `${r.colecao}/${r.docId}`;
    const dados = { ...feitos.get(chave), ...r.dados };
    await repo.gravar(r.colecao, r.docId, dados);
    feitos.set(chave, dados);
  }
  return {
    texto: ["Gravado no Mapa de Propósito:", ...lista.map((r) => `- ${r.descricao}`), ...avisos].join("\n"),
    aviso: { titulo: "O Mapa de Propósito foi atualizado pela IA", corpo: lista.map((r) => r.descricao).join("; ").slice(0, 160), destino: "proposito" },
  };
}

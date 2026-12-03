/**
 * Mapa de Propósito: o mesmo formato do painel online (coleções de documentos), para o FARO, o painel e a
 * cópia no Drive falarem a mesma língua. Módulo puro: sem rede e sem banco.
 * Aqui não entra texto pessoal de ninguém: o conteúdo mora no banco.
 */

export const COLECOES = ["meta", "identidade", "fichas", "perguntas", "pistas", "ganhos", "gratidao", "leituras", "historico", "diario"] as const;
export type Colecao = (typeof COLECOES)[number];

export type Dados = Record<string, unknown>;
export interface DocDoMapa {
  colecao: Colecao;
  docId: string;
  dados: Dados;
  atualizadoEm: string;
}

export const PASTA_DO_MAPA = "Mapa de Propósito";

export const ABAS = [
  { id: "hoje", rotulo: "Hoje", campos: "frase do propósito (meta.proposito); gratidão do dia (gratidao); ato do dia, estudo e nota, pergunta da noite e nota (diario/AAAA-MM-DD: ato, estudo, estudoNota, noite = aproximou | afastou, noiteNota); últimos 7 dias" },
  { id: "identidade", rotulo: "Quem eu sou", campos: "novo item; duas colunas: Eu sou e Eu quero ser (identidade: texto, tipo = sou | quero, status = meu | a confirmar | não é isso, fonte); botões É isso e Não é isso" },
  { id: "proposito", rotulo: "Propósito", campos: "propósito vigente com registro na linha do tempo; talento e essência (meta/geral), cada um com o rascunho da IA separado" },
  { id: "fichas", rotulo: "Fichas de visão", campos: "fichas: titulo, fonte, data, status, e_proposito, como_buscar, faz_sentido, corte, pergunta; confirmar e levar a pergunta ao banco; nova ficha" },
  { id: "perguntas", rotulo: "Perguntas", campos: "filtros Todas, Sem resposta, Respondidas; perguntas: texto, resposta, rascunho, fonte, tipo, antes; ganhos ligados; nova pergunta" },
  { id: "pistas", rotulo: "Pistas", campos: "pistas: tema, texto, fontes, ganhos, alerta, nota, status = a confirmar | faz sentido | não é isso" },
  { id: "ganhos", rotulo: "Caderno de ganhos", campos: "novo ganho; filtros Todos, Conquistas, O que dizem de mim, Fichas que caíram, Sem pergunta ligada; ganhos: titulo, texto, tipo = ganho | feedback | ficha, data, iso, perguntas (ids separados por vírgula), liga, incerto, foto" },
  { id: "gratidao", rotulo: "Gratidão", campos: "registrar; lista do mais novo para o mais antigo (gratidao: texto, data, iso)" },
  { id: "busca", rotulo: "Busca atual", campos: "leituras em ordem com marcação de lido; como me sinto e perguntas para a mentoria (meta/geral)" },
  { id: "linha", rotulo: "Linha do tempo", campos: "historico: data, iso, texto; registrar hoje" },
  { id: "dados", rotulo: "Dados e IA", campos: "copiar resumo, copiar backup, trazer dados do painel, instruções para a IA, enviar ao Drive" },
] as const;
export type AbaDoMapa = (typeof ABAS)[number]["id"];

/** Mudou a tela ou a estrutura do caderno no FARO? Entra aqui: vai para o Drive e a IA aplica no painel. */
export const MUDANCAS_DE_LAYOUT: { data: string; texto: string }[] = [
  { data: "03/12/2026", texto: "O caderno entrou no FARO com as mesmas abas do painel." },
  { data: "03/12/2026", texto: "Aba Hoje ganhou o campo \"Hoje eu sou grato por\", logo abaixo da frase do propósito. Registrar ali cria um item em gratidao." },
  { data: "03/12/2026", texto: "Dentro do caderno, as seções ganharam uma seta de cada lado: cada toque passa para a anterior ou a próxima e centraliza o nome." },
  { data: "03/12/2026", texto: "A tela do dia do FARO ganhou o bloco Propósito (só no FARO): semana com Ato do dia, Estudo e Aproximou ou afastou, o aviso de quantos faltam hoje e o atalho para o caderno. Usa os mesmos campos do diario." },
  { data: "03/12/2026", texto: "Na tela do dia (só no FARO), o bloco Propósito passou para a coluna da direita, abaixo do Dia a Dia, em cartão branco igual aos Hábitos." },
  { data: "03/12/2026", texto: "Na tela do dia (só no FARO), o Propósito ganhou área própria abaixo de Hábitos e Dia a Dia, num bloco em duas partes: à esquerda o verde, com a etiqueta Propósito, o título Meu alvo de hoje, a frase do propósito (letra pequena, em 3 linhas) e o botão Abrir o caderno com quantos faltam hoje; à direita, a caixa branca maior, com canto curvo e sombra por cima do verde, com Ato do dia, Estudo e Aproximou ou afastou. No celular o branco sobe por cima do verde." },
  { data: "03/12/2026", texto: "O Estudo do caderno é o mesmo dos hábitos do FARO (Estudos e Leitura): marcou num lugar, vale no outro, com tempo e anotação. A pergunta da noite é opcional e não conta no que falta. Tocar no nome da linha abre e fecha." },
  { data: "03/12/2026", texto: "Na tela do dia (só no FARO), o Propósito passou para logo abaixo de Agenda, Horas e Seu dia, como uma linha que abre e fecha (etiqueta verde, quantos faltam hoje e Abrir ou Fechar). Aberta, mostra o bloco verde e branco, cujo botão diz só Abrir o caderno." },
  { data: "03/12/2026", texto: "Na tela do dia, o Propósito vem aberto; a pessoa fecha se quiser." },
];

export const INSTRUCOES_PARA_A_IA = `Atualize o meu painel "Mapa de Propósito" com o que está no FARO.

O FARO é a fonte da verdade. Os arquivos estão no meu Google Drive, na pasta "Mapa de Propósito" gerada pelo FARO:
- mapa-dados.json: todos os dados, com as mesmas coleções e os mesmos ids do banco do painel. Cada item traz "atualizado_em".
- Estrutura e layout.md: as abas, os campos e a lista datada de mudanças de tela.
- O que mudou.md: o que foi alterado por último.

Passos:
1. Leia os três arquivos e o banco do painel.
2. Dados: crie no painel o que só existe no FARO e atualize o que está diferente, usando a mesma coleção e o mesmo id. "meta" é o documento meta/geral.
3. Se algo no painel foi escrito por mim e não está no FARO, ou for mais novo que o do FARO, NÃO apague nem sobrescreva: mostre a lista e, se eu disser que sim, grave no FARO com faro_gravar_no_mapa.
4. Layout: compare "Estrutura e layout.md" com o painel e aplique só o que falta, mantendo o visual do painel. Salve o código atualizado também no Drive.
5. Nunca apague item sem eu pedir. Sugestão sua nunca vira palavra minha: entra com status "a confirmar".
6. No fim, diga em poucas linhas o que mudou.`;

type Item = Dados & { id: string; atualizado_em?: string };
export type EstadoDoMapa = Record<Exclude<Colecao, "meta">, Item[]> & { meta: Dados };

export const texto = (v: unknown): string => (typeof v === "string" ? v : typeof v === "number" ? String(v) : "");
export const porOrdem = (a: Item, b: Item) => (Number(a.ordem ?? 1e9) - Number(b.ordem ?? 1e9)) || a.id.localeCompare(b.id);
export const maisNovoPrimeiro = (a: Item, b: Item) => texto(b.iso).localeCompare(texto(a.iso)) || porOrdem(a, b);
export const perguntasDoGanho = (g: Dados): string[] => texto(g.perguntas).split(",").map((x) => x.trim()).filter(Boolean);
export const dataBr = (iso: string) => (iso ? iso.slice(0, 10).split("-").reverse().join("/") : "");

export function estadoDoMapa(docs: DocDoMapa[]): EstadoDoMapa {
  const e: EstadoDoMapa = { meta: {}, identidade: [], fichas: [], perguntas: [], pistas: [], ganhos: [], gratidao: [], leituras: [], historico: [], diario: [] };
  for (const d of docs) {
    if (d.colecao === "meta") {
      if (d.docId === "geral") e.meta = d.dados;
    } else e[d.colecao].push({ ...d.dados, id: d.docId, atualizado_em: d.atualizadoEm });
  }
  return e;
}

export function resumoDoMapa(e: EstadoDoMapa): string {
  const L = ["# Mapa de Propósito", "", "> Contexto para a IA. Use só o que está aqui. Rascunho e sugestão não são palavra da pessoa.", ""];
  const idn = [...e.identidade].sort(porOrdem);
  const minhas = (tipo: string) => idn.filter((x) => x.tipo === tipo && x.status === "meu").map((x) => "- " + texto(x.texto));
  L.push("## Quem eu sou (confirmado)", ...minhas("sou"), "", "## Quem eu quero ser", ...minhas("quero"));
  const sug = idn.filter((x) => x.status === "a confirmar").length;
  if (sug) L.push("", `(${sug} sugestões ainda sem confirmação)`);
  L.push("", "## Propósito vigente", texto(e.meta.proposito) || "(vazio)", "");
  if (e.meta.talento) L.push("## Talento (pista)", texto(e.meta.talento), "");
  if (e.meta.essencia) L.push("## Onde negocio minha essência", texto(e.meta.essencia), "");
  if (e.meta.sinto) L.push("## Como me sinto", texto(e.meta.sinto), "");
  if (e.meta.mentoria) L.push("## Perguntas para a mentoria", texto(e.meta.mentoria), "");
  L.push("## Fichas", ...[...e.fichas].sort(porOrdem).map((f) => `- ${texto(f.titulo)} [${texto(f.status) || "a confirmar"}]${f.faz_sentido ? ": faz sentido: " + texto(f.faz_sentido) : ""}`));
  const q = [...e.perguntas].sort(porOrdem);
  L.push("", "## Perguntas respondidas", ...q.filter((p) => p.resposta).map((p) => `- ${p.id} ${texto(p.texto)} → ${texto(p.resposta)}`));
  L.push("", "## Perguntas sem resposta (rascunho é proposta da IA)", ...q.filter((p) => !p.resposta).map((p) => `- ${p.id} ${texto(p.texto)}`));
  L.push("", `## Caderno de ganhos (${e.ganhos.length})`, ...[...e.ganhos].sort(porOrdem).map((g) => `- ${g.data ? texto(g.data) + " · " : ""}${texto(g.titulo)}: ${texto(g.texto)}${g.perguntas ? ` [liga a ${texto(g.perguntas)}]` : ""}`));
  L.push("", `## Caderno de gratidão (${e.gratidao.length}, últimos 15)`, ...[...e.gratidao].sort(maisNovoPrimeiro).slice(0, 15).map((x) => `- ${texto(x.data)}: ${texto(x.texto)}`));
  L.push("", "## Pistas confirmadas", ...e.pistas.filter((p) => p.status === "faz sentido").sort(porOrdem).map((p) => `- ${texto(p.tema)}: ${texto(p.texto)}${p.nota ? " | nota: " + texto(p.nota) : ""}`));
  L.push("", "## Leituras", ...[...e.leituras].sort(porOrdem).map((r) => `- [${r.lido ? "x" : " "}] ${texto(r.ordem)}. ${texto(r.titulo)}`));
  L.push("", "## Últimos dias", ...[...e.diario].sort((a, b) => b.id.localeCompare(a.id)).slice(0, 7).map((d) => `- ${d.id}: ${texto(d.noite) || "sem registro"}${d.ato ? " · " + texto(d.ato) : ""}`));
  L.push("", "## Linha do tempo", ...[...e.historico].sort((a, b) => texto(a.iso).localeCompare(texto(b.iso))).map((h) => `- ${texto(h.data)}: ${texto(h.texto)}`));
  return L.join("\n");
}

/** O mesmo formato do "Copiar backup" do painel. */
export function dadosDoMapa(docs: DocDoMapa[]): Dados {
  const e = estadoDoMapa(docs);
  const ultimo = docs.reduce((m, d) => (d.atualizadoEm > m ? d.atualizadoEm : m), "");
  const ordenado = (l: Item[]) => [...l].sort(porOrdem);
  return {
    gerado: ultimo,
    meta: e.meta,
    fichas: ordenado(e.fichas),
    perguntas: ordenado(e.perguntas),
    leituras: ordenado(e.leituras),
    historico: ordenado(e.historico),
    diario: ordenado(e.diario),
    pistas: ordenado(e.pistas),
    ganhos: ordenado(e.ganhos),
    identidade: ordenado(e.identidade),
    gratidao: ordenado(e.gratidao),
  };
}

/** Lê o backup copiado do painel (ou o mapa-dados.json) e devolve os documentos. */
export function docsDoBackup(bruto: string): { docs: { colecao: Colecao; docId: string; dados: Dados }[] } | { erro: string } {
  let j: unknown;
  try {
    j = JSON.parse(bruto);
  } catch {
    return { erro: "Isso não é o texto do backup. No painel, abra Dados e IA e toque em Copiar backup (JSON)." };
  }
  const obj = (v: unknown): v is Dados => !!v && typeof v === "object" && !Array.isArray(v);
  if (!obj(j)) return { erro: "Formato de backup não reconhecido." };
  const docs: { colecao: Colecao; docId: string; dados: Dados }[] = [];
  if (obj(j.meta) && Object.keys(j.meta).length) docs.push({ colecao: "meta", docId: "geral", dados: j.meta });
  for (const colecao of COLECOES) {
    const lista = j[colecao];
    if (colecao === "meta" || !Array.isArray(lista)) continue;
    for (const item of lista) {
      if (!obj(item) || typeof item.id !== "string" || !item.id) continue;
      const { id, atualizado_em: _, ...dados } = item;
      void _;
      docs.push({ colecao, docId: (id as string).slice(0, 80), dados });
    }
  }
  return docs.length ? { docs } : { erro: "O backup veio vazio." };
}

// ---------------------------------------------------------------------------
// Registrar algo novo (IA do app, conector e aprovações usam a mesma regra)

export const CADERNOS = ["ganho", "gratidao", "identidade", "linha_do_tempo", "ato_do_dia", "estudo", "noite"] as const;
export type Caderno = (typeof CADERNOS)[number];

const SAUDE = /(medicament|rem[eé]dio|dosagem|diagn[oó]stic|receita m[eé]dica|ansiedade|ansios|depress|ins[oô]nia|\bsono\b|\bsenha\b|cart[aã]o de cr[eé]dito|\bcpf\b)/i;

export interface PedidoDeRegistro {
  caderno: Caderno;
  texto: string;
  titulo?: string | null;
  /** ganho: ganho | feedback | ficha. identidade: sou | quero. noite: aproximou | afastou. */
  tipo?: string | null;
  perguntas?: string | null;
  data?: string | null;
  fonte?: string | null;
}

export interface Registro {
  colecao: Colecao;
  docId: string;
  /** Campos a juntar no documento (o diário do dia recebe só o que mudou). */
  dados: Dados;
  descricao: string;
}

export function montarRegistro(p: PedidoDeRegistro, hoje: string, sufixo: string): Registro | { erro: string } {
  const t = texto(p.texto).trim().slice(0, 4000);
  const titulo = texto(p.titulo).trim().slice(0, 160);
  const iso = /^\d{4}-\d{2}-\d{2}$/.test(texto(p.data)) ? texto(p.data) : hoje;
  const data = dataBr(iso);
  const ordem = Date.parse(`${hoje}T12:00:00Z`) + (parseInt(sufixo.slice(-4), 36) || 0);
  if (!CADERNOS.includes(p.caderno)) return { erro: "caderno desconhecido" };
  if (!t && p.caderno !== "noite" && p.caderno !== "estudo") return { erro: "faltou o texto" };
  if (SAUDE.test(`${titulo} ${t}`)) return { erro: "cita saúde, senha ou dado bancário: isso fica fora do mapa no FARO" };
  const base = { data, iso, ordem, origem: "minha_palavra", ...(p.fonte ? { fonte: p.fonte } : {}) };
  switch (p.caderno) {
    case "ganho": {
      const tipo = p.tipo === "feedback" || p.tipo === "ficha" ? p.tipo : "ganho";
      const nome = titulo || t.slice(0, 60);
      return { colecao: "ganhos", docId: "g" + sufixo, dados: { ...base, titulo: nome, texto: t, tipo, perguntas: texto(p.perguntas).replace(/\s/g, "") }, descricao: `Caderno de ganhos: ${nome}` };
    }
    case "gratidao":
      return { colecao: "gratidao", docId: "r" + sufixo, dados: { ...base, texto: t }, descricao: `Gratidão: ${t}` };
    case "identidade": {
      const tipo = p.tipo === "quero" ? "quero" : "sou";
      return { colecao: "identidade", docId: "i" + sufixo, dados: { ...base, texto: t, tipo, status: "a confirmar", origem: "sugestao_ia" }, descricao: `${tipo === "quero" ? "Eu quero ser" : "Eu sou"} (sugestão para confirmar): ${t}` };
    }
    case "linha_do_tempo":
      return { colecao: "historico", docId: "h" + sufixo, dados: { data, iso, texto: t }, descricao: `Linha do tempo: ${t}` };
    case "ato_do_dia":
      return { colecao: "diario", docId: iso, dados: { ato: t }, descricao: `Ato do dia (${data}): ${t}` };
    case "estudo":
      return { colecao: "diario", docId: iso, dados: { estudo: true, ...(t ? { estudoNota: t } : {}) }, descricao: `Estudo do dia (${data})${t ? ": " + t : ""}` };
    case "noite": {
      if (p.tipo !== "aproximou" && p.tipo !== "afastou") return { erro: "faltou dizer se aproximou ou afastou" };
      return { colecao: "diario", docId: iso, dados: { noite: p.tipo, ...(t ? { noiteNota: t } : {}) }, descricao: `Pergunta da noite (${data}): ${p.tipo}${t ? " — " + t : ""}` };
    }
  }
}

// ---------------------------------------------------------------------------
// Cópia no Drive

export function arquivosDoMapa(docs: DocDoMapa[]): { nome: string; conteudo: string }[] {
  if (!docs.length) return [];
  const e = estadoDoMapa(docs);
  const arq = (nome: string, linhas: string[]) => ({ nome: `${PASTA_DO_MAPA}/${nome}`, conteudo: linhas.join("\n") + "\n" });
  const nomeDoItem = (d: DocDoMapa) => texto(d.dados.titulo || d.dados.tema || d.dados.texto || d.dados.ato || d.dados.proposito).replace(/\s+/g, " ").slice(0, 100);
  const recentes = [...docs].sort((a, b) => b.atualizadoEm.localeCompare(a.atualizadoEm)).slice(0, 80);
  return [
    arq("00 — Como a IA atualiza o painel.md", ["# Como a IA atualiza o painel", "", "Cole o texto abaixo numa conversa com o Claude.", "", INSTRUCOES_PARA_A_IA]),
    { nome: `${PASTA_DO_MAPA}/mapa-dados.json`, conteudo: JSON.stringify(dadosDoMapa(docs), null, 1) },
    arq("Resumo.md", [resumoDoMapa(e)]),
    arq("O que mudou.md", ["# O que mudou (mais novo primeiro)", "", ...recentes.map((d) => `- ${d.atualizadoEm.slice(0, 16).replace("T", " ")} UTC · ${d.colecao}/${d.docId} · ${nomeDoItem(d)}`)]),
    arq("Estrutura e layout.md", ["# Estrutura e layout do caderno", "", "## Abas, na ordem", "", ...ABAS.map((a, i) => `${i + 1}. **${a.rotulo}**: ${a.campos}`), "", "## Mudanças de tela e estrutura", "", ...MUDANCAS_DE_LAYOUT.map((m) => `- ${m.data}: ${m.texto}`)]),
    arq("Caderno de ganhos.md", ["# Caderno de ganhos", "", ...[...e.ganhos].sort(porOrdem).flatMap((g) => [`## ${texto(g.titulo)}`, "", `- id: ${g.id} · tipo: ${texto(g.tipo)} · data: ${texto(g.data) || "sem data"}${g.perguntas ? ` · perguntas: ${texto(g.perguntas)}` : ""}`, "", texto(g.texto), ""])]),
    arq("Gratidão.md", ["# Caderno de gratidão", "", ...[...e.gratidao].sort(maisNovoPrimeiro).map((x) => `- ${texto(x.data)}: ${texto(x.texto)}`)]),
    arq("Quem eu sou.md", ["# Quem eu sou", "", ...["sou", "quero"].flatMap((tipo) => [`## ${tipo === "sou" ? "Eu sou" : "Eu quero ser"}`, "", ...[...e.identidade].filter((x) => x.tipo === tipo && x.status !== "não é isso").sort(porOrdem).map((x) => `- ${texto(x.texto)}${x.status === "a confirmar" ? " _(sugestão, a confirmar)_" : ""}`), ""])]),
  ];
}

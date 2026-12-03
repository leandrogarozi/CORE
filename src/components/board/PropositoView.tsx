"use client";

import { useRef, useState, type ReactNode } from "react";
import { useBoardCtx } from "./board-context";
import { sufixoNovo, useProposito } from "@/lib/board/use-proposito";
import {
  ABAS,
  INSTRUCOES_PARA_A_IA,
  PASTA_DO_MAPA,
  dadosDoMapa,
  dataBr,
  docsDoBackup,
  estadoDoMapa,
  maisNovoPrimeiro,
  montarRegistro,
  perguntasDoGanho,
  porOrdem,
  resumoDoMapa,
  texto,
  type AbaDoMapa,
  type Colecao,
  type Dados,
  type EstadoDoMapa,
} from "@/lib/proposito";
import { comTarefas } from "@/lib/board/conta-em";
import { fmtHM, todayISO } from "@/lib/date-utils";

type Salvar = (colecao: Colecao, docId: string, campos: Dados) => void;
type Item = EstadoDoMapa["ganhos"][number];
interface Tela {
  e: EstadoDoMapa;
  salvar: Salvar;
}

const TIPO_DO_GANHO: Record<string, string> = { ganho: "Conquista", feedback: "O que dizem de mim", ficha: "Ficha que caiu" };

/** Campo que grava ao sair dele. A chave refaz o campo quando o valor muda por fora (importação, botões). */
function Campo({ valor, onGravar, dica, rotulo, linhas = 3 }: { valor: unknown; onGravar: (v: string) => void; dica?: string; rotulo: string; linhas?: number }) {
  const v = texto(valor);
  return (
    <textarea
      key={v}
      className="prop-campo"
      aria-label={rotulo}
      rows={linhas}
      defaultValue={v}
      placeholder={dica}
      onBlur={(ev) => {
        if (ev.target.value !== v) onGravar(ev.target.value);
      }}
    />
  );
}

/** Linha de "adicionar": um texto, escolhas opcionais e o botão. */
function Novo({ dica, botao, onCriar, children, longo }: { dica: string; botao: string; onCriar: (v: string) => void; children?: ReactNode; longo?: boolean }) {
  const [v, setV] = useState("");
  function criar() {
    if (!v.trim()) return;
    onCriar(v.trim());
    setV("");
  }
  return (
    <div className="prop-novo">
      {longo ? (
        <textarea className="prop-campo" rows={3} value={v} placeholder={dica} aria-label={dica} onChange={(e) => setV(e.target.value)} />
      ) : (
        <input className="prop-campo" value={v} placeholder={dica} aria-label={dica} onChange={(e) => setV(e.target.value)} onKeyDown={(e) => e.key === "Enter" && criar()} />
      )}
      <div className="prop-linha">
        {children}
        <button type="button" className="btn btn-accent" onClick={criar}>
          {botao}
        </button>
      </div>
    </div>
  );
}

function Cartao({ titulo, ajuda, children }: { titulo?: ReactNode; ajuda?: string; children: ReactNode }) {
  return (
    <div className="prop-card">
      {titulo ? <div className="prop-titulo">{titulo}</div> : null}
      {ajuda ? <p className="prop-ajuda">{ajuda}</p> : null}
      {children}
    </div>
  );
}

const Etiqueta = ({ children, tom }: { children: ReactNode; tom?: "ok" | "ia" }) => <span className={"prop-etiqueta" + (tom ? " " + tom : "")}>{children}</span>;

function Escolha({ ativo, onClick, children }: { ativo: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" className={"note-chip" + (ativo ? " active" : "")} aria-pressed={ativo} onClick={onClick}>
      {children}
    </button>
  );
}

function Rascunho({ valor, fonte, pistas, onAceitar }: { valor: unknown; fonte?: unknown; pistas?: boolean; onAceitar?: () => void }) {
  if (!valor) return null;
  return (
    <div className="prop-rascunho">
      <Etiqueta tom="ia">{pistas ? "pistas que já existem" : "rascunho da IA, a partir das suas palavras"}</Etiqueta>
      <p>{texto(valor)}</p>
      {fonte ? <small>Fonte: {texto(fonte)}</small> : null}
      {onAceitar ? (
        <button type="button" className="btn btn-ghost" onClick={onAceitar}>
          Usar como meu texto
        </button>
      ) : null}
    </div>
  );
}

function Hoje({ e, salvar }: Tela) {
  const { board } = useBoardCtx();
  const hoje = todayISO();
  const dia: Dados = e.diario.find((d) => d.id === hoje) ?? {};
  const gratidaoDeHoje = e.gratidao.filter((g) => g.iso === hoje);
  const ultimos = e.diario.filter((d) => d.id !== hoje).sort((a, b) => b.id.localeCompare(a.id)).slice(0, 7);
  const estudo = comTarefas(board.state, "habit", board.state.habits.filter((h) => /estud/i.test(h.name))).reduce(
    (s, h) => s + (h.logs[hoje]?.checked ? Math.round(h.logs[hoje].trackedSeconds / 60) : 0),
    0
  );

  function agradecer(v: string) {
    const r = montarRegistro({ caderno: "gratidao", texto: v }, hoje, sufixoNovo());
    if ("erro" in r) return window.alert(r.erro);
    salvar(r.colecao, r.docId, r.dados);
    // Escreveu a gratidão: o hábito de gratidão do dia (se existir) fica marcado.
    const habito = board.state.habits.find((h) => /gratid/i.test(h.name));
    if (habito && !habito.logs[hoje]?.checked) board.commitRecurringDay("habit", habito.id, hoje, habito.durationMin ?? 0);
  }

  return (
    <>
      <div className="prop-frase">
        <small>A frase do propósito</small>
        <p>{texto(e.meta.proposito) || "Escreva o propósito vigente na aba Propósito."}</p>
      </div>
      <Cartao titulo="Hoje eu sou grato por">
        {gratidaoDeHoje.map((g) => (
          <p key={g.id} className="prop-item">{texto(g.texto)}</p>
        ))}
        <Novo dica="Pessoa, momento, coisa pequena…" botao="Registrar" onCriar={agradecer} />
      </Cartao>
      <Cartao titulo="Ato do dia" ajuda="Um momento em que usei meu talento a serviço de alguém.">
        <Campo rotulo="Ato do dia" valor={dia.ato} dica="Hoje eu…" onGravar={(v) => salvar("diario", hoje, { ato: v })} />
      </Cartao>
      <Cartao titulo="Estudo" ajuda={estudo ? `No FARO hoje: ${fmtHM(estudo)} de estudo.` : "15 minutos nas leituras."}>
        <label className="prop-check">
          <input type="checkbox" checked={!!dia.estudo} onChange={(ev) => salvar("diario", hoje, { estudo: ev.target.checked })} />
          Fiz meus 15 minutos hoje
        </label>
        <Campo rotulo="O que estudei" valor={dia.estudoNota} dica="O que li ou percebi (opcional)" linhas={2} onGravar={(v) => salvar("diario", hoje, { estudoNota: v })} />
      </Cartao>
      <Cartao titulo="Pergunta da noite" ajuda="O que fiz hoje aproximou ou afastou do meu propósito?">
        <div className="note-options-chips idea-filter">
          {(["aproximou", "afastou"] as const).map((n) => (
            <Escolha key={n} ativo={dia.noite === n} onClick={() => salvar("diario", hoje, { noite: n })}>
              {n === "aproximou" ? "Aproximou" : "Afastou"}
            </Escolha>
          ))}
        </div>
        <Campo rotulo="Por quê" valor={dia.noiteNota} dica="Por quê? Uma ou duas frases." linhas={2} onGravar={(v) => salvar("diario", hoje, { noiteNota: v })} />
      </Cartao>
      {ultimos.length > 0 && (
        <Cartao titulo="Últimos dias">
          {ultimos.map((d) => (
            <p key={d.id} className="prop-item">
              <b>{dataBr(d.id)}</b> · {texto(d.noite) || "sem registro"}
              {d.ato ? ` · ${texto(d.ato)}` : ""}
            </p>
          ))}
        </Cartao>
      )}
    </>
  );
}

function QuemSou({ e, salvar }: Tela) {
  const [tipo, setTipo] = useState("sou");
  const hoje = todayISO();
  const vivos = e.identidade.filter((x) => x.status !== "não é isso").sort(porOrdem);
  const fora = e.identidade.length - vivos.length;
  return (
    <>
      <Cartao titulo="Novo item" ajuda="Duas listas minhas: o que eu sou hoje e quem eu quero ser.">
        <Novo
          dica="Escreva em primeira pessoa"
          botao="Adicionar"
          onCriar={(v) => salvar("identidade", "i" + sufixoNovo(), { texto: v, tipo, status: "meu", data: dataBr(hoje), iso: hoje, ordem: Date.now(), origem: "minha_palavra" })}
        >
          <div className="note-options-chips idea-filter">
            <Escolha ativo={tipo === "sou"} onClick={() => setTipo("sou")}>Eu sou</Escolha>
            <Escolha ativo={tipo === "quero"} onClick={() => setTipo("quero")}>Eu quero ser</Escolha>
          </div>
        </Novo>
      </Cartao>
      <div className="prop-colunas">
        {([["sou", "Eu sou", "O que já é verdade hoje."], ["quero", "Eu quero ser", "Quem eu escolho ser."]] as const).map(([t, nome, ajuda]) => (
          <Cartao key={t} titulo={nome} ajuda={ajuda}>
            {vivos.filter((x) => x.tipo === t).map((x) => (
              <div key={x.id} className="prop-sub">
                <Etiqueta tom={x.status === "a confirmar" ? "ia" : "ok"}>{x.status === "a confirmar" ? "sugestão da IA" : "minha palavra"}</Etiqueta>
                <Campo rotulo={nome} valor={x.texto} linhas={2} onGravar={(v) => salvar("identidade", x.id, { texto: v })} />
                {x.fonte ? <small>Fonte: {texto(x.fonte)}</small> : null}
                {x.status === "a confirmar" && (
                  <div className="prop-linha">
                    <button type="button" className="btn btn-accent" onClick={() => salvar("identidade", x.id, { status: "meu", origem: "minha_palavra" })}>É isso</button>
                    <button type="button" className="btn btn-ghost" onClick={() => salvar("identidade", x.id, { status: "não é isso" })}>Não é isso</button>
                  </div>
                )}
              </div>
            ))}
          </Cartao>
        ))}
      </div>
      {fora > 0 && <p className="prop-ajuda">{fora} sugestão(ões) descartada(s) por você.</p>}
    </>
  );
}

function Proposito({ e, salvar }: Tela) {
  const [motivo, setMotivo] = useState("");
  const hoje = todayISO();
  const meta = (campos: Dados) => salvar("meta", "geral", campos);
  return (
    <>
      <Cartao titulo="Propósito vigente" ajuda="É a frase que o mapa carrega. Mudou? Escreva a nova e registre na linha do tempo.">
        <Campo rotulo="Propósito" valor={e.meta.proposito} dica="Escreva o propósito vigente…" onGravar={(v) => meta({ proposito: v })} />
        <div className="prop-linha">
          <input className="prop-campo" value={motivo} onChange={(ev) => setMotivo(ev.target.value)} placeholder="Por que mudou? (opcional)" aria-label="Por que mudou" />
          <button
            type="button"
            className="btn btn-accent"
            onClick={() => {
              salvar("historico", "h" + sufixoNovo(), { data: dataBr(hoje), iso: hoje, texto: `Propósito atualizado: ${texto(e.meta.proposito)}${motivo.trim() ? ` (motivo: ${motivo.trim()})` : ""}` });
              setMotivo("");
            }}
          >
            Registrar mudança
          </button>
        </div>
      </Cartao>
      <Cartao titulo="Meu talento (pista)" ajuda="O que as pessoas dizem que eu faço por elas sem perceber.">
        <Campo rotulo="Meu talento" valor={e.meta.talento} dica="Ainda a descobrir…" onGravar={(v) => meta({ talento: v })} />
        <Rascunho valor={e.meta.talento_rascunho} fonte={e.meta.talento_fonte} onAceitar={e.meta.talento ? undefined : () => meta({ talento: e.meta.talento_rascunho })} />
      </Cartao>
      <Cartao titulo="Onde estou negociando minha essência" ajuda="Onde faço por educação o que me trai.">
        <Campo rotulo="Essência" valor={e.meta.essencia} dica="Ainda a olhar…" onGravar={(v) => meta({ essencia: v })} />
        <Rascunho valor={e.meta.essencia_rascunho} fonte={e.meta.essencia_fonte} pistas />
      </Cartao>
    </>
  );
}

function Fichas({ e, salvar }: Tela) {
  const [aberta, setAberta] = useState<string | null>(null);
  const [fonte, setFonte] = useState("");
  const hoje = todayISO();
  const campos = [["e_proposito", "O que é propósito"], ["como_buscar", "Como buscar"], ["faz_sentido", "O que faz sentido para mim"], ["corte", "O que eu corto ou discordo"], ["pergunta", "A pergunta que ela levanta"]] as const;
  return (
    <>
      {[...e.fichas].sort(porOrdem).map((f) => (
        <Cartao key={f.id}>
          <button type="button" className="prop-abre" aria-expanded={aberta === f.id} onClick={() => setAberta(aberta === f.id ? null : f.id)}>
            <span className="prop-titulo">{texto(f.titulo)}</span>
            <Etiqueta tom={f.status === "confirmada" ? "ok" : "ia"}>{f.status === "confirmada" ? "confirmada por mim" : "a confirmar"}</Etiqueta>
          </button>
          <small>{[texto(f.fonte), texto(f.data)].filter(Boolean).join(" · ")}</small>
          {aberta === f.id && (
            <>
              {campos.map(([c, nome]) => (
                <div key={c}>
                  <div className="prop-rotulo">{nome}</div>
                  <Campo rotulo={nome} valor={f[c]} onGravar={(v) => salvar("fichas", f.id, { [c]: v })} />
                </div>
              ))}
              <div className="prop-linha">
                <button type="button" className="btn btn-accent" onClick={() => salvar("fichas", f.id, { status: "confirmada" })}>Marcar como confirmada</button>
                <button
                  type="button"
                  className="btn btn-ghost"
                  disabled={!f.pergunta || e.perguntas.some((p) => p.texto === f.pergunta)}
                  onClick={() => salvar("perguntas", "q" + sufixoNovo(), { texto: f.pergunta, resposta: "", ordem: Date.now() })}
                >
                  Levar a pergunta ao banco
                </button>
              </div>
            </>
          )}
        </Cartao>
      ))}
      <Cartao titulo="Nova ficha">
        <Novo
          dica="Título (palestra, livro, conversa)"
          botao="Criar"
          onCriar={(v) => {
            salvar("fichas", "f" + sufixoNovo(), { titulo: v, fonte: fonte.trim(), data: dataBr(hoje), status: "a confirmar", ordem: Date.now() });
            setFonte("");
          }}
        >
          <input className="prop-campo" value={fonte} onChange={(ev) => setFonte(ev.target.value)} placeholder="Fonte e autor" aria-label="Fonte e autor" />
        </Novo>
      </Cartao>
    </>
  );
}

function Perguntas({ e, salvar }: Tela) {
  const [filtro, setFiltro] = useState("todas");
  const lista = [...e.perguntas].sort(porOrdem).filter((p) => filtro === "todas" || (filtro === "abertas" ? !p.resposta : !!p.resposta));
  return (
    <>
      <div className="note-options-chips idea-filter">
        {[["todas", "Todas"], ["abertas", "Sem resposta"], ["respondidas", "Respondidas"]].map(([v, n]) => (
          <Escolha key={v} ativo={filtro === v} onClick={() => setFiltro(v)}>{n}</Escolha>
        ))}
      </div>
      {lista.map((p) => {
        const ligados = e.ganhos.filter((g) => perguntasDoGanho(g).includes(p.id)).sort(porOrdem);
        return (
          <Cartao key={p.id} titulo={texto(p.texto)}>
            <Etiqueta tom={p.resposta ? "ok" : p.rascunho ? "ia" : undefined}>{p.resposta ? "respondida" : p.rascunho ? "rascunho" : "aberta"}</Etiqueta>
            <Campo rotulo="Minha resposta" valor={p.resposta} dica="Minha resposta…" onGravar={(v) => salvar("perguntas", p.id, { resposta: v, ...(p.resposta && p.resposta !== v ? { antes: p.resposta } : {}) })} />
            <Rascunho valor={p.rascunho} fonte={p.fonte} pistas={p.tipo === "pistas"} onAceitar={p.tipo !== "pistas" && !p.resposta ? () => salvar("perguntas", p.id, { resposta: p.rascunho }) : undefined} />
            {p.antes ? <small>Antes: {texto(p.antes)}</small> : null}
            {ligados.length > 0 && (
              <details className="prop-detalhe">
                <summary>{ligados.length} ganho(s) do caderno ligado(s)</summary>
                {ligados.map((g) => (
                  <p key={g.id} className="prop-item"><b>{texto(g.titulo)}</b> · {texto(g.texto)}</p>
                ))}
              </details>
            )}
          </Cartao>
        );
      })}
      <Cartao titulo="Nova pergunta">
        <Novo dica="A pergunta" botao="Adicionar" onCriar={(v) => salvar("perguntas", "q" + sufixoNovo(), { texto: v, resposta: "", ordem: Date.now() })} />
      </Cartao>
    </>
  );
}

function Pistas({ e, salvar }: Tela) {
  const lista = [...e.pistas].sort(porOrdem);
  return (
    <>
      <p className="prop-ajuda">São hipóteses: o que se repete no que você anota. Você diz se faz sentido. {lista.length} pistas, {lista.filter((p) => p.status === "faz sentido").length} fazem sentido.</p>
      {lista.map((p) => (
        <Cartao key={p.id} titulo={texto(p.tema)}>
          <Etiqueta tom={p.status === "faz sentido" ? "ok" : "ia"}>{texto(p.status) || "a confirmar"}</Etiqueta>
          <p className="prop-item">{texto(p.texto)}</p>
          {p.fontes ? <p className="prop-ajuda"><b>Onde aparece:</b>{"\n" + texto(p.fontes)}</p> : null}
          {p.ganhos ? <p className="prop-ajuda"><b>No caderno de ganhos:</b>{"\n" + texto(p.ganhos)}</p> : null}
          {p.alerta ? <p className="prop-ajuda">{texto(p.alerta)}</p> : null}
          <Campo rotulo="Minhas palavras" valor={p.nota} dica="Minhas palavras sobre isso (opcional)" linhas={2} onGravar={(v) => salvar("pistas", p.id, { nota: v })} />
          <div className="note-options-chips idea-filter">
            {["faz sentido", "não é isso", "a confirmar"].map((s) => (
              <Escolha key={s} ativo={(p.status || "a confirmar") === s} onClick={() => salvar("pistas", p.id, { status: s })}>
                {s === "faz sentido" ? "Faz sentido" : s === "não é isso" ? "Não é isso" : "A confirmar"}
              </Escolha>
            ))}
          </div>
        </Cartao>
      ))}
    </>
  );
}

function Ganhos({ e, salvar }: Tela) {
  const [filtro, setFiltro] = useState("todos");
  const [titulo, setTitulo] = useState("");
  const [tipo, setTipo] = useState("ganho");
  const [pergunta, setPergunta] = useState("");
  const q = [...e.perguntas].sort(porOrdem);
  const todos = [...e.ganhos].sort(porOrdem);
  const lista = todos.filter((g) => filtro === "todos" || (filtro === "sem" ? !perguntasDoGanho(g).length : g.tipo === filtro));
  const opcoes = (fora: Item | null) => q.filter((p) => !fora || !perguntasDoGanho(fora).includes(p.id)).map((p) => <option key={p.id} value={p.id}>{p.id.toUpperCase()} · {texto(p.texto).slice(0, 60)}</option>);

  function criar(v: string) {
    const r = montarRegistro({ caderno: "ganho", texto: v, titulo, tipo, perguntas: pergunta }, todayISO(), sufixoNovo());
    if ("erro" in r) return window.alert(r.erro);
    salvar(r.colecao, r.docId, r.dados);
    setTitulo("");
    setPergunta("");
  }

  return (
    <>
      <Cartao titulo="Novo ganho">
        <input className="prop-campo" value={titulo} onChange={(ev) => setTitulo(ev.target.value)} placeholder="Título curto" aria-label="Título do ganho" />
        <Novo longo dica="O que aconteceu, nas suas palavras…" botao="Adicionar" onCriar={criar}>
          <select className="prop-campo" value={tipo} onChange={(ev) => setTipo(ev.target.value)} aria-label="Tipo do ganho">
            {Object.entries(TIPO_DO_GANHO).map(([v, n]) => <option key={v} value={v}>{n}</option>)}
          </select>
          <select className="prop-campo" value={pergunta} onChange={(ev) => setPergunta(ev.target.value)} aria-label="Ligar a uma pergunta">
            <option value="">Ligar a uma pergunta (opcional)</option>
            {opcoes(null)}
          </select>
        </Novo>
      </Cartao>
      <div className="note-options-chips idea-filter">
        {[["todos", `Todos (${todos.length})`], ["ganho", "Conquistas"], ["feedback", "O que dizem de mim"], ["ficha", "Fichas que caíram"], ["sem", "Sem pergunta"]].map(([v, n]) => (
          <Escolha key={v} ativo={filtro === v} onClick={() => setFiltro(v)}>{n}</Escolha>
        ))}
      </div>
      {lista.map((g) => (
        <Cartao key={g.id} titulo={texto(g.titulo)}>
          <small>{[texto(g.data) || "sem data", TIPO_DO_GANHO[texto(g.tipo)], g.foto ? `foto ${texto(g.foto)}` : ""].filter(Boolean).join(" · ")}</small>
          <Campo rotulo="Texto do ganho" valor={g.texto} onGravar={(v) => salvar("ganhos", g.id, { texto: v })} />
          {g.incerto ? <p className="prop-ajuda">Trecho incerto na leitura: {texto(g.incerto)}</p> : null}
          {g.liga ? <small>Por que liga: {texto(g.liga)}</small> : null}
          <div className="prop-linha">
            {perguntasDoGanho(g).map((id) => <span key={id} title={texto(q.find((p) => p.id === id)?.texto)}><Etiqueta tom="ok">{id.toUpperCase()}</Etiqueta></span>)}
            <select className="prop-campo" value="" aria-label="Ligar a outra pergunta" onChange={(ev) => ev.target.value && salvar("ganhos", g.id, { perguntas: [...perguntasDoGanho(g), ev.target.value].join(",") })}>
              <option value="">Ligar a outra pergunta…</option>
              {opcoes(g)}
            </select>
            {perguntasDoGanho(g).length > 0 && <button type="button" className="btn btn-ghost" onClick={() => salvar("ganhos", g.id, { perguntas: "" })}>Desligar todas</button>}
          </div>
        </Cartao>
      ))}
    </>
  );
}

function Gratidao({ e, salvar }: Tela) {
  const lista = [...e.gratidao].sort(maisNovoPrimeiro);
  return (
    <>
      <Cartao titulo="Hoje eu sou grato por" ajuda={`O que já recebi e o que já tenho. ${lista.length} registro(s).`}>
        <Novo
          dica="Pessoa, momento, coisa pequena…"
          botao="Registrar"
          onCriar={(v) => {
            const r = montarRegistro({ caderno: "gratidao", texto: v }, todayISO(), sufixoNovo());
            if ("erro" in r) return window.alert(r.erro);
            salvar(r.colecao, r.docId, r.dados);
          }}
        />
      </Cartao>
      {lista.map((x) => (
        <Cartao key={x.id}>
          <small>{texto(x.data) || "sem data"}</small>
          <Campo rotulo="Gratidão" valor={x.texto} linhas={2} onGravar={(v) => salvar("gratidao", x.id, { texto: v })} />
        </Cartao>
      ))}
    </>
  );
}

function Busca({ e, salvar }: Tela) {
  return (
    <>
      <Cartao titulo="Leituras, em ordem">
        {[...e.leituras].sort(porOrdem).map((r) => (
          <label key={r.id} className="prop-check">
            <input type="checkbox" checked={!!r.lido} onChange={(ev) => salvar("leituras", r.id, { lido: ev.target.checked })} />
            <span><b>{texto(r.ordem)}. {texto(r.titulo)}</b><br /><small>{[texto(r.autor), texto(r.obs)].filter(Boolean).join(" · ")}</small></span>
          </label>
        ))}
      </Cartao>
      <Cartao titulo="Como me sinto" ajuda="Apego ao que faço hoje e vontade de construir o novo.">
        <Campo rotulo="Como me sinto" valor={e.meta.sinto} onGravar={(v) => salvar("meta", "geral", { sinto: v })} />
      </Cartao>
      <Cartao titulo="Perguntas para a mentoria">
        <Campo rotulo="Perguntas para a mentoria" valor={e.meta.mentoria} onGravar={(v) => salvar("meta", "geral", { mentoria: v })} />
      </Cartao>
    </>
  );
}

function Linha({ e, salvar }: Tela) {
  const hoje = todayISO();
  return (
    <>
      <Cartao titulo="Como o propósito foi mudando">
        <Novo dica="O que mudou ou o que decidi" botao="Registrar hoje" onCriar={(v) => salvar("historico", "h" + sufixoNovo(), { data: dataBr(hoje), iso: hoje, texto: v })} />
      </Cartao>
      <Cartao>
        {[...e.historico].sort(maisNovoPrimeiro).map((h) => (
          <p key={h.id} className="prop-item"><b>{texto(h.data)}</b><br />{texto(h.texto)}</p>
        ))}
      </Cartao>
    </>
  );
}

function DadosEIA({ docs, e, importar }: { docs: ReturnType<typeof useProposito>["docs"]; e: EstadoDoMapa; importar: ReturnType<typeof useProposito>["importar"] }) {
  const [colado, setColado] = useState("");
  const [aviso, setAviso] = useState("");
  const [visivel, setVisivel] = useState("");
  async function copiar(t: string) {
    try {
      await navigator.clipboard.writeText(t);
      setAviso("Copiado.");
    } catch {
      setVisivel(t);
    }
  }
  async function trazer() {
    const r = docsDoBackup(colado);
    if ("erro" in r) return setAviso(r.erro);
    const feito = await importar(r.docs);
    if (!feito) return setAviso("Não consegui trazer os dados. Tente de novo.");
    setColado("");
    setAviso(`Entraram ${feito.novos} itens. ${feito.mantidos} já existiam no FARO e ficaram como estavam.`);
  }
  async function enviarAoDrive() {
    const r = await fetch("/api/backup/pedido", { method: "POST" }).catch(() => null);
    setAviso(r?.ok ? "Pedido feito. O computador grava no Drive em até 15 minutos, se estiver ligado." : "O backup automático não está ligado nesta conta.");
  }
  return (
    <>
      {aviso && <p className="idea-saved" role="status">{aviso}</p>}
      <Cartao titulo="Trazer os dados do painel" ajuda={"No painel, abra Dados e IA, toque em Copiar backup (JSON) e cole aqui. O que já existe no FARO não é sobrescrito."}>
        <textarea className="prop-campo" rows={4} value={colado} onChange={(ev) => setColado(ev.target.value)} aria-label="Backup do painel" placeholder="Cole aqui o backup (JSON)" />
        <div className="prop-linha">
          <button type="button" className="btn btn-accent" disabled={!colado.trim()} onClick={trazer}>Trazer para o FARO</button>
        </div>
      </Cartao>
      <Cartao titulo="Cópia no Drive" ajuda={`Cada mudança no caderno pede uma cópia nova na pasta "${PASTA_DO_MAPA}" do Drive, com os dados, o que mudou e a estrutura das telas.`}>
        <div className="prop-linha">
          <button type="button" className="btn btn-ghost" onClick={enviarAoDrive}>Enviar para o Drive agora</button>
        </div>
      </Cartao>
      <Cartao titulo="Para a IA atualizar o painel" ajuda="Cole numa conversa com o Claude. Ele lê a cópia do Drive e atualiza o painel.">
        <pre className="prop-pre">{INSTRUCOES_PARA_A_IA}</pre>
        <div className="prop-linha">
          <button type="button" className="btn btn-accent" onClick={() => copiar(INSTRUCOES_PARA_A_IA)}>Copiar instruções</button>
          <button type="button" className="btn btn-ghost" onClick={() => copiar(resumoDoMapa(e))}>Copiar resumo</button>
          <button type="button" className="btn btn-ghost" onClick={() => copiar(JSON.stringify(dadosDoMapa(docs), null, 1))}>Copiar backup (JSON)</button>
        </div>
        {visivel && <pre className="prop-pre">{visivel}</pre>}
      </Cartao>
    </>
  );
}

const TELAS: Record<Exclude<AbaDoMapa, "dados">, (t: Tela) => ReactNode> = {
  hoje: Hoje,
  identidade: QuemSou,
  proposito: Proposito,
  fichas: Fichas,
  perguntas: Perguntas,
  pistas: Pistas,
  ganhos: Ganhos,
  gratidao: Gratidao,
  busca: Busca,
  linha: Linha,
};

/** Mapa de Propósito: as mesmas abas e os mesmos dados do painel online. Por enquanto, só na conta do dono. */
export function PropositoView({ onBack }: { onBack: () => void }) {
  const { docs, estado, salvar, importar } = useProposito();
  const [aba, setAba] = useState<AbaDoMapa>("hoje");
  const e = estadoDoMapa(docs);
  const Aba = aba === "dados" ? null : TELAS[aba];
  const trilho = useRef<HTMLDivElement>(null);
  const posicao = ABAS.findIndex((a) => a.id === aba);
  /** Troca de seção e traz a aba escolhida para o meio da bandeja. */
  function irPara(i: number) {
    setAba(ABAS[i].id);
    const bandeja = trilho.current;
    const botao = bandeja?.children[i] as HTMLElement | undefined;
    if (bandeja && botao) bandeja.scrollTo({ left: botao.offsetLeft - bandeja.offsetLeft - (bandeja.clientWidth - botao.offsetWidth) / 2, behavior: "smooth" });
  }
  return (
    <div className="section">
      <div className="dash-nav">
        <button className="strip-nav" type="button" aria-label="Voltar" onClick={onBack}>‹</button>
        <span className="dash-range-label">Mapa de Propósito</span>
      </div>
      <div className="narrow-list prop">
        <div className="prop-trilho">
          <button type="button" className="prop-seta" aria-label="Seção anterior" disabled={posicao === 0} onClick={() => irPara(posicao - 1)}>‹</button>
          <div ref={trilho} className="note-options-chips idea-filter prop-abas" role="group" aria-label="Seções do mapa">
            {ABAS.map((a, i) => <Escolha key={a.id} ativo={aba === a.id} onClick={() => irPara(i)}>{a.rotulo}</Escolha>)}
          </div>
          <button type="button" className="prop-seta" aria-label="Próxima seção" disabled={posicao === ABAS.length - 1} onClick={() => irPara(posicao + 1)}>›</button>
        </div>
        {estado === "carregando" ? (
          <p className="hint-text">Carregando o seu mapa…</p>
        ) : estado === "erro" ? (
          <p className="mic-error">Não consegui carregar o mapa. Volte e abra de novo.</p>
        ) : (
          <>
            {docs.length === 0 && aba !== "dados" && (
              <p className="idea-saved">O mapa ainda está vazio aqui. Traga os dados do painel em <button type="button" className="prop-link" onClick={() => setAba("dados")}>Dados e IA</button>.</p>
            )}
            {Aba ? <Aba e={e} salvar={salvar} /> : <DadosEIA docs={docs} e={e} importar={importar} />}
          </>
        )}
      </div>
    </div>
  );
}

/**
 * Novidades do FARO: a lista do que mudou, em linguagem simples e curta.
 *
 * COMO FUNCIONA
 * - Toda atualização que a pessoa percebe ganha uma entrada AQUI (a mais nova em cima).
 * - Quando a pessoa abre o app, POST /api/novidades põe cada entrada que ela ainda não recebeu na caixa de Avisos
 *   ("O FARO foi atualizado"). Quem criou a conta depois da data da entrada não recebe (não é novidade para ela).
 * - O FARO conversacional lê as entradas recentes (resumo do dia) e sabe explicar "o que mudou?".
 * - `feedbackIds`: ids de feedbacks que esta atualização resolveu. Quem mandou esses feedbacks já recebe o aviso de
 *   "seu feedback foi resolvido", então NÃO recebe este aviso geral (os outros recebem).
 *
 * REGRA DE TRABALHO: ao publicar mudança visível, acrescentar a entrada junto (id único, texto de 1 a 3 frases).
 */
export interface Novidade {
  /** Único e estável: vira a chave de "já entregue" (tipo `novidade:<id>` em faro_avisos). */
  id: string;
  /** AAAA-MM-DD. */
  data: string;
  titulo: string;
  corpo: string;
  feedbackIds?: string[];
}

export const NOVIDADES: Novidade[] = [
  {
    id: "2026-12-07-checklist-marcacao",
    data: "2026-12-07",
    titulo: "Separe os gastos por marcação",
    corpo: "Na aba Gastos do checklist, marque como Curso, Pessoal, Workshop ou crie a sua. No fim da lista, o total aparece separado por marcação.",
  },
  {
    id: "2026-12-07-checklist-duracao-e-total",
    data: "2026-12-07",
    titulo: "Quanto custa cada viagem por dia",
    corpo: "Em Checklists, na aba Gastos, informe quantos dias durou e veja o gasto por dia. No fim da lista, o total gasto somando todos os checklists.",
  },
  {
    id: "2026-12-03-painel-de-horas-detalhado",
    data: "2026-12-03",
    titulo: "Veja de onde vêm as horas do dia",
    corpo: "No painel Horas, toque numa linha (Evento, Trabalho, Hábitos...) para ver o que entrou na conta. Toque na tarefa para abrir e corrigir.",
  },
  {
    id: "2026-12-03-tarefa-conta-em-habito",
    data: "2026-12-03",
    titulo: "Tarefa e evento agora têm Tipo",
    corpo:
      "A tarefa ganhou o campo Tipo, depois de Categoria: marque Lazer ou Estudos (são os seus hábitos e blocos do dia a dia). Ao concluir, o dia fica marcado lá com o tempo da tarefa, sem lançar de novo.",
  },
  {
    id: "2026-11-14-lancar-habito-por-voz",
    data: "2026-11-14",
    titulo: "O FARO lança hábitos e lazer por voz",
    corpo:
      "Diga “lança lazer, 1h30 de futebol com meu filho” e o FARO registra o tempo no dia, na aba Hábitos. Vale para todos os hábitos e blocos da rotina. Se faltar o tempo, o tipo ou um detalhe (“Como você se sentiu?”, “O que você estudou?”), ele pergunta. Se for algo que não está nas opções, ele cadastra a opção nova e lança. Você confirma no cartão.",
  },
  {
    id: "2026-11-14-resumo-da-semana",
    data: "2026-11-14",
    titulo: "Novo: como foi sua semana",
    corpo:
      "Todo domingo, às 19h, o FARO avisa como foi a semana: tarefas, tempo cronometrado e quais hábitos subiram ou caíram em relação à semana anterior. Chega na caixa de Avisos e no celular. Dá para desligar em Configurações > Resumo da semana.",
  },
  {
    id: "2026-11-14-historico-de-conversas",
    data: "2026-11-14",
    titulo: "Histórico das conversas com o FARO",
    corpo:
      "Ao lado do nome FARO, na janela de conversa, há um relógio: ele mostra as últimas conversas (por dia e hora), com o que você pediu e o que o FARO respondeu. Ficam guardadas neste aparelho por 14 dias.",
  },
  {
    id: "2026-11-14-respostas-organizadas",
    data: "2026-11-14",
    titulo: "O FARO ficou mais fácil de ler",
    corpo:
      "As respostas do FARO sobre desempenho agora vêm em blocos curtos, com títulos em negrito e cada comparação no formato “com X, sem Y, resultado” (ex.: com leitura 2,8 tarefas por dia, sem leitura 1,9). Ele também destaca os pontos de atenção e fecha com uma sugestão.",
  },
  {
    id: "2026-11-14-conversa-produtividade",
    data: "2026-11-14",
    titulo: "O FARO foi atualizado",
    corpo:
      "Na conversa com o FARO: agora ele enxerga os últimos 14 dias inteiros e cruza leitura, gratidão, exercício e estudo com suas tarefas, humor e sono (neste mês, em 30 dias ou em 3 meses). Pergunte “como está meu desempenho?”. A janela também ganhou um botão de ampliar, no topo, para ler respostas longas.",
  },
];

/** Quantos dias uma novidade continua sendo entregue e contada ao FARO. */
export const DIAS_DE_NOVIDADE = 30;

const diasDesde = (iso: string, hoje: string) => Math.round((Date.parse(hoje) - Date.parse(iso)) / 86400000);

/** O que o FARO conversacional sabe de novo (para responder "o que mudou?" e para explicar). */
export function novidadesDoFaro(hoje: string): string {
  const recentes = NOVIDADES.filter((n) => diasDesde(n.data, hoje) <= DIAS_DE_NOVIDADE).slice(0, 6);
  if (!recentes.length) return "";
  return ["\nNOVIDADES DO FARO (o que mudou nos últimos 30 dias; use se ele perguntar o que mudou):", ...recentes.map((n) => `- ${n.data.split("-").reverse().slice(0, 2).join("/")}: ${n.corpo}`)].join("\n");
}

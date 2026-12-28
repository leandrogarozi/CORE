import type Anthropic from "@anthropic-ai/sdk";
import { MOOD_EMOTIONS } from "@/lib/mood";
import { CADERNOS, montarRegistro, type Caderno } from "@/lib/proposito";

/**
 * O que o FARO sabe FAZER por voz ou texto. A IA só PROPÕE: a ação volta para a
 * tela como um cartão com o que vai acontecer, e só grava depois do OK dele
 * (decisão do plano: nada é executado sem confirmação).
 *
 * Este módulo é puro e vive nos dois lados: o servidor define as ferramentas e
 * valida o que a IA propôs; a tela valida de novo antes de gravar. Entrada ruim
 * (data inventada, hora fora do relógio, valor negativo) nunca chega ao banco.
 */

export type AcaoProposta =
  | { tipo: "mapa_de_proposito"; caderno: Caderno; texto: string; titulo: string | null; categoria: string | null; perguntas: string | null; data: string | null }
  | { tipo: "criar_lembrete"; titulo: string; data: string; hora: string; observacao: string | null; whatsapp: boolean }
  | {
      tipo: "criar_tarefa";
      titulo: string;
      data: string | null;
      hora: string | null;
      prioridade: "alta" | "media" | "baixa" | null;
      observacao: string | null;
    }
  | { tipo: "anotar_gasto"; checklist: string; descricao: string; valorCentavos: number; data: string | null }
  | {
      tipo: "adicionar_aniversario";
      nome: string;
      dia: number;
      mes: number;
      ano: number | null;
      categoria: "cliente" | "amigo" | "familiar";
      telefone: string | null;
      lembrarNoWhatsapp: boolean;
    }
  | { tipo: "lembrete_de_aniversario"; nome: string; lembrar: boolean | null; whatsapp: boolean | null }
  | { tipo: "marcar_tarefa_feita"; titulo: string; data: string | null }
  | { tipo: "criar_reuniao"; titulo: string; cliente: string | null; data: string; hora: string | null; whatsapp: boolean }
  | { tipo: "anotar_em_tarefa"; titulo: string; data: string | null; texto: string }
  | { tipo: "anotar_em_checklist"; checklist: string; texto: string }
  | { tipo: "registrar_humor"; nivel: 1 | 2 | 3 | 4 | 5; emocao: string | null }
  | { tipo: "registrar_sono"; dormiu: string | null; acordou: string | null }
  | { tipo: "registrar_agua"; ml: number }
  | { tipo: "registrar_habito"; nome: string; minutos: number | null; anotacao: string | null; novaOpcao: boolean; data: string | null }
  | { tipo: "registrar_dieta"; percentual: number }
  | { tipo: "repor_dispensa"; item: string; quantidade: number | null }
  | { tipo: "marcar_desejo_comprado"; produto: string; desfazer: boolean }
  | { tipo: "anotar"; texto: string; etiqueta: string | null }
  | { tipo: "atualizar_dispensa"; item: string; quantidade: number | null; consumido: number | null; situacao: "ok" | "low" | "out" | null }
  | {
      tipo: "adicionar_na_dispensa";
      itens: {
        nome: string;
        quantidade: number;
        unidade: string;
        onde: string;
        categoria: string;
        situacao: "ok" | "low" | "out";
        validade: string | null;
      }[];
    }
  | { tipo: "adicionar_frase_metanoia"; texto: string; autor: string | null; fonte: string | null; ehPergunta: boolean }
  | { tipo: "resolver_feedback"; numero: number | null; trecho: string | null; reabrir: boolean }
  | {
      tipo: "adicionar_manutencao";
      item: string;
      bem: string;
      tipoDoBem: "veiculo" | "casa" | "saude" | "outro";
      intervaloMeses: number | null;
      intervaloKm: number | null;
      ultimaVez: string | null;
    }
  | {
      tipo: "ajustar_plano_de_estudo";
      plano: string;
      horasTotais: number | null;
      minutosPorSessao: number | null;
      prazo: string | null;
      diasDaSemana: number[] | null;
      redistribuir: boolean;
    };

/** Só entra para a conta do dono (a rota da conversa decide). O cartão na tela é o "sim ou não". */
export const FERRAMENTA_DO_MAPA: Anthropic.Tool = {
  name: "mapa_de_proposito",
  description:
    "Atualiza o MAPA DE PROPÓSITO. Use quando ele pedir, ou quando o que ele contar couber no mapa: conquista, elogio recebido ou ficha que caiu (ganho), gratidão, algo sobre quem é ou quer ser (identidade), mudança ou decisão sobre o propósito (linha_do_tempo), ato do dia, estudo, ou se o dia aproximou ou afastou do propósito (noite). Pode ir junto de outra ferramenta. Nada de saúde.",
  input_schema: {
    type: "object",
    properties: {
      caderno: { type: "string", enum: [...CADERNOS] },
      texto: { type: "string", description: "Nas palavras dele, sem inventar." },
      titulo: { type: "string", description: "Só ganho: título curto." },
      categoria: { type: "string", description: "ganho: ganho | feedback | ficha. identidade: sou | quero. noite: aproximou | afastou." },
      data: { type: "string", description: "AAAA-MM-DD; omita se for hoje." },
    },
    required: ["caderno"],
  },
};

export const FERRAMENTAS_DO_FARO: Anthropic.Tool[] = [
  {
    name: "criar_lembrete",
    description:
      "Cria um lembrete que avisa em uma data e hora. Use quando ele pedir para lembrar de algo. Data e hora são obrigatórias: se faltar a hora, pergunte antes de chamar.",
    input_schema: {
      type: "object",
      properties: {
        titulo: { type: "string", description: "O que lembrar, curto. Ex.: 'Ligar para o Bruno'." },
        data: { type: "string", description: "Data no formato AAAA-MM-DD, já resolvida a partir da data de hoje." },
        hora: { type: "string", description: "Hora no formato HH:MM (24h)." },
        observacao: { type: "string", description: "Detalhe opcional." },
        no_whatsapp: {
          type: "boolean",
          description:
            "true se ele pediu para ser avisado no WhatsApp ('me lembra no WhatsApp', 'manda no zap', 'me avisa pelo WhatsApp'). Isso liga o botão do WhatsApp do lembrete. Omita se ele não falou de WhatsApp.",
        },
      },
      required: ["titulo", "data", "hora"],
    },
  },
  {
    name: "criar_tarefa",
    description:
      "Cria uma tarefa na lista. Sem data, vai para o backlog (tarefas sem data). Use quando ele pedir para anotar algo a fazer.",
    input_schema: {
      type: "object",
      properties: {
        titulo: { type: "string", description: "A tarefa, no imperativo e curta." },
        data: { type: "string", description: "AAAA-MM-DD. Omita se ele não disse quando." },
        hora: { type: "string", description: "HH:MM (24h), só se ele disse o horário." },
        prioridade: { type: "string", enum: ["alta", "media", "baixa"] },
        observacao: { type: "string" },
      },
      required: ["titulo"],
    },
  },
  {
    name: "anotar_gasto",
    description:
      "Anota UM gasto na aba Gastos de um checklist (ex.: uma viagem). Use quando ele disser que gastou, pagou ou passou em algum lugar. Precisa do valor: se ele não disse, pergunte antes. Use o título como aparece na lista CHECKLISTS; sem o nome, o checklist com Gastos mais novo. Vários gastos = uma chamada para cada.",
    input_schema: {
      type: "object",
      properties: {
        checklist: { type: "string", description: "Nome do checklist, como aparece em CHECKLISTS." },
        descricao: { type: "string", description: "No que foi gasto. Ex.: 'Gasolina', 'Hotel'." },
        valor_reais: { type: "number", description: "Valor em reais, ex.: 87.5." },
        data: { type: "string", description: "AAAA-MM-DD. Omita para usar hoje." },
      },
      required: ["checklist", "descricao", "valor_reais"],
    },
  },
  {
    name: "adicionar_aniversario",
    description:
      "Adiciona uma pessoa à lista de Aniversários (amigos, familiares e clientes); já cria o lembrete anual das 9h. Uma chamada por pessoa: se ele passar várias, chame a ferramenta uma vez para cada. Precisa do dia e do mês; o ano de nascimento é opcional e só vale se ele disse. Se faltar o dia ou o mês, pergunte. Se não disser quem é, use 'amigo'.",
    input_schema: {
      type: "object",
      properties: {
        nome: { type: "string", description: "Nome da pessoa, como ele disse." },
        dia: { type: "integer", minimum: 1, maximum: 31 },
        mes: { type: "integer", minimum: 1, maximum: 12 },
        ano: { type: "integer", description: "Ano de nascimento, só se ele informou." },
        categoria: { type: "string", enum: ["cliente", "amigo", "familiar"], description: "Padrão: amigo." },
        telefone: { type: "string", description: "Opcional, com DDD." },
        lembrar_no_whatsapp: {
          type: "boolean",
          description: "true se ele pediu para o lembrete também chegar no WhatsApp dele. Padrão: false.",
        },
      },
      required: ["nome", "dia", "mes"],
    },
  },
  {
    name: "lembrete_de_aniversario",
    description:
      "Liga ou desliga, para alguém que JÁ está na lista de Aniversários, o sininho (lembrete das 9h no app) e/ou o zap (o mesmo lembrete também no WhatsApp dele). Use quando ele pedir 'ativa o lembrete / o WhatsApp do aniversário da Ana'. Passe só o que ele pediu. Ligar o WhatsApp liga o lembrete junto; desligar o lembrete desliga o WhatsApp.",
    input_schema: {
      type: "object",
      properties: {
        nome: { type: "string", description: "Nome da pessoa, como está na lista de aniversários." },
        lembrar: { type: "boolean", description: "Sininho: lembrete das 9h no app." },
        whatsapp: { type: "boolean", description: "Zap: também avisar no WhatsApp dele." },
      },
      required: ["nome"],
    },
  },
  {
    name: "marcar_tarefa_feita",
    description:
      "Marca como concluída uma tarefa que JÁ existe. Use o título como aparece no resumo (TAREFAS DE HOJE, ATRASADAS, AMANHÃ). Se houver duas com o mesmo nome, passe também a data.",
    input_schema: {
      type: "object",
      properties: {
        titulo: { type: "string", description: "Título da tarefa, como no resumo." },
        data: { type: "string", description: "AAAA-MM-DD da tarefa, só para desempatar." },
      },
      required: ["titulo"],
    },
  },
  {
    name: "criar_reuniao",
    description:
      "Cria uma reunião (aparece na lista de tarefas do dia e na tela Reuniões). Precisa de data; a hora e o cliente são opcionais. Se ele não disser o dia, pergunte.",
    input_schema: {
      type: "object",
      properties: {
        titulo: { type: "string", description: "Nome da reunião. Ex.: 'Alinhamento do relatório'." },
        cliente: { type: "string", description: "Cliente, se ele disse." },
        data: { type: "string", description: "AAAA-MM-DD, já resolvida a partir da data de hoje." },
        hora: { type: "string", description: "HH:MM (24h), só se ele disse." },
        no_whatsapp: {
          type: "boolean",
          description:
            "true se ele pediu para ser avisado no WhatsApp ('me lembra no WhatsApp', 'manda no zap', 'me avisa pelo WhatsApp'). Isso liga o botão do WhatsApp do lembrete da reunião (precisa da hora). Omita se ele não falou de WhatsApp.",
        },
      },
      required: ["titulo", "data"],
    },
  },
  {
    name: "anotar_em_tarefa",
    description:
      "ACRESCENTA um texto no fim da anotação de uma tarefa ou reunião que já existe (nunca apaga o que está lá). Serve para anotar a pauta, decisões e próximos passos de uma reunião: 'anota na reunião do Bruno que ficou combinado X'. Escreva o texto limpo, nas palavras dele.",
    input_schema: {
      type: "object",
      properties: {
        titulo: { type: "string", description: "Título da tarefa ou reunião, como no resumo." },
        data: { type: "string", description: "AAAA-MM-DD da tarefa, só para desempatar." },
        texto: { type: "string", description: "O que acrescentar à anotação." },
      },
      required: ["titulo", "texto"],
    },
  },
  {
    name: "anotar_em_checklist",
    description:
      "ACRESCENTA um texto nas OBSERVAÇÕES (anotações) de um checklist, por exemplo de uma viagem: reserva, endereço, nome do hotel, combinados, o que aconteceu no dia. Serve tanto para a primeira anotação quanto para novas depois: sempre soma ao que já está lá, nunca apaga nem reescreve. Use quando ele disser 'coloca na observação do checklist', 'anota na viagem de Vitória que...'. Se for um gasto com valor, use anotar_gasto. Escreva o texto limpo, nas palavras dele. Use o título como aparece em CHECKLISTS.",
    input_schema: {
      type: "object",
      properties: {
        checklist: { type: "string", description: "Título do checklist, como aparece em CHECKLISTS." },
        texto: { type: "string", description: "O que acrescentar nas observações." },
      },
      required: ["checklist", "texto"],
    },
  },
  {
    name: "registrar_humor",
    description: "Registra o humor de HOJE no registro do dia, quando ele disser como está se sentindo.",
    input_schema: {
      type: "object",
      properties: {
        nivel: { type: "integer", minimum: 1, maximum: 5, description: "1 péssimo, 2 ruim, 3 neutro, 4 bom, 5 ótimo." },
        emocao: { type: "string", enum: MOOD_EMOTIONS.map((m) => m.v), description: "Emoção do dia, se ele disser." },
      },
      required: ["nivel"],
    },
  },
  {
    name: "registrar_sono",
    description: "Registra no dia de HOJE a hora em que ele acordou e/ou a hora em que foi dormir. Passe só o que ele disse.",
    input_schema: {
      type: "object",
      properties: {
        acordou: { type: "string", description: "HH:MM (24h) em que acordou hoje." },
        dormiu: { type: "string", description: "HH:MM (24h) em que foi dormir." },
      },
    },
  },
  {
    name: "registrar_agua",
    description: "SOMA água ao total de hoje (ex.: bebeu 500 ml).",
    input_schema: {
      type: "object",
      properties: { ml: { type: "integer", minimum: 50, maximum: 5000, description: "Mililitros bebidos agora." } },
      required: ["ml"],
    },
  },
  {
    name: "registrar_habito",
    description:
      "Lança no dia o que ele FEZ de um hábito ou bloco da rotina (aba Hábitos / blocos fixos), com o tempo. Ex.: 'lança lazer com meu filho, 1h30 de futebol' => nome 'Lazer', minutos 90, anotacao 'Futebol com o filho'. Use o nome EXATAMENTE como aparece em HÁBITOS E BLOCOS DA ROTINA do resumo. Se o item tem OPÇÕES cadastradas, a anotação deve ser uma delas (a mais próxima do que ele disse). Se faltar o tempo, ou se o item tem opções e não dá para saber qual é, PERGUNTE antes de chamar (uma pergunta curta, com as opções). Se ele não disser o dia, é hoje.",
    input_schema: {
      type: "object",
      properties: {
        nome: { type: "string", description: "Nome do hábito/bloco, como em HÁBITOS E BLOCOS DA ROTINA." },
        minutos: { type: "integer", minimum: 1, maximum: 1440, description: "Duração em minutos (1h30 = 90). Omita se ele só marcou que fez e o item não mede tempo." },
        anotacao: { type: "string", description: "O que foi feito, nas palavras dele ou a opção cadastrada que mais combina. Ex.: 'Futebol' (opção) ou, para Estudos, 'Inglês'; para Corrida, como se sentiu." },
        opcao_nova: { type: "boolean", description: "true se o item tem OPÇÕES cadastradas e a anotação NÃO é nenhuma delas (algo novo): o app cadastra a opção nova e lança. Nesse caso escreva a anotação curta, como uma opção ('Inglês', 'Skate'), não uma frase." },
        data: { type: "string", description: "AAAA-MM-DD. Omita para hoje; não pode ser futura." },
      },
      required: ["nome"],
    },
  },
  {
    name: "registrar_dieta",
    description: "Registra a fidelidade à dieta de HOJE, de 0 a 100 por cento.",
    input_schema: {
      type: "object",
      properties: { percentual: { type: "integer", minimum: 0, maximum: 100 } },
      required: ["percentual"],
    },
  },
  {
    name: "marcar_desejo_comprado",
    description:
      "Marca como COMPRADO um produto da LISTA DE DESEJOS (o produto continua na lista, só passa para 'Já comprados' com a data de hoje). Use quando ele disser que comprou algo que estava desejando ('comprei a caixinha de som portátil'). Use o nome como aparece em LISTAS DE DESEJOS. Com desfazer=true volta o produto para 'para comprar'. Não vale para a lista de compras do mercado nem para a dispensa.",
    input_schema: {
      type: "object",
      properties: {
        produto: { type: "string", description: "Nome do produto, como aparece em LISTAS DE DESEJOS." },
        desfazer: { type: "boolean", description: "true só se ele disser que NÃO comprou ou que marcou sem querer." },
      },
      required: ["produto"],
    },
  },
  {
    name: "repor_dispensa",
    description:
      "Marca um item da DISPENSA como comprado de novo (volta para 'tenho'). Use quando ele disser que comprou ou repôs algo que está na dispensa (ex.: 'comprei cloro'). Use o nome como aparece em DISPENSA. Não vale para remédios.",
    input_schema: {
      type: "object",
      properties: {
        item: { type: "string", description: "Nome do item, exatamente como aparece em DISPENSA." },
        quantidade: { type: "integer", minimum: 1, description: "Quantas unidades tem agora, só se ele disse." },
      },
      required: ["item"],
    },
  },
  {
    name: "atualizar_dispensa",
    description:
      "Muda a QUANTIDADE ou a situação de um item que JÁ está na DISPENSA. Use quando ele disser que gastou ou usou mais de um produto ('gastei 10% do cloro', 'o clarificante está em 40%', 'sobrou só 1 refil', 'está acabando'). Para itens medidos em % (nível do frasco), a quantidade é a porcentagem de 0 a 100. Use 'consumido' quando ele disser quanto GASTOU (o app desconta do que há) e 'quantidade' quando ele disser quanto TEM AGORA. Se ele só disser que está acabando ou acabou, use situacao. Use o nome do item como aparece em DISPENSA. Para quando ele COMPROU de novo, use repor_dispensa. Não vale para remédios.",
    input_schema: {
      type: "object",
      properties: {
        item: { type: "string", description: "Nome do item, exatamente como aparece em DISPENSA." },
        quantidade: { type: "integer", minimum: 0, maximum: 9999, description: "Quanto tem AGORA (em % se o item é medido em %)." },
        consumido: { type: "integer", minimum: 1, maximum: 9999, description: "Quanto ele GASTOU (em % se o item é medido em %); o app subtrai do atual." },
        situacao: { type: "string", enum: ["ok", "low", "out"], description: "ok = tem; low = acabando; out = acabou. Só se ele disse." },
      },
      required: ["item"],
    },
  },
  {
    name: "anotar",
    description:
      "Guarda uma anotação solta na caixa ANOTAÇÕES (para ele revisar depois). Use quando ele pedir 'anota isso' e o assunto NÃO for de um lugar específico (frase para a Metanoia: use adicionar_frase_metanoia) (tarefa/reunião existente: use anotar_em_tarefa; itens que ele tem em casa: use adicionar_na_dispensa). Se estiver em dúvida sobre onde guardar, PERGUNTE antes (Dispensa, Manutenção, Checklist ou só Anotações). Não use para saúde ou remédios.",
    input_schema: {
      type: "object",
      properties: {
        texto: { type: "string", description: "A anotação, nas palavras dele, sem inventar." },
        etiqueta: { type: "string", description: "A categoria da anotação, uma palavra (ex.: Casa, Piscina, Jogos, Família). Sempre preencha; reaproveite uma categoria que já existe quando servir." },
      },
      required: ["texto"],
    },
  },
  {
    name: "adicionar_na_dispensa",
    description:
      "Cadastra na DISPENSA os itens que ele disse que TEM em casa (vários de uma vez). Ex.: 'tenho dois refis de filtro no armário da área, cloro 2 kg acabando'. Um objeto por item. NÃO use para remédios: diga que remédio ele cadastra à mão na Dispensa. Não repita um item que já está em DISPENSA (para isso, repor_dispensa).",
    input_schema: {
      type: "object",
      properties: {
        itens: {
          type: "array",
          minItems: 1,
          maxItems: 40,
          items: {
            type: "object",
            properties: {
              nome: { type: "string" },
              quantidade: { type: "integer", minimum: 0, description: "Quantas tem. Padrão 1; 0 se acabou." },
              unidade: { type: "string", description: "kg, L, caixas... só se ele disse." },
              onde: { type: "string", description: "Onde está guardado, só se ele disse." },
              categoria: { type: "string", description: "Casa, Piscina, Ferramentas... só se ficou claro." },
              situacao: { type: "string", enum: ["ok", "low", "out"], description: "ok = tem; low = acabando; out = acabou." },
              validade: { type: "string", description: "AAAA-MM-DD, só se ele disse." },
            },
            required: ["nome"],
          },
        },
      },
      required: ["itens"],
    },
  },
  {
    name: "adicionar_frase_metanoia",
    description:
      "Lança uma FRASE (ou pergunta poderosa) na METANOIA dele, a fila de frases que o FARO traz durante o dia. Use quando ele disser 'adiciona/coloca/lança essa frase na Metanoia', ou ditar uma frase com o autor ('vi essa frase, é do Fulano: ...'). Se ele ditar uma frase para guardar e não disser onde, e for claramente uma frase de efeito ou de um autor, PERGUNTE em uma linha se é para a Metanoia. Escreva o texto exatamente como ele disse, sem aspas e sem o nome do autor dentro do texto; o autor vai em autor. NÃO use anotar para isso.",
    input_schema: {
      type: "object",
      properties: {
        texto: { type: "string", description: "A frase, nas palavras dele, sem aspas e sem o autor." },
        autor: { type: "string", description: "Quem disse, só se ele falou. Sem inventar." },
        fonte: { type: "string", description: "De onde veio (livro, vídeo, curso...), só se ele falou." },
        pergunta: { type: "boolean", description: "true se for uma pergunta poderosa em vez de frase." },
      },
      required: ["texto"],
    },
  },
  {
    name: "resolver_feedback",
    description:
      "Só para o DONO do FARO (a seção FEEDBACKS A RESOLVER existe no resumo só para ele). Marca como RESOLVIDO um feedback que as pessoas mandaram pelo Canal de feedback (ou, com reabrir=true, volta um resolvido para 'a resolver'). Use quando ele disser que um feedback foi resolvido, feito ou pode fechar. Identifique pelo número da lista FEEDBACKS A RESOLVER e/ou por um trecho curto do texto do feedback, copiado do resumo. Se ele não deixar claro qual, PERGUNTE. Não apaga nada.",
    input_schema: {
      type: "object",
      properties: {
        numero: { type: "integer", minimum: 1, description: "Posição do feedback na lista FEEDBACKS A RESOLVER." },
        trecho: { type: "string", description: "Poucas palavras do texto do feedback, como aparecem no resumo." },
        reabrir: { type: "boolean", description: "true para voltar um feedback resolvido a 'a resolver'. Padrão: false." },
      },
    },
  },
  {
    name: "adicionar_manutencao",
    description:
      "Cadastra um ITEM DE MANUTENÇÃO que se repete (ex.: limpeza do dente a cada 6 meses, troca de óleo a cada 10.000 km, filtro da piscina a cada 3 meses), dentro de um BEM (Carro, Casa, Saúde...). ANTES de chamar, tenha as respostas: (1) em qual bem fica (use o nome de um bem que já aparece em MANUTENÇÃO; se não houver, diga o nome do novo bem e o tipo), (2) de quanto em quanto tempo ou km se repete, (3) quando foi feito pela última vez (data completa; se ele disse só o mês, PERGUNTE o dia). Se faltar qualquer uma, PERGUNTE em uma frase, juntando as dúvidas numa mensagem só, e só então chame a ferramenta. Não use para tarefa ou lembrete que acontece uma vez só. Não repita um item que já está em MANUTENÇÃO.",
    input_schema: {
      type: "object",
      properties: {
        item: { type: "string", description: "Nome do item, curto (ex.: Limpeza dos dentes)." },
        bem: { type: "string", description: "Nome do bem onde fica (ex.: Saúde, Moto, Casa). Use o nome exato de um bem existente quando houver." },
        tipo_do_bem: { type: "string", enum: ["veiculo", "casa", "saude", "outro"], description: "Só vale se o bem ainda não existe e vai ser criado." },
        intervalo_meses: { type: "integer", minimum: 1, maximum: 240, description: "Repete a cada N meses (1 ano = 12)." },
        intervalo_km: { type: "integer", minimum: 100, maximum: 1000000, description: "Repete a cada N km, só para veículo." },
        ultima_vez: { type: "string", description: "AAAA-MM-DD da última vez que foi feito. Omita se nunca foi feito ou se ele não sabe." },
      },
      required: ["item", "bem"],
    },
  },
  {
    name: "ajustar_plano_de_estudo",
    description:
      "Reajusta um plano de estudo (total de horas, minutos por sessão, prazo, dias da semana) e, se pedido, refaz as sessões FUTURAS na agenda. As sessões já feitas e o tempo registrado NUNCA são apagados. Use quando ele pedir para reorganizar o plano ou quando o plano não fecha no prazo; baseie-se no tempo real gasto (ESTUDOS e módulos). Passe só o que muda.",
    input_schema: {
      type: "object",
      properties: {
        plano: { type: "string", description: "Nome do plano, exatamente como aparece em ESTUDOS." },
        horas_totais: { type: "number", description: "Novo total de horas do estudo inteiro." },
        minutos_por_sessao: { type: "integer", minimum: 5, maximum: 480 },
        prazo: { type: "string", description: "Novo prazo AAAA-MM-DD." },
        dias_da_semana: {
          type: "array",
          items: { type: "integer", minimum: 0, maximum: 6 },
          description: "Dias de estudo: 0 domingo ... 6 sábado.",
        },
        redistribuir: { type: "boolean", description: "Refazer as sessões futuras na agenda com os novos números. Padrão: true." },
      },
      required: ["plano"],
    },
  },
];

const texto = (v: unknown, max: number): string | null => {
  if (typeof v !== "string") return null;
  const t = v.trim().slice(0, max);
  return t || null;
};

/** AAAA-MM-DD que existe de verdade (30/02 não passa). */
export function dataValida(v: unknown): string | null {
  if (typeof v !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return null;
  const d = new Date(`${v}T12:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === v ? v : null;
}

export function horaValida(v: unknown): string | null {
  if (typeof v !== "string") return null;
  const m = v.trim().match(/^(\d{1,2}):(\d{2})$/);
  if (!m) return null;
  const h = Number(m[1]);
  const min = Number(m[2]);
  if (h > 23 || min > 59) return null;
  return `${String(h).padStart(2, "0")}:${m[2]}`;
}

export type ResultadoDaValidacao = { ok: true; acao: AcaoProposta } | { ok: false; motivo: string };

export function validarAcao(nome: string, entrada: unknown): ResultadoDaValidacao {
  const e = (entrada && typeof entrada === "object" ? entrada : {}) as Record<string, unknown>;
  switch (nome) {
    case "mapa_de_proposito": {
      const acao = {
        tipo: "mapa_de_proposito" as const,
        caderno: e.caderno as Caderno,
        texto: texto(e.texto, 4000) ?? "",
        titulo: texto(e.titulo, 160),
        categoria: texto(e.categoria, 20),
        perguntas: texto(e.perguntas, 80),
        data: dataValida(e.data),
      };
      const r = montarRegistro({ ...acao, tipo: acao.categoria }, acao.data ?? "2000-01-01", "previa");
      return "erro" in r ? { ok: false, motivo: r.erro } : { ok: true, acao };
    }
    case "criar_lembrete": {
      const titulo = texto(e.titulo, 200);
      const data = dataValida(e.data);
      const hora = horaValida(e.hora);
      if (!titulo) return { ok: false, motivo: "faltou o título do lembrete" };
      if (!data || !hora) return { ok: false, motivo: "lembrete precisa de data e hora válidas" };
      return { ok: true, acao: { tipo: "criar_lembrete", titulo, data, hora, observacao: texto(e.observacao, 500), whatsapp: e.no_whatsapp === true } };
    }
    case "criar_tarefa": {
      const titulo = texto(e.titulo, 200);
      if (!titulo) return { ok: false, motivo: "faltou o título da tarefa" };
      const prioridade = e.prioridade === "alta" || e.prioridade === "media" || e.prioridade === "baixa" ? e.prioridade : null;
      return {
        ok: true,
        acao: {
          tipo: "criar_tarefa",
          titulo,
          data: dataValida(e.data),
          hora: horaValida(e.hora),
          prioridade,
          observacao: texto(e.observacao, 500),
        },
      };
    }
    case "anotar_gasto": {
      const checklist = texto(e.checklist, 120);
      const descricao = texto(e.descricao, 120);
      const valor = typeof e.valor_reais === "number" ? e.valor_reais : Number.NaN;
      if (!checklist || !descricao) return { ok: false, motivo: "faltou o checklist ou a descrição do gasto" };
      if (!Number.isFinite(valor) || valor <= 0 || valor > 10_000_000) return { ok: false, motivo: "valor do gasto inválido" };
      return {
        ok: true,
        acao: { tipo: "anotar_gasto", checklist, descricao, valorCentavos: Math.round(valor * 100), data: dataValida(e.data) },
      };
    }
    case "adicionar_aniversario": {
      const nome = texto(e.nome, 120);
      const dia = typeof e.dia === "number" ? Math.round(e.dia) : 0;
      const mes = typeof e.mes === "number" ? Math.round(e.mes) : 0;
      const ano = typeof e.ano === "number" && e.ano >= 1900 && e.ano <= 2100 ? Math.round(e.ano) : null;
      if (!nome) return { ok: false, motivo: "faltou o nome da pessoa" };
      if (dia < 1 || dia > 31 || mes < 1 || mes > 12) return { ok: false, motivo: "faltou o dia e o mês do aniversário" };
      const categoria = e.categoria === "cliente" || e.categoria === "familiar" ? e.categoria : "amigo";
      return {
        ok: true,
        acao: {
          tipo: "adicionar_aniversario",
          nome,
          dia,
          mes,
          ano,
          categoria,
          telefone: texto(e.telefone, 30),
          lembrarNoWhatsapp: e.lembrar_no_whatsapp === true,
        },
      };
    }
    case "lembrete_de_aniversario": {
      const nome = texto(e.nome, 120);
      if (!nome) return { ok: false, motivo: "faltou o nome da pessoa" };
      const lembrar = typeof e.lembrar === "boolean" ? e.lembrar : null;
      const whatsapp = typeof e.whatsapp === "boolean" ? e.whatsapp : null;
      if (lembrar === null && whatsapp === null) return { ok: false, motivo: "faltou dizer se é o lembrete ou o WhatsApp" };
      return { ok: true, acao: { tipo: "lembrete_de_aniversario", nome, lembrar, whatsapp } };
    }
    case "marcar_tarefa_feita": {
      const titulo = texto(e.titulo, 200);
      if (!titulo) return { ok: false, motivo: "faltou o título da tarefa" };
      return { ok: true, acao: { tipo: "marcar_tarefa_feita", titulo, data: dataValida(e.data) } };
    }
    case "criar_reuniao": {
      const titulo = texto(e.titulo, 200);
      const data = dataValida(e.data);
      if (!titulo) return { ok: false, motivo: "faltou o nome da reunião" };
      if (!data) return { ok: false, motivo: "a reunião precisa de uma data válida" };
      return { ok: true, acao: { tipo: "criar_reuniao", titulo, cliente: texto(e.cliente, 120), data, hora: horaValida(e.hora), whatsapp: e.no_whatsapp === true } };
    }
    case "anotar_em_tarefa": {
      const titulo = texto(e.titulo, 200);
      const textoNota = texto(e.texto, 4000);
      if (!titulo) return { ok: false, motivo: "faltou o título da tarefa ou reunião" };
      if (!textoNota) return { ok: false, motivo: "faltou o texto da anotação" };
      return { ok: true, acao: { tipo: "anotar_em_tarefa", titulo, data: dataValida(e.data), texto: textoNota } };
    }
    case "anotar_em_checklist": {
      const checklist = texto(e.checklist, 200);
      const textoNota = texto(e.texto, 4000);
      if (!checklist) return { ok: false, motivo: "faltou o nome do checklist" };
      if (!textoNota) return { ok: false, motivo: "faltou o texto da observação" };
      return { ok: true, acao: { tipo: "anotar_em_checklist", checklist, texto: textoNota } };
    }
    case "registrar_humor": {
      const nivel = typeof e.nivel === "number" ? Math.round(e.nivel) : 0;
      if (nivel < 1 || nivel > 5) return { ok: false, motivo: "nível de humor deve ser de 1 a 5" };
      const emocao = MOOD_EMOTIONS.some((m) => m.v === e.emocao) ? (e.emocao as string) : null;
      return { ok: true, acao: { tipo: "registrar_humor", nivel: nivel as 1 | 2 | 3 | 4 | 5, emocao } };
    }
    case "registrar_sono": {
      const dormiu = horaValida(e.dormiu);
      const acordou = horaValida(e.acordou);
      if (!dormiu && !acordou) return { ok: false, motivo: "faltou a hora de dormir ou de acordar" };
      return { ok: true, acao: { tipo: "registrar_sono", dormiu, acordou } };
    }
    case "registrar_agua": {
      const ml = typeof e.ml === "number" ? Math.round(e.ml) : 0;
      if (ml < 50 || ml > 5000) return { ok: false, motivo: "quantidade de água inválida" };
      return { ok: true, acao: { tipo: "registrar_agua", ml } };
    }
    case "registrar_habito": {
      const nome = texto(e.nome, 120);
      if (!nome) return { ok: false, motivo: "faltou o nome do hábito" };
      const min = typeof e.minutos === "number" && Number.isFinite(e.minutos) ? Math.round(e.minutos) : null;
      if (min !== null && (min < 1 || min > 1440)) return { ok: false, motivo: "tempo do hábito inválido (de 1 min a 24 h)" };
      return { ok: true, acao: { tipo: "registrar_habito", nome, minutos: min, anotacao: texto(e.anotacao, 200), novaOpcao: e.opcao_nova === true, data: dataValida(e.data) } };
    }
    case "registrar_dieta": {
      const p = typeof e.percentual === "number" ? Math.round(e.percentual) : -1;
      if (p < 0 || p > 100) return { ok: false, motivo: "percentual da dieta deve ser de 0 a 100" };
      return { ok: true, acao: { tipo: "registrar_dieta", percentual: p } };
    }
    case "ajustar_plano_de_estudo": {
      const plano = texto(e.plano, 160);
      if (!plano) return { ok: false, motivo: "faltou o nome do plano" };
      const h = typeof e.horas_totais === "number" && e.horas_totais > 0 && e.horas_totais <= 5000 ? e.horas_totais : null;
      const min = typeof e.minutos_por_sessao === "number" && e.minutos_por_sessao >= 5 && e.minutos_por_sessao <= 480 ? Math.round(e.minutos_por_sessao) : null;
      const prazo = dataValida(e.prazo);
      const dias = Array.isArray(e.dias_da_semana)
        ? [...new Set(e.dias_da_semana.filter((d): d is number => Number.isInteger(d) && d >= 0 && d <= 6))].sort()
        : [];
      if (h === null && min === null && !prazo && !dias.length) return { ok: false, motivo: "nada para ajustar no plano" };
      return {
        ok: true,
        acao: {
          tipo: "ajustar_plano_de_estudo",
          plano,
          horasTotais: h,
          minutosPorSessao: min,
          prazo,
          diasDaSemana: dias.length ? dias : null,
          redistribuir: e.redistribuir !== false,
        },
      };
    }
    case "adicionar_frase_metanoia": {
      const t = texto(e.texto, 600);
      if (!t) return { ok: false, motivo: "faltou o texto da frase" };
      return { ok: true, acao: { tipo: "adicionar_frase_metanoia", texto: t, autor: texto(e.autor, 120), fonte: texto(e.fonte, 160), ehPergunta: e.pergunta === true } };
    }
    case "resolver_feedback": {
      const numero = typeof e.numero === "number" && e.numero >= 1 && e.numero <= 500 ? Math.round(e.numero) : null;
      const trecho = texto(e.trecho, 120);
      if (numero === null && !trecho) return { ok: false, motivo: "faltou dizer qual feedback (o número da lista ou um trecho do texto)" };
      return { ok: true, acao: { tipo: "resolver_feedback", numero, trecho, reabrir: e.reabrir === true } };
    }
    case "adicionar_manutencao": {
      const item = texto(e.item, 120);
      const bem = texto(e.bem, 80);
      if (!item) return { ok: false, motivo: "faltou o nome do item de manutenção" };
      if (!bem) return { ok: false, motivo: "faltou dizer em qual bem fica (Carro, Casa, Saúde...)" };
      const meses = typeof e.intervalo_meses === "number" && e.intervalo_meses >= 1 && e.intervalo_meses <= 240 ? Math.round(e.intervalo_meses) : null;
      const km = typeof e.intervalo_km === "number" && e.intervalo_km >= 100 && e.intervalo_km <= 1_000_000 ? Math.round(e.intervalo_km) : null;
      if (meses === null && km === null) return { ok: false, motivo: "faltou de quanto em quanto tempo (ou km) se repete" };
      const tipo = e.tipo_do_bem === "veiculo" || e.tipo_do_bem === "casa" || e.tipo_do_bem === "saude" ? e.tipo_do_bem : "outro";
      return {
        ok: true,
        acao: { tipo: "adicionar_manutencao", item, bem, tipoDoBem: tipo, intervaloMeses: meses, intervaloKm: km, ultimaVez: dataValida(e.ultima_vez) },
      };
    }
    case "marcar_desejo_comprado": {
      const produto = texto(e.produto, 160);
      if (!produto) return { ok: false, motivo: "faltou o nome do produto da lista de desejos" };
      return { ok: true, acao: { tipo: "marcar_desejo_comprado", produto, desfazer: e.desfazer === true } };
    }
    case "repor_dispensa": {
      const item = texto(e.item, 120);
      if (!item) return { ok: false, motivo: "faltou o nome do item da dispensa" };
      const q = typeof e.quantidade === "number" && Number.isFinite(e.quantidade) && e.quantidade >= 1 && e.quantidade <= 9999 ? Math.round(e.quantidade) : null;
      return { ok: true, acao: { tipo: "repor_dispensa", item, quantidade: q } };
    }
    case "anotar": {
      const t = texto(e.texto, 4000);
      if (!t) return { ok: false, motivo: "faltou o texto da anotação" };
      return { ok: true, acao: { tipo: "anotar", texto: t, etiqueta: texto(e.etiqueta, 30) } };
    }
    case "atualizar_dispensa": {
      const item = texto(e.item, 120);
      if (!item) return { ok: false, motivo: "faltou o nome do item da dispensa" };
      const qtd = typeof e.quantidade === "number" && Number.isFinite(e.quantidade) && e.quantidade >= 0 && e.quantidade <= 9999 ? Math.round(e.quantidade) : null;
      const gasto = typeof e.consumido === "number" && Number.isFinite(e.consumido) && e.consumido >= 1 && e.consumido <= 9999 ? Math.round(e.consumido) : null;
      const sit = e.situacao === "ok" || e.situacao === "low" || e.situacao === "out" ? e.situacao : null;
      if (qtd === null && gasto === null && sit === null) return { ok: false, motivo: "faltou dizer a nova quantidade, quanto gastou ou a situação" };
      return { ok: true, acao: { tipo: "atualizar_dispensa", item, quantidade: qtd, consumido: gasto, situacao: sit } };
    }
    case "adicionar_na_dispensa": {
      const bruto = Array.isArray(e.itens) ? e.itens.slice(0, 40) : [];
      const itens: Extract<AcaoProposta, { tipo: "adicionar_na_dispensa" }>["itens"] = [];
      for (const x of bruto) {
        const o = (x && typeof x === "object" ? x : {}) as Record<string, unknown>;
        const nome = texto(o.nome, 120);
        if (!nome) continue;
        const categoria = texto(o.categoria, 40) ?? "";
        // Remédio e saúde: só à mão na tela, nunca por aqui.
        if (/rem[eé]dio|medicamento|sa[uú]de/i.test(categoria)) continue;
        const qtd = typeof o.quantidade === "number" && Number.isFinite(o.quantidade) ? Math.min(9999, Math.max(0, Math.round(o.quantidade))) : 1;
        const sit = o.situacao === "low" || o.situacao === "out" ? o.situacao : "ok";
        itens.push({
          nome,
          quantidade: sit === "out" ? 0 : qtd,
          unidade: texto(o.unidade, 20) ?? "",
          onde: texto(o.onde, 120) ?? "",
          categoria,
          situacao: sit,
          validade: dataValida(o.validade),
        });
      }
      if (itens.length === 0) return { ok: false, motivo: "nenhum item válido para a dispensa (remédios não entram por aqui)" };
      return { ok: true, acao: { tipo: "adicionar_na_dispensa", itens } };
    }
    default:
      return { ok: false, motivo: `ferramenta desconhecida: ${nome}` };
  }
}

const dataBr = (iso: string) => iso.split("-").reverse().join("/");
const reais = (c: number) => (c / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const NIVEIS = ["", "péssimo", "ruim", "neutro", "bom", "ótimo"];
/** 90 => "1h30", 45 => "45 min", 120 => "2h". */
export const duracaoCurta = (min: number) => {
  const h = Math.floor(min / 60);
  const m = min % 60;
  if (!h) return `${m} min`;
  return m ? `${h}h${String(m).padStart(2, "0")}` : `${h}h`;
};
const NOMES_DIAS = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];

/** A frase do cartão de confirmação: o que VAI acontecer se ele aceitar. */
export function descreverAcao(a: AcaoProposta): string {
  switch (a.tipo) {
    case "mapa_de_proposito": {
      const nomes: Record<Caderno, string> = { ganho: "caderno de ganhos", gratidao: "caderno de gratidão", identidade: "Quem eu sou (para confirmar)", linha_do_tempo: "linha do tempo", ato_do_dia: "ato do dia", estudo: "estudo do dia", noite: "pergunta da noite" };
      return `Atualizar no Mapa de Propósito? ${nomes[a.caderno]}${a.categoria ? ` (${a.categoria})` : ""}${a.texto ? `: ${a.texto.length > 160 ? a.texto.slice(0, 157) + "…" : a.texto}` : ""}`;
    }
    case "criar_lembrete":
      return `Criar lembrete: ${a.titulo}, em ${dataBr(a.data)} às ${a.hora}${a.whatsapp ? ", avisando também no WhatsApp" : ""}`;
    case "criar_tarefa":
      return `Criar tarefa: ${a.titulo}${a.data ? `, para ${dataBr(a.data)}` : " (sem data)"}${a.hora ? ` às ${a.hora}` : ""}`;
    case "anotar_gasto":
      return `Anotar gasto em "${a.checklist}": ${a.descricao}, ${reais(a.valorCentavos)}${a.data ? ` (${dataBr(a.data)})` : ""}`;
    case "adicionar_aniversario":
      return `Adicionar aos aniversários: ${a.nome}, ${String(a.dia).padStart(2, "0")}/${String(a.mes).padStart(2, "0")}${a.ano ? `/${a.ano}` : ""} (${a.categoria})${a.lembrarNoWhatsapp ? ", com lembrete também no WhatsApp" : ""}`;
    case "lembrete_de_aniversario": {
      const partes = [
        a.lembrar === null ? null : `lembrete das 9h ${a.lembrar ? "ligado" : "desligado"}`,
        a.whatsapp === null ? null : `WhatsApp ${a.whatsapp ? "ligado" : "desligado"}`,
      ].filter(Boolean);
      return `Aniversário de ${a.nome}: ${partes.join(", ")}`;
    }
    case "marcar_tarefa_feita":
      return `Marcar como feita: ${a.titulo}${a.data ? ` (${dataBr(a.data)})` : ""}`;
    case "criar_reuniao":
      return `Criar reunião: ${a.titulo}${a.cliente ? ` (${a.cliente})` : ""}, em ${dataBr(a.data)}${a.hora ? ` às ${a.hora}` : ""}${a.whatsapp && a.hora ? ", avisando também no WhatsApp" : ""}`;
    case "anotar_em_tarefa":
      return `Acrescentar à anotação de "${a.titulo}": ${a.texto.length > 120 ? a.texto.slice(0, 117) + "…" : a.texto}`;
    case "anotar_em_checklist":
      return `Acrescentar nas observações do checklist "${a.checklist}": ${a.texto.length > 120 ? a.texto.slice(0, 117) + "…" : a.texto}`;
    case "registrar_humor":
      return `Registrar o humor de hoje: ${NIVEIS[a.nivel]}${a.emocao ? ` (${a.emocao.replace("_", " ")})` : ""}`;
    case "registrar_sono":
      return `Registrar o sono de hoje:${a.acordou ? ` acordou ${a.acordou}` : ""}${a.dormiu ? ` dormiu ${a.dormiu}` : ""}`;
    case "registrar_agua":
      return `Somar ${a.ml} ml de água ao total de hoje`;
    case "registrar_habito": {
      const t = a.minutos ? duracaoCurta(a.minutos) : "";
      return `Lançar em ${a.nome}${a.data ? ` (${dataBr(a.data)})` : " hoje"}:${t ? ` ${t}` : " feito"}${a.anotacao ? ` — ${a.anotacao}` : ""}${a.novaOpcao && a.anotacao ? ` (opção nova: será cadastrada em ${a.nome})` : ""}`;
    }
    case "registrar_dieta":
      return `Registrar a dieta de hoje: ${a.percentual}%`;
    case "marcar_desejo_comprado":
      return a.desfazer ? `Lista de desejos: voltar "${a.produto}" para "para comprar"` : `Lista de desejos: marcar "${a.produto}" como comprado`;
    case "repor_dispensa":
      return `Dispensa: marcar "${a.item}" como comprado${a.quantidade ? ` (agora ${a.quantidade})` : ""}`;
    case "atualizar_dispensa": {
      const partes = [
        a.quantidade !== null ? `agora ${a.quantidade}` : null,
        a.consumido !== null ? `gastou ${a.consumido}` : null,
        a.situacao ? `situação: ${a.situacao === "ok" ? "tem" : a.situacao === "low" ? "acabando" : "acabou"}` : null,
      ].filter(Boolean);
      return `Dispensa: "${a.item}": ${partes.join(", ")}`;
    }
    case "anotar":
      return `Guardar em Anotações: ${a.texto.length > 120 ? a.texto.slice(0, 117) + "…" : a.texto}`;
    case "adicionar_na_dispensa":
      return `Dispensa: adicionar ${a.itens.length} ${a.itens.length === 1 ? "item" : "itens"}: ${a.itens
        .map((i) => `${i.nome} (${i.quantidade}${i.unidade ? " " + i.unidade : ""}${i.situacao === "low" ? ", acabando" : i.situacao === "out" ? ", acabou" : ""}${i.onde ? `, ${i.onde}` : ""})`)
        .join("; ")}`;
    case "adicionar_frase_metanoia":
      return `Metanoia: adicionar ${a.ehPergunta ? "a pergunta" : "a frase"} “${a.texto.length > 120 ? a.texto.slice(0, 117) + "…" : a.texto}”${a.autor ? ` — ${a.autor}` : ""}${a.fonte ? ` (${a.fonte})` : ""}`;
    case "resolver_feedback":
      return `Feedback${a.numero ? ` nº ${a.numero}` : ""}${a.trecho ? ` ("${a.trecho}")` : ""}: marcar como ${a.reabrir ? "a resolver de novo" : "resolvido"}`;
    case "adicionar_manutencao": {
      const regra = [a.intervaloMeses ? `a cada ${a.intervaloMeses} ${a.intervaloMeses === 1 ? "mês" : "meses"}` : null, a.intervaloKm ? `a cada ${a.intervaloKm.toLocaleString("pt-BR")} km` : null]
        .filter(Boolean)
        .join(" ou ");
      return `Manutenção: adicionar "${a.item}" em ${a.bem}, ${regra}${a.ultimaVez ? `; feito pela última vez em ${dataBr(a.ultimaVez)}, e o próximo ciclo já começa daí` : "; sem registro da última vez"}.`;
    }
    case "ajustar_plano_de_estudo": {
      const mudancas = [
        a.horasTotais !== null ? `total ${a.horasTotais} h` : null,
        a.minutosPorSessao !== null ? `${a.minutosPorSessao} min por sessão` : null,
        a.prazo ? `prazo ${dataBr(a.prazo)}` : null,
        a.diasDaSemana ? `dias ${a.diasDaSemana.map((d) => NOMES_DIAS[d]).join("/")}` : null,
      ].filter(Boolean);
      return `Ajustar o plano "${a.plano}": ${mudancas.join(", ")}.${a.redistribuir ? " As sessões futuras são refeitas; as feitas e o tempo registrado ficam." : ""}`;
    }
  }
}

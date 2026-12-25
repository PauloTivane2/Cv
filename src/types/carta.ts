/**
 * Dados da Carta de Apresentação.
 * Qualquer trecho delimitado por **texto** é renderizado a negrito em HTML, PDF e DOCX.
 */
export interface CartaApresentacaoData {
  /** Linhas do remetente no topo esquerdo (nome, morada, telefone, email). */
  senderLines: string[];
  /** Linhas do destinatário alinhadas à direita (cargo/entidade, cidade). */
  recipientLines: string[];
  /** Linha de local e data (ex: "Beira, aos 24 de Dezembro de 2026"). */
  dateLine: string;
  /** Assunto da carta (ex: "Assunto: Candidatura ao cargo de ..."). */
  subject: string;
  /** Saudação inicial (ex: "Prezado(a) Gestor(a) de Recursos Humanos,"). */
  salutation: string;
  /** Parágrafos do corpo da carta (suportam **negrito**). */
  bodyParagraphs: string[];
  /** Fórmula de despedida (ex: "Cordialmente,"). */
  closing: string;
  /** Nome completo a negrito na assinatura. */
  signatureFullName: string;
  /** Nome curto / linha adicional opcional abaixo da assinatura. */
  signatureShortName?: string;
}

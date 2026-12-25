/**
 * Dados do Requerimento formal (modelo padrão para concursos públicos em Moçambique).
 * Suporta marcação **negrito** nos parágrafos.
 */
export interface RequerimentoData {
  /** Cabeçalho de endereçamento (ex: ["EXMO. SENHOR PRESIDENTE DA", "AUTORIDADE TRIBUTÁRIA DE MOÇAMBIQUE"]). */
  recipientLines: string[];
  /** Localização do destinatário (ex: "MAPUTO" ou "CIDADE DA BEIRA"). */
  recipientLocation: string;
  /** Parágrafos do requerimento (suportam **negrito**). */
  paragraphs: string[];
  /** Fórmula de encerramento (ex: ["Nestes termos,", "Pede Deferimento."]). */
  closingLines: string[];
  /** Linha de local e data. */
  dateLine: string;
  /** Rótulo do assinante (ex: "O Requerente"). */
  signerRole: string;
  /** Nome completo exibido abaixo da assinatura. */
  signerFullName: string;
}

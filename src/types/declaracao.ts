/**
 * Dados da Declaração sob Compromisso de Honra.
 * Suporta marcação **negrito** nos parágrafos.
 */
export interface DeclaracaoHonraData {
  /** Título principal (ex: "DECLARAÇÃO SOB COMPROMISSO DE HONRA"). */
  title: string;
  /** Parágrafos do corpo da declaração (suportam **negrito**). */
  paragraphs: string[];
  /**
   * Linha de local e data.
   * Ex: "Beira, aos _____ de _______________ de 2026." ou data já preenchida.
   */
  dateLine: string;
  /** Rótulo acima da linha de assinatura (ex: "O Declarante"). */
  signerRole: string;
  /** Nome completo exibido entre parênteses e a negrito abaixo da linha de assinatura. */
  signerFullName: string;
}

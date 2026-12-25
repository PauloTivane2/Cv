import { TextRun } from "docx";
import { esc } from "../../utils/html";

export interface TextSegment {
  text: string;
  bold: boolean;
}

/**
 * Divide uma string com marcação simples **negrito** em segmentos tipados.
 */
export function parseBoldSegments(input: string): TextSegment[] {
  return input
    .split("**")
    .map((text, index) => ({ text, bold: index % 2 === 1 }))
    .filter((segment) => segment.text.length > 0);
}

/**
 * Converte marcação **negrito** para HTML seguro (escapado).
 */
export function renderBoldHtml(input: string): string {
  return parseBoldSegments(input)
    .map((seg) => (seg.bold ? `<strong class="font-bold">${esc(seg.text)}</strong>` : esc(seg.text)))
    .join("");
}

/**
 * Converte marcação **negrito** para TextRuns do pacote `docx`.
 */
export function renderBoldDocxRuns(
  input: string,
  options?: { font?: string; size?: number; color?: string },
): TextRun[] {
  return parseBoldSegments(input).map(
    (seg) =>
      new TextRun({
        text: seg.text,
        bold: seg.bold,
        font: options?.font,
        size: options?.size,
        color: options?.color,
      }),
  );
}

/** Converte pontos tipográficos (pt) em twips (1 pt = 20 twips) para o formato DOCX. */
export const ptToTwips = (points: number): number => Math.round(points * 20);

/** Converte milímetros (mm) em twips (1 mm ≈ 56.6929 twips) para margens DOCX. */
export const mmToTwips = (mm: number): number => Math.round(mm * 56.6929);

/** Dimensões padrão de página A4 em twips para o pacote `docx`. */
export const DOCX_A4_SIZE = {
  width: 11906,
  height: 16838,
};

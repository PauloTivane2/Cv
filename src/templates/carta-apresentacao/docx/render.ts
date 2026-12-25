import { AlignmentType, Document, Packer, Paragraph, TextRun } from "docx";
import type { CartaApresentacaoData } from "../../../types/carta";
import { DOCX_A4_SIZE, ptToTwips, renderBoldDocxRuns } from "../../shared/text";

const FONT = "Times New Roman";
const SIZE_PT = 12;
const SIZE_HALF_PT = Math.round(SIZE_PT * 2);
const MARGIN_TOP_PT = 51;
const MARGIN_SIDE_PT = 71;
const INDENT_PT = 32;

/**
 * Renderizador Microsoft Word (.docx) da Carta de Apresentação.
 */
export async function renderCartaDocx(data: CartaApresentacaoData): Promise<Buffer> {
  const children: Paragraph[] = [
    ...data.senderLines.map(
      (line) =>
        new Paragraph({
          alignment: AlignmentType.LEFT,
          children: [new TextRun({ text: line, font: FONT, size: SIZE_HALF_PT })],
        }),
    ),
    ...data.recipientLines.map(
      (line, idx) =>
        new Paragraph({
          alignment: AlignmentType.RIGHT,
          spacing: { before: idx === 0 ? ptToTwips(12) : 0 },
          children: [new TextRun({ text: line, font: FONT, size: SIZE_HALF_PT })],
        }),
    ),
    new Paragraph({
      spacing: { before: ptToTwips(30) },
      children: [new TextRun({ text: data.dateLine, font: FONT, size: SIZE_HALF_PT })],
    }),
    new Paragraph({
      spacing: { before: ptToTwips(40) },
      children: renderBoldDocxRuns(data.subject, { font: FONT, size: SIZE_HALF_PT }),
    }),
    new Paragraph({
      spacing: { before: ptToTwips(32) },
      children: [new TextRun({ text: data.salutation, font: FONT, size: SIZE_HALF_PT })],
    }),
    ...data.bodyParagraphs.map(
      (paragraph, idx) =>
        new Paragraph({
          alignment: AlignmentType.JUSTIFIED,
          indent: { firstLine: ptToTwips(INDENT_PT) },
          spacing: { before: ptToTwips(idx === 0 ? 22 : 10), line: 300 },
          children: renderBoldDocxRuns(paragraph, { font: FONT, size: SIZE_HALF_PT }),
        }),
    ),
    new Paragraph({
      spacing: { before: ptToTwips(28) },
      children: [new TextRun({ text: data.closing, font: FONT, size: SIZE_HALF_PT })],
    }),
    new Paragraph({
      spacing: { before: ptToTwips(4) },
      children: [new TextRun({ text: data.signatureFullName, bold: true, font: FONT, size: SIZE_HALF_PT })],
    }),
  ];

  if (data.signatureShortName) {
    children.push(
      new Paragraph({
        spacing: { before: ptToTwips(28) },
        children: [new TextRun({ text: data.signatureShortName, font: FONT, size: SIZE_HALF_PT })],
      }),
    );
  }

  const doc = new Document({
    styles: {
      default: {
        document: {
          run: { font: FONT, size: SIZE_HALF_PT },
        },
      },
    },
    sections: [
      {
        properties: {
          page: {
            size: DOCX_A4_SIZE,
            margin: {
              top: ptToTwips(MARGIN_TOP_PT),
              bottom: ptToTwips(MARGIN_TOP_PT),
              left: ptToTwips(MARGIN_SIDE_PT),
              right: ptToTwips(MARGIN_SIDE_PT),
            },
          },
        },
        children,
      },
    ],
  });

  return Packer.toBuffer(doc);
}

export default renderCartaDocx;

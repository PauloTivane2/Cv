import { AlignmentType, BorderStyle, Document, Packer, Paragraph, TextRun } from "docx";
import type { DeclaracaoHonraData } from "../../../types/declaracao";
import { DOCX_A4_SIZE, mmToTwips, ptToTwips, renderBoldDocxRuns } from "../../shared/text";

const FONT = "Times New Roman";
const SIZE_HALF_PT = 24; // 12pt
const TITLE_SIZE_HALF_PT = 24; // 12pt

/**
 * Renderizador Microsoft Word (.docx) da Declaração sob Compromisso de Honra.
 */
export async function renderDeclaracaoDocx(data: DeclaracaoHonraData): Promise<Buffer> {
  const children: Paragraph[] = [
    new Paragraph({
      alignment: AlignmentType.LEFT,
      spacing: { after: ptToTwips(28) },
      children: [
        new TextRun({
          text: data.title.toUpperCase(),
          bold: true,
          font: FONT,
          size: TITLE_SIZE_HALF_PT,
        }),
      ],
    }),
    ...data.paragraphs.map(
      (paragraph) =>
        new Paragraph({
          alignment: AlignmentType.JUSTIFIED,
          spacing: { after: ptToTwips(14), line: 360 },
          children: renderBoldDocxRuns(paragraph, { font: FONT, size: SIZE_HALF_PT }),
        }),
    ),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: ptToTwips(40) },
      children: [new TextRun({ text: data.dateLine, font: FONT, size: SIZE_HALF_PT })],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: ptToTwips(12) },
      children: [new TextRun({ text: data.signerRole, font: FONT, size: SIZE_HALF_PT })],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: ptToTwips(44) },
      border: {
        bottom: { style: BorderStyle.SINGLE, size: 6, color: "1A1A1A", space: 2 },
      },
      indent: { left: mmToTwips(45), right: mmToTwips(45) },
      children: [new TextRun({ text: "", font: FONT, size: SIZE_HALF_PT })],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: ptToTwips(6) },
      children: [
        new TextRun({
          text: `(${data.signerFullName})`,
          bold: true,
          font: FONT,
          size: SIZE_HALF_PT,
        }),
      ],
    }),
  ];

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
              top: mmToTwips(28),
              bottom: mmToTwips(25),
              left: mmToTwips(25),
              right: mmToTwips(25),
            },
          },
        },
        children,
      },
    ],
  });

  return Packer.toBuffer(doc);
}

export default renderDeclaracaoDocx;

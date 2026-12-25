import {
  AlignmentType,
  BorderStyle,
  Document,
  Packer,
  Paragraph,
  TextRun,
  UnderlineType,
} from "docx";
import type { RequerimentoData } from "../../../types/requerimento";
import { DOCX_A4_SIZE, mmToTwips, ptToTwips, renderBoldDocxRuns } from "../../shared/text";

const FONT = "Times New Roman";
const SIZE_HALF_PT = 24; // 12pt

/**
 * Renderizador Microsoft Word (.docx) do Requerimento formal.
 */
export async function renderRequerimentoDocx(data: RequerimentoData): Promise<Buffer> {
  const children: Paragraph[] = [
    ...data.recipientLines.map(
      (line) =>
        new Paragraph({
          alignment: AlignmentType.CENTER,
          indent: { left: mmToTwips(50) },
          children: [
            new TextRun({
              text: line.toUpperCase(),
              bold: true,
              font: FONT,
              size: SIZE_HALF_PT,
            }),
          ],
        }),
    ),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      indent: { left: mmToTwips(50) },
      spacing: { before: ptToTwips(6), after: ptToTwips(54) },
      children: [
        new TextRun({
          text: data.recipientLocation.toUpperCase(),
          bold: true,
          underline: { type: UnderlineType.SINGLE },
          font: FONT,
          size: SIZE_HALF_PT,
        }),
      ],
    }),
    ...data.paragraphs.map(
      (paragraph) =>
        new Paragraph({
          alignment: AlignmentType.JUSTIFIED,
          indent: { firstLine: mmToTwips(15) },
          spacing: { after: ptToTwips(14), line: 360 },
          children: renderBoldDocxRuns(paragraph, { font: FONT, size: SIZE_HALF_PT }),
        }),
    ),
    ...data.closingLines.map(
      (line, idx) =>
        new Paragraph({
          alignment: AlignmentType.LEFT,
          indent: { firstLine: mmToTwips(15) },
          spacing: { before: idx === 0 ? ptToTwips(22) : 0, line: 320 },
          children: [new TextRun({ text: line, font: FONT, size: SIZE_HALF_PT })],
        }),
    ),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: ptToTwips(42) },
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
              top: mmToTwips(26),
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

export default renderRequerimentoDocx;

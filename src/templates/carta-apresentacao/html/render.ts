import type { CartaApresentacaoData } from "../../../types/carta";
import { esc } from "../../../utils/html";
import { documentHtml } from "../../shared/html/document";
import { renderBoldHtml } from "../../shared/text";

/**
 * Renderizador HTML da Carta de Apresentação (A4, 1 página).
 * Mantém a estrutura e espaçamentos do modelo original em doc/infos/carta.ts.
 */
export function renderCartaHtml(
  data: CartaApresentacaoData,
  cssHref = "../output.css",
): string {
  const senderHtml = data.senderLines
    .map((line) => `<p class="m-0 leading-[1.45]">${esc(line)}</p>`)
    .join("\n      ");

  const recipientHtml = data.recipientLines
    .map((line) => `<p class="m-0 text-right leading-[1.45]">${esc(line)}</p>`)
    .join("\n      ");

  const bodyHtml = data.bodyParagraphs
    .map(
      (paragraph, idx) =>
        `<p class="${idx === 0 ? "mt-[16pt]" : "mt-[8pt]"} mb-0 text-justify indent-[32pt] leading-[1.42]">${renderBoldHtml(paragraph)}</p>`,
    )
    .join("\n      ");

  const shortNameHtml = data.signatureShortName
    ? `<p class="mt-[18pt] mb-0">${esc(data.signatureShortName)}</p>`
    : "";

  const content = `
  <article class="mx-auto min-h-page w-page bg-white px-[25mm] py-[18mm] font-formal text-[12pt] text-ink">
    <header>
      <div>
        ${senderHtml}
      </div>
      <div class="mt-[10pt]">
        ${recipientHtml}
      </div>
    </header>

    <p class="mt-[20pt] mb-0">${esc(data.dateLine)}</p>

    <p class="mt-[24pt] mb-0">${renderBoldHtml(data.subject)}</p>

    <p class="mt-[20pt] mb-0">${esc(data.salutation)}</p>

    <section>
      ${bodyHtml}
    </section>

    <footer class="mt-[20pt]">
      <p class="m-0">${esc(data.closing)}</p>
      <p class="mt-[4pt] mb-0 font-bold">${esc(data.signatureFullName)}</p>
      ${shortNameHtml}
    </footer>
  </article>`;

  return documentHtml({
    title: `${data.signatureFullName} — Carta de Apresentação`,
    bodyContent: content,
    cssHref,
    bodyClass: "font-formal",
  });
}

export default renderCartaHtml;

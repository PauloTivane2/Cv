import type { RequerimentoData } from "../../../types/requerimento";
import { esc } from "../../../utils/html";
import { documentHtml } from "../../shared/html/document";
import { renderBoldHtml } from "../../shared/text";

/**
 * Renderizador HTML do Requerimento formal (A4, 1 página).
 * Modelo padrão para concursos públicos em Moçambique com fonte "Times New Roman" a 12pt.
 */
export function renderRequerimentoHtml(
  data: RequerimentoData,
  cssHref = "../output.css",
): string {
  const recipientHtml = data.recipientLines
    .map((line) => `<p class="m-0 font-bold uppercase leading-[1.4]">${esc(line)}</p>`)
    .join("\n        ");

  const paragraphsHtml = data.paragraphs
    .map(
      (paragraph) =>
        `<p class="mt-0 mb-[14pt] text-justify indent-[15mm] leading-[1.8]">${renderBoldHtml(paragraph)}</p>`,
    )
    .join("\n      ");

  const closingHtml = data.closingLines
    .map((line) => `<p class="m-0 indent-[15mm] leading-[1.6]">${esc(line)}</p>`)
    .join("\n      ");

  const content = `
  <article class="mx-auto min-h-page w-page bg-white px-[25mm] py-[26mm] font-formal text-[12pt] text-ink">
    <header class="ml-auto w-[68%] text-center">
      ${recipientHtml}
      <p class="mt-[6pt] mb-0 font-bold uppercase underline underline-offset-4">${esc(data.recipientLocation)}</p>
    </header>

    <section class="mt-[54pt]">
      ${paragraphsHtml}
    </section>

    <div class="mt-[22pt]">
      ${closingHtml}
    </div>

    <footer class="mt-[42pt] text-center">
      <p class="m-0">${esc(data.dateLine)}</p>
      <p class="mt-[12pt] mb-0">${esc(data.signerRole)}</p>
      <div class="mx-auto mt-[46pt] w-[260px] border-b border-ink"></div>
      <p class="mt-[6pt] mb-0 font-bold">(${esc(data.signerFullName)})</p>
    </footer>
  </article>`;

  return documentHtml({
    title: `${data.signerFullName} — Requerimento`,
    bodyContent: content,
    cssHref,
    bodyClass: "font-formal",
  });
}

export default renderRequerimentoHtml;

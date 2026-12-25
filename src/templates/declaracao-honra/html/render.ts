import type { DeclaracaoHonraData } from "../../../types/declaracao";
import { esc } from "../../../utils/html";
import { documentHtml } from "../../shared/html/document";
import { renderBoldHtml } from "../../shared/text";

/**
 * Renderizador HTML da Declaração sob Compromisso de Honra (A4, 1 página).
 * Utiliza a fonte formal local "Times New Roman" a 12pt.
 */
export function renderDeclaracaoHtml(
  data: DeclaracaoHonraData,
  cssHref = "../output.css",
): string {
  const paragraphsHtml = data.paragraphs
    .map(
      (paragraph) =>
        `<p class="mt-0 mb-[14pt] text-justify leading-[1.8]">${renderBoldHtml(paragraph)}</p>`,
    )
    .join("\n      ");

  const content = `
  <article class="mx-auto min-h-page w-page bg-white px-[25mm] py-[28mm] font-formal text-[12pt] text-ink">
    <h1 class="m-0 mb-[28pt] text-[12pt] font-bold uppercase tracking-[0.02em]">
      ${esc(data.title)}
    </h1>

    <section>
      ${paragraphsHtml}
    </section>

    <footer class="mt-[40pt] text-center">
      <p class="m-0">${esc(data.dateLine)}</p>
      <p class="mt-[12pt] mb-0">${esc(data.signerRole)}</p>
      <div class="mx-auto mt-[46pt] w-[260px] border-b border-ink"></div>
      <p class="mt-[6pt] mb-0 font-bold">(${esc(data.signerFullName)})</p>
    </footer>
  </article>`;

  return documentHtml({
    title: `${data.signerFullName} — Declaração sob Compromisso de Honra`,
    bodyContent: content,
    cssHref,
    bodyClass: "font-formal",
  });
}

export default renderDeclaracaoHtml;

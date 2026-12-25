import { esc } from "../../../utils/html";

export interface DocumentHtmlOptions {
  title: string;
  bodyContent: string;
  cssHref?: string;
  /** Classe(s) adicionais no <body> (ex: "font-body", "font-formal", "font-letter"). */
  bodyClass?: string;
}

/**
 * Shell HTML A4 partilhado por todos os templates.
 * Mantém impressão exacta de cores e margens controladas pelo próprio layout A4.
 */
export const documentHtml = ({
  title,
  bodyContent,
  cssHref = "../output.css",
  bodyClass = "font-body",
}: DocumentHtmlOptions): string => `<!doctype html>
<html lang="pt">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(title)}</title>
  <link rel="stylesheet" href="${esc(cssHref)}" />
  <style>
    @page { size: A4; margin: 0; }
    html, body { margin: 0; background: #e5e7eb; }
    * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    @media print { html, body { background: #fff; } }
  </style>
</head>
<body class="${esc(bodyClass)}">
  ${bodyContent}
</body>
</html>`;

import { esc } from "../../../utils/html";

/** Shell HTML completo com metadados e CSS compilado (fontes Chivo locais). */
export const documentHtml = (
  title: string,
  bodyContent: string,
  cssHref = "./output.css",
): string => `<!doctype html>
<html lang="pt">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(title)}</title>
  <link rel="stylesheet" href="${esc(cssHref)}" />
  <style>
    @page { size: A4; margin: 0; }
    html, body { margin: 0; background: #e5e7eb; font-family: 'Chivo', Arial, sans-serif; }
    * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    @media print { html, body { background: #fff; } }
  </style>
</head>
<body>
  ${bodyContent}
</body>
</html>`;

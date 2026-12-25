import { buildHtml } from "./build-html";
import { buildPdf } from "./build-pdf";
import { buildDocx } from "./build-docx";
import { resolveTemplates } from "../templates/registry";
import { parseOnlyArg } from "./cli";

async function main(): Promise<void> {
  const onlyIds = parseOnlyArg();
  const templates = resolveTemplates(onlyIds);

  console.log("========================================");
  console.log("🚀  Iniciando Pipeline de Compilação");
  console.log(`📋  Templates: ${templates.map((t) => t.id).join(", ")}`);
  console.log("========================================");

  // 1. Gera HTML e Tailwind CSS
  buildHtml(onlyIds);

  // 2. Gera PDFs
  await buildPdf(onlyIds);

  // 3. Gera DOCXs
  await buildDocx(onlyIds);

  console.log("========================================");
  console.log("✨  Compilação finalizada!");
  console.log("📁  Ficheiros disponíveis em dist/:");
  console.log("    - dist/output.css");
  for (const tpl of templates) {
    console.log(`    - dist/${tpl.id}/${tpl.fileName}.{html,pdf,docx}`);
  }
  console.log("========================================");
}

main().catch((err) => {
  console.error("Falha no pipeline de compilação:", err);
  process.exit(1);
});

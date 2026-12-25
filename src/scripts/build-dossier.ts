import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { PDFDocument } from "pdf-lib";
import { defaultDossier } from "../data/dossier.pt";
import { templateRegistry } from "../templates/registry";

const ROOT_DIR = resolve(__dirname, "../..");
const DIST_DIR = resolve(ROOT_DIR, "dist");
const DOSSIER_DIR = resolve(DIST_DIR, "dossier");
const ANEXOS_DIR = resolve(DOSSIER_DIR, "anexos");

/**
 * Combina os PDFs gerados pelos templates + anexos oficiais (BI, NUIT)
 * num único ficheiro PDF pronto para submissão em dist/dossier/.
 */
export async function buildDossier(): Promise<void> {
  console.log("📦  Montando Dossier de Candidatura (PDF único + anexos)...");

  mkdirSync(ANEXOS_DIR, { recursive: true });

  const mergedPdf = await PDFDocument.create();
  let includedCount = 0;

  for (const item of defaultDossier.items) {
    let sourcePath: string;

    if (item.type === "template") {
      const tpl = templateRegistry.find((t) => t.id === item.templateId);
      if (!tpl) {
        console.warn(`⚠️  Template "${item.templateId}" não encontrado no registo — ignorado.`);
        continue;
      }
      sourcePath = resolve(DIST_DIR, tpl.id, `${tpl.fileName}.pdf`);
      if (!existsSync(sourcePath)) {
        throw new Error(
          `PDF do template "${tpl.id}" não encontrado em dist/${tpl.id}/${tpl.fileName}.pdf. Execute "npm run build" primeiro.`,
        );
      }
    } else {
      sourcePath = resolve(ROOT_DIR, item.path);
      if (!existsSync(sourcePath)) {
        console.warn(`⚠️  Anexo não encontrado: ${item.path} — ignorado.`);
        continue;
      }
      // Copia o anexo oficial com nome limpo para dist/dossier/anexos/
      copyFileSync(sourcePath, resolve(ANEXOS_DIR, item.outputName));
    }

    const pdfBytes = readFileSync(sourcePath);
    const sourcePdf = await PDFDocument.load(pdfBytes);
    const copiedPages = await mergedPdf.copyPages(sourcePdf, sourcePdf.getPageIndices());
    for (const page of copiedPages) {
      mergedPdf.addPage(page);
    }

    includedCount++;
    console.log(`  ➕ ${item.label} (${copiedPages.length} pág.)`);
  }

  const outputPath = resolve(DOSSIER_DIR, defaultDossier.outputFileName);
  const mergedBytes = await mergedPdf.save();
  writeFileSync(outputPath, mergedBytes);

  console.log(
    `✔  dist/dossier/${defaultDossier.outputFileName} gerado (${includedCount} documentos, ${mergedPdf.getPageCount()} páginas)!`,
  );
}

if (process.argv[1]?.includes("build-dossier")) {
  buildDossier().catch((err) => {
    console.error("Falha ao montar dossier:", err);
    process.exit(1);
  });
}

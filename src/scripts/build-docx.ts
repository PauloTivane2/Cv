import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { resolveTemplates } from "../templates/registry";
import { parseOnlyArg } from "./cli";

const ROOT_DIR = resolve(__dirname, "../..");
const DIST_DIR = resolve(ROOT_DIR, "dist");

export async function buildDocx(onlyIds?: string[]): Promise<void> {
  const templates = resolveTemplates(onlyIds);
  console.log("📄  Gerando documentos Microsoft Word (DOCX)...");

  if (!existsSync(DIST_DIR)) {
    mkdirSync(DIST_DIR, { recursive: true });
  }

  for (const tpl of templates) {
    const outDir = resolve(DIST_DIR, tpl.id);
    if (!existsSync(outDir)) {
      mkdirSync(outDir, { recursive: true });
    }

    const buffer = await tpl.renderDocx(tpl.defaultData);
    const docxOutput = resolve(outDir, `${tpl.fileName}.docx`);
    writeFileSync(docxOutput, buffer);
    console.log(`✔  dist/${tpl.id}/${tpl.fileName}.docx gerado`);
  }
}

if (process.argv[1]?.includes("build-docx")) {
  buildDocx(parseOnlyArg()).catch((err) => {
    console.error(err);
    process.exit(1);
  });
}

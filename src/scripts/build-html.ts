import { existsSync, mkdirSync, writeFileSync, cpSync } from "node:fs";
import { resolve } from "node:path";
import { execSync } from "node:child_process";
import { resolveTemplates } from "../templates/registry";
import { parseOnlyArg } from "./cli";

const ROOT_DIR = resolve(__dirname, "../..");
const DIST_DIR = resolve(ROOT_DIR, "dist");
const FONTS_SRC = resolve(ROOT_DIR, "fonts");
const FONTS_DIST = resolve(DIST_DIR, "fonts");

export function buildHtml(onlyIds?: string[]): void {
  const templates = resolveTemplates(onlyIds);
  console.log("🛠  Compilando HTML & CSS...");

  if (!existsSync(DIST_DIR)) {
    mkdirSync(DIST_DIR, { recursive: true });
  }

  // 1. Copiar todas as fontes locais (Chivo, TimesNewRomanMTCondensed, etc.) para dist/fonts/
  if (existsSync(FONTS_SRC)) {
    cpSync(FONTS_SRC, FONTS_DIST, { recursive: true });
  }

  // 2. Compilar Tailwind CSS uma única vez para dist/output.css
  const cssInput = resolve(ROOT_DIR, "src/styles/input.css");
  const cssOutput = resolve(DIST_DIR, "output.css");
  const tailwindConfig = resolve(ROOT_DIR, "tailwind.config.ts");

  execSync(`npx tailwindcss -c "${tailwindConfig}" -i "${cssInput}" -o "${cssOutput}"`, {
    cwd: ROOT_DIR,
    stdio: "inherit",
  });

  // 3. Gerar dist/<id>/<fileName>.html para cada template seleccionado
  for (const tpl of templates) {
    const outDir = resolve(DIST_DIR, tpl.id);
    if (!existsSync(outDir)) {
      mkdirSync(outDir, { recursive: true });
    }

    const htmlContent = tpl.renderHtml(tpl.defaultData, "../output.css");
    const htmlOutput = resolve(outDir, `${tpl.fileName}.html`);
    writeFileSync(htmlOutput, htmlContent, "utf-8");
    console.log(`✔  dist/${tpl.id}/${tpl.fileName}.html gerado`);
  }
}

if (process.argv[1]?.includes("build-html")) {
  buildHtml(parseOnlyArg());
}

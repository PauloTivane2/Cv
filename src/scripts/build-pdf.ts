import { existsSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { execSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { resolveTemplates } from "../templates/registry";
import { parseOnlyArg } from "./cli";

const ROOT_DIR = resolve(__dirname, "../..");
const DIST_DIR = resolve(ROOT_DIR, "dist");

/**
 * Procura executáveis de browsers instalados no sistema (Linux, macOS e Windows).
 */
function findSystemBrowser(): string | null {
  const possiblePaths = [
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/usr/bin/microsoft-edge",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  ];

  for (const p of possiblePaths) {
    if (existsSync(p)) return p;
  }
  return null;
}

export async function buildPdf(onlyIds?: string[]): Promise<void> {
  const templates = resolveTemplates(onlyIds);
  console.log("📑  Gerando PDFs (A4 com fundos e fontes locais activos)...");

  if (!existsSync(DIST_DIR)) {
    mkdirSync(DIST_DIR, { recursive: true });
  }

  for (const tpl of templates) {
    const htmlPath = resolve(DIST_DIR, tpl.id, `${tpl.fileName}.html`);
    if (!existsSync(htmlPath)) {
      throw new Error(
        `dist/${tpl.id}/${tpl.fileName}.html não foi encontrado. Execute build:html primeiro.`,
      );
    }
  }

  const systemBrowser = findSystemBrowser();

  // Tentativa 1: Puppeteer (reutiliza uma única instância do browser para todos os documentos)
  try {
    const puppeteerModule = "puppeteer";
    const puppeteer = await import(puppeteerModule);
    let browser;
    try {
      browser = await puppeteer.launch({ headless: true });
    } catch {
      if (!systemBrowser) throw new Error("No browser available");
      browser = await puppeteer.launch({ headless: true, executablePath: systemBrowser });
    }

    try {
      const page = await browser.newPage();
      for (const tpl of templates) {
        const htmlPath = resolve(DIST_DIR, tpl.id, `${tpl.fileName}.html`);
        const pdfPath = resolve(DIST_DIR, tpl.id, `${tpl.fileName}.pdf`);
        const fileUrl = pathToFileURL(htmlPath).href;

        await page.goto(fileUrl, { waitUntil: "networkidle0" });
        await page.evaluate(() => document.fonts.ready);
        await page.pdf({
          path: pdfPath,
          format: "A4",
          printBackground: true,
          margin: { top: 0, right: 0, bottom: 0, left: 0 },
        });
        console.log(`✔  dist/${tpl.id}/${tpl.fileName}.pdf gerado via Puppeteer`);
      }
    } finally {
      await browser.close();
    }
    return;
  } catch {
    // Fallback para Chrome/Edge headless nativo
  }

  // Tentativa 2: Fallback nativo (Chrome / Edge headless)
  if (systemBrowser) {
    for (const tpl of templates) {
      const htmlPath = resolve(DIST_DIR, tpl.id, `${tpl.fileName}.html`);
      const pdfPath = resolve(DIST_DIR, tpl.id, `${tpl.fileName}.pdf`);
      const fileUrl = pathToFileURL(htmlPath).href;
      const command = `"${systemBrowser}" --headless --disable-gpu --run-all-compositor-stages-before-draw --no-pdf-header-footer --print-to-pdf="${pdfPath}" "${fileUrl}"`;
      execSync(command, { stdio: "ignore" });
      if (existsSync(pdfPath)) {
        console.log(`✔  dist/${tpl.id}/${tpl.fileName}.pdf gerado via headless nativo`);
      }
    }
    return;
  }

  console.warn("⚠️  Não foi possível gerar os PDFs automaticamente.");
  console.warn("👉  Instale o puppeteer: npm install puppeteer");
}

if (process.argv[1]?.includes("build-pdf")) {
  buildPdf(parseOnlyArg()).catch((err) => {
    console.error(err);
    process.exit(1);
  });
}

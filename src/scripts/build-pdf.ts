import { existsSync, mkdirSync, copyFileSync } from "node:fs";
import { resolve } from "node:path";
import { execSync } from "node:child_process";
import { pathToFileURL } from "node:url";

const ROOT_DIR = resolve(__dirname, "../..");
const DIST_DIR = resolve(ROOT_DIR, "dist");

/**
 * Procura executáveis de browsers instalados no sistema (Linux, macOS e Windows).
 */
function findSystemBrowser(): string | null {
  const possiblePaths = [
    // Linux
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/usr/bin/microsoft-edge",
    // macOS
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    // Windows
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

export async function buildPdf(): Promise<void> {
  console.log("📑  Gerando PDF (A4 com fundos activos)...");

  if (!existsSync(DIST_DIR)) {
    mkdirSync(DIST_DIR, { recursive: true });
  }

  const htmlPath = resolve(DIST_DIR, "cv.html");
  const pdfPath = resolve(DIST_DIR, "cv.pdf");

  if (!existsSync(htmlPath)) {
    throw new Error("dist/cv.html não foi encontrado. Execute build:html primeiro.");
  }

  const fileUrl = pathToFileURL(htmlPath).href;
  const systemBrowser = findSystemBrowser();

  // Tentativa 1: Puppeteer (navegador padrão ou executável do sistema)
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
    const page = await browser.newPage();

    await page.goto(fileUrl, { waitUntil: "networkidle0" });
    await page.evaluate(() => document.fonts.ready);
    await page.pdf({
      path: pdfPath,
      format: "A4",
      printBackground: true,
      margin: { top: 0, right: 0, bottom: 0, left: 0 },
    });
    await browser.close();

    copyFileSync(pdfPath, resolve(ROOT_DIR, "cv.pdf"));
    console.log("✔  dist/cv.pdf gerado com sucesso via Puppeteer!");
    return;
  } catch (err: any) {
    // Se o puppeteer não estiver disponível, tentamos a estratégia nativa (Chrome / Edge headless)
  }

  // Tentativa 2: Fallback nativo (Chrome / Edge headless)
  if (systemBrowser) {
    const command = `"${systemBrowser}" --headless --disable-gpu --run-all-compositor-stages-before-draw --no-pdf-header-footer --print-to-pdf="${pdfPath}" "${fileUrl}"`;
    try {
      execSync(command, { stdio: "ignore" });
      if (existsSync(pdfPath)) {
        copyFileSync(pdfPath, resolve(ROOT_DIR, "cv.pdf"));
        console.log("✔  dist/cv.pdf gerado com sucesso via motor de impressão headless!");
        return;
      }
    } catch (e) {
      // continua para aviso
    }
  }

  console.warn("⚠️  Não foi possível gerar o PDF automaticamente.");
  console.warn("👉  Para habilitar a geração 100% automatizada de PDF, instale o puppeteer: npm install puppeteer");
}

if (process.argv[1]?.includes("build-pdf")) {
  buildPdf().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}

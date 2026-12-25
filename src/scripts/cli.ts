/**
 * Lê argumentos simples da linha de comandos para filtrar templates.
 * Suporta:
 *   --only=cv
 *   --only=cv,carta-apresentacao
 *   --only cv
 */
export function parseOnlyArg(argv: string[] = process.argv.slice(2)): string[] | undefined {
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg.startsWith("--only=")) {
      const value = arg.slice("--only=".length);
      return value
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
    }
    if (arg === "--only" && argv[i + 1]) {
      return argv[i + 1]
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
    }
  }
  return undefined;
}

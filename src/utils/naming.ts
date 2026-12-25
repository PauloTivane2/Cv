/**
 * Padrão oficial de nomenclatura de ficheiros (entrada e saída).
 *
 * Regras fundamentais:
 * 1. Clareza e ausência de ambiguidade: todo ficheiro de saída identifica o tipo de documento e o titular.
 * 2. ASCII puro: sem acentos, sem espaços e sem caracteres especiais.
 * 3. Sem numeração não solicitada: nunca adicionar prefixos (01_, 07_) nem sufixos (_v1, _final),
 *    salvo quando o parâmetro `order` for explicitamente fornecido pelo utilizador.
 */

const PRESERVED_ACRONYMS = new Set(["CV", "BI", "NUIT", "PDF", "DOCX", "HTML", "PT", "EN", "AT", "TI"]);

/** Remove acentos e diacríticos mantendo apenas caracteres ASCII legíveis. */
export function stripAccents(value: string): string {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

/** Remove prefixos numéricos não solicitados (ex.: "07_NUIT" -> "NUIT", "08-Declaracao" -> "Declaracao"). */
export function stripLeadingNumbering(value: string): string {
  return value.replace(/^\s*\d+[\s._-]+/, "");
}

/**
 * Converte uma expressão para token de saída em Title_Case ASCII (ex.: "Carta de Apresentação" -> "Carta_Apresentacao").
 * Preserva siglas conhecidas (CV, BI, NUIT, PT, EN, etc.).
 */
export function toOutputToken(value: string): string {
  const cleaned = stripLeadingNumbering(stripAccents(value))
    .replace(/[^a-zA-Z0-9]+/g, " ")
    .trim();

  if (!cleaned) return "";

  return cleaned
    .split(/\s+/)
    .map((word) => {
      const upper = word.toUpperCase();
      if (PRESERVED_ACRONYMS.has(upper)) return upper;
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join("_");
}

/**
 * Converte uma expressão para slug de entrada em kebab-case ASCII minúsculo
 * (ex.: "Declaração de Honra" -> "declaracao-de-honra").
 */
export function toInputSlug(value: string): string {
  return stripLeadingNumbering(stripAccents(value))
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export interface OutputFileNameOptions {
  /** Tipo de documento claro e sem ambiguidade (ex.: "CV", "Carta Apresentacao", "Declaracao Compromisso Honra", "BI", "NUIT"). */
  documentType: string;
  /** Nome do titular do documento (ex.: "Paulo Tivane"). */
  owner: string;
  /** Contexto opcional da candidatura (ex.: "Autoridade Tributaria"). Omitido por omissão. */
  context?: string;
  /** Idioma opcional quando diferente do padrão (ex.: "EN"). Omitido por omissão. */
  locale?: string;
  /** Extensão opcional sem ponto (ex.: "pdf", "docx", "html"). Se omitida, devolve apenas o nome base. */
  extension?: string;
  /**
   * Numeração de ordem ESTRITAMENTE OPCIONAL.
   * Só deve ser preenchida quando o utilizador ou concurso exigir explicitamente prefixo numérico (ex.: 1 -> "01_...").
   */
  order?: number;
}

/**
 * Constrói o nome base (sem extensão) ou completo (com extensão) de um ficheiro de SAÍDA.
 *
 * Padrão: `[NN_]<TipoDocumento>_<Titular>[_<Contexto>][_<Idioma>][.<ext>]`
 *
 * Exemplos:
 * - `CV_Paulo_Tivane.pdf`
 * - `Carta_Apresentacao_Paulo_Tivane.pdf`
 * - `Declaracao_Compromisso_Honra_Paulo_Tivane.pdf`
 * - `Requerimento_Paulo_Tivane.pdf`
 * - `Dossier_Candidatura_Paulo_Tivane.pdf`
 * - `BI_Paulo_Tivane.pdf`
 * - `NUIT_Paulo_Tivane.pdf`
 */
export function buildOutputFileName(options: OutputFileNameOptions): string {
  const parts: string[] = [];

  if (typeof options.order === "number" && Number.isInteger(options.order) && options.order > 0) {
    parts.push(String(options.order).padStart(2, "0"));
  }

  const docToken = toOutputToken(options.documentType);
  const ownerToken = toOutputToken(options.owner);

  if (!docToken) {
    throw new Error("documentType é obrigatório para gerar o nome do ficheiro de saída.");
  }
  if (!ownerToken) {
    throw new Error("owner é obrigatório para gerar o nome do ficheiro de saída.");
  }

  parts.push(docToken, ownerToken);

  if (options.context) {
    const ctxToken = toOutputToken(options.context);
    if (ctxToken) parts.push(ctxToken);
  }

  if (options.locale) {
    const localeToken = toOutputToken(options.locale);
    if (localeToken) parts.push(localeToken);
  }

  const baseName = parts.join("_");
  if (!options.extension) return baseName;

  const cleanExt = options.extension.replace(/^\.+/, "").toLowerCase();
  return `${baseName}.${cleanExt}`;
}

export interface InputFileNameOptions {
  /** Nome lógico do recurso/documento (ex.: "carta-apresentacao", "bi", "nuit"). */
  name: string;
  /** Qualificador opcional (ex.: idioma "pt" ou titular "paulo-tivane"). */
  qualifier?: string;
  /** Extensão do ficheiro sem ponto (ex.: "ts", "pdf"). */
  extension: string;
  /** Numeração ESTRITAMENTE OPCIONAL (omitida por omissão). */
  order?: number;
}

/**
 * Constrói o nome padronizado de um ficheiro de ENTRADA (dados, templates ou anexos).
 *
 * Padrão: `[nn-]<nome>[.<qualificador>].<ext>` em kebab-case ASCII minúsculo.
 *
 * Exemplos:
 * - `carta-apresentacao.pt.ts`
 * - `declaracao-honra.pt.ts`
 * - `bi-paulo-tivane.pdf`
 */
export function buildInputFileName(options: InputFileNameOptions): string {
  const nameSlug = toInputSlug(options.name);
  if (!nameSlug) {
    throw new Error("name é obrigatório para gerar o nome do ficheiro de entrada.");
  }

  const prefix =
    typeof options.order === "number" && Number.isInteger(options.order) && options.order > 0
      ? `${String(options.order).padStart(2, "0")}-`
      : "";

  const qualifierSlug = options.qualifier ? toInputSlug(options.qualifier) : "";
  const cleanExt = options.extension.replace(/^\.+/, "").toLowerCase();

  if (cleanExt === "ts" && qualifierSlug) {
    return `${prefix}${nameSlug}.${qualifierSlug}.${cleanExt}`;
  }

  const fullBase = qualifierSlug ? `${prefix}${nameSlug}-${qualifierSlug}` : `${prefix}${nameSlug}`;
  return `${fullBase}.${cleanExt}`;
}

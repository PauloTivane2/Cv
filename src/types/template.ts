/**
 * Contrato genérico para qualquer template de documento suportado pelo pipeline.
 */
export interface DocumentTemplate<TData = unknown> {
  /** Identificador único usado na CLI (--only=<id>) e no nome da pasta em dist/<id>/. */
  id: string;
  /** Nome legível do documento para logs e relatórios. */
  name: string;
  /** Prefixo dos ficheiros gerados dentro de dist/<id>/ (ex: "cv" -> cv.html, cv.pdf, cv.docx). */
  fileName: string;
  /** Dados padrão activos para o template. */
  defaultData: TData;
  /** Renderiza HTML completo pronto para visualização e impressão A4 via Puppeteer. */
  renderHtml: (data: TData, cssHref?: string) => string;
  /** Renderiza documento Microsoft Word (.docx) em memória. */
  renderDocx: (data: TData) => Promise<Buffer>;
}

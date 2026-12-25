export type DossierItem =
  | {
      type: "template";
      /** ID do template registado em src/templates/registry.ts (ex: "cv", "carta-apresentacao"). */
      templateId: string;
      /** Rótulo amigável para logs. */
      label: string;
    }
  | {
      type: "attachment";
      /** Caminho relativo à raiz do projecto para o PDF oficial (ex: "doc/infos/BI_PauloTivane.pdf"). */
      path: string;
      /** Nome limpo ao copiar para dist/dossier/anexos/ (ex: "BI_Paulo_Tivane.pdf"). */
      outputName: string;
      /** Rótulo amigável para logs. */
      label: string;
    };

export interface DossierConfig {
  /** Nome do PDF final combinado em dist/dossier/. */
  outputFileName: string;
  /** Sequência ordenada de documentos e anexos a incluir no dossier. */
  items: DossierItem[];
}

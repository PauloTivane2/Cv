import type { DossierConfig } from "../types/dossier";
import { buildOutputFileName } from "../utils/naming";
import { pauloProfile } from "./profile";

const OWNER = pauloProfile.shortName;

/**
 * Configuração do Dossier de Candidatura.
 * Junta os documentos gerados pelos templates com os anexos oficiais (BI e NUIT) num único PDF,
 * usando o padrão oficial de nomenclatura sem numeração (src/utils/naming.ts).
 */
export const defaultDossier: DossierConfig = {
  outputFileName: buildOutputFileName({
    documentType: "Dossier Candidatura",
    owner: OWNER,
    extension: "pdf",
  }),
  items: [
    { type: "template", templateId: "requerimento", label: "Requerimento" },
    { type: "template", templateId: "carta-apresentacao", label: "Carta de Apresentação" },
    { type: "template", templateId: "cv", label: "Curriculum Vitae" },
    { type: "template", templateId: "declaracao-honra", label: "Declaração sob Compromisso de Honra" },
    {
      type: "attachment",
      path: "doc/infos/BI_PauloTivane.pdf",
      outputName: buildOutputFileName({
        documentType: "BI",
        owner: OWNER,
        extension: "pdf",
      }),
      label: "Bilhete de Identidade (BI)",
    },
    {
      type: "attachment",
      path: "doc/infos/07_NUIT_Paulo_Babucho_Issaca_Tivane.pdf",
      outputName: buildOutputFileName({
        documentType: "NUIT",
        owner: OWNER,
        extension: "pdf",
      }),
      label: "Comunicação de Atribuição do NUIT",
    },
  ],
};

export default defaultDossier;

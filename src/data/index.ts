import { pauloProfile } from "./profile";
import { pauloTivanePT } from "./paulo-tivane.pt";
import { cartaApresentacaoPT } from "./carta.pt";
import { declaracaoHonraPT } from "./declaracao-honra.pt";
import { requerimentoPT } from "./requerimento.pt";
import { defaultDossier } from "./dossier.pt";
import type { CVData } from "../types/cv";

/**
 * Dados padrão activos para cada template e para o dossier de candidatura.
 */
export const defaultCV: CVData = pauloTivanePT;

export {
  pauloProfile,
  pauloTivanePT,
  cartaApresentacaoPT,
  declaracaoHonraPT,
  requerimentoPT,
  defaultDossier,
};

export default defaultCV;

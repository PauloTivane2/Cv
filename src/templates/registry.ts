import type { DocumentTemplate } from "../types/template";
import {
  pauloProfile,
  defaultCV,
  cartaApresentacaoPT,
  declaracaoHonraPT,
  requerimentoPT,
} from "../data";
import { buildOutputFileName } from "../utils/naming";
import { renderCV } from "./cv/html/render";
import { renderDocx as renderCVDocx } from "./cv/docx/render";
import { renderCartaHtml } from "./carta-apresentacao/html/render";
import { renderCartaDocx } from "./carta-apresentacao/docx/render";
import { renderDeclaracaoHtml } from "./declaracao-honra/html/render";
import { renderDeclaracaoDocx } from "./declaracao-honra/docx/render";
import { renderRequerimentoHtml } from "./requerimento/html/render";
import { renderRequerimentoDocx } from "./requerimento/docx/render";

const OWNER = pauloProfile.shortName;

/**
 * Registo central de todos os templates de documentos geráveis.
 * Os nomes de saída seguem o padrão oficial em src/utils/naming.ts (<TipoDocumento>_<Titular>).
 */
export const templateRegistry: DocumentTemplate<any>[] = [
  {
    id: "cv",
    name: "Curriculum Vitae",
    fileName: buildOutputFileName({ documentType: "CV", owner: OWNER }),
    defaultData: defaultCV,
    renderHtml: renderCV,
    renderDocx: renderCVDocx,
  },
  {
    id: "carta-apresentacao",
    name: "Carta de Apresentação",
    fileName: buildOutputFileName({ documentType: "Carta Apresentacao", owner: OWNER }),
    defaultData: cartaApresentacaoPT,
    renderHtml: renderCartaHtml,
    renderDocx: renderCartaDocx,
  },
  {
    id: "declaracao-honra",
    name: "Declaração sob Compromisso de Honra",
    fileName: buildOutputFileName({
      documentType: "Declaracao Compromisso Honra",
      owner: OWNER,
    }),
    defaultData: declaracaoHonraPT,
    renderHtml: renderDeclaracaoHtml,
    renderDocx: renderDeclaracaoDocx,
  },
  {
    id: "requerimento",
    name: "Requerimento",
    fileName: buildOutputFileName({ documentType: "Requerimento", owner: OWNER }),
    defaultData: requerimentoPT,
    renderHtml: renderRequerimentoHtml,
    renderDocx: renderRequerimentoDocx,
  },
];

/**
 * Resolve a lista de templates a compilar com base num filtro opcional (--only=id1,id2).
 */
export function resolveTemplates(onlyIds?: string[]): DocumentTemplate<any>[] {
  if (!onlyIds || onlyIds.length === 0) {
    return templateRegistry;
  }

  const wanted = new Set(onlyIds.map((id) => id.trim()).filter(Boolean));
  const selected = templateRegistry.filter((tpl) => wanted.has(tpl.id));

  const unknown = [...wanted].filter(
    (id) => !templateRegistry.some((tpl) => tpl.id === id),
  );
  if (unknown.length > 0) {
    const available = templateRegistry.map((t) => t.id).join(", ");
    throw new Error(
      `Template(s) desconhecido(s): ${unknown.join(", ")}. Disponíveis: ${available}`,
    );
  }

  return selected;
}

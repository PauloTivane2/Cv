import type { DeclaracaoHonraData } from "../types/declaracao";
import { pauloProfile as p } from "./profile";

/**
 * Dados padrão da Declaração sob Compromisso de Honra (Português).
 * Baseado em doc/infos/08_Declaracao_Compromisso_Honra_Paulo_Tivane.pdf.
 */
const concursoAlvo = "Concurso Público de Ingresso na Autoridade Tributária de Moçambique";

export const declaracaoHonraPT: DeclaracaoHonraData = {
  title: "DECLARAÇÃO SOB COMPROMISSO DE HONRA",
  paragraphs: [
    `Eu, **${p.fullName}**, de nacionalidade ${p.nationality}, titular do Bilhete de Identidade n.º ${p.bi.number}, emitido aos ${p.bi.issuedAt}, residente em ${p.address.street}, ${p.address.neighborhood}, ${p.address.cityFormal}, candidato ao ${concursoAlvo}, declaro, sob compromisso de honra, que não me encontro na situação de aposentado.`,
    "Declaro, ainda, que tenho pleno conhecimento de que a prestação de falsas declarações poderá determinar a exclusão da minha candidatura e desencadear os procedimentos legais aplicáveis.",
    "Por ser verdade, assino a presente declaração para os devidos efeitos.",
  ],
  dateLine: `${p.address.city}, aos _____ de _______________ de 2026.`,
  signerRole: "O Declarante",
  signerFullName: p.fullName,
};

export default declaracaoHonraPT;

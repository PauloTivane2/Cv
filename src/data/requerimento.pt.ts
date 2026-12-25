import type { RequerimentoData } from "../types/requerimento";
import { pauloProfile as p } from "./profile";

/**
 * Dados padrão do Requerimento formal para concursos públicos em Moçambique.
 */
const concursoAlvo =
  "Concurso Público de Ingresso na carreira de Técnico Superior de Tecnologias de Informação";

export const requerimentoPT: RequerimentoData = {
  recipientLines: [
    "EXMO. SENHOR PRESIDENTE DA",
    "AUTORIDADE TRIBUTÁRIA DE MOÇAMBIQUE",
  ],
  recipientLocation: "MAPUTO",
  paragraphs: [
    `**${p.fullName}**, ${p.maritalStatus}, de nacionalidade ${p.nationality}, nascido aos ${p.birthDate}, natural da ${p.birthPlace}, filho de ${p.fatherName} e de ${p.motherName}, portador do Bilhete de Identidade n.º ${p.bi.number}, emitido aos ${p.bi.issuedAt}, na ${p.address.cityFormal}, NUIT ${p.nuit.number}, residente em ${p.address.street}, ${p.address.neighborhood}, ${p.address.cityFormal}, Licenciado em ${p.educationSummary.degree} pela ${p.educationSummary.university}, vem mui respeitosamente requerer a Vossa Excelência se digne autorizar a sua admissão ao ${concursoAlvo}.`,
    "Para os devidos efeitos legais, junta ao presente requerimento o Curriculum Vitae, a cópia do Bilhete de Identidade, a comunicação de atribuição do NUIT, a Declaração sob Compromisso de Honra e demais documentos exigidos.",
  ],
  closingLines: ["Nestes termos,", "Pede Deferimento."],
  dateLine: `${p.address.city}, aos _____ de _______________ de 2026`,
  signerRole: "O Requerente",
  signerFullName: p.fullName,
};

export default requerimentoPT;

import type { CartaApresentacaoData } from "../types/carta";
import { pauloProfile as p } from "./profile";

/**
 * Dados padrão da Carta de Apresentação (Português).
 * Adapte o cargo, destinatário e data conforme a vaga a que se candidata.
 */
const cargoAlvo = "Técnico de Tecnologias de Informação / Engenheiro Informático";
const interesses = "desenvolvimento de software, redes de computadores e suporte técnico de TI";

export const cartaApresentacaoPT: CartaApresentacaoData = {
  senderLines: [
    p.fullName,
    `${p.address.neighborhood} – ${p.address.city}`,
    p.contacts.phone,
    p.contacts.email,
  ],
  recipientLines: ["Gestor de Recursos Humanos", p.address.city],
  dateLine: `${p.address.city}, aos _____ de _______________ de 2026`,
  subject: `**Assunto: Candidatura ao cargo de ${cargoAlvo}**`,
  salutation: "Prezado(a) Gestor(a) de Recursos Humanos,",
  bodyParagraphs: [
    `Dirijo-me a Vossa Excelência com esta carta de apresentação para apresentar-lhe a minha candidatura para o cargo de **${cargoAlvo}**, com o objectivo de poder fazer parte da sua equipa.`,
    `Sendo licenciado em ${p.educationSummary.degree} pela ${p.educationSummary.university} (${p.educationSummary.graduationYear}), tendo concluído o ensino médio na ${p.educationSummary.highSchool}, gostaria de ter a oportunidade de aplicar e aprofundar os meus conhecimentos técnicos contribuindo activamente para os resultados da instituição.`,
    `Tenho forte interesse em ${interesses}, pelo que este cargo representa para mim uma excelente oportunidade de crescer profissionalmente e contribuir numa área pela qual sou apaixonado.`,
    "Ao longo da minha formação académica e das minhas experiências em suporte de TI, monitorização de redes, recolha digital de dados em campo com ODK Collection e desenvolvimento de projectos mobile e web, desenvolvi competências operacionais e analíticas que gostaria de colocar à vossa disposição.",
    "Na esperança de que o meu perfil tenha chamado a sua atenção, coloco-me à sua inteira disposição para uma eventual entrevista.",
  ],
  closing: "Cordialmente,",
  signatureFullName: p.fullName,
  signatureShortName: p.shortName,
};

export default cartaApresentacaoPT;

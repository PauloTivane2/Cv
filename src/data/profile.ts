import type { PersonProfile } from "../types/person";

/**
 * Dados pessoais centralizados de Paulo Babucho Issaca Tivane.
 * Fonte única de verdade partilhada por todos os templates (CV, Carta, Declaração, Requerimento).
 */
export const pauloProfile: PersonProfile = {
  fullName: "Paulo Babucho Issaca Tivane",
  shortName: "Paulo Tivane",
  nationality: "moçambicana",
  nationalityAdjective: "Moçambicano",
  birthDate: "13 de Maio de 2003",
  birthPlace: "Beira",
  maritalStatus: "solteiro",
  fatherName: "Issaca Companhia",
  motherName: "Suzana Cipriano Cherene",
  bi: {
    number: "070107092536Q",
    issuedAt: "17 de Maio de 2023",
    issuedAtIso: "2023-05-17",
    expiresAt: "16 de Maio de 2028",
    issuedIn: "Cidade da Beira",
  },
  nuit: {
    number: "166838428",
    fiscalArea: "DIRECÇÃO DE ÁREA FISCAL DO 1.º BAIRRO DA BEIRA",
    issuedAtIso: "2021-02-08",
  },
  address: {
    street: "Rua João Infante, UC-C, Q-07, Casa 204",
    neighborhood: "7.º Matacuane",
    city: "Beira",
    cityFormal: "Cidade da Beira",
    country: "Moçambique",
  },
  contacts: {
    phone: "+258 872385528 / 833833824",
    email: "tivanepaulo2@gmail.com",
    linkedinLabel: "Paulo Babucho Issaca Tivane",
    linkedinUrl: "https://www.linkedin.com/in/paulo-babucho-issaca-tivane-542b24363",
    portfolioLabel: "tivane.kodeza.dev",
    portfolioUrl: "https://tivane.kodeza.dev",
  },
  educationSummary: {
    highSchoolCourse: "12.ª Classe, Área B (Biologia)",
    highSchool: "Escola Secundária Mateus Sansão Mutemba",
    degree: "Engenharia Informática",
    university: "Universidade Zambeze (UniZambeze)",
    graduationYear: "2026",
  },
};

export default pauloProfile;

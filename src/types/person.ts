/**
 * Perfil pessoal centralizado (Single Source of Truth).
 * Alimenta automaticamente o CV, Carta de Apresentação, Declaração de Honra e Requerimento.
 */
export interface IdentityDocument {
  number: string;
  issuedAt: string; // ex: "17 de Maio de 2023"
  issuedAtIso: string; // ex: "2023-05-17"
  expiresAt: string; // ex: "16 de Maio de 2028"
  issuedIn: string; // ex: "Cidade da Beira"
}

export interface NuitInfo {
  number: string;
  fiscalArea: string;
  issuedAtIso?: string;
}

export interface PersonProfile {
  fullName: string;
  shortName: string;
  nationality: string; // ex: "moçambicana"
  nationalityAdjective: string; // ex: "Moçambicano"
  birthDate: string; // ex: "13 de Maio de 2003"
  birthPlace: string; // ex: "Beira"
  maritalStatus: string; // ex: "solteiro"
  fatherName: string;
  motherName: string;
  bi: IdentityDocument;
  nuit: NuitInfo;
  address: {
    street: string; // ex: "Rua João Infante, UC-C, Q-07, Casa 204"
    neighborhood: string; // ex: "7.º Matacuane"
    city: string; // ex: "Beira"
    cityFormal: string; // ex: "Cidade da Beira"
    country: string; // ex: "Moçambique"
  };
  contacts: {
    phone: string;
    email: string;
    linkedinLabel: string;
    linkedinUrl: string;
    portfolioLabel: string;
    portfolioUrl: string;
  };
  educationSummary: {
    highSchoolCourse: string;
    highSchool: string;
    degree: string;
    university: string;
    graduationYear: string;
  };
}

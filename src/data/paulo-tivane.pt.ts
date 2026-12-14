import type { CVData } from "../types/cv";

/**
 * CV de Paulo Babucho Issaca Tivane (Versão em Português).
 * Este ficheiro contém apenas DADOS, completamente desacoplado de estilos ou renderizadores.
 */
export const pauloTivanePT: CVData = {
  /* ------------------------------ Cabeçalho ------------------------------ */
  header: {
    nameLines: ["Paulo Babucho", "Issaca Tivane"],
    subtitlePrefix: "Licenciado em",
    subtitleHighlight: "Engenharia Informática",
    contacts: [
      {
        label: "LinkedIn",
        value: "Paulo Babucho Issaca Tivane",
        variant: "link",
        href: "https://www.linkedin.com/in/paulo-babucho-issaca-tivane-542b24363",
      },
      { label: "Email", value: "tivanepaulo2@gmail.com" },
      { label: "Telefone", value: "+258 872385528 / 833833824" },
      {
        label: "Portfólio",
        value: "tivane.kodeza.dev",
        variant: "linkUnderline",
        href: "https://tivane.kodeza.dev",
      },
      { label: "Nacionalidade", value: "Moçambicano" },
      { label: "Cidade", value: "Beira, Moçambique" },
      { label: "BI", value: "070107092536Q" },
    ],
  },

  /* --------------------------- Títulos das secções ------------------------ */
  titles: {
    profile: "Perfil Profissional",
    skills: "Habilidades Técnicas",
    education: "Formação Académica",
    experience: "Experiência Profissional",
    projects: "Projectos Académicos e Técnicos",
    softSkills: "Competências Comportamentais",
    languages: "Idiomas",
    certifications: "Certificações e Conquistas",
    additional: "Informações Adicionais",
  },

  /* -------------------------------- Perfil -------------------------------- */
  profile:
    "Licenciado em Engenharia Informática pela Universidade Zambeze (2026), com formação sólida em desenvolvimento de software, sistemas operativos, redes de computadores, bases de dados e segurança informática. Experiência em suporte de TI e help desk como estagiário na UniZambeze, em recolha digital de dados em campo com ODK Collection e no desenvolvimento de aplicações mobile e web. Domina o inglês a nível avançado. Perfil polivalente e orientado para a resolução de problemas técnicos.",

  /* ------------------------- Habilidades técnicas ------------------------- */
  // Ordem de leitura: esquerda → direita, linha a linha.
  skills: [
    {
      label: "Linguagens e Frameworks",
      text: "Python, C, Java, HTML/CSS, SQL, Flutter, Next.js, noções de Laravel",
    },
    {
      label: "Bases de Dados",
      text: "MySQL, PostgreSQL, SQLite, noções de MongoDB e modelação relacional",
    },
    {
      label: "Sistemas Operativos",
      text: "Windows XP a 11, noções de Linux (Ubuntu, Kali)",
    },
    {
      label: "Redes e Comunicações",
      text: "TCP/IP, LAN/WAN, configuração básica de routers e switches, diagnóstico de falhas",
    },
    {
      label: "Engenharia de Software",
      text: "POO, UML, metodologias ágeis (noções), controlo de versão",
    },
    {
      label: "Suporte Técnico",
      text: "Help desk, diagnóstico e resolução de falhas de hardware e software",
    },
    {
      label: "Ferramentas",
      text: "Git, VS Code, Microsoft Office, Google Workspace, ODK Collection",
    },
    {
      label: "Segurança Informática",
      text: "Noções de segurança aplicadas a sistemas e redes",
    },
  ],

  /* --------------------------- Formação académica ------------------------- */
  education: [
    {
      title: "Licenciatura em Engenharia Informática",
      date: "2021 – 2026",
      subtitle: "Universidade Zambeze (UniZambeze)",
      location: "Beira, Moçambique",
      bullets: [
        "Licenciatura concluída em Outubro de 2026, com Trabalho de Conclusão de Curso (TCC).",
        "Áreas nucleares: Algoritmos e Estruturas de Dados, Sistemas Operativos, Redes de Computadores, Bases de Dados, Engenharia de Software, Segurança Informática e Inteligência Artificial.",
      ],
    },
    {
      title: "12.ª Classe, Área B (Biologia)",
      date: "2020",
      subtitle: "Escola Secundária Mateus Sansão Mutemba",
      location: "Beira, Moçambique",
    },
  ],

  /* ------------------------- Experiência profissional --------------------- */
  experience: [
    {
      title: "Estagiário de Suporte de TI",
      date: "Durante a formação",
      subtitle: "Universidade Zambeze (UniZambeze)",
      location: "Beira, Moçambique",
      bullets: [
        "Prestou suporte de TI e atendimento de help desk, diagnosticando e resolvendo problemas de hardware e software dos utilizadores.",
        "Realizou monitorização de redes LAN e aplicou, na prática, os conhecimentos de redes e sistemas operativos adquiridos na formação.",
      ],
    },
    {
      title: "Agente LQAS: Supervisão de Qualidade de Lotes",
      date: "2025",
      subtitle: "Organização Mundial da Saúde, Campanha Nacional de Vacinação Contra a Poliomielite",
      location: "Caia e Marromeu, Moçambique",
      bullets: [
        "Supervisionou a recolha de dados em mais de 10 zonas, usando o ODK Collection em dispositivos móveis.",
        "Conferiu e reportou resultados e irregularidades às coordenações locais, com rigor e cumprimento dos protocolos da OMS.",
      ],
    },
  ],

  /* ------------------------------- Projectos ------------------------------ */
  projects: [
    {
      name: "Txeneza",
      description:
        "Plataforma de Mapeamento Georreferenciado de Resíduos Urbanos | Mobile/Web, IA",
      date: "2025/26",
      bullets: [
        "Concebeu uma plataforma mobile/web com suporte de Inteligência Artificial para mapeamento georreferenciado de resíduos sólidos urbanos em contextos de baixa conectividade.",
        "Desenvolveu estudo de caso aplicado à cidade da Beira, no âmbito do Trabalho de Conclusão de Curso.",
      ],
    },
  ],

  /* --------------------- Competências comportamentais --------------------- */
  softSkills: [
    {
      label: "Trabalho em equipa",
      text: "Colaboração em projectos académicos e actividades multidisciplinares",
    },
    {
      label: "Comunicação técnica",
      text: "Documentação clara, apresentações técnicas e relatórios estruturados",
    },
    {
      label: "Resolução de problemas",
      text: "Pensamento analítico, diagnóstico de falhas e tomada de decisão fundamentada",
    },
    {
      label: "Aprendizagem autónoma",
      text: "Capacidade de autoformação, adaptação a novas tecnologias e rápida assimilação",
    },
    {
      label: "Proatividade",
      text: "Iniciativa na identificação de melhorias e antecipação de necessidades",
    },
    {
      label: "Organização",
      text: "Planeamento, gestão do tempo e cumprimento de prazos em contextos exigentes",
    },
  ],

  /* -------------------------------- Idiomas ------------------------------- */
  languageHeaders: ["Língua", "Nível", "Descrição"],
  languages: [
    {
      language: "Português",
      level: "Fluente",
      description: "Língua nativa, comunicação oral e escrita a nível avançado",
    },
    {
      language: "Inglês",
      level: "Avançado",
      description:
        "Leitura técnica, escrita profissional e comunicação em contextos internacionais",
    },
    {
      language: "Sena",
      level: "Intermédio",
      description: "Comunicação oral do quotidiano em contexto regional",
    },
    {
      language: "Ndau",
      level: "Intermédio",
      description: "Compreensão oral e comunicação básica em contexto comunitário",
    },
  ],

  /* ------------------------ Certificações e conquistas -------------------- */
  certifications: [
    {
      label: "LQAS 2025",
      text: "Agente supervisor na Campanha Nacional de Erradicação da Poliomielite, reconhecido pela OMS.",
    },
    {
      label: "Monitor Independente de Qualidade",
      text: "Formação para monitor independente de qualidade, 2025.",
    },
    {
      label: "Linux / TCP-IP",
      text: "Formação auto-orientada em administração de sistemas Linux e redes TCP/IP.",
    },
  ],

  /* ------------------------- Informações adicionais ----------------------- */
  additional: [
    { label: "Disponibilidade", value: "Imediata, presencial ou remoto" },
    { label: "Mobilidade", value: "Disponível para deslocações" },
    {
      label: "Área de interesse",
      value: "Desenvolvimento de software, redes e suporte de TI",
    },
    { label: "Portfólio online", value: "tivane.kodeza.dev, projectos pessoais e académicos" },
  ],
};

export default pauloTivanePT;

// Instalar:  npm install docx pdfkit && npm install -D tsx typescript @types/node @types/pdfkit
// Executar:  npx tsx carta.ts
import { createWriteStream, writeFileSync } from "node:fs";
import PDFDocument from "pdfkit";
import { AlignmentType, Document, Packer, Paragraph, TextRun } from "docx";

const dados = {
  nome: "[Nome]",
  nomeCompleto: "[Nome completo]",
  morada: "[Bairro - Cidade]",
  telefone: "[Telefone]",
  email: "[E-mail]",
  destinatario: ["Gestor de Recursos Humanos", "[Cidade]"],
  data: "[Cidade], aos [dia] de [mês] de [ano]",
  cargo: "[Cargo]",
  curso: "[Curso]",
  escola: "[Instituição do ensino médio]",
  anoCurso: "[Ano]",
  licenciatura: "[Licenciatura]",
  universidade: "[Instituição do ensino superior]",
  interesses: "[Áreas de interesse]",
};

interface Bloco {
  texto: string; // o que estiver entre ** fica a negrito
  direita?: boolean;
  recuo?: boolean; // recuo na primeira linha
  antes?: number; // espaço antes, em pontos
}

const corpo = [
  `Dirijo-me a Vossa Excelência com esta carta de apresentação para apresentar-lhe minha candidatura para o cargo de **${dados.cargo}**, com o objetivo de poder fazer parte da sua equipe.`,
  `Como sou formado em ${dados.curso} no(a) ${dados.escola} e ainda estou a cursar o ${dados.anoCurso} ano de Licenciatura em ${dados.licenciatura} no(a) ${dados.universidade}, gostaria de ter a oportunidade de me aprofundar mais nessa área e de poder trabalhar junto com vocês.`,
  `Tenho muito interesse em ${dados.interesses}, portanto, para mim, este cargo representaria uma possibilidade de crescer profissionalmente e de me aprofundar numa área pela qual sou apaixonado.`,
  "Ao longo dos últimos anos da minha carreira e durante minhas experiências profissionais anteriores, tive a possibilidade de desenvolver habilidades operacionais e estratégicas, as quais gostaria de colocar à sua disposição hoje.",
  "Na esperança de que meu perfil tenha chamado a sua atenção, coloco-me à sua inteira disposição.",
];

// Conteúdo da carta
const blocos: Bloco[] = [
  ...[dados.nome, dados.morada, dados.telefone, dados.email].map((texto) => ({ texto })),
  ...dados.destinatario.map((texto, i) => ({ texto, direita: true, antes: i === 0 ? 12 : 0 })),
  { texto: dados.data, antes: 30 },
  { texto: `**Assunto: Candidatura ao cargo de ${dados.cargo}**`, antes: 45 },
  { texto: "Prezado(a) Gestor(a) de Recursos Humanos,", antes: 35 },
  ...corpo.map((texto, i) => ({ texto, recuo: true, antes: i === 0 ? 22 : 10 })),
  { texto: "Cordialmente,", antes: 28 },
  { texto: `**${dados.nomeCompleto}**` },
  { texto: dados.nome, antes: 30 },
];

const partes = (texto: string) =>
  texto
    .split("**")
    .map((t, i) => ({ t, negrito: i % 2 === 1 }))
    .filter((p) => p.t);

const MARGEM = { topo: 60, lado: 85 }; // pontos
const TAMANHO = 10;
const RECUO = 35;

function gerarPdf(caminho: string): void {
  const pdf = new PDFDocument({
    size: "A4",
    margins: { top: MARGEM.topo, bottom: MARGEM.topo, left: MARGEM.lado, right: MARGEM.lado },
  });
  pdf.pipe(createWriteStream(caminho));
  pdf.fontSize(TAMANHO);

  for (const bloco of blocos) {
    pdf.y += bloco.antes ?? 0;
    const lista = partes(bloco.texto);
    lista.forEach((p, i) => {
      pdf.font(p.negrito ? "Helvetica-Bold" : "Helvetica");
      const opcoes = {
        align: bloco.direita ? ("right" as const) : ("left" as const),
        indent: i === 0 && bloco.recuo ? RECUO : 0,
        continued: i < lista.length - 1,
      };
      pdf.text(p.t, opcoes);
    });
  }
  pdf.end();
}

async function gerarDocx(caminho: string): Promise<void> {
  const twips = (pontos: number) => pontos * 20;
  const doc = new Document({
    styles: { default: { document: { run: { font: "Arial", size: TAMANHO * 2 } } } },
    sections: [
      {
        properties: {
          page: {
            size: { width: 11906, height: 16838 }, // A4
            margin: {
              top: twips(MARGEM.topo),
              bottom: twips(MARGEM.topo),
              left: twips(MARGEM.lado),
              right: twips(MARGEM.lado),
            },
          },
        },
        children: blocos.map(
          (b) =>
            new Paragraph({
              alignment: b.direita ? AlignmentType.RIGHT : AlignmentType.LEFT,
              indent: b.recuo ? { firstLine: twips(RECUO) } : undefined,
              spacing: { before: twips(b.antes ?? 0) },
              children: partes(b.texto).map((p) => new TextRun({ text: p.t, bold: p.negrito })),
            }),
        ),
      },
    ],
  });
  writeFileSync(caminho, await Packer.toBuffer(doc));
}

async function main(): Promise<void> {
  gerarPdf("carta.pdf");
  await gerarDocx("carta.docx");
}

main().catch((erro) => {
  console.error(erro);
  process.exitCode = 1;
});

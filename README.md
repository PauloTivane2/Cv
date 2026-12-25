# Suite de Documentos de Candidatura — Multi-Template & Multi-Formato

Arquitectura modular em **TypeScript + Tailwind CSS** para gerar documentos profissionais de candidatura em **HTML**, **PDF (A4)** e **DOCX (Word)** a partir de um **perfil pessoal centralizado**, com suporte a fontes locais (**Chivo** e **Times New Roman**), nomenclatura padronizada sem ambiguidade (`src/utils/naming.ts`) e montagem de **Dossier de Candidatura** com anexos oficiais (BI e NUIT).

---

## Estrutura do Projecto

```text
Cv/
├── fonts/
│   ├── Chivo/                                 # Tipografia do CV
│   └── TimesNewRoman/                         # Tipografia formal 12pt (Declaração, Requerimento)
│
├── doc/
│   ├── skill.md                               # Regras obrigatórias de redacção, layout e nomenclatura
│   └── infos/                                 # Anexos oficiais reais (BI, NUIT) e referências
│
├── src/
│   ├── types/                                 # Interfaces de dados e contratos
│   │   ├── person.ts                          # Perfil pessoal único (BI, NUIT, morada, contactos)
│   │   ├── cv.ts
│   │   ├── carta.ts
│   │   ├── declaracao.ts
│   │   ├── requerimento.ts
│   │   ├── dossier.ts
│   │   └── template.ts
│   │
│   ├── data/                                  # Dados editáveis (desacoplados do layout)
│   │   ├── profile.ts                         # Single Source of Truth do candidato
│   │   ├── paulo-tivane.pt.ts                 # Dados do CV
│   │   ├── carta.pt.ts                        # Dados da Carta de Apresentação
│   │   ├── declaracao-honra.pt.ts             # Dados da Declaração sob Compromisso de Honra
│   │   ├── requerimento.pt.ts                 # Dados do Requerimento
│   │   ├── dossier.pt.ts                      # Ordem dos documentos e anexos no Dossier
│   │   └── index.ts
│   │
│   ├── utils/
│   │   ├── html.ts                            # Escape HTML e helpers visuais
│   │   └── naming.ts                          # Padrão oficial de nomes de entrada e saída
│   │
│   ├── templates/
│   │   ├── shared/                            # Shell HTML A4 e helpers de texto/DOCX
│   │   ├── cv/                                # Curriculum Vitae (HTML + DOCX)
│   │   ├── carta-apresentacao/                # Carta de Apresentação (HTML + DOCX)
│   │   ├── declaracao-honra/                  # Declaração sob Compromisso de Honra (HTML + DOCX)
│   │   ├── requerimento/                      # Requerimento formal (HTML + DOCX)
│   │   └── registry.ts                        # Registo central de templates
│   │
│   ├── styles/input.css                       # @font-face locais + directivas Tailwind
│   └── scripts/                               # Pipeline de build e montagem do dossier
│
└── dist/                                      # Saídas organizadas por documento
    ├── output.css
    ├── fonts/
    ├── cv/CV_Paulo_Tivane.{html,pdf,docx}
    ├── carta-apresentacao/Carta_Apresentacao_Paulo_Tivane.{html,pdf,docx}
    ├── declaracao-honra/Declaracao_Compromisso_Honra_Paulo_Tivane.{html,pdf,docx}
    ├── requerimento/Requerimento_Paulo_Tivane.{html,pdf,docx}
    └── dossier/
        ├── Dossier_Candidatura_Paulo_Tivane.pdf
        └── anexos/
            ├── BI_Paulo_Tivane.pdf
            └── NUIT_Paulo_Tivane.pdf
```

---

## Padrão de Nomenclatura de Ficheiros (Entrada e Saída)

Todo o projecto segue um padrão **determinístico, legível e sem ambiguidade**, implementado em `src/utils/naming.ts`:

- **Regra anti-numeração**: **nunca** adicionar prefixos ou sufixos numéricos (`01_`, `07_`, `08_`, `_v1`, `_final`, `_2`) salvo quando explicitamente pedido pelo utilizador ou exigido pelo concurso (suportado via parâmetro opt-in `order`).
- **ASCII puro**: sem acentos, sem espaços e sem caracteres especiais.

| Contexto | Padrão | Exemplos Correctos | Evitar |
|---|---|---|---|
| **Entrada — Dados (`src/data/`)** | `<documento>.<idioma>.ts` (`kebab-case`) | `carta.pt.ts`, `declaracao-honra.pt.ts`, `requerimento.pt.ts` | `01_carta.ts`, `Carta Final.ts` |
| **Entrada — Templates (`src/templates/`)** | `<documento>/` (`kebab-case`) | `cv/`, `carta-apresentacao/`, `declaracao-honra/`, `requerimento/` | `template_2/`, `Carta Apresentação/` |
| **Entrada — Novos anexos** | `<tipo>-<titular>.<ext>` (`kebab-case`) | `bi-paulo-tivane.pdf`, `nuit-paulo-tivane.pdf` | `07_NUIT_final.pdf`, `doc1.pdf` |
| **Saída — Documentos (`dist/<id>/`)** | `<TipoDocumento>_<Titular>[_<Contexto>][_<Idioma>].<ext>` | `CV_Paulo_Tivane.pdf`, `Carta_Apresentacao_Paulo_Tivane.docx`, `Declaracao_Compromisso_Honra_Paulo_Tivane.pdf`, `Requerimento_Paulo_Tivane.pdf` | `cv.pdf`, `08_Declaracao.pdf`, `carta_v2.pdf` |
| **Saída — Dossier e Anexos (`dist/dossier/`)** | `<TipoDocumento>_<Titular>.pdf` | `Dossier_Candidatura_Paulo_Tivane.pdf`, `BI_Paulo_Tivane.pdf`, `NUIT_Paulo_Tivane.pdf` | `07_NUIT_...pdf`, `merged.pdf` |

---

## Como Usar

### 1. Actualizar Dados
- **Dados pessoais partilhados** (nome, BI, NUIT, morada, contactos): edite `src/data/profile.ts`.
- **Conteúdo específico de cada documento**: edite `src/data/paulo-tivane.pt.ts`, `src/data/carta.pt.ts`, `src/data/declaracao-honra.pt.ts` ou `src/data/requerimento.pt.ts`.
- **Ordem do Dossier e anexos oficiais**: edite `src/data/dossier.pt.ts`.

### 2. Comandos de Compilação

| Comando | O que faz |
|---|---|
| `npm run build` | Compila **todos** os templates (`cv`, `carta-apresentacao`, `declaracao-honra`, `requerimento`) em HTML, PDF e DOCX |
| `npm run build:all` | Compila todos os templates **e** monta o `dist/dossier/Dossier_Candidatura_Paulo_Tivane.pdf` |
| `npm run build:cv` | Compila apenas o **CV** |
| `npm run build:carta` | Compila apenas a **Carta de Apresentação** |
| `npm run build:declaracao` | Compila apenas a **Declaração sob Compromisso de Honra** |
| `npm run build:requerimento` | Compila apenas o **Requerimento** |
| `npm run build:dossier` | Junta os PDFs gerados + anexos oficiais (BI, NUIT) num único PDF em `dist/dossier/` |
| `npm run build -- --only=cv,carta-apresentacao` | Compila um subconjunto arbitrário de templates |

---
name: Paulo Tivane - CV & Academic Writer (PT-PT)
description: >
  Diretrizes de redação, regras de projeto, convenção de nomenclatura de ficheiros e integridade
  dos templates em Português Europeu para os documentos de candidatura de Paulo Tivane (CV, Carta
  de Apresentação, Declaração sob Compromisso de Honra, Requerimento e Dossier), assegurando
  fidelidade absoluta ao layout A4 e geração multi-formato (HTML, PDF, DOCX).
version: 2.1.0
author: Paulo Babucho Issaca Tivane
tags:
  - paulo-tivane
  - cv-template
  - multi-template
  - naming-convention
  - writing
  - documentation
  - portuguese-europeu
---

# Paulo Tivane — Regras de Projeto e Diretrizes de Redação (PT-PT)

Este documento define as regras obrigatórias que qualquer Inteligência Artificial ou colaborador deve seguir ao trabalhar neste projeto, redigir ou atualizar os documentos de candidatura de **Paulo Babucho Issaca Tivane**, ou gerar documentação técnica associada.

---

## 1. Identidade e Perfil Profissional

- **Nome Completo**: Paulo Babucho Issaca Tivane
- **Qualificação**: Licenciado em Engenharia Informática (Universidade Zambeze — UniZambeze, Beira, Moçambique)
- **Áreas Nucleares**: Desenvolvimento de software, administração de sistemas (Linux, Windows), redes e comunicações (TCP/IP, LAN/WAN), bases de dados e inteligência artificial aplicada.
- **Portfólio & Presença Online**:
  - LinkedIn: `https://www.linkedin.com/in/paulo-babucho-issaca-tivane-542b24363` (deve ser sempre um link clicável)
  - Portfólio: `https://tivane.kodeza.dev` (deve ser sempre um link clicável)

---

## 2. Regra Fundamental: Integridade dos Templates e Tipografia

> [!IMPORTANT]
> **Orçamento Rígido de 2 Páginas A4 para o CV (210mm × 297mm)**:
> O currículo foi concebido milimetricamente para ocupar **exatamente duas páginas A4**. Qualquer alteração de texto, adição de cargos, habilidades ou projetos **NUNCA** pode empurrar conteúdo para uma terceira página nem desalinhar as grelhas.
> Se for necessário adicionar novas experiências ou detalhes, o texto deve ser sintetizado com concisão para manter o equilíbrio visual.

### Regras Estritas de Layout e Estilo:
1. **Tipografia Obrigatória por Tipo de Documento**:
   - **CV**: utilizar **sempre** a fonte local **Chivo** (`fonts/Chivo/`, classes `font-heading` e `font-body`).
   - **Documentos formais (Carta de Apresentação, Declaração sob Compromisso de Honra, Requerimento)**: utilizar a fonte local **Times New Roman** a **12pt** (`fonts/TimesNewRoman/`, classe `font-formal`).
   - **Proibido usar `Arial`**: toda a tipografia do projecto deve usar apenas as fontes locais oficiais (**Chivo** no CV e **Times New Roman** nos documentos formais).
2. **Contactos e Hiperligações**:
   - O LinkedIn e o Portfólio no CV devem ser **hiperligações ativas e clicáveis** (`<a href="..." target="_blank">` no HTML/PDF e `ExternalHyperlink` no Word).
3. **Alinhamento Justificado Obrigatório**:
   - **CV (Competências Comportamentais)**: o texto descritivo de cada competência no CV deve estar sempre com alinhamento **justificado** (`text-justify`).
   - **Requerimento, Declaração sob Compromisso de Honra e Carta de Apresentação**: todos os parágrafos do corpo devem estar sempre com alinhamento **justificado** (`text-justify` no HTML/PDF e `AlignmentType.JUSTIFIED` no DOCX).
4. **Desacoplamento entre Dados e Apresentação**:
   - Dados pessoais partilhados (nome, filiação, BI, NUIT, morada, contactos) pertencem **exclusivamente** a `src/data/profile.ts`.
   - Dados específicos de cada documento pertencem a `src/data/` (`paulo-tivane.pt.ts`, `carta.pt.ts`, `declaracao-honra.pt.ts`, `requerimento.pt.ts`, `dossier.pt.ts`).
   - Estruturas de apresentação pertencem a `src/templates/<documento>/{html,docx}/`, com utilitários comuns em `src/templates/shared/` e registo único em `src/templates/registry.ts`.
   - **Nunca** codificar dados biográficos diretamente dentro de ficheiros de template.
5. **Documentos Oficiais (BI, NUIT, Certificados)**:
   - Documentos emitidos pelo Estado não devem ser recriados como templates editáveis; integram o pipeline como anexos PDF originais combinados pelo `build-dossier.ts`.
6. **Multi-Formato Obrigatório**:
   - Qualquer evolução no projeto deve preservar a geração em **HTML**, **PDF** e **DOCX (Word)** em pastas separadas dentro de `dist/<documento>/` através de `npm run build` (e `npm run build:all` para incluir o dossier).

---

## 3. Padrão Obrigatório de Nomenclatura de Ficheiros (Entrada e Saída)

> [!IMPORTANT]
> **Proibição de Numeração Não Solicitada**:
> **Nunca** adicionar prefixos ou sufixos numéricos (`01_`, `07_`, `08_`, `_v1`, `_v2`, `_final`, `_novo`) em nomes de ficheiros de entrada ou saída, **salvo quando expressamente pedido pelo utilizador** ou exigido por um concurso específico (nesse caso, usar o parâmetro opt-in `order` de `src/utils/naming.ts`).

Todos os nomes de ficheiros devem ser **claros, sem ambiguidade, em ASCII puro** (sem acentos, sem espaços e sem caracteres especiais) e gerados através do utilitário central `src/utils/naming.ts`:

### 3.1 Ficheiros de Entrada (Código, Dados, Templates e Novos Anexos)
- **Formato**: `kebab-case` minúsculo em ASCII.
- **Dados**: `src/data/<documento>.<idioma>.ts` (ex.: `carta.pt.ts`, `declaracao-honra.pt.ts`, `requerimento.pt.ts`, `dossier.pt.ts`) e `src/data/profile.ts` para o perfil único.
- **Templates**: `src/templates/<documento>/{html,docx}/render.ts` (ex.: `cv/`, `carta-apresentacao/`, `declaracao-honra/`, `requerimento/`).
- **Novos anexos de entrada**: `<tipo>-<titular>.<ext>` (ex.: `bi-paulo-tivane.pdf`, `nuit-paulo-tivane.pdf`).

### 3.2 Ficheiros de Saída (`dist/<documento>/` e `dist/dossier/`)
- **Formato**: `<TipoDocumento>_<Nome_Titular>[_<Contexto>][_<Idioma>].<ext>` em `Title_Case` ASCII com *underscores* (preservando siglas como `CV`, `BI`, `NUIT`, `PT`, `EN`).
- **Exemplos oficiais**:
  - `dist/cv/CV_Paulo_Tivane.{html,pdf,docx}`
  - `dist/carta-apresentacao/Carta_Apresentacao_Paulo_Tivane.{html,pdf,docx}`
  - `dist/declaracao-honra/Declaracao_Compromisso_Honra_Paulo_Tivane.{html,pdf,docx}`
  - `dist/requerimento/Requerimento_Paulo_Tivane.{html,pdf,docx}`
  - `dist/dossier/Dossier_Candidatura_Paulo_Tivane.pdf`
  - `dist/dossier/anexos/BI_Paulo_Tivane.pdf`
  - `dist/dossier/anexos/NUIT_Paulo_Tivane.pdf`
- **Proibido na saída**: nomes genéricos ou ambíguos sem titular (ex.: `cv.pdf`, `carta.pdf`, `documento.pdf`) ou com numeração arbitrária (ex.: `07_NUIT_...pdf`, `08_Declaracao_...pdf`).

---

## 4. Idioma: Português Europeu Rigoroso (PT-PT)

Todo o conteúdo deve ser redigido exclusivamente em **Português Europeu formal**, adequado ao contexto institucional e profissional de Moçambique e internacional.

### Diretrizes Gramaticais e Ortográficas:
- **Ortografia Portuguesa**: Escrever palavras conforme o padrão de referência (ex.: *projecto*, *contacto*, *actividade*, *acção*, *óptimo*, *supervisão*, *equipa*, etc.).
- **Proibido Português do Brasil**: Não utilizar termos ou construções como *"usuário"*, *"tela"*, *"cadastrar"*, *"gerenciar"*, *"time"* (no sentido de equipa), gerúndios excessivos (*"está fazendo"*), ou colocações pronominais inadequadas.
- **Tom Formal e Técnico**: Claro, preciso, sóbrio e focado em competências práticas e realizações mensuráveis.
- **Termos Técnicos em Inglês**: Manter os termos universais da engenharia informática quando forem a convenção da indústria (ex.: *framework*, *backend*, *frontend*, *full-stack*, *Flutter*, *Docker*, *Next.js*, *Git*, *API*, *TCP/IP*). Evitar traduções forçadas ou artificiais.

---

## 5. Padrão de Redação para Entradas do Currículo

Ao escrever ou editar tópicos de experiência, formação ou projetos de Paulo Tivane:

1. **Estrutura por Tópicos**:
   - Utilizar marcadores com o símbolo padronizado do template (`✓`).
   - Cada tópico deve começar com um verbo de ação no pretérito perfeito ou substantivo de ação (ex.: *Concebeu*, *Desenvolveu*, *Actuou*, *Coordenou*, *Monitorizou*).
2. **Concisão e Impacto**:
   - Cada frase deve conter contexto, ação executada e tecnologia/resultado alcançado.
   - Eliminar enchimentos (*fluff*) e frases genéricas sem substância.
3. **Exemplo Correto**:
   - *✓ Concebeu uma plataforma mobile/web com suporte de Inteligência Artificial para mapeamento georreferenciado de resíduos sólidos urbanos em contextos de baixa conectividade.*
4. **Exemplo Incorreto**:
   - *✓ Foi responsável por ajudar a fazer um sistema muito bom que os usuários usavam para ver lixo.*

---

## 6. Eliminação de Padrões e Clichês de IA

Qualquer IA que atuar neste projeto está proibida de gerar expressões automáticas desprovidas de valor, tais como:
- *"É importante ressaltar/salientar que..."*
- *"No cenário atual da tecnologia..."*
- *"Em suma..."* ou *"Com certeza..."*
- *"Apaixonado por tecnologia e inovação..."* (preferir evidências objetivas de competência).

---

## 7. Documentação Académica e Técnica Complementar

Sempre que forem elaborados relatórios técnicos, artigos ou documentação associada aos projetos de Paulo Tivane (ex.: Trabalho de Conclusão de Curso do projeto **Txeneza**):
- **Norma APA 7.ª edição**: Seguir rigorosamente a formatação e normas de citação da APA 7.
- **Integridade de Fontes**: Nunca inventar referências bibliográficas, DOIs, ISBNs ou páginas inexistentes.
- **Subordinação**: Se houver qualquer dúvida ou conflito entre normas gerais de escrita académica e as regras do template do CV, **as regras do template do CV prevalecem sempre**.

---

## 8. Hierarquia de Prioridades em Caso de Conflito

1. **Preservação do Template do CV**: Garantir 2 páginas exatas, sem quebra de grelhas ou desalinhamento.
2. **Instrução Direta de Paulo Tivane**: Qualquer requisito específico do utilizador (incluindo pedidos explícitos de numeração de ficheiros).
3. **Padrão de Nomenclatura (`src/utils/naming.ts`)**: Nomes claros, sem ambiguidade e sem numeração não solicitada.
4. **Português Europeu (PT-PT)**: Conformidade ortográfica e sintática.
5. **Exatidão Técnica e Clareza**: Fidelidade às tecnologias e projetos reais.

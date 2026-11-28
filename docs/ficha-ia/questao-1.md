# Relatório de Transparência e Auditoria de IA Generativa

**Identificação da Questão:** Questão Prática Nº 1 (Catálogo de cursos, /cursos/[id])

**Estudante:** Hudson Batista Brandão

**R.A.:** 66818

**Ferramentas de IA Utilizadas:** [ ] ChatGPT [ ] GitHub Copilot [x] Claude [ ] Gemini [ ] Outra: ________

**Versão / Modelo Específico:** Claude Opus 5.5 (`claude-opus-5-5`), usado pelo Claude Code (sessão na nuvem e Remote Control no computador do aluno)

**Commit da questão:** `81c8229` em https://github.com/rhudsu/alex-jobs

## 1. Histórico completo de prompts enviados à IA

_Solicitações feitas ao Claude (Claude Code), em ordem cronológica. Foram enviadas junto com as fotos do enunciado e valem para as cinco questões, porque o código das cinco foi gerado na mesma conversa._

- **Prompt 1** (enviado com as fotos do enunciado):
  > Analise os documentos enviados, que contêm a proposta do trabalho, e levante todas as regras, os requisitos e os critérios de avaliação. A entrega será feita por um repositório no GitHub. Planeje como cada questão será desenvolvida, organizando em pastas separadas se forem independentes, usando React e seguindo arquitetura limpa, clean code e os padrões de projeto atuais. Antes de implementar, faça o planejamento completo: o desenho de cada tela, a divisão das pastas e um resumo de cada enunciado, explicando em poucas palavras o que cada exercício pede. Depois, responda às questões da ficha de documentação do uso de IA.

- **Prompt 2:**
  > Antes de iniciar a implementação, compare o planejamento com todas as propostas e requisitos do documento. Em seguida, teste de verdade: escreva testes unitários e valide criticamente se tudo funciona corretamente. Se encontrar erros, corrija-os.

- **Prompt 3 (refinamento/correção):**
  > Navegue por todas as telas e faça testes para garantir que está tudo correto. Faça uma análise crítica do código e refatore o que for necessário. Avalie, requisito por requisito, se a implementação cumpre os requisitos técnicos definidos pelo professor e atribua uma nota justificada ao trabalho.


## 2. Mapeamento de autoria no código fonte

Todo o código desta questão foi gerado pela IA. As contagens de linhas abaixo foram tiradas dos arquivos atuais do repositório.

| Tipo de bloco | Arquivo | Linhas |
| --- | --- | --- |
| Gerado integralmente pela IA | `app/cursos/[id]/not-found.js` | 1 a 14 |
| Gerado integralmente pela IA | `app/cursos/[id]/page.js` | 1 a 24 |
| Gerado integralmente pela IA | `app/cursos/layout.js` | 1 a 12 |
| Gerado integralmente pela IA | `app/cursos/layout.module.css` | 1 a 17 |
| Gerado integralmente pela IA | `app/cursos/page.js` | 1 a 10 |
| Gerado integralmente pela IA | `src/features/cursos/data/cursosRepository.js` | 1 a 34 |
| Gerado integralmente pela IA | `src/features/cursos/ui/DetalheCurso.js` | 1 a 23 |
| Gerado integralmente pela IA | `src/features/cursos/ui/DetalheCurso.module.css` | 1 a 18 |
| Gerado integralmente pela IA | `src/features/cursos/ui/SidebarCursos.js` | 1 a 48 |
| Gerado integralmente pela IA | `src/features/cursos/ui/SidebarCursos.module.css` | 1 a 78 |
| Gerado integralmente pela IA | `tests/cursos/CursoPage.test.js` | 1 a 55 |
| Gerado integralmente pela IA | `tests/cursos/SidebarCursos.test.js` | 1 a 57 |
| Gerado integralmente pela IA | `tests/cursos/cursosRepository.test.js` | 1 a 20 |
| Autoria 100% exclusiva do estudante | Nenhum arquivo até o momento | — |

**Descrição das alterações manuais:** nenhuma até o momento. O aluno revisou e validou o código gerado, sem editar linhas à mão.

## 3. Auditoria e justificativa técnica do estudante

**A IA cometeu erros de compilação ou sugeriu APIs legadas (ex.: Pages Router em vez de App Router)?** [ ] Sim [x] Não

Não houve erro de compilação, e a IA usou só o App Router (pasta `app/`), sem `getServerSideProps`, `useRouter` de `next/router` nem a pasta `pages/`. Um ponto de atenção foi a versão do Next.js: na 16 os `params` são uma Promise, então a IA escreveu `const { id } = await params;` em `app/cursos/[id]/page.js`, que é a forma atual. Acessar `params.id` direto, como no Next 13/14, daria aviso ou erro. A IA também desligou o `cacheComponents` em `next.config.mjs`, que o Next 16 liga por padrão, para as rotas seguirem o modelo clássico do App Router cobrado no enunciado.

Correções de comportamento durante a revisão (não eram erro de compilação): na barra lateral recolhida, o título do curso não era renderizado e o link perdia o nome acessível. A correção foi esconder o texto só visualmente (classe de leitor de tela) em `SidebarCursos.js`. Também foram adicionados `generateStaticParams` e `generateMetadata` em `app/cursos/[id]/page.js`, para cada curso mostrar o próprio título na aba do navegador.

**Prompts usados para capturar os parâmetros assíncronos:** os prompts gerais da seção 1. O pedido específico foi: `await params` em `app/cursos/[id]/page.js`.

**Como você validou que a solução gerada atende com rigor técnico aos requisitos do enunciado?**

- **`notFound()` disparando:** o teste `tests/cursos/CursoPage.test.js` chama a página com um ID inexistente e confirma que `notFound()` é chamado. No navegador, com o build de produção, abrir `/cursos/9` devolveu **status HTTP 404** e mostrou a página de `app/cursos/[id]/not-found.js`, com a barra lateral ainda visível (o layout aninhado continua).
- **Barra lateral sem perder o estado:** recolhi a barra em `/cursos/1`, naveguei até `/cursos/3` e ela continuou recolhida. Isso mostra que `app/cursos/layout.js` não é remontado na troca de curso (teste em `tests/cursos/SidebarCursos.test.js` e conferência no navegador).
- **Link com prefetch:** no teste de navegador, as requisições de `/cursos/2` e `/cursos/3` apareceram **antes do clique**, e a navegação aconteceu sem recarregar a página. Para provar isso, marquei uma variável em `window` antes do clique e ela continuava lá depois.
- **Testes:** `npm test` passa (82 testes no projeto todo), e `npm run lint` e `npm run build` rodam sem erros.

## 4. Evidências (prints)

Detalhe do curso com a barra lateral expandida:

![](../evidencias/q1-curso-detalhe.png)

Barra recolhida e mantida ao navegar para /cursos/3:

![](../evidencias/q1-barra-recolhida.png)

Curso inexistente (/cursos/9) com a página not-found:

![](../evidencias/q1-404.png)

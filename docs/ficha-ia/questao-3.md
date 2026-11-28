# Relatório de Transparência e Auditoria de IA Generativa

**Identificação da Questão:** Questão Prática Nº 3 (Dashboard com streaming, /dashboard)

**Estudante:** Hudson Batista Brandão

**R.A.:** 66818

**Ferramentas de IA Utilizadas:** [ ] ChatGPT [ ] GitHub Copilot [x] Claude [ ] Gemini [ ] Outra: ________

**Versão / Modelo Específico:** Claude Opus 5.5 (`claude-opus-5-5`), usado pelo Claude Code (sessão na nuvem e Remote Control no computador do aluno)

**Commit da questão:** `1c44ae0` em https://github.com/rhudsu/alex-jobs

## 1. Histórico completo de prompts enviados à IA

_Solicitações feitas ao Claude (Claude Code), em ordem cronológica. Valem para as cinco questões, porque o código das cinco foi gerado na mesma conversa._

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
| Gerado integralmente pela IA | `app/dashboard/loading.js` | 1 a 16 |
| Gerado integralmente pela IA | `app/dashboard/page.js` | 1 a 25 |
| Gerado integralmente pela IA | `src/features/dashboard/data/metricasService.js` | 1 a 23 |
| Gerado integralmente pela IA | `src/features/dashboard/ui/BlocoEvasao.js` | 1 a 39 |
| Gerado integralmente pela IA | `src/features/dashboard/ui/BlocoMetricas.js` | 1 a 25 |
| Gerado integralmente pela IA | `src/features/dashboard/ui/Dashboard.module.css` | 1 a 82 |
| Gerado integralmente pela IA | `src/features/dashboard/ui/SkeletonEvasao.js` | 1 a 18 |
| Gerado integralmente pela IA | `src/features/dashboard/ui/SkeletonMetricas.js` | 1 a 15 |
| Gerado integralmente pela IA | `src/features/dashboard/ui/formatar.js` | 1 a 5 |
| Gerado integralmente pela IA | `src/shared/lib/esperar.js` | 1 a 3 |
| Gerado integralmente pela IA | `tests/dashboard/dashboard.test.js` | 1 a 120 |
| Autoria 100% exclusiva do estudante | Nenhum arquivo até o momento | — |

**Descrição das alterações manuais:** nenhuma até o momento. O aluno revisou e validou o código gerado, sem editar linhas à mão.

## 3. Auditoria e justificativa técnica do estudante

**A IA cometeu erros de compilação ou sugeriu APIs legadas (ex.: Pages Router em vez de App Router)?** [ ] Sim [x] Não

Não houve erro de compilação nem API legada. A IA usou `Suspense` do React com Server Components e o arquivo `app/dashboard/loading.js` do App Router, sem `getServerSideProps`. Para o streaming funcionar, a rota usa `export const dynamic = "force-dynamic"`. Sem isso, o build poderia gerar a página estática e não haveria espera para mostrar.

**Prompts usados para a simulação assíncrona:** os prompts gerais da seção 1. O pedido específico foi: o atraso de 500 ms nas métricas (Bloco A) e de 3 s no relatório de evasão (Bloco B), feito com `src/shared/lib/esperar.js` em `src/features/dashboard/data/metricasService.js`.

**Como você validou que a solução gerada atende com rigor técnico aos requisitos do enunciado?**

- **Bloco A não espera o Bloco B:** em `app/dashboard/page.js`, a promessa do relatório lento é criada **antes** do `await` das métricas e passada sem `await` para `BlocoEvasao`, dentro de `<Suspense fallback={<SkeletonEvasao />}>`. Assim, as duas buscas correm em paralelo e só o Bloco B fica suspenso.
- **Confirmação visual no navegador:** com o build de produção, abri `/dashboard` e cronometrei. O Bloco A apareceu em cerca de **0,86 s**, enquanto o skeleton do Bloco B ainda estava na tela. O Bloco B chegou em cerca de **3,2 s**, substituindo o skeleton sem recarregar a página. Tirei três prints: só o `loading.js`, o Bloco A pronto com o skeleton do B, e os dois blocos prontos. Eles estão nos slides de apresentação.
- **Testes:** `tests/dashboard/dashboard.test.js` cobre os serviços, os skeletons e os blocos. `npm test` passa (82 testes no projeto todo), e lint e build rodam sem erros.

## 4. Evidências (prints)

Início da rota, só o loading.js:

![](../evidencias/q3-loading.png)

Bloco A pronto e skeleton do Bloco B:

![](../evidencias/q3-bloco-a-skeleton.png)

Os dois blocos prontos:

![](../evidencias/q3-final.png)

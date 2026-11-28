# Relatório de Transparência e Auditoria de IA Generativa

**Identificação da Questão:** Questão Prática Nº 5 (Portal com contexto e server-only, /portal)

**Estudante:** Hudson Batista Brandão

**R.A.:** 66818

**Ferramentas de IA Utilizadas:** [ ] ChatGPT [ ] GitHub Copilot [x] Claude [ ] Gemini [ ] Outra: ________

**Versão / Modelo Específico:** Claude Opus 5.5 (`claude-opus-5-5`), usado pelo Claude Code (sessão na nuvem e Remote Control no computador do aluno)

**Commit da questão:** `0df5091` em https://github.com/rhudsu/alex-jobs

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
| Gerado integralmente pela IA | `app/providers.js` | 1 a 36 |
| Gerado integralmente pela IA | `app/portal/page.js` | 1 a 15 |
| Gerado integralmente pela IA | `src/features/portal/data/comunicadosService.js` | 1 a 29 |
| Gerado integralmente pela IA | `src/features/portal/ui/BarraAcessibilidade.js` | 1 a 21 |
| Gerado integralmente pela IA | `src/features/portal/ui/MuralAvisos.js` | 1 a 24 |
| Gerado integralmente pela IA | `src/features/portal/ui/Portal.module.css` | 1 a 38 |
| Gerado integralmente pela IA | `tests/portal/portal.test.js` | 1 a 97 |
| Gerado integralmente pela IA | `tests/portal/serverOnly.test.js` | 1 a 14 |
| Gerado integralmente pela IA | `app/layout.js` (trecho da Q5: o `<Providers>` envolvendo o conteúdo) | 1 a 27 |
| Gerado integralmente pela IA | `app/globals.css` (trecho da Q5: seletores `data-contraste` e `data-fonte`) | 1 a 94 |
| Autoria 100% exclusiva do estudante | Nenhum arquivo até o momento | — |

**Descrição das alterações manuais:** nenhuma até o momento. O aluno revisou e validou o código gerado, sem editar linhas à mão.

## 3. Auditoria e justificativa técnica do estudante

**A IA cometeu erros de compilação ou sugeriu APIs legadas (ex.: Pages Router em vez de App Router)?** [ ] Sim [x] Não

Não houve erro de compilação nem API legada. O Context fica em `app/providers.js`, que é um Client Component (`"use client"`), e o `app/layout.js` (Server Component) envolve a aplicação com `<Providers>{children}</Providers>`. A IA não transformou o layout em Client Component, que seria o erro comum aqui.

**Prompts usados para os Server Components dentro dos Providers:** os prompts gerais da seção 1. O pedido específico foi: o padrão de `children`: o Provider é cliente, mas o que ele recebe como `children` continua sendo renderizado no servidor.

**Como os Server Components continuam no servidor:** `app/portal/page.js` é um Server Component assíncrono que lê os comunicados no servidor. Ele não importa o Context. Só a `BarraAcessibilidade` (Client Component) usa `useAcessibilidade()`. Como a página chega ao Provider como `children`, já renderizada, ela não vira Client Component.

**Como você provou a barreira `server-only`:**

- `src/features/portal/data/comunicadosService.js` começa com `import "server-only";`.
- Como prova, criei de propósito uma página cliente temporária (`app/teste-vazamento/page.js`) que importava esse serviço e rodei `npm run build`. O build **falhou** com a mensagem `'server-only' cannot be imported from a Client Component module`. O log completo está em [`docs/evidencias/q5-barreira-server-only.txt`](../evidencias/q5-barreira-server-only.txt). Depois apaguei a página de teste e o build voltou a passar.
- O teste `tests/portal/serverOnly.test.js` confere que a primeira linha do serviço é o `import "server-only"` e que importar o serviço fora do servidor gera erro.

**Como você validou que a solução gerada atende com rigor técnico aos requisitos do enunciado?**

- No navegador, os botões de alto contraste e fonte ampliada mudam a página toda (cores e tamanho da fonte), e os botões informam o estado com `aria-pressed`. Como o Provider fica no layout raiz, ele vale para todas as rotas.
- Os avisos confidenciais são lidos só no servidor. Se algum Client Component tentar importar o serviço, o build falha, como mostrado acima.
- **Testes:** `tests/portal/portal.test.js` cobre o Provider, a barra e o mural. `npm test` passa (82 testes no projeto todo), e lint e build rodam sem erros.

## 4. Evidências (prints)

Portal com as configurações padrão:

![](../evidencias/q5-portal-normal.png)

Portal com alto contraste e fonte ampliada:

![](../evidencias/q5-portal-contraste.png)

# Relatório de Transparência e Auditoria de IA Generativa

**Identificação da Questão:** Questão Prática Nº 2 (Painel de projetos, /projetos)

**Estudante:** Hudson Batista Brandão

**R.A.:** 66818

**Ferramentas de IA Utilizadas:** [ ] ChatGPT [ ] GitHub Copilot [x] Claude [ ] Gemini [ ] Outra: ________

**Versão / Modelo Específico:** Claude Opus 5.5 (`claude-opus-5-5`), usado pelo Claude Code (sessão na nuvem e Remote Control no computador do aluno)

**Commit da questão:** `97dfb52` em https://github.com/rhudsu/alex-jobs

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
| Gerado integralmente pela IA | `app/projetos/page.js` | 1 a 52 |
| Gerado integralmente pela IA | `app/projetos/page.module.css` | 1 a 3 |
| Gerado integralmente pela IA | `src/features/projetos/data/projetosStorage.js` | 1 a 23 |
| Gerado integralmente pela IA | `src/features/projetos/domain/areas.js` | 1 a 1 |
| Gerado integralmente pela IA | `src/features/projetos/domain/criarProjeto.js` | 1 a 3 |
| Gerado integralmente pela IA | `src/features/projetos/domain/filtrarProjetos.js` | 1 a 11 |
| Gerado integralmente pela IA | `src/features/projetos/domain/validarProjeto.js` | 1 a 35 |
| Gerado integralmente pela IA | `src/features/projetos/hooks/useFormularioProjeto.js` | 1 a 38 |
| Gerado integralmente pela IA | `src/features/projetos/hooks/useProjetos.js` | 1 a 30 |
| Gerado integralmente pela IA | `src/features/projetos/ui/FiltrosProjetos.js` | 1 a 24 |
| Gerado integralmente pela IA | `src/features/projetos/ui/FiltrosProjetos.module.css` | 1 a 27 |
| Gerado integralmente pela IA | `src/features/projetos/ui/FormProjeto.js` | 1 a 68 |
| Gerado integralmente pela IA | `src/features/projetos/ui/FormProjeto.module.css` | 1 a 15 |
| Gerado integralmente pela IA | `src/features/projetos/ui/ListaProjetos.js` | 1 a 38 |
| Gerado integralmente pela IA | `src/features/projetos/ui/ListaProjetos.module.css` | 1 a 29 |
| Gerado integralmente pela IA | `src/shared/ui/CampoFormulario.js` | 1 a 26 |
| Gerado integralmente pela IA | `src/shared/ui/CampoFormulario.module.css` | 1 a 30 |
| Gerado integralmente pela IA | `tests/projetos/ProjetosPage.test.js` | 1 a 147 |
| Gerado integralmente pela IA | `tests/projetos/dominio.test.js` | 1 a 69 |
| Gerado integralmente pela IA | `tests/projetos/persistencia.test.js` | 1 a 48 |
| Autoria 100% exclusiva do estudante | Nenhum arquivo até o momento | — |

**Descrição das alterações manuais:** nenhuma até o momento. O aluno revisou e validou o código gerado, sem editar linhas à mão.

## 3. Auditoria e justificativa técnica do estudante

**A IA cometeu erros de compilação ou sugeriu APIs legadas (ex.: Pages Router em vez de App Router)?** [ ] Sim [x] Não

Não houve erro de compilação nem API legada. A página é um Client Component (`"use client"` em `app/projetos/page.js`) e usa `useState`, `useEffect` e `useMemo`. O `localStorage` só é lido dentro do `useEffect` (`src/features/projetos/hooks/useProjetos.js`), porque ele não existe no servidor. Ler no corpo do componente quebraria a hidratação.

**Erro de lógica encontrado na revisão (corrigido):** na primeira versão, o erro de validação aparecia no `onBlur` do campo. Ao sair do campo clicando direto em "Cadastrar", a mensagem de erro surgia, empurrava o botão para baixo e **o clique se perdia**. A correção foi marcar o campo como "tocado" na primeira digitação (`useFormularioProjeto.js`) e remover o `onBlur` de `FormProjeto.js`. Um teste de regressão foi adicionado em `tests/projetos/ProjetosPage.test.js`.

**Prompts usados para as validações de acessibilidade:** os prompts gerais da seção 1. O pedido específico foi: `aria-invalid`, `aria-describedby` ligado à mensagem de erro e foco no primeiro campo inválido.

**Como você validou que a solução gerada atende com rigor técnico aos requisitos do enunciado?**

- **Acessibilidade:** os testes conferem que o campo com erro recebe `aria-invalid="true"` e que o `aria-describedby` aponta para o id da mensagem de erro (`src/shared/ui/CampoFormulario.js`). No navegador, o erro aparece em tempo real ao digitar, enviar o formulário vazio marca todos os campos e o foco vai para o primeiro campo inválido.
- **Array de dependências do `useMemo`:** em `app/projetos/page.js` a lista filtrada depende de `[projetos, busca, areaFiltro]`. Para provar que a memorização funciona, um teste em `tests/projetos/ProjetosPage.test.js` espiona a função `filtrarProjetos`: digitar no formulário de cadastro **não** chama a filtragem de novo, e digitar na busca chama. Outros testes cadastram projetos e trocam a área, e conferem que a lista na tela acompanha. O `npm run lint` (regra `react-hooks/exhaustive-deps`) não aponta dependência faltando. A lógica do filtro fica separada em `src/features/projetos/domain/filtrarProjetos.js`, com testes próprios em `tests/projetos/dominio.test.js`.
- **Persistência:** `tests/projetos/persistencia.test.js` confere a gravação e a leitura no `localStorage`. No navegador, os projetos continuaram na lista depois de recarregar a página.
- **Testes:** `npm test` passa (82 testes no projeto todo), e lint e build rodam sem erros.

## 4. Evidências (prints)

Erros de validação com borda vermelha:

![](../evidencias/q2-erro-validacao.png)

Lista com 2 projetos filtrada pelo nome:

![](../evidencias/q2-lista-filtrada.png)

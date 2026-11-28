# Relatório de Transparência e Auditoria de IA Generativa

**Identificação da Questão:** Questão Prática Nº 4 (Ouvidoria com Server Action, /ouvidoria)

**Estudante:** Hudson Batista Brandão

**R.A.:** 66818

**Ferramentas de IA Utilizadas:** [ ] ChatGPT [ ] GitHub Copilot [x] Claude [ ] Gemini [ ] Outra: ________

**Versão / Modelo Específico:** Claude Opus 5.5 (`claude-opus-5-5`), usado pelo Claude Code (sessão na nuvem e Remote Control no computador do aluno)

**Commit da questão:** `3849d27` em https://github.com/rhudsu/alex-jobs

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
| Gerado integralmente pela IA | `app/ouvidoria/page.js` | 1 a 31 |
| Gerado integralmente pela IA | `src/features/ouvidoria/application/registrarManifestacao.js` | 1 a 27 |
| Gerado integralmente pela IA | `src/features/ouvidoria/data/manifestacoesRepository.js` | 1 a 26 |
| Gerado integralmente pela IA | `src/features/ouvidoria/domain/manifestacao.js` | 1 a 24 |
| Gerado integralmente pela IA | `src/features/ouvidoria/ui/BotaoEnviar.js` | 1 a 14 |
| Gerado integralmente pela IA | `src/features/ouvidoria/ui/FormOuvidoria.js` | 1 a 59 |
| Gerado integralmente pela IA | `src/features/ouvidoria/ui/MuralManifestacoes.js` | 1 a 32 |
| Gerado integralmente pela IA | `src/features/ouvidoria/ui/Ouvidoria.module.css` | 1 a 80 |
| Gerado integralmente pela IA | `src/shared/lib/formatarData.js` | 1 a 4 |
| Gerado integralmente pela IA | `tests/ouvidoria/ouvidoria.test.js` | 1 a 208 |
| Autoria 100% exclusiva do estudante | Nenhum arquivo até o momento | — |

**Descrição das alterações manuais:** nenhuma até o momento. O aluno revisou e validou o código gerado, sem editar linhas à mão.

## 3. Auditoria e justificativa técnica do estudante

**A IA cometeu erros de compilação ou sugeriu APIs legadas (ex.: Pages Router em vez de App Router)?** [ ] Sim [x] Não

Não houve erro de compilação nem API legada. A IA não usou rota de API (`pages/api`) nem `fetch` manual. A Server Action é declarada dentro de `app/ouvidoria/page.js`, com `"use server"`, como o enunciado pede. No cliente, a IA usou `useActionState`, que é a API atual do React 19 (o antigo `useFormState` de `react-dom` foi substituído por ela).

**Erro encontrado e corrigido (no teste, não no app):** no computador do aluno, um teste do formulário falhou de forma intermitente. Depois do erro do servidor, o React recria o campo Mensagem (ele tem uma `key` para receber o texto devolvido), e o teste continuava olhando o campo antigo. A correção foi buscar o campo de novo dentro do `vi.waitFor` em `tests/ouvidoria/ouvidoria.test.js`.

**Prompts usados para desenhar a Server Action:** os prompts gerais da seção 1. O pedido específico foi: a action no `page.js`, a validação no servidor (mensagem com no mínimo 10 caracteres), o `revalidatePath("/ouvidoria")` e o botão com `useFormStatus`.

**Estratégia para evitar o recarregamento clássico da página:** o formulário passa a Server Action para o `action` do `<form>` através do `useActionState` (`src/features/ouvidoria/ui/FormOuvidoria.js`). Com o JavaScript carregado, o React intercepta o envio e chama a action por baixo dos panos, sem navegar. Depois, o `revalidatePath("/ouvidoria")` faz o servidor mandar o mural atualizado, que o React encaixa na página já aberta. O botão (`BotaoEnviar.js`) usa `useFormStatus` para mostrar "Registrando manifestação..." enquanto espera.

**Como você validou que a solução gerada atende com rigor técnico aos requisitos do enunciado?**

- **Sem recarregar:** no navegador, marquei uma variável em `window` antes de enviar e ela continuava lá depois que a manifestação apareceu no mural. Se a página tivesse recarregado, a variável teria sumido.
- **Validação no servidor:** enviei uma mensagem curta e o erro voltou do servidor, ligado ao campo por `aria-describedby`, mantendo o texto digitado. A regra fica em `src/features/ouvidoria/domain/manifestacao.js`, com limites de tamanho também para nome e mensagem.
- **Sem JavaScript:** com o JavaScript desligado, o formulário ainda funciona como um envio comum, porque o `action` é uma Server Action.
- **Testes:** `tests/ouvidoria/ouvidoria.test.js` cobre a validação, a action e o formulário. `npm test` passa (82 testes no projeto todo), e lint e build rodam sem erros.

## 4. Evidências (prints)

Erro de validação vindo do servidor:

![](../evidencias/q4-erro-servidor.png)

Botão desabilitado durante o envio:

![](../evidencias/q4-enviando.png)

Manifestação registrada e exibida no mural:

![](../evidencias/q4-sucesso.png)

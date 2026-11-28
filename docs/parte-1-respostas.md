# Parte I — Questões objetivas

Gabarito com justificativa de cada alternativa, conforme a documentação do Next.js (App Router).

| Questão | Resposta | Alternativa |
| --- | --- | --- |
| 1 | **B** | page.js (ou page.tsx) |
| 2 | **A** | "use client"; |
| 3 | **B** | Link importado de next/link |
| 4 | **C** | loading.js (ou loading.tsx) |
| 5 | **A** | "use server"; |

## Questão 1 — Resposta B: page.js (ou page.tsx)

No App Router, uma pasta dentro de `app/` só vira rota pública quando contém um arquivo `page.js`. É ele que define a interface principal daquele segmento.

- A) `index.html` não é convenção do App Router; o HTML é gerado pelo framework.
- C) `route.config.js` não existe. O arquivo especial `route.js` cria um endpoint de API, não uma página.
- D) `screen.jsx` não é nome reservado.

Neste projeto: `app/cursos/[id]/page.js`, `app/projetos/page.js`, `app/dashboard/page.js`, `app/ouvidoria/page.js` e `app/portal/page.js`.

## Questão 2 — Resposta A: "use client";

Componentes dentro de `app/` são Server Components por padrão. Hooks de estado e efeito, como `useState` e `useEffect`, só rodam no navegador, então o arquivo precisa começar com a diretiva `"use client"`, que marca a fronteira entre servidor e cliente.

- B) `"use server"` marca Server Functions (Server Actions), o oposto.
- C) e D) não são diretivas do React nem do Next.js.

Neste projeto: `app/projetos/page.js` começa com `"use client"` porque usa `useState`, `useEffect` e `useMemo`.

## Questão 3 — Resposta B: Link importado de next/link

O componente `Link` do `next/link` faz a navegação no próprio cliente, sem recarregar o documento, e pré-carrega em segundo plano as rotas dos links visíveis (prefetching).

- A) A tag `a` comum, sem interceptação, faz recarga completa da página.
- C) `Navigate` é do React Router, outra biblioteca, e serve para redirecionar, não para criar links.
- D) `Anchor` não existe em `next/router`, e esse pacote é do Pages Router.

Neste projeto: a barra lateral de `/cursos` usa `Link` com `prefetch={true}`.

## Questão 4 — Resposta C: loading.js (ou loading.tsx)

O arquivo reservado `loading.js` é envolvido automaticamente pelo Next.js num limite de `Suspense` em volta do `page.js` do mesmo segmento. Ele aparece na hora em que a rota é pedida, enquanto os dados assíncronos do servidor ainda carregam.

- A), B) e D) não são arquivos reservados do App Router.

Neste projeto: `app/dashboard/loading.js` mostra "Carregando dashboard..." com os esqueletos.

## Questão 5 — Resposta A: "use server";

A diretiva `"use server"` marca uma função assíncrona como Server Function (Server Action). Ela roda só no servidor e pode ser chamada por formulários ou botões. Pode ficar no topo do arquivo, valendo para todas as funções exportadas, ou na primeira linha dentro da função.

- B), C) e D) não são diretivas do React nem do Next.js.

Neste projeto: `app/ouvidoria/page.js` declara `enviarManifestacao` com `"use server"` dentro da função.

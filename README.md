# Questões Práticas de Programação Web (Next.js)

Aplicação Next.js com App Router em que cada questão prática da Parte II é uma rota dentro de `app/`.

## Como rodar

Requer Node.js 20.9 ou mais novo.

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

Outros comandos: `npm run build`, `npm start`, `npm run lint` e `npm test`.

## Mapa das questões

| Questão | Rota | Arquivos exigidos |
| --- | --- | --- |
| 1. Catálogo Acadêmico | `/cursos/[id]` | `app/cursos/layout.js`, `app/cursos/[id]/page.js` |
| 2. Gestão de Projetos | `/projetos` | `app/projetos/page.js` |
| 3. Dashboard Analítico | `/dashboard` | `app/dashboard/page.js`, `app/dashboard/loading.js` |
| 4. Mural de Ouvidoria | `/ouvidoria` | `app/ouvidoria/page.js` |
| 5. Portal de Comunicados | `/portal` | `app/portal/page.js`, `app/providers.js` |

## Arquitetura

Os arquivos de `app/` ficam nos caminhos exigidos pelo enunciado e só cuidam da rota. A lógica fica em `src/`, separada por funcionalidade:

```
src/
├─ features/<funcionalidade>/
│  ├─ domain/   regras puras, sem React
│  ├─ data/     origem dos dados (catálogo, localStorage, memória, server-only)
│  ├─ hooks/    estado e efeitos de tela
│  └─ ui/       componentes visuais
└─ shared/      componentes e utilitários usados por mais de uma questão
```

| Camada | Pode importar |
| --- | --- |
| `domain` | nada |
| `data` | `domain` |
| `hooks` | `domain`, `data` |
| `ui` | `domain`, `hooks`, `shared` |
| `app` | tudo acima |

O atalho `@/` aponta para `src/` e `@app/` aponta para `app/` (ver `jsconfig.json`).

## Testes

Testes unitários com Vitest e Testing Library ficam em `tests/`, uma pasta por questão. Rode com `npm test`.

A evidência de que o `server-only` barra o import do serviço da Questão 5 num Client Component está em `docs/evidencias/q5-barreira-server-only.txt`.

## Configuração do Next.js

O projeto usa Next.js 16. O `create-next-app` dessa versão liga `cacheComponents` por padrão, que muda o modelo de cache e de prefetch. Ele foi desligado em `next.config.mjs` para que as rotas sigam o comportamento clássico do App Router cobrado no enunciado: `loading.js`, `Suspense`, `<Link prefetch>` e `revalidatePath`.

## Documentação de uso de IA e respostas

Tudo o que é documentação da entrega fica dentro de `docs/`:

- [`docs/ficha-ia/`](docs/ficha-ia/README.md): as fichas de uso de IA, uma por questão prática: `questao-1.md`, `questao-2.md`, `questao-3.md`, `questao-4.md` e `questao-5.md`.
- [`docs/parte-1-respostas.md`](docs/parte-1-respostas.md): as respostas da Parte I (questões objetivas), com a justificativa de cada uma.
- [`docs/evidencias/`](docs/evidencias/q5-barreira-server-only.txt): o log de build que comprova a barreira `server-only` da Questão 5.

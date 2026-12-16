# clone-tabnews-ia

Clone do [TabNews](https://www.tabnews.com.br), um site de conteúdo e discussão sobre tecnologia.

## Estado atual

Uma única página "em construção", com confete e o total de conteúdos publicados no TabNews (lido de `https://www.tabnews.com.br/api/v1/contents`, cabeçalho `x-pagination-total-rows`, cache de 10 minutos). Há testes de integração com Vitest em `tests/`.

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Vitest 4, ESLint 9, Prettier 3 e npm. Node.js 20.9 ou superior (por isso o Vitest não pode passar da versão 4).

## Estrutura

```
app/                     código da aplicação (App Router)
  layout.tsx             layout raiz, fonte e metadados
  page.tsx               página inicial
  confetti-rain.tsx      animação de confete (componente de cliente)
  tabnews.ts             consulta à API do TabNews
  globals.css            Tailwind e tokens de cor (claro e escuro)
tests/                   testes do Vitest
.agents/skills/          skills de agentes instaladas no projeto (não edite)
.claude/
  skills/                links para cada skill de .agents/skills/, onde o Claude Code as encontra
  settings.json          hooks do Claude Code
  hooks/                 scripts dos hooks (lembrete da skill de React)
skills-lock.json         origem e versão de cada skill instalada
AGENTS.md                instruções para agentes (CLAUDE.md só importa este arquivo)
.husky/pre-commit        roda lint-staged (.lintstagedrc.mjs) a cada commit
.github/                 workflows de lint e testes em PRs e Dependabot das actions
eslint.config.mjs        guardrails do lint
vitest.config.mts        configuração dos testes
next.config.ts           configuração do Next.js
```

O alias `@/*` aponta para a raiz do projeto.

## Comandos

```bash
npm run dev            # desenvolvimento em http://localhost:3000
npm run lint           # ESLint
npm run lint:fix       # ESLint com correção automática
npm run format         # Prettier
npm run format:check   # confere a formatação
npm test               # build de produção e testes
```

Antes de dar uma mudança por concluída, rode `npm run lint`, `npm run format:check` e `npm test`.

Não pule o gancho de pre-commit (`git commit --no-verify` ou `HUSKY=0`). As actions do GitHub ficam fixadas por SHA, com a versão num comentário. Não troque por tags como `@v7`.

## Lint

Toda regra é `error` e o lint precisa passar sem nenhum problema.

- Corrija a causa apontada pela mensagem. Não suprima regras.
- Não afrouxe limiares nem desligue regras em `eslint.config.mjs` sem combinar antes.

Camadas que o lint impõe:

- **Rotas** (`page`, `layout`, `route` etc. em `app/`) podem importar componentes e infraestrutura.
- **Componentes** (demais `.tsx`) não importam infraestrutura nem rotas, não chamam `fetch`, não leem `process.env` fora de `NEXT_PUBLIC_*` e não importam módulos do Node.js.
- **Infraestrutura** (demais `.ts` de `app/`, `infra/`, `lib/` e `models/`) não importa UI.

## Convenções

- Textos da interface e documentação em português do Brasil.
- Todos os arquivos e codigo devem ser em inglês.
- Server Components por padrão. Use `"use client"` só onde houver interatividade.
- Estilos com classes do Tailwind e cores pelos tokens de `app/globals.css` (`bg-ground`, `text-ink` etc.).

- **Obrigatório:** antes de criar, editar ou revisar qualquer arquivo `.tsx`, `.jsx` ou `.ts`, invoque a skill `vercel-react-best-practices` (ferramenta Skill), leia as regras que se aplicam e confira a mudança com elas. Citar a skill de memória ou ler só o índice não conta.

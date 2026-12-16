# clone-tabnews-ia

## Objetivo

Fazer um clone do [TabNews](https://www.tabnews.com.br), um site de conteúdo e discussão sobre tecnologia.

## Estado atual

Há uma única página, "em construção", com confete ao carregar, o total de conteúdos publicados no TabNews e um link para o site oficial. O total vem de `https://www.tabnews.com.br/api/v1/contents` (cabeçalho `x-pagination-total-rows`, só publicações raiz, sem comentários), com cache de 10 minutos.

Ainda não existem banco de dados, autenticação, criação de posts, comentários, lista de publicações, API própria nem testes automatizados.

## Stack

- Next.js 16.5.2 (App Router, Turbopack)
- React 19.2.4
- TypeScript
- Tailwind CSS 4 (CSS embutido no HTML via `experimental.inlineCss`)
- react-confetti
- ESLint 9 com `@eslint/js` (recomendado), `eslint-config-next`, `eslint-config-prettier` e os plugins de guardrail (veja "Lint")
- Prettier 3 (configuração padrão)
- Husky e lint-staged (gancho de pre-commit)
- npm
- Node.js 20.9 ou superior

## Estrutura

```
app/
  layout.tsx          layout raiz, fonte dos títulos (Bricolage Grotesque) e metadados
  page.tsx            página inicial
  confetti-rain.tsx   animação de confete (componente de cliente)
  tabnews.ts          consulta à API pública do TabNews
  globals.css         Tailwind, variáveis de cor (claro e escuro) e tema
  icon.svg            favicon
public/               arquivos estáticos (vazia e fora do git)
next.config.ts        configuração do Next.js
postcss.config.mjs    plugin do Tailwind
eslint.config.mjs     configuração do ESLint (guardrails)
.prettierignore       arquivos que o Prettier não formata
.lintstagedrc.mjs     comandos do lint-staged por tipo de arquivo
.husky/pre-commit     roda o lint-staged antes de cada commit
.github/workflows/    GitHub Actions (lint.yml: ESLint e Prettier em pull requests)
.github/dependabot.yml  atualização semanal das actions fixadas por SHA
.agents/skills/       skills de agentes (com link em .claude/skills/)
skills-lock.json      origem e versão das skills instaladas
```

O alias `@/*` aponta para a raiz do projeto.

## Comandos

```bash
npm install                        # instala as dependências
npm run dev                        # desenvolvimento em http://localhost:3000
npm run dev -- -H 127.0.0.1        # idem, acessível só nesta máquina
npm run lint                       # ESLint (guardrails, todas as regras como erro)
npm run lint:fix                   # ESLint com correção automática
npm run format                     # formata tudo com Prettier
npm run format:check               # confere a formatação sem alterar
npm run build                      # build de produção
npm start                          # serve o build
npm audit                          # vulnerabilidades das dependências
```

Antes de dar uma mudança por concluída, rode `npm run lint`, `npm run format:check` e `npm run build`.

No commit, o gancho do Husky (`.husky/pre-commit`) roda o lint-staged só nos arquivos preparados. Em JS e TS, roda os guardrails com `eslint --fix --max-warnings=0` e depois `prettier --write`. Nos demais arquivos, roda `prettier --write --ignore-unknown`. O que for corrigido automaticamente entra no commit. Se sobrar qualquer erro de lint, o commit é bloqueado e os arquivos voltam ao estado anterior. Não use `git commit --no-verify` (nem `HUSKY=0`) para pular os guardrails.

Em todo pull request, o workflow `.github/workflows/lint.yml` roda `npm run lint` e `npm run format:check` no projeto inteiro, com a versão do Node.js definida em `engines.node`. O PR só está pronto quando esse check passa.

As actions do workflow são fixadas pelo SHA do commit, com a versão num comentário (`uses: actions/checkout@<sha> # v7.0.1`), para que uma tag movida não troque o código que roda. Não volte para tags como `@v7`. O Dependabot (`.github/dependabot.yml`) abre toda semana um PR único com as atualizações das actions.

## Lint

O ESLint é a barreira objetiva contra regressões: toda regra está como `error`, nunca `warn` (os avisos de configurações herdadas viram erro no fim de `eslint.config.mjs`). O lint precisa passar sem nenhum problema.

O que ele cobre:

- **Complexidade:** `complexity` (10), `max-depth` (3), `max-lines-per-function` (80), `max-params` (3), `max-nested-callbacks` (3) e o conjunto recomendado do `eslint-plugin-sonarjs`, com complexidade cognitiva (10), duplicação de strings e funções e expressões booleanas longas.
- **Segurança:** `eslint-plugin-security`, `eslint-plugin-no-secrets` (segredos no código), `no-eval` e afins, e `react/no-danger` contra HTML perigoso.
- **Imports:** `import/no-cycle` contra dependências circulares e `import/order` (imports agrupados por origem e em ordem alfabética, sem linha em branco entre os grupos) e uma linha em branco depois do último import.
- **Camadas** (`eslint-plugin-boundaries`): os arquivos são classificados em _rota_ (`page`, `layout`, `route` etc. em `app/`), _componente_ (demais `.tsx` de `app/` e `components/`) e _infraestrutura_ (demais `.ts` de `app/`, `infra/`, `lib/` e `models/`). Rotas podem importar componentes e infraestrutura. Componentes não importam infraestrutura nem rotas. Infraestrutura não importa UI.
- **Componentes** (podem virar Client Components): não chamam `fetch`, não leem `process.env` fora de `NEXT_PUBLIC_*` e não importam módulos do Node.js nem `server-only`.
- **TypeScript com checagem de tipos:** sem `any`, sem `as any` nem `as unknown as`, sem `!` de não nulo, `@ts-ignore` e `@ts-nocheck` proibidos, `@ts-expect-error` só com descrição, e promessas tratadas (`no-floating-promises`, `no-misused-promises`, `await-thenable` e regras `no-unsafe-*`).
- **Next.js e React:** regras oficiais do `@next/next`, `react-hooks/rules-of-hooks` e `react-hooks/exhaustive-deps`.
- **Testes:** ainda sem plugin, porque o projeto não tem test runner. Ao adotar Jest ou Vitest, adicione o plugin correspondente.

Política de correção:

- Corrija a causa apontada pela mensagem. Não suprima regras.
- Um `eslint-disable` só é aceito quando é a única saída, vale para a menor área possível (de preferência `eslint-disable-next-line <regra>`) e traz a justificativa depois de `--`, por exemplo `// eslint-disable-next-line no-console -- log exigido pelo script de migração`. O lint barra comentários sem descrição, desativações sem regra nomeada e desativações que não desativam nada.
- Não afrouxe limiares nem desligue regras em `eslint.config.mjs` para fazer o lint passar sem combinar antes.

## Convenções

- Textos da interface e documentação em português do Brasil.
- Todos os arquivos devem ser em inglês.
- Componentes são Server Components por padrão. Use `"use client"` só onde houver interatividade, como em `app/confetti-rain.tsx`.
- Estilos com classes do Tailwind. Cores pelos tokens de `app/globals.css` (`bg-ground`, `text-ink` etc.), que já cobrem o modo escuro.
- Uma única fonte web (`font-display`, em títulos e números). O texto usa a fonte do sistema.
- **Obrigatório:** antes de criar, editar ou revisar qualquer arquivo `.tsx`, `.jsx` ou `.ts`, invoque a skill `vercel-react-best-practices` (ferramenta Skill), leia as regras que se aplicam e confira a mudança com elas. Citar a skill de memória ou ler só o índice não conta. O hook em `.claude/settings.json` lembra disso.

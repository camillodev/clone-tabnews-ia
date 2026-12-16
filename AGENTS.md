# clone-tabnews-ia

## Objetivo

Fazer um clone do [TabNews](https://www.tabnews.com.br), um site de conteúdo e discussão sobre tecnologia.

## Estado atual

Há uma única página, "em construção", com confete ao carregar, o total de conteúdos publicados no TabNews e um link para o site oficial. O total vem de `https://www.tabnews.com.br/api/v1/contents` (cabeçalho `x-pagination-total-rows`, só publicações raiz, sem comentários), com cache de 10 minutos.

Ainda não existem banco de dados, autenticação, criação de posts, comentários, lista de publicações, API própria nem testes automatizados.

## Stack

- Next.js 16.2.12 (App Router, Turbopack)
- React 19.2.4
- TypeScript
- Tailwind CSS 4 (CSS embutido no HTML via `experimental.inlineCss`)
- react-confetti
- ESLint 9 com `eslint-config-next`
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
eslint.config.mjs     configuração do ESLint
.agents/skills/       skills de agentes (com link em .claude/skills/)
skills-lock.json      origem e versão das skills instaladas
```

O alias `@/*` aponta para a raiz do projeto.

## Comandos

```bash
npm install                        # instala as dependências
npm run dev                        # desenvolvimento em http://localhost:3000
npm run dev -- -H 127.0.0.1        # idem, acessível só nesta máquina
npm run lint                       # ESLint
npm run build                      # build de produção
npm start                          # serve o build
npm audit                          # vulnerabilidades das dependências
```

Antes de dar uma mudança por concluída, rode `npm run lint` e `npm run build`.

## Convenções

- Textos da interface e documentação em português do Brasil.
- Todos os arquivos devem ser em inglês.
- Componentes são Server Components por padrão. Use `"use client"` só onde houver interatividade, como em `app/confetti-rain.tsx`.
- Estilos com classes do Tailwind. Cores pelos tokens de `app/globals.css` (`bg-ground`, `text-ink` etc.), que já cobrem o modo escuro.
- Uma única fonte web (`font-display`, em títulos e números). O texto usa a fonte do sistema.
- **Obrigatório:** antes de criar, editar ou revisar qualquer arquivo `.tsx`, `.jsx` ou `.ts`, invoque a skill `vercel-react-best-practices` (ferramenta Skill), leia as regras que se aplicam e confira a mudança com elas. Citar a skill de memória ou ler só o índice não conta. O hook em `.claude/settings.json` lembra disso.


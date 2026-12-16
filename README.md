# clone-tabnews-ia

Clone do [TabNews](https://www.tabnews.com.br) feito com Next.js. Por enquanto, um "Olá, mundo" em formato de post, com botões de voto (o voto não é salvo).

## Tecnologias

- [Next.js](https://nextjs.org) 16.2.12 (App Router)
- React 19
- TypeScript
- CSS Modules
- ESLint

## Como rodar

Requer Node.js 20.9 ou superior.

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Scripts

| Comando         | O que faz                       |
| --------------- | ------------------------------- |
| `npm run dev`   | Servidor de desenvolvimento     |
| `npm run build` | Gera a versão de produção       |
| `npm start`     | Roda a versão gerada no build   |
| `npm run lint`  | Verifica o código com ESLint    |

## Estrutura

```
app/
  layout.tsx    layout raiz, fontes e metadados
  page.tsx      página inicial
  votes.tsx     botões de voto (componente de cliente)
  globals.css   cores e estilos globais
```

## Atenção antes de publicar

O Next.js 16.2.12 tem vulnerabilidades conhecidas, incluindo execução remota de código ([GHSA-2464-fhr4-w9xw](https://github.com/advisories/GHSA-2464-fhr4-w9xw) e [GHSA-673q-mjm6-r5xr](https://github.com/advisories/GHSA-673q-mjm6-r5xr), corrigidas na 16.4.1). Atualize antes de colocar o projeto no ar. Rode `npm audit` para ver a lista completa.

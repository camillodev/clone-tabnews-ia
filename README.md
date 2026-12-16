# clone-tabnews-ia

Clone do [TabNews](https://www.tabnews.com.br) feito com Next.js. Por enquanto, uma página "em construção" com confete, o total de conteúdos publicados no TabNews (lido da API pública) e um link para o site oficial.

## Tecnologias

- [Next.js](https://nextjs.org) 16.2.12 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- [react-confetti](https://github.com/alampros/react-confetti)
- ESLint e Prettier
- Husky e lint-staged

## Como rodar

Requer Node.js 20.9 ou superior.

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Scripts

| Comando                | O que faz                     |
| ---------------------- | ----------------------------- |
| `npm run dev`          | Servidor de desenvolvimento   |
| `npm run build`        | Gera a versão de produção     |
| `npm start`            | Roda a versão gerada no build |
| `npm run lint`         | Verifica o código com ESLint  |
| `npm run format`       | Formata o código com Prettier |
| `npm run format:check` | Confere a formatação          |

## Estrutura

```
app/
  layout.tsx    layout raiz, fontes e metadados
  page.tsx      página inicial
  confetti-rain.tsx  animação de confete (componente de cliente)
  tabnews.ts    consulta à API pública do TabNews
  globals.css   cores e estilos globais
```

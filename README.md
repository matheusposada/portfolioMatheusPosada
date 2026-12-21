# Portfólio de Matheus Posada

Site pessoal de Matheus Posada, desenvolvedor full stack com Java (Spring Boot) e React e estudante de Análise e Desenvolvimento de Sistemas no IFSC.

No ar em [matheusposada.com](https://matheusposada.com).

É uma página única com uma cena que muda com o tema: à noite, céu estrelado, lua e floresta em parallax; de dia, sol, nuvens e a mesma floresta em verde. Toda a cena é gerada por código, sem imagens.

![Início do site no tema noturno](docs/screenshots/desktop-noite.webp)

| Tema noturno                                                    | Tema diurno                                                  |
| --------------------------------------------------------------- | ------------------------------------------------------------ |
| ![Celular no tema noturno](docs/screenshots/celular-noite.webp) | ![Celular no tema diurno](docs/screenshots/celular-dia.webp) |

![Seção de projetos](docs/screenshots/desktop-projetos.webp)

## Destaques

- **Cena gerada por código.** A floresta e as nuvens são paths SVG montados por funções puras a partir de um gerador pseudoaleatório com semente: a mesma semente produz sempre a mesma cena, e nenhuma imagem é baixada.
- **Tema dia e noite.** Ao trocar, a lua se põe atrás da floresta e o sol nasce. A escolha fica salva e é aplicada por um script no `<head>` antes de o React carregar, então a página nunca abre no tema errado.
- **Acessibilidade verificada.** O contraste dos textos foi medido nos dois temas (critério AA da WCAG). Os controles têm `aria-label`, `aria-expanded` e foco visível, o menu fechado fica `inert`, e todo deslocamento (animação de entrada, parallax, troca de tema, nuvens e rolagem suave) é desligado para quem ativa `prefers-reduced-motion`.
- **Desempenho.** Lighthouse com 98 de desempenho no celular e 100 no desktop, e 100 em acessibilidade, boas práticas e SEO. As fontes são servidas pelo próprio site, sem requisições a terceiros.
- **Conteúdo separado da interface.** Textos, habilidades e projetos ficam em um único arquivo tipado. Adicionar um projeto não exige alterar nenhum componente.

## Stack

- [React 19](https://react.dev) e [TypeScript](https://www.typescriptlang.org) em modo `strict`
- [Vite](https://vite.dev) para desenvolvimento e build
- [Tailwind CSS v4](https://tailwindcss.com), com tokens de tema definidos em CSS
- [react-icons](https://react-icons.github.io/react-icons) e [Fontsource](https://fontsource.org)
- ESLint e Prettier

O site não usa roteador, biblioteca de estado nem biblioteca de animação: é uma página única, e o que ela precisa cabe em hooks próprios e em CSS.

## Como rodar

Requisito: Node.js 20.19 ou superior.

```bash
npm install
npm run dev
```

| Script                 | O que faz                                     |
| ---------------------- | --------------------------------------------- |
| `npm run dev`          | Servidor de desenvolvimento                   |
| `npm run build`        | Checagem de tipos (`tsc`) e build de produção |
| `npm run preview`      | Serve o build de produção localmente          |
| `npm run lint`         | ESLint                                        |
| `npm run format`       | Formata o projeto com Prettier                |
| `npm run format:check` | Confere a formatação sem alterar arquivos     |

## Estrutura

```
src/
  components/   Componentes de interface, um por arquivo
  constants/    Constantes compartilhadas (ids de seção, tema, estilos de botão)
  data/         Conteúdo tipado do site (portfolio.ts) e links sociais
  hooks/        Hooks de comportamento, um por responsabilidade
  utils/        Funções puras: floresta, nuvens, parallax, tema, área de transferência
  index.css     Tailwind, tokens de tema e utilitários próprios
  App.tsx       Composição da página
public/         Arquivos servidos como estão (favicon, foto, currículo)
docs/           Capturas de tela usadas neste README
```

## Decisões técnicas

- **Tema em atributo do `<html>`, não em estado do React.** O botão grava `data-theme="day"` e os componentes usam a variante `day:` do Tailwind (`text-white day:text-ink`). Nenhum componente visual precisa receber o tema por props.
- **Troca de céu por camadas.** CSS não anima de um degradê para outro, então o céu da noite e o do dia ficam empilhados e o do dia aparece por opacidade.
- **Um único listener de scroll.** A posição de rolagem é lida uma vez no `App` e repassada para a barra de navegação e para o parallax.
- **Ids de seção como constante `as const`.** O tipo `SectionId` é derivado da constante, então um id digitado errado vira erro de compilação.
- **Lógica fora dos componentes.** Estado e efeitos ficam em `hooks/`, cálculos em `utils/`; os componentes só desenham.
- **Fontes locais.** Hospedar Inter e Playfair Display pelo Fontsource tirou uma requisição externa que bloqueava a renderização e evita enviar o IP do visitante a terceiros.

## Adicionando um projeto

Basta incluir um item no array `projects` em `src/data/portfolio.ts`. A ordem do array é a ordem na tela.

```ts
{
  title: 'Nome do projeto',
  tag: 'Java · Spring Boot',
  description: 'Uma frase sobre o que o projeto faz.',
  links: [
    { kind: 'site', href: 'https://projeto.exemplo.com' },
    { kind: 'github', href: 'https://github.com/usuario/projeto' },
  ],
}
```

O tipo de link (`github`, `site` ou `play`) define o ícone exibido no card.

## Contato

- [LinkedIn](https://www.linkedin.com/in/matheusposada)
- [GitHub](https://github.com/matheusposada)
- matheusposada@gmail.com

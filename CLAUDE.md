# Portfólio de Matheus Posada

Contexto do projeto para o Claude Code. Leia este arquivo inteiro antes de qualquer alteração.

## Visão geral

Portfólio pessoal de Matheus Posada, estudante de Análise e Desenvolvimento de Sistemas (IFSC), com foco em **desenvolvimento full stack com Java (Spring Boot) e React**. Não posicionar o site como dados/BI: isso foi descartado pelo Matheus. É uma **reescrita** de um site em HTML/CSS/JS puro para **React + TypeScript + Tailwind CSS**.

- A versão antiga está preservada na tag Git `v1-vanilla`.
- A reescrita acontece na branch `feat/react-rewrite`. A `main` só recebe o resultado no final.
- O conteúdo exibido (textos do site) é em **português do Brasil**.
- O visual é inspirado, sem cópia, em um portfólio de referência com tema noturno: céu em degradê, estrelas, lua, floresta em parallax, menu em tela cheia e seções com cortes inclinados. A identidade própria é o **dourado** (lua e destaques) sobre azul-noite.

## Como trabalhar neste projeto

O Matheus está construindo o projeto **passo a passo, para aprender**. Ele faz os commits e quer entender cada decisão. Por isso:

1. **Explique o porquê** de cada decisão técnica, em português, de forma curta e concreta. Não entregue só o código.
2. **Trabalhe em passos pequenos.** Um passo = um tema coerente = um ou dois commits. Não adiante passos futuros sem ele pedir.
3. **Não faça commit nem push por conta própria.** Prepare as alterações, sugira a mensagem de commit e deixe ele commitar.
4. Antes de dar um passo como pronto, rode `npm run lint` e `npm run build`. Se algo falhar, corrija ou avise.
5. Quando uma regra de qualidade (abaixo) entrar em conflito com uma solução rápida, siga a regra e explique.
6. Se encontrar algo nos passos anteriores que viole as regras, **aponte e proponha a correção** em vez de ignorar.

## Stack e comandos

- Vite, React 19, TypeScript (`"strict": true` explícito nos dois `tsconfig`), Tailwind CSS v4 (plugin `@tailwindcss/vite`), `react-icons`.
- Sem roteador, sem biblioteca de estado, sem biblioteca de animação: o site é uma página única.

```bash
npm install
npm run dev       # servidor de desenvolvimento
npm run lint      # ESLint
npm run build     # tsc + vite build; precisa passar antes de cada commit
npm run format    # Prettier: formata o projeto
npm run format:check  # Prettier: só confere (usar no CI)
```

O Matheus usa **Windows** (cmd/PowerShell). Evite comandos só de Unix nas instruções (`rm`, `cp`, `&&` encadeado em alguns terminais); ofereça a versão para Windows.

## Estrutura de pastas

```
src/
  components/   Componentes de interface (um por arquivo, export default)
  constants/    Constantes compartilhadas (sectionIds.ts, elementIds.ts, linkKindIcons.ts, buttonStyles.ts, theme.ts)
  data/         Conteúdo tipado: portfolio.ts (dados) e socialLinks.ts
  hooks/        Hooks de comportamento, um por responsabilidade
  utils/        Funções puras e pequenas, sem React
  index.css     Tailwind + variante day + @theme (tokens) + @utility (bg-moon, bg-sun, bg-stars)
  App.tsx       Composição da página e estado do menu
  main.tsx
public/         Arquivos servidos na raiz (imagens, currículo, memoria.html)
```

Arquivos existentes até agora:

- **components:** About, AboutStats, ButtonLink, Card, CelestialBody, Clouds, Contact, EmailButton, FeaturedProjectCard, Footer, Forest, HamburgerButton, Hero, HeroBackground, HeroContent, Menu, Navbar, Pill, ProjectCard, ProjectGrid, Projects, Reveal, SectionContainer, SectionTitle, SkillGroupList, SkyLayers, SocialLinks, ThemeToggle
- **hooks:** useBodyScrollLock, useEscapeKey, useIsInView, usePrefersReducedMotion, useScrollY, useTheme, useTimedFlag
- **utils:** cloudField, copyTextToClipboard, forestPath, parallax, scrollToSection, seededRandom, theme
- **constants:** sectionIds (`SECTION_IDS`, tipo `SectionId`), elementIds (`MENU_ELEMENT_ID`), linkKindIcons (`LINK_KIND_ICONS`), buttonStyles (`BUTTON_BASE_CLASSES`, `BUTTON_VARIANT_CLASSES`, tipo `ButtonVariant`), theme (`Theme`, `DEFAULT_THEME`, `THEME_STORAGE_KEY`), mediaQueries (`REDUCED_MOTION_QUERY`)
- **data:** portfolio (tipos + conteúdo, inclusive `SocialLink`), socialLinks (só os dados)
- **public:** `imagens/matheus.webp`, `imagens/favicon.svg`, `docs/curriculo-matheus-posada.pdf` (o jogo da memória fica em repositório próprio)

## Regras de qualidade (definidas pelo Matheus, obrigatórias)

1. Código organizado em módulos e componentes reutilizáveis.
2. Boas práticas de clareza, legibilidade e organização.
3. Todas as variáveis, funções e componentes tipados (retorno de componente: `ReactElement`; de função: tipo explícito).
4. Interfaces e tipos personalizados para representar os dados.
5. Nomes claros, descritivos e padronizados.
6. Cada função tem uma única responsabilidade.
7. Evitar funções longas e lógica aninhada: **no máximo dois níveis de aninhamento**.
8. Módulos com responsabilidades bem definidas.
9. Reutilização por funções utilitárias, sem repetição de código.
10. Sem funções não utilizadas e sem `console.log` ou mensagens de depuração.
11. Sem comentários que não sejam essenciais. Comente apenas um **porquê** que o código não mostra.
12. Evitar `any`. Se usar `unknown`, valide ou converta explicitamente antes de usar.

Aplicação prática:

- Lógica de estado/efeito vai para `hooks/`; cálculo puro vai para `utils/`; o componente só desenha.
- Números mágicos viram constantes nomeadas (`SCREAMING_SNAKE_CASE`).
- Props de todo componente têm `interface NomeDoComponenteProps`.
- O ESLint deve barrar `any` e `console` (`no-console: 'error'`); o `tsconfig` barra variável e parâmetro não usados.

## Convenções de nomes e idioma

- **Identificadores em inglês** (variáveis, funções, componentes, campos de dados, ids de seção). **Conteúdo exibido em português** (valores de texto, `aria-label`, `alt`).
  - Certo: `title: 'Jogo da Memória'`, `isMenuOpen`, `SECTION_IDS.about`.
  - Errado: `titulo`, `menuAberto`.
- Componentes e arquivos de componente: `PascalCase`. Hooks: `useAlgo`. Utilitários: `camelCase` com verbo (`scrollToSection`, `buildForestPath`). Booleanos: prefixo `is`/`has`. Handlers: `handleAlgo`; props de callback: `onAlgo`.
- Um componente por arquivo, `export default`. Tipos do **conteúdo** ficam em `data/portfolio.ts`; o tipo de uma constante de interface (ex.: `LinkKindIcon`) fica junto da constante em `constants/`.
- Arquivos que exportam componentes **não** exportam constantes ou funções (regra `react-refresh/only-export-components`). Constantes compartilhadas vão para `constants/`.

- **Sem emoji** no README nem em outros documentos do projeto (pedido do Matheus). No site, ícones vêm do `react-icons`, nunca de emoji.

## Modelo de dados (`src/data/portfolio.ts`)

Todo o conteúdo do site mora aqui, tipado. Para trocar texto ou adicionar projeto, edite este arquivo, não os componentes.

- `NavItem { id: SectionId, label }` e `navItems` (ids vêm de `SECTION_IDS`; um id inválido não compila)
- `Stat { value, suffix?, label }` e `stats`
- `aboutParagraphs: string[]`
- `SkillGroup { title, items, isHighlighted? }` e `skillGroups`
- `ProjectLink { kind, href }`
- `Project { title, tag, description, links: ProjectLink[], note? }` (`note`: aviso curto abaixo da descrição, ex.: deploy em plano gratuito que demora a acordar) e `projects` (a ordem do array é a ordem na tela; novos projetos entram no topo)
- `FeaturedProject extends Project { Icon: IconType }` e `featuredProject` (`Icon` é um ícone do react-icons, desenhado em `night` no círculo dourado; não use emoji, que muda de aparência conforme o sistema)
- `stats`: "Projetos" e "Tecnologias" são **calculados** a partir de `projects`/`featuredProject` e `skillGroups`; não escreva esses números à mão
- `LinkKind = 'github' | 'site' | 'play'`: o componente escolhe o ícone a partir dele
- `SocialLink { label, href, Icon }` (dados em `socialLinks.ts`)
- `ContactInfo { whatsappUrl, linkedinUrl, githubUrl, email, resumePath }` e `contactInfo`
- `contactMessage: string` (texto de introdução do Contato)

Os ids de seção ficam em `SECTION_IDS` (`home`, `about`, `projects`, `contact`), e `SectionId` é a união dos seus valores. Use sempre a constante, nunca o texto solto; funções que recebem id de seção tipam o parâmetro como `SectionId`.

## Design

**Tokens** (em `@theme` no `src/index.css`; cada um vira classes do Tailwind):

| Token             | Valor     | Uso                                                                                  |
| ----------------- | --------- | ------------------------------------------------------------------------------------ |
| `night`           | `#0b0f1f` | céu, fundo escuro, floresta da frente                                                |
| `dusk`            | `#261b4d` | horizonte roxo do Hero                                                               |
| `forest-far`      | `#181b3d` | floresta ao fundo                                                                    |
| `gold`            | `#f0c060` | lua, destaques (sobre fundo escuro)                                                  |
| `gold-ink`        | `#8a6300` | dourado para texto sobre fundo claro (5,2:1 em paper; o antigo `#b8860b` dava 3,1:1) |
| `paper`           | `#fafaf7` | seções claras                                                                        |
| `ink`             | `#1c2030` | texto principal                                                                      |
| `muted`           | `#5c6275` | texto secundário                                                                     |
| `sky-day`         | `#5aa6e0` | topo do céu no tema dia                                                              |
| `horizon-day`     | `#d6eef9` | horizonte no tema dia                                                                |
| `sky-low-day`     | `#a3d0ef` | céu baixo (Contato, Menu) no tema dia                                                |
| `forest-far-day`  | `#7fa58c` | floresta ao fundo, tema dia                                                          |
| `forest-near-day` | `#2f5a40` | floresta da frente, tema dia                                                         |
| `gold-day`        | `#7a4a00` | dourado legível sobre o céu do dia                                                   |

- Fontes **hospedadas no próprio site** com Fontsource, importadas no `main.tsx`: `font-sans` = `'Inter Variable'` (`@fontsource-variable/inter`, um arquivo cobre os pesos 400–700); `font-display` = Playfair Display, só itálico 500 (`@fontsource/playfair-display/500-italic.css`), único peso usado. Para usar outro peso da Playfair, importe o CSS correspondente.
- Utilitários próprios: `bg-moon` (gradiente da lua), `bg-sun` (gradiente do sol), `bg-stars` (campo de estrelas).
- Animações do tema: `animate-rise`, `animate-celestial` (entrada da lua/sol), `animate-fade`, `animate-drift` (vaivém das nuvens).
- Estrutura visual: Hero escuro com cena noturna; seções **Sobre** e **Projetos** claras; **Contato** escuro. As seções sobem sobre a anterior com margem negativa e `clip-path` inclinado.
- Parallax: o `scrollY` é lido uma vez no `App` (`useScrollY`) e passado por prop. Não crie um segundo listener de scroll.
- Movimento: o parallax lê `usePrefersReducedMotion` (zera os deslocamentos); animações de entrada usam `motion-reduce:animate-none`; a consulta de mídia fica em `REDUCED_MOTION_QUERY`. Respeitar `prefers-reduced-motion` (variantes `motion-reduce:`). Use `Reveal` com moderação, só em blocos de conteúdo.
- **Tema dia/noite:** atributo `data-theme="day"` no `<html>`; sem atributo = noite (padrão, é a identidade do site). Componentes usam a variante `day:` (`text-white day:text-ink`); só o `ThemeToggle` conhece o estado. O tema muda apenas as partes que são "céu" (Hero, Navbar, Menu, Contato, rodapé); Sobre e Projetos são iguais nos dois temas. Contraste dos textos no dia conferido numericamente (ink sobre sky-day: 6,1:1).
- Acessibilidade: `aria-label` em links só com ícone; `aria-expanded`/`aria-controls` no botão do menu; `inert` no menu fechado; decoração com `aria-hidden`.

## Decisões já tomadas (e por quê)

- **Vite, não Create React App:** CRA foi descontinuado; Vite é o padrão atual.
- **Tailwind v4, configuração em CSS:** sem `tailwind.config.js`; tokens no `@theme`.
- **Dados separados dos componentes e tipados:** adicionar conteúdo não exige mexer em UI; o TypeScript pega campo errado.
- **Floresta gerada por código (SVG) com semente:** sem imagens externas; a mesma semente produz sempre a mesma floresta.
- **`scrollY` compartilhado por prop:** um único listener para barra e parallax.
- **`SECTION_IDS` como constante `as const`:** um erro de digitação vira erro de compilação.
- **Hooks de uma responsabilidade** (`useBodyScrollLock`, `useEscapeKey`, `useIsInView`, `useScrollY`, `useTimedFlag`).
- **Classes de botão em `constants/buttonStyles.ts`:** `ButtonLink` (`<a>`) e `EmailButton` (`<button>`) têm o mesmo visual. Um arquivo de componente não pode exportar constantes, então as classes moram fora dele.
- **Tema em atributo do `<html>` + variante `day:`, não em prop:** nenhum componente visual precisa receber o tema; o CSS faz a troca.
- **Script inline no `index.html`:** aplica o tema salvo antes do React desenhar, evitando o "piscar" no tema errado. A chave `'theme'` está repetida ali porque o HTML não importa módulos; precisa ser igual a `THEME_STORAGE_KEY`.
- **`readStoredTheme` valida o valor do `localStorage`** (`isTheme`), porque ele pode ter qualquer texto.
- **Troca de céu por camadas com opacidade:** CSS não anima de um degradê para outro; o céu da noite e o do dia ficam empilhados e o do dia aparece por opacidade.
- **Lua se põe e sol nasce** (`CelestialBody`): o parallax vai no `style` da camada externa e o nascer/pôr numa classe da interna, porque os dois usam `transform`. `delay-500` alterna quem se move primeiro.
- **Nuvens geradas por código com semente** (`cloudField`), como a floresta: base achatada + 3 a 5 bolhas por nuvem, duração e atraso de vaivém sorteados.
- **Variantes `sky` e `skySolid` em `buttonStyles`:** para botões sobre o céu (Hero, Contato); acompanham o tema. `outline` e `solid` não mudam porque o card de destaque é escuro nos dois temas.
- **`SkyLayers`:** céu reutilizável (noite, dia, estrelas, nuvens) usado pelo Hero e pelo Contato; o sol e a lua entram como `children`, entre as estrelas e as nuvens. `Clouds` recebe `seed`, então cada céu tem nuvens diferentes.
- **Céus diferentes por altura, no dia:** Hero = céu alto (`sky-day`); Contato e Menu = céu baixo (`sky-low-day`, mais claro, para o `gold-day` passar de 4,5:1 em texto pequeno); rodapé = chão (`forest-near-day`).
- **Navbar de dia sem vidro sobre o Hero (igual à noite):** o "posada" fica `ink` enquanto está sobre o céu, porque o `gold-day` ali daria 2,8:1; o dourado volta com a barra sólida (sobre `paper`) ou com o menu aberto (céu baixo). O vidro claro foi testado e rejeitado pelo Matheus (visual esquisito).
- **`useTimedFlag(durationMs)`:** liga um booleano e desliga sozinho depois do tempo; reinicia o timer se ativado de novo e limpa o timer ao desmontar.
- **Sem formulário de contato:** só links e e-mail (decidido pelo Matheus no Passo 8).
- **Componentes reutilizáveis de seção:** `SectionContainer`, `SectionTitle` (com `isOnDark`), `Card`, `Pill`, `ButtonLink` (variantes `outline`/`solid`; `isExternal` adiciona `target="_blank"` e `rel="noopener noreferrer"`).
- **Card de destaque escuro (`bg-night`) sobre a seção clara:** cria contraste com o círculo dourado e permite reutilizar as variantes do `ButtonLink`, que foram desenhadas para fundo escuro.
- **Projetos com lista de links (`links[]`):** um projeto ganha o link do deploy acrescentando uma linha, sem mexer em componente. Lista vazia é válida: o card aparece sem botões (ex.: repositório privado e deploy pendente).
- **Grade com "Ver todos" em vez de rolagem lateral:** a rolagem lateral esconde projetos e é ruim com mouse. `ProjectGrid` mostra `INITIAL_VISIBLE_PROJECTS` (6) e um botão para expandir, que só aparece se houver mais projetos.
- **Variante `ink` em `buttonStyles`:** botão de contorno para fundo claro (o `outline` é branco).
- **No destaque, o primeiro link é o botão `solid`** (ação principal); os demais são `outline`.
- **Todos os links de projeto abrem em nova aba**, inclusive `/memoria.html`: o visitante não perde o portfólio ao abrir um projeto.

## Armadilhas conhecidas

- **Tailwind só gera classes escritas por inteiro** no código. Não monte nomes de classe por concatenação parcial. Para valores arbitrários longos (`clip-path`), use constantes de string completas.
- Em valores arbitrários com `calc()`, use `_` onde há espaço (`calc(100%_-_5vw)`).
- `inert` booleano exige `@types/react` 19 ou superior.
- Camadas decorativas com `position: absolute` precisam de `pointer-events-none` para não bloquear cliques.
- Tailwind v4 renomeou `bg-gradient-to-*` para `bg-linear-to-*`. Use o nome novo.
- `transition` sem sufixo anima todas as propriedades: em elemento com `transform` de parallax no `style`, a rolagem fica atrasada. Use `transition-opacity`/`transition-colors`.
- Animações com `both` (`animate-fade`) seguram a opacidade; para esmaecer pelo tema, use uma camada externa.
- A Inter variável do Fontsource se chama `'Inter Variable'`, não `'Inter'`. Nome de fonte errado não gera erro: o texto só cai na fonte genérica. Confira com `document.fonts.check(...)` no console.
- O `prettier-plugin-tailwindcss` só ordena classes escritas em `className`; strings em constantes (`BUTTON_VARIANT_CLASSES`, `*_CLASSES`) não são ordenadas.
- O Git do Matheus usa `core.autocrlf=true`; o `.gitattributes` (`eol=lf`) evita que um checkout em CRLF faça o `format:check` falhar.
- Em Markdown, "8.1." não é marcador de lista: o Prettier junta a linha ao item anterior. Use listas com `-`.
- **`clip-path` não corta a área rolável.** Seção com camadas decorativas absolutas (nuvens, floresta) precisa de `overflow-hidden`, senão a página fica mais larga que a tela no celular e a Navbar fixa "anda" para fora. O `overflow-x-hidden` do `body` não protege a viewport em navegador móvel. Já aconteceu com as nuvens do Contato.
- No `Reveal`, o `h-full` precisa estar no `Reveal` **e** no `Card` para colunas de mesma altura.
- Windows: o shell do Matheus pode não expandir `{a,b,c}` nem ter `rm`.

## Estado atual

**Concluído e commitado pelo Matheus:**

- **Passo 1:** base Vite + React + TypeScript
- **Passo 2:** Tailwind v4 e tokens de tema
- **Passo 3:** dados tipados, já com identificadores em inglês
- **Passo 4:** Navbar, HamburgerButton, Menu em tela cheia, SocialLinks e hooks de apoio
- **Passo 5:** Hero: Forest, HeroBackground, HeroContent, ButtonLink, utilitários de floresta e parallax
- **Passo 6:** Sobre: `useIsInView`, `Reveal`, `SectionContainer`, `SectionTitle`, `Card`, `Pill`, `AboutStats`, `SkillGroupList`, `About`
- **Passo 7:** Projetos: `LINK_KIND_ICONS`, `ButtonLink` com `isExternal`, `FeaturedProjectCard`, `ProjectCard`, `Projects`
- **Passo 8:** Contato e rodapé: `buttonStyles`, `copyTextToClipboard`, `useTimedFlag`, `EmailButton`, `Contact`, `Footer`
- **Passo 8.1:** reposicionamento full stack (Hero, Sobre, habilidades, Contato) e Projetos com `links[]`, `ProjectGrid` e os projetos novos
- **Passo 9a:** tema: `Theme`, utilitários, `useTheme`, variante `day:`, script anti-piscar, `ThemeToggle` na Navbar
- **Passo 9b:** tema: cena do dia no Hero (céu, `Clouds`, `CelestialBody`, floresta verde, textos e variante `sky`)
- **Passo 9c:** tema: `SkyLayers`, Navbar, HamburgerButton, ThemeToggle, Menu, Contato, rodapé e `body` no tema dia
- **Passo 10:** assets: `favicon.svg` e currículo em `public/docs/` (jogo da memória vai para repositório próprio)
- **Passo 12a:** Prettier (com `prettier-plugin-tailwindcss`), `.editorconfig`, `.gitattributes` (LF) e scripts `format`/`format:check`
- **Passo 12b:** revisão feita. Lighthouse final: celular 98/100/100/100 e desktop 100/100/100/100 (desempenho/acessibilidade/boas práticas/SEO). Correções: `gold-ink` escurecido, meta description, `robots.txt`, `width`/`height` na foto, rolagem suave só sem `prefers-reduced-motion`, foto reduzida para 360×360 (13 KB), `overflow-hidden` no Contato (nuvens alargavam a página no celular), fontes locais com Fontsource (sem requisições externas). O Matheus testou celular (375/768) e teclado: ok.
- **Passo 12c:** README em português, sem emoji, com 5 capturas em `docs/screenshots/` (fora de `public/`, para não serem publicadas). Ao publicar (Passo 11), acrescentar o link do site no topo do README e refazer as capturas se o visual mudar.
- **Passo 12d:** correções vistas nas capturas: floresta com `min-w-[1200px]` centralizada (no celular o SVG esticado espremia as árvores), "Java & React" com `whitespace-nowrap` no subtítulo, `motion-reduce:animate-none` na entrada do título e da lua, parallax zerado com `usePrefersReducedMotion`. Capturas refeitas.
- **Passo 11:** deploy manual na Hostinger, em https://matheusposada.com (conteúdo do `dist/` na raiz da `public_html`, HTTPS forçado). Para atualizar: `npm run build`, apagar a `assets/` antiga no servidor e enviar o `dist/` de novo. Link no topo do README.

**Pendente:**

- Nenhum passo pendente. Ideias opcionais: automatizar o deploy (GitHub Actions + FTP da Hostinger, com `lint`, `format:check` e `build`); redirecionar `www` para o domínio sem `www` (hoje os dois respondem 200).

**Verificação:** `npm run lint`, `npm run build` e `npm run format:check` passam até o Passo 12d. O código ainda **não foi revisado no navegador** por Claude; o Matheus olhou e aprovou o visual do tema.

Todas as seções reais estão no `App.tsx`; não há mais seções provisórias.

**Links de deploy:** todos os projetos com deploy já têm a URL em `portfolio.ts` (Que Time É Esse?, Jogo da Memória, Escolha Meu Filme no Render, Automação na Vercel).

**Destaque:** Escolha Meu Filme (ícone `FaClapperboard` do `react-icons/fa6`, o mesmo do logo do projeto). Que Time É Esse? saiu do destaque e abre a grade. O `note` do Render foi removido porque um monitor do UptimeRobot mantém o serviço acordado.

## Especificação dos passos pendentes

**Passo 7: Projetos** (feito) (`id={SECTION_IDS.projects}`)

- Seção clara: fundo `bg-linear-to-bl from-[#efeee8] to-paper`, sobe por baixo do corte inclinado do Sobre (`-mt-[8vw]`, `z-20` abaixo do `z-30` do Sobre, `pt-[4vw]`).
- Usa `SectionContainer` e `SectionTitle` (rótulo "O que construí", título "Projetos").
- Projeto em destaque: círculo dourado (`bg-moon`) com o ícone de `featuredProject.Icon` à esquerda, texto e um botão por link à direita; sobe e escala levemente no hover.
- Grade dos demais: `grid-cols-[repeat(auto-fit,minmax(220px,1fr))]`, um card por projeto (`tag`, título, descrição e um ícone por link), com "Ver todos" no `ProjectGrid`.
- O ícone vem de um `Record<LinkKind, { Icon, label }>`: sem cadeia de `if`. O `label` alimenta `title` e `aria-label`.
- Extrair `FeaturedProjectCard` e `ProjectCard`; links externos com `target="_blank"` e `rel="noopener noreferrer"`.

**Passo 8: Contato e rodapé** (feito) (`id={SECTION_IDS.contact}`)

- Seção escura, topo inclinado: `polygon(0 0, 22% 5vw, 100% 0, 100% 100%, 0 100%)`, `-mt-[6vw]`, `z-40`.
- `SectionTitle` com `isOnDark`; reutilizar `SocialLinks` com ícones maiores.
- Botão de e-mail: alterna a exibição do endereço e **copia para a área de transferência**, avisando "copiado". Extrair `copyTextToClipboard` em `utils/` (com `try/catch`, retornando `boolean`) e um hook para o aviso temporário.
- Rodapé com ano calculado e agradecimento.

**Passo 10: Assets**

- Em `public/`: `imagens/matheus.webp` (já existe), `imagens/favicon.svg` (feito: SVG escrito à mão com a cena do Hero, lua dourada, céu `night`→`dusk` e pinheiros em `night`; nítido em 16 px), `docs/curriculo-matheus-posada.pdf` (feito; nome sem espaços para a URL não precisar de `%20`). O jogo da memória **não** entra em `public/`: o Matheus decidiu publicá-lo à parte (repositório próprio + Vercel).

**Passo 11: Deploy**

- O Matheus já tem o portfólio antigo hospedado na **Hostinger**, e este site o substitui. **Decidido:** publicar `dist/` na raiz do domínio da Hostinger (sem `base` no Vite). O deploy espera os outros projetos estarem no ar; os links de deploy já foram atualizados.
- Alternativa (GitHub Pages):
  - Workflow do GitHub Actions: `npm ci`, `npm run lint`, `npm run build`, publicar `dist/`.
  - **Atenção ao caminho base:** se o site ficar em `usuario.github.io/nome-do-repo`, o Vite precisa de `base: '/nome-do-repo/'`, e os caminhos absolutos atuais (`/imagens/...`, `/memoria.html`, `contactInfo.resumePath`) quebram. Nesse caso, resolvê-los com `import.meta.env.BASE_URL` em um único utilitário.

**Passo 12: Acabamento**

- 12a (feito): Prettier sem ponto e vírgula, aspas simples, `printWidth` 120, `trailingComma: all`, LF; o plugin do Tailwind ordena classes de `className`. `.prettierignore` ignora `dist`, `public` e `package-lock.json`. Sem `eslint-config-prettier`, porque o ESLint atual não tem regras de formatação.
- 12b: revisão no navegador (responsivo, temas, teclado, Lighthouse) e correções.
- 12c: README com descrição, stack, como rodar, estrutura, decisões e capturas de tela dos dois temas.
- No deploy (Passo 11), incluir `format:check` no CI.

## Git e commits

- Padrão **Conventional Commits** em português: `feat:`, `fix:`, `refactor:`, `chore:`, `docs:`, `style:`.
- Exemplos reais do histórico: `chore: configura Tailwind CSS v4 e tokens de tema`, `feat: adiciona Navbar e menu em tela cheia`.
- Cada commit deixa o projeto em estado que compila (`npm run build` passa).
- Separar infraestrutura (hooks, utilitários, componentes base) da funcionalidade que a usa, em commits distintos.
- Não reescrever histórico já enviado (`push --force`) sem o Matheus pedir.

## Questões em aberto

- O destaque de Projetos continua com emoji ou ganha capturas de tela dos projetos (círculo em preto e branco que ganha cor no hover)?

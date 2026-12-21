import type { IconType } from 'react-icons'
import { FaClapperboard } from 'react-icons/fa6'
import { SECTION_IDS, type SectionId } from '../constants/sectionIds'

export interface NavItem {
  id: SectionId
  label: string
}

export interface Stat {
  value: string
  suffix?: string
  label: string
}

export interface SkillGroup {
  title: string
  items: string[]
  isHighlighted?: boolean
}

export type LinkKind = 'github' | 'site' | 'play'

export interface ProjectLink {
  kind: LinkKind
  href: string
}

export interface Project {
  title: string
  tag: string
  description: string
  links: ProjectLink[]
  note?: string
}

export interface FeaturedProject extends Project {
  Icon: IconType
}

export interface SocialLink {
  label: string
  href: string
  Icon: IconType
}

export interface ContactInfo {
  whatsappUrl: string
  linkedinUrl: string
  githubUrl: string
  email: string
  resumePath: string
}

export const navItems: NavItem[] = [
  { id: SECTION_IDS.home, label: 'Início' },
  { id: SECTION_IDS.about, label: 'Sobre' },
  { id: SECTION_IDS.projects, label: 'Projetos' },
  { id: SECTION_IDS.contact, label: 'Contato' },
]

export const aboutParagraphs: string[] = [
  'Sou desenvolvedor em formação com trajetória profissional diversificada. Antes de ingressar na área de tecnologia, atuei em RH e faturamento hospitalar, na gestão de restaurante e atualmente no setor financeiro de um laboratório farmacêutico.',
  'Essas experiências me deram visão analítica, organização e facilidade para resolver problemas em ambientes de alta demanda, competências que levo diretamente para o desenvolvimento de software.',
  'Curso Análise e Desenvolvimento de Sistemas no IFSC e estou me especializando em desenvolvimento full stack: APIs REST com Java e Spring Boot no back-end, interfaces com React e TypeScript no front-end e bancos de dados relacionais bem modelados.',
]

export const skillGroups: SkillGroup[] = [
  { title: 'Back-end', items: ['Java', 'Spring Boot', 'APIs REST', 'Gson'], isHighlighted: true },
  {
    title: 'Front-end',
    items: ['React', 'TypeScript', 'JavaScript', 'HTML & CSS', 'Tailwind CSS', 'React Router', 'Vite'],
    isHighlighted: true,
  },
  { title: 'Banco de dados', items: ['SQL', 'SQLite', 'Modelagem relacional'] },
  { title: 'Ferramentas', items: ['Git & GitHub', 'Maven', 'Gradle', 'IntelliJ IDEA', 'Vercel', 'SheetJS'] },
]

export const featuredProject: FeaturedProject = {
  title: 'Escolha Meu Filme',
  Icon: FaClapperboard,
  tag: 'Java · Spring Boot · React · TypeScript',
  description:
    'Aplicação full stack que sorteia um filme do gênero escolhido: API REST própria em Spring Boot integrada ao TMDB e interface em React com Tailwind CSS. Filtra pelos streamings que você assina, mostra elenco e onde assistir e não repete filmes já sorteados.',
  links: [
    { kind: 'site', href: 'https://escolha-meu-filme.onrender.com/' },
    { kind: 'github', href: 'https://github.com/matheusposada/EscolhaMeuFilme-Web' },
  ],
}

export const projects: Project[] = [
  {
    title: 'Que Time É Esse?',
    tag: 'React · TypeScript · Tailwind CSS',
    description:
      'Jogo web de adivinhação de times de futebol: dicas reveladas aos poucos, pontuação, vidas e histórico de partidas, com dados da API TheSportsDB.',
    links: [{ kind: 'play', href: 'https://que-time-e-esse.vercel.app/' }],
  },
  {
    title: 'Automação de Conferências Financeiras',
    tag: 'JavaScript · SheetJS',
    description: 'Conciliação financeira automática entre pedidos, vendas e extratos bancários, direto no navegador.',
    links: [
      { kind: 'site', href: 'https://automacao-conferencias-financeiras.vercel.app/' },
      { kind: 'github', href: 'https://github.com/matheusposada/automacao-conferencias-financeiras' },
    ],
  },
  {
    title: 'Seu Vizin: Banco de Dados',
    tag: 'SQL · SQLite',
    description:
      'Banco de dados relacional de um app para avaliar bairros e encontrar imóveis, com modelagem completa, normalização, views, índices e consultas que respondem perguntas de negócio.',
    links: [{ kind: 'github', href: 'https://github.com/matheusposada/Banco-De-Dados-Seu-Vizin' }],
  },
  {
    title: 'Espaço entre Palavras',
    tag: 'HTML · CSS',
    description:
      'Site institucional responsivo para uma psicanalista, com foco em apresentação e agendamento de atendimentos.',
    links: [
      { kind: 'site', href: 'https://espacoentrepalavras.com.br/' },
      { kind: 'github', href: 'https://github.com/matheusposada/EspacoEntrePalavras' },
    ],
  },
  {
    title: 'Dashboard de Vendas',
    tag: 'Python · Streamlit',
    description:
      'Dashboard interativo de vendas e lucratividade de um restaurante, com KPIs, gráficos e filtros dinâmicos.',
    links: [
      { kind: 'site', href: 'https://dashboard-restaurante.streamlit.app/' },
      { kind: 'github', href: 'https://github.com/matheusposada/dashboard-restaurante' },
    ],
  },
  {
    title: 'Jogo da Memória',
    tag: 'JavaScript',
    description: 'Jogo da memória com temática do Corinthians, em JavaScript puro.',
    links: [
      { kind: 'play', href: 'https://jogo-da-memoria-sigma-one.vercel.app/' },
      { kind: 'github', href: 'https://github.com/matheusposada/jogo-da-memoria' },
    ],
  },
  {
    title: 'Batalha Naval',
    tag: 'Java',
    description: 'Jogo em Java com interface de console aplicando OOP e estruturas de dados.',
    links: [{ kind: 'github', href: 'https://github.com/matheusposada/batalhaNaval' }],
  },
  {
    title: 'Robocode',
    tag: 'Java',
    description: 'Agentes autônomos com estratégias de movimentação e tomada de decisão.',
    links: [{ kind: 'github', href: 'https://github.com/matheusposada/robocode' }],
  },
  {
    title: 'Raíz Didática',
    tag: 'HTML · CSS · PHP',
    description: 'E-commerce com carrinho, filtros e integração com APIs de pagamento.',
    links: [{ kind: 'site', href: 'https://raizdidatica.com.br' }],
  },
]

export const stats: Stat[] = [
  { value: '7', suffix: '+', label: 'Anos de experiência' },
  { value: String([featuredProject, ...projects].length), label: 'Projetos' },
  { value: String(skillGroups.flatMap(({ items }) => items).length), label: 'Tecnologias' },
  { value: '3', label: 'Idiomas' },
]

export const contactMessage: string =
  'Estou aberto a oportunidades como desenvolvedor full stack. Se quiser conversar sobre um projeto, uma vaga ou só trocar uma ideia, me chame por qualquer um dos canais abaixo.'

export const contactInfo: ContactInfo = {
  whatsappUrl: 'https://wa.me/5548988473924',
  linkedinUrl: 'https://www.linkedin.com/in/matheusposada',
  githubUrl: 'https://github.com/matheusposada',
  email: 'matheusposada@gmail.com',
  resumePath: '/docs/curriculo-matheus-posada.pdf',
}

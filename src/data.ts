export type TechCategory = {
  id: string
  title: string
  items: string[]
}

export const techCategories: TechCategory[] = [
  {
    id: 'backend',
    title: 'Backend',
    items: ['Java', 'Spring Boot', 'Spring Security', 'Hibernate', 'JPA'],
  },
  {
    id: 'ai',
    title: 'IA',
    items: ['Gemini', 'OpenAI', 'Spring AI', 'GroqCloud'],
  },
  {
    id: 'database',
    title: 'Banco de dados',
    items: ['PostgreSQL', 'MySQL', 'SQLite', 'Supabase', 'Firestore'],
  },
  {
    id: 'tools',
    title: 'Ferramentas',
    items: ['Git', 'GitHub', 'Docker', 'IntelliJ IDEA', 'VS Code', 'Insomnia'],
  },
]

export type TrajectoryStep = {
  id: string
  period: string
  title: string
  description: string
}

export const trajectory: TrajectoryStep[] = [
  {
    id: 'start',
    period: '2024',
    title: 'Primeiros passos',
    description: 'Comecei a estudar programação.',
  },
  {
    id: 'oriondev',
    period: '2025',
    title: 'OrionDev',
    description: 'Criei uma microempresa de serviços de software.',
  },
  {
    id: 'newshertz',
    period: '2026',
    title: 'NewsHertz',
    description: 'Fundei o app de notícias de tecnologia com IA.',
  },
  {
    id: 'unifae',
    period: '2027',
    title: 'Engenharia de Software',
    description: 'Início da faculdade na UNIFAE.',
  },
]

export type ProjectArt = 'news' | 'finance' | 'voice' | 'security' | 'payments'

export type ProjectSize = 'featured' | 'medium'

export type Project = {
  id: string
  name: string
  category: string
  description: string
  tech: string[]
  art: ProjectArt
  size: ProjectSize
  github: string
  url?: string
  /** Usuário do Instagram, sem o @. */
  instagram?: string
}

export const projects: Project[] = [
  {
    id: 'newshertz',
    name: 'NewsHertz',
    category: 'AI Engineering · Backend',
    description:
      'App de notícias de tecnologia com IA. O backend em Java coleta matérias de várias fontes e usa o Gemini para escrever sinopses, traduzir, narrar em áudio e responder no chat com base nas notícias do feed. Tem saída em JSON estruturado, modelo reserva para quando o principal falha e fila de notificações.',
    tech: ['Java 21', 'Spring Boot', 'Gemini', 'PostgreSQL', 'Spring Security', 'Flyway', 'Docker', 'Flutter'],
    art: 'news',
    size: 'featured',
    url: 'https://newshertz.app',
    github: 'https://github.com/pxthedev/NewsHertz.app',
    instagram: 'newshertz.app',
  },
  {
    id: 'finor',
    name: 'Finor',
    category: 'AI Engineering · Finanças',
    description:
      'App de finanças pessoais com assistente de IA. O modelo só interpreta a intenção da mensagem; consultas e lançamentos ficam na API em Java, que cuida de contas, orçamentos, metas e login por JWT.',
    tech: ['Java 21', 'Spring Boot', 'GroqCloud', 'Firestore', 'JWT', 'React Native'],
    art: 'finance',
    size: 'medium',
    github: 'https://github.com/pxthedev/Finor',
  },
  {
    id: 'talk-tracker',
    name: 'Talk Tracker',
    category: 'AI Engineering · Voz',
    description:
      'API que registra receitas e despesas por comando de voz. Transcreve o áudio, extrai a intenção em dados estruturados e, se a IA estiver fora do ar, interpreta o texto por regras.',
    tech: ['Java', 'Spring Boot', 'Spring AI', 'OpenAI', 'JPA', 'H2'],
    art: 'voice',
    size: 'medium',
    github: 'https://github.com/pxthedev/Talk-Tracker',
  },
  {
    id: 'securescan',
    name: 'SecureScan',
    category: 'Backend · Segurança',
    description:
      'Analisa a segurança de um site a partir da URL: headers, HTTPS, tecnologias, dados expostos e formulários. Gera um score de 0 a 100 e guarda o histórico de cada usuário.',
    tech: ['Java 21', 'Spring Boot', 'Spring Security', 'JWT', 'PostgreSQL', 'Swagger'],
    art: 'security',
    size: 'medium',
    github: 'https://github.com/pxthedev/Security-Scan',
  },
  {
    id: 'telegram-store',
    name: 'Loja no Telegram',
    category: 'Backend · Pagamentos',
    description:
      'Bot de venda de produtos digitais com saldo interno e recarga por PIX. Confirma pagamentos por webhook sem creditar duas vezes e inclui afiliados e painel administrativo.',
    tech: ['Python', 'aiogram', 'PostgreSQL', 'SQLAlchemy', 'PIX', 'Docker'],
    art: 'payments',
    size: 'medium',
    github: 'https://github.com/pxthedev/telegram7',
  },
]

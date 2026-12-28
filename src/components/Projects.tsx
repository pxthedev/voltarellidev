import { projects, type Project, type ProjectArt as ProjectArtVariant } from '../data'
import { Icon, Reveal, SectionHeader } from './ui'

type ProjectArtProps = {
  variant: ProjectArtVariant
}

function ProjectArt({ variant }: ProjectArtProps) {
  return (
    <div className="relative h-full w-full overflow-hidden border-b border-line bg-[#0d0d12] lg:border-b-0 lg:border-r">
      <div aria-hidden className="absolute inset-0 bg-grid opacity-60" />
      <div
        aria-hidden
        className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/10 blur-3xl"
      />
      <div className="relative flex h-full min-h-52 items-center justify-center p-6">
        <svg
          viewBox="0 0 320 180"
          preserveAspectRatio="xMidYMid meet"
          className="w-full max-w-sm"
          aria-hidden
        >
          {renderScene(variant)}
        </svg>
      </div>
    </div>
  )
}

function renderScene(variant: ProjectArtVariant) {
  const line = '#22222a'
  const muted = '#5d5a69'
  const text = '#9a97a6'
  const fg = '#ededf0'
  const accent = '#f4f4f5'

  switch (variant) {
    case 'news':
      return (
        <g>
          {['RSS', 'X', 'Google News'].map((source, i) => (
            <g key={source}>
              <rect x="12" y={26 + i * 48} width="80" height="30" rx="8" fill="#101014" stroke={line} />
              <text x="52" y={45 + i * 48} textAnchor="middle" fill={text} fontFamily="monospace" fontSize="10">{source}</text>
              <path d={`M92 ${41 + i * 48}C108 ${41 + i * 48} 108 89 124 89`} fill="none" stroke={muted} strokeWidth="1.5" />
            </g>
          ))}
          <rect x="124" y="62" width="76" height="54" rx="10" fill={accent} fillOpacity="0.12" stroke={accent} strokeOpacity="0.6" />
          <text x="162" y="86" textAnchor="middle" fill={fg} fontFamily="monospace" fontSize="11" fontWeight="600">Gemini</text>
          <text x="162" y="102" textAnchor="middle" fill={text} fontFamily="monospace" fontSize="9">JSON</text>
          <path d="M200 89h20" stroke={accent} strokeWidth="2" />
          <rect x="220" y="18" width="88" height="144" rx="14" fill="#101014" stroke={line} />
          {['sinopse', 'tradução', 'áudio', 'chat'].map((output, i) => (
            <g key={output}>
              <rect x="230" y={32 + i * 30} width="68" height="22" rx="6" fill="none" stroke={line} />
              <circle cx="241" cy={43 + i * 30} r="3" fill={accent} />
              <text x="250" y={46 + i * 30} fill={fg} fontFamily="monospace" fontSize="9">{output}</text>
            </g>
          ))}
        </g>
      )

    case 'finance':
      return (
        <g>
          <rect x="24" y="24" width="150" height="132" rx="12" fill="#101014" stroke={line} />
          <text x="40" y="48" fill={text} fontFamily="monospace" fontSize="10">orçamento</text>
          {[34, 58, 44, 76, 52].map((height, i) => (
            <rect
              key={height}
              x={40 + i * 24}
              y={140 - height}
              width="14"
              height={height}
              rx="3"
              fill={i === 3 ? accent : line}
            />
          ))}
          <rect x="194" y="40" width="102" height="34" rx="10" fill="none" stroke={line} />
          <rect x="206" y="50" width="66" height="5" rx="2.5" fill={muted} />
          <rect x="206" y="60" width="42" height="5" rx="2.5" fill={line} />
          <rect x="194" y="90" width="102" height="50" rx="10" fill={accent} fillOpacity="0.1" stroke={accent} strokeOpacity="0.5" />
          <text x="206" y="108" fill={accent} fontFamily="monospace" fontSize="10" fontWeight="600">IA</text>
          <rect x="206" y="116" width="76" height="5" rx="2.5" fill={text} />
          <rect x="206" y="126" width="54" height="5" rx="2.5" fill={muted} />
        </g>
      )

    case 'voice':
      return (
        <g>
          {[14, 30, 52, 36, 64, 42, 24, 12].map((height, i) => (
            <rect
              key={height}
              x={24 + i * 12}
              y={90 - height / 2}
              width="5"
              height={height}
              rx="2.5"
              fill={i === 4 ? accent : muted}
            />
          ))}
          <path d="M126 90h24" stroke={accent} strokeWidth="2" />
          <path d="m144 84 8 6-8 6" fill="none" stroke={accent} strokeWidth="2" />
          <rect x="164" y="42" width="140" height="96" rx="10" fill="#101014" stroke={line} />
          <text x="176" y="66" fill={muted} fontFamily="monospace" fontSize="10">{'{'}</text>
          <text x="184" y="84" fill={text} fontFamily="monospace" fontSize="9">type: EXPENSE</text>
          <text x="184" y="102" fill={fg} fontFamily="monospace" fontSize="9">amount: 50.00</text>
          <text x="176" y="122" fill={muted} fontFamily="monospace" fontSize="10">{'}'}</text>
        </g>
      )

    case 'payments':
      return (
        <g>
          <rect x="20" y="20" width="180" height="140" rx="10" fill="#101014" stroke={line} />
          <rect x="42" y="42" width="100" height="8" rx="4" fill={muted} />
          <rect x="42" y="62" width="70" height="8" rx="4" fill={line} />
          <rect x="42" y="88" width="110" height="28" rx="6" fill="none" stroke={accent} strokeOpacity="0.5" />
          <text x="52" y="106" fill={fg} fontFamily="monospace" fontSize="12" fontWeight="600">R$ 33,50</text>
          <g transform="translate(212,60)">
            <rect x="0" y="0" width="88" height="44" rx="10" fill="#101014" stroke={line} />
            <path d="M18 22h40" stroke={accent} strokeWidth="2" />
            <path d="m48 16 10 6-10 6" stroke={accent} strokeWidth="2" fill="none" />
            <text x="20" y="86" fill={text} fontFamily="monospace" fontSize="9">status: PAID</text>
          </g>
          <circle cx="264" cy="25" r="4" fill="#a1a1aa" />
          <text x="276" y="28" fill={muted} fontFamily="monospace" fontSize="9">webhook</text>
        </g>
      )

    case 'security':
      return (
        <g>
          <path
            d="M160 18 200 32v30c0 26-16 44-40 54-24-10-40-28-40-54V32Z"
            fill="#101014"
            stroke={accent}
            strokeWidth="2"
          />
          <path d="m143 66 12 12 22-24" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <g transform="translate(232,96)">
            <rect x="0" y="0" width="26" height="22" rx="4" fill="#101014" stroke={muted} />
            <path d="M4 0v-6a9 9 0 0 1 18 0V0" fill="none" stroke={muted} strokeWidth="2" />
            <circle cx="13" cy="11" r="3" fill={accent} />
          </g>
          <text x="40" y="132" fill={text} fontFamily="monospace" fontSize="10">auth / authorization</text>
          <text x="40" y="148" fill={muted} fontFamily="monospace" fontSize="9">secure development</text>
        </g>
      )
  }
}

type ProjectCardProps = {
  project: Project
}

function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article
      className={`group flex h-full overflow-hidden rounded-2xl border border-line bg-ink/40 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_24px_60px_-24px_rgba(255,255,255,0.18)] ${
        project.size === 'featured' ? 'flex-col lg:grid lg:grid-cols-12' : 'flex-col'
      }`}
    >
      <div
        className={
          project.size === 'featured' ? 'h-52 lg:h-auto lg:col-span-5' : 'h-44 sm:h-52'
        }
      >
        <ProjectArt variant={project.art} />
      </div>

      <div
        className={`flex flex-1 flex-col ${
          project.size === 'featured' ? 'lg:col-span-7 lg:justify-center' : ''
        } p-6 sm:p-7 ${project.size === 'featured' ? 'lg:p-10' : ''}`}
      >
        <div className="flex items-center justify-between gap-4">
          <p className="font-mono text-[11px] tracking-[0.2em] text-accent uppercase">
            {project.category}
          </p>
        </div>

        <h3 className="mt-3 text-xl font-semibold tracking-tight text-fg transition-colors duration-200 group-hover:text-accent-soft sm:text-2xl">
          {project.name}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-muted">
          {project.description}
        </p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-line bg-ink/60 px-2.5 py-1 font-mono text-[11px] text-muted transition-colors duration-200 group-hover:border-accent/30"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
          {project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`Abrir o site do ${project.name}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-soft transition-colors hover:text-accent"
            >
              Ver projeto
              <Icon
                name="arrow-right"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              />
            </a>
          ) : null}
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            aria-label={`${project.name} no GitHub`}
            className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-fg"
          >
            <Icon name="github" className="h-4 w-4" />
            GitHub
          </a>
          {project.instagram ? (
            <a
              href={`https://www.instagram.com/${project.instagram}/`}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.name} no Instagram`}
              className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-fg"
            >
              <Icon name="instagram" className="h-4 w-4" />
              @{project.instagram}
            </a>
          ) : null}
        </div>
      </div>
    </article>
  )
}

export function Projects() {
  const featured = projects.filter((p) => p.size === 'featured')
  const medium = projects.filter((p) => p.size === 'medium')

  return (
    <section id="projetos" className="scroll-mt-20">
      <div className="rounded-2xl border border-line bg-panel p-6 sm:p-10 lg:p-12">
        <SectionHeader
          index="03"
          eyebrow="Projetos"
          title="Backend e IA em produtos reais."
          description="Trabalhos selecionados: APIs em Java e Spring Boot, integrações com modelos de IA, segurança e pagamentos."
        />

        <div className="mt-10 space-y-5 sm:mt-12">
          {featured.map((project) => (
            <Reveal key={project.id}>
              <ProjectCard project={project} />
            </Reveal>
          ))}

          <div className="grid gap-5 md:grid-cols-2">
            {medium.map((project, i) => (
              <Reveal key={project.id} delay={(i % 2) * 100} className="h-full">
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

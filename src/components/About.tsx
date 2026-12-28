import { Reveal, SectionHeader } from './ui'
import { techCategories, trajectory } from '../data'

export function About() {
  return (
    <section id="sobre" className="scroll-mt-20">
      <div className="rounded-2xl border border-line bg-panel p-6 sm:p-10 lg:p-12">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHeader
              index="01"
              eyebrow="Sobre"
              title="Construindo com propósito."
              description="Sou Pedro Voltarelli, desenvolvedor backend e AI engineer. Crio APIs em Java e Spring Boot e integro modelos de IA a produtos reais."
            />
          </Reveal>

          <Reveal delay={140}>
            <h3 className="font-mono text-xs tracking-[0.25em] text-accent uppercase">
              Trajetória
            </h3>
            <ol className="mt-6 border-l border-line">
              {trajectory.map((step) => (
                <li key={step.id} className="relative pb-8 pl-6 last:pb-0">
                  <span
                    aria-hidden
                    className="absolute -left-[5px] top-1 h-[9px] w-[9px] rounded-full bg-accent ring-4 ring-panel"
                  />
                  <p className="font-mono text-xs text-dim">{step.period}</p>
                  <p className="mt-2 text-base font-semibold tracking-tight text-fg">
                    {step.title}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function TechStack() {
  return (
    <section id="stack" className="scroll-mt-20">
      <div className="rounded-2xl border border-line bg-panel p-6 sm:p-10 lg:p-12">
        <SectionHeader
          index="02"
          eyebrow="Stack"
          title="A stack que eu uso."
          description="Ferramentas e tecnologias usadas em backend, IA, dados e tooling."
        />

        <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
          {techCategories.map((category, i) => (
            <Reveal key={category.id} delay={i * 80}>
              <div className="group h-full rounded-xl border border-line bg-ink/40 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40">
                <p className="font-mono text-[11px] tracking-[0.25em] text-dim uppercase">
                  {category.title}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-line bg-ink/60 px-2.5 py-1 font-mono text-xs text-muted transition-colors duration-200 group-hover:border-accent/30 group-hover:text-fg"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

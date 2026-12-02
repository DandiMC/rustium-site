import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { useT } from '../i18n'
import { buildVars } from '../lib/builds'
import { fill } from '../lib/fill'
import { useBuilds } from '../lib/useBuilds'

export function Steps() {
  const t = useT()
  const builds = useBuilds()
  const vars = buildVars(builds)

  return (
    <section id="how" className="scroll-mt-24 border-t border-line py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow={t.steps.eyebrow} title={t.steps.title} />
        <ol className="relative mt-14 grid gap-6 md:grid-cols-3">
          <div aria-hidden className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-line-strong to-transparent md:block" />
          {t.steps.items.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.1}>
              <li className="relative flex flex-col items-start gap-5 md:items-center md:text-center">
                <span className="depth relative grid size-12 place-items-center rounded-[14px] bg-surface text-[15px] font-extrabold tabular-nums text-fg">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-[17px] font-extrabold tracking-tight">{step.title}</h3>
                  <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-muted">
                    {fill(step.description, vars)}
                  </p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  )
}

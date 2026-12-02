import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { useLocale } from '../i18n'
import { buildVars } from '../lib/builds'
import { cx } from '../lib/cx'
import { fill } from '../lib/fill'
import { useBuilds } from '../lib/useBuilds'

export function Builds() {
  const { t } = useLocale()
  const builds = useBuilds()
  const vars = buildVars(builds)
  // Only the builds that were given a write-up have one; the rest fall back to
  // a single line so a new build still shows up instead of disappearing.
  const notes: Record<string, string> = t.builds.notes

  return (
    <section id="builds" className="scroll-mt-24 border-t border-line py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow={fill(t.builds.eyebrow, vars)}
          title={fill(t.builds.title, vars)}
          description={t.builds.description}
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {builds.map((build, i) => (
            <Reveal key={build.id} delay={(i % 3) * 0.06} className="h-full">
              <article className="depth relative flex h-full flex-col rounded-card bg-surface p-5 shadow-glow">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-mono text-[15px] font-semibold tracking-tight">{build.id}</h3>
                  <span
                    className={cx(
                      'shrink-0 rounded-[7px] px-2 py-0.5 text-[11px] font-bold',
                      build.kind === 'original' ? 'bg-accent/15 text-accent' : 'bg-accent-2/12 text-accent-2',
                    )}
                  >
                    {t.builds.tags[build.kind]}
                  </span>
                </div>
                <p className="mt-3 text-[14px] leading-relaxed text-muted">{notes[build.id] ?? t.builds.genericNote}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

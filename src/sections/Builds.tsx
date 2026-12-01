import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { originalBuilds } from '../content'
import { useT } from '../i18n'
import { cx } from '../lib/cx'

export function Builds() {
  const t = useT()

  return (
    <section id="builds" className="scroll-mt-24 border-t border-line py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow={t.builds.eyebrow} title={t.builds.title} description={t.builds.description} />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.builds.items.map((build, i) => (
            <Reveal key={build.id} delay={(i % 3) * 0.06} className="h-full">
              <article className="depth relative flex h-full flex-col rounded-card bg-surface p-5 shadow-glow">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-mono text-[15px] font-semibold tracking-tight">{build.id}</h3>
                  <span
                    className={cx(
                      'shrink-0 rounded-[7px] px-2 py-0.5 text-[11px] font-bold',
                      originalBuilds.has(build.id) ? 'bg-accent/15 text-accent' : 'bg-accent-2/12 text-accent-2',
                    )}
                  >
                    {build.tag}
                  </span>
                </div>
                <p className="mt-3 text-[14px] leading-relaxed text-muted">{build.note}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { useT } from '../i18n'

// The reason to pick Rustium over the original: the builds it plays are not in
// Mojang's launcher at all, and the table says what changes (and what does not).
export function Why() {
  const t = useT()
  const cols = 'grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.05fr)] gap-2 sm:gap-4'

  return (
    <section id="why" className="scroll-mt-24 border-t border-line py-24 sm:py-32">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16">
          <Reveal>
            <SectionHeading eyebrow={t.why.eyebrow} title={t.why.title} description={t.why.description} align="left" />
            <p className="mt-6 max-w-md text-[13px] leading-relaxed text-faint">{t.why.note}</p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="depth overflow-hidden rounded-card bg-surface shadow-glow">
              <div className={`${cols} border-b border-line px-4 py-4 text-[11px] font-bold uppercase tracking-wider sm:px-6 sm:text-[12px]`}>
                <span />
                <span className="text-faint">{t.why.columns.original}</span>
                <span className="text-fg">{t.why.columns.rustium}</span>
              </div>
              {t.why.rows.map((row) => (
                <div
                  key={row.label}
                  className={`${cols} border-b border-line px-4 py-3.5 text-[12px] leading-snug last:border-b-0 sm:px-6 sm:text-[13px]`}
                >
                  <span className="text-muted">{row.label}</span>
                  <span className="text-faint">{row.original}</span>
                  <span className="font-semibold text-fg">{row.rustium}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

import { ArrowRight, ShieldCheck } from 'lucide-react'

import { Aurora } from '../components/Aurora'
import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { useLocale } from '../i18n'
import { formatBytes, formatDate } from '../lib/release'
import { useLatestRelease } from '../lib/useLatestRelease'

export function Download() {
  const { t, intl } = useLocale()
  const release = useLatestRelease()
  const installer = release.installer
  const href = installer?.url ?? release.htmlUrl

  const facts = [
    { label: t.download.facts.version, value: `v${release.version}` },
    { label: t.download.facts.size, value: installer ? formatBytes(installer.size, intl) : '—' },
    { label: t.download.facts.published, value: formatDate(release.publishedAt, intl) },
    { label: t.download.facts.platform, value: t.download.platform },
  ]

  return (
    <section id="download" className="scroll-mt-24 py-12">
      <Container>
        <Reveal>
          <div className="depth relative overflow-hidden rounded-[26px] bg-surface px-6 py-16 shadow-glow sm:px-12 sm:py-20">
            <Aurora intensity={0.85} />
            <div aria-hidden className="grid-lines pointer-events-none absolute inset-0" />
            <div aria-hidden className="noise pointer-events-none absolute inset-0" />

            <div className="relative grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
              <div>
                <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-accent">{t.download.eyebrow}</p>
                <h2 className="mt-3 text-balance text-[36px] font-extrabold leading-[1.05] tracking-[-0.02em] sm:text-[48px]">
                  Rustium {release.version}
                </h2>
                <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-muted">{t.download.description}</p>

                <div className="mt-8 flex flex-col items-start gap-3">
                  <Button size="lg" href={href} className="w-full sm:w-auto">
                    {installer ? (
                      <>
                        <span className="sm:hidden">{t.download.buttonPrefix}</span>
                        <span className="hidden sm:inline">{`${t.download.buttonPrefix} ${installer.name}`}</span>
                      </>
                    ) : (
                      t.download.releaseNotes
                    )}
                    <ArrowRight />
                  </Button>
                  {installer && (
                    <p className="break-all font-mono text-[11px] leading-relaxed text-faint sm:hidden">{installer.name}</p>
                  )}
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                    <a
                      href={release.htmlUrl}
                      className="text-[14px] text-muted underline-offset-4 transition-colors hover:text-fg hover:underline"
                    >
                      {t.download.releaseNotes}
                    </a>
                    <a
                      href={t.download.allReleases.href}
                      className="text-[14px] text-muted underline-offset-4 transition-colors hover:text-fg hover:underline"
                    >
                      {t.download.allReleases.label}
                    </a>
                  </div>
                </div>
              </div>

              <div className="depth relative rounded-card bg-bg/60 p-5 backdrop-blur">
                <dl className="grid grid-cols-2 gap-x-4 gap-y-4">
                  {facts.map((fact) => (
                    <div key={fact.label}>
                      <dt className="text-[12px] text-faint">{fact.label}</dt>
                      <dd className="mt-0.5 text-[14px] font-bold text-fg">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-5 border-t border-line pt-4">
                  <p className="text-[12px] text-faint">{t.download.shaLabel}</p>
                  <p className="mt-1 break-all font-mono text-[11px] leading-relaxed text-muted">{installer?.sha256 ?? '—'}</p>
                </div>
                <p className="mt-4 flex items-start gap-2 text-[12px] leading-relaxed text-muted">
                  <ShieldCheck className="mt-0.5 size-4 shrink-0 text-accent-2" />
                  {t.download.note}
                </p>
                {release.degraded && (
                  <p className="mt-3 rounded-[8px] bg-accent-3/10 px-3 py-2 text-[11px] leading-relaxed text-accent-3">
                    {t.download.unavailable}
                  </p>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

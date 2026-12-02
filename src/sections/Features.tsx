import { motion } from 'motion/react'
import { Check, X } from 'lucide-react'
import type { ReactElement } from 'react'

import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { useLocale, useT } from '../i18n'
import { cx } from '../lib/cx'
import { formatBytes } from '../lib/release'
import { useBuilds } from '../lib/useBuilds'
import { useLatestRelease } from '../lib/useLatestRelease'

const visuals: Record<string, () => ReactElement> = {
  nojava: NoJavaVisual,
  worlds: WorldsVisual,
  anybuild: AnyBuildVisual,
  installer: InstallerVisual,
}

export function Features() {
  const t = useT()

  return (
    <section id="features" className="scroll-mt-24 py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow={t.features.eyebrow} title={t.features.title} description={t.features.description} />
        <div className="mt-14 grid auto-rows-[320px] grid-cols-1 gap-4 md:grid-cols-3">
          {t.features.items.map((item, i) => {
            const Visual = visuals[item.key]
            return (
              <Reveal key={item.key} delay={(i % 3) * 0.08} className={cx(item.span === 2 && 'md:col-span-2')}>
                <article className="depth group relative flex h-full flex-col overflow-hidden rounded-card bg-surface shadow-glow transition-colors duration-300 hover:[--depth-edge:rgb(255_255_255/0.22)]">
                  <div className="relative flex-1 overflow-hidden">{Visual && <Visual />}</div>
                  {/* Fixed height so dividers line up across a row regardless of copy length. */}
                  <div className="relative min-h-[96px] border-t border-line px-6 pt-4">
                    <h3 className="text-[16px] font-extrabold tracking-tight">{item.title}</h3>
                    <p className="mt-1 line-clamp-2 text-[14px] leading-snug text-muted">{item.description}</p>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

const stateTone = {
  yes: 'bg-accent-2/15 text-accent-2',
  no: 'bg-accent-3/15 text-accent-3',
  opt: 'bg-white/[0.06] text-muted',
}

function NoJavaVisual() {
  const t = useT()
  return (
    <div className="absolute inset-0 flex items-center justify-center p-6">
      <ul className="flex w-full max-w-[420px] flex-col gap-2">
        {t.features.requirements.map((req, i) => (
          <motion.li
            key={req.label}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="depth relative flex h-12 items-center gap-3 rounded-[12px] bg-bg/50 pl-3 pr-3 text-[13px]"
          >
            <span
              className={cx(
                'round grid size-6 shrink-0 place-items-center',
                req.state === 'yes' && 'bg-accent-2/15 text-accent-2',
                req.state === 'no' && 'bg-accent-3/15 text-accent-3',
                req.state === 'opt' && 'bg-white/[0.06] text-muted',
              )}
            >
              {req.state === 'yes' ? (
                <Check className="size-3.5" />
              ) : req.state === 'no' ? (
                <X className="size-3.5" />
              ) : (
                <span className="size-1.5 rounded-full bg-current" />
              )}
            </span>
            <span className="min-w-0 flex-1 truncate text-fg/90">{req.label}</span>
            <span className={cx('shrink-0 rounded-[7px] px-2 py-0.5 text-[11px]', stateTone[req.state as keyof typeof stateTone])}>
              {req.value}
            </span>
          </motion.li>
        ))}
      </ul>
    </div>
  )
}

function WorldsVisual() {
  const t = useT()
  return (
    <div className="absolute inset-0 flex items-center justify-center p-6">
      <ul className="flex w-full max-w-[260px] flex-col gap-2">
        {t.features.worldsSample.map((world, i) => (
          <li
            key={world.name}
            className={cx(
              'depth relative flex flex-col gap-1 rounded-[12px] bg-bg/50 px-3 py-2.5',
              i === 0 && '[--depth-edge:rgb(255_255_255/0.22)]',
            )}
          >
            <span className="flex items-center gap-2 text-[12.5px] text-fg/90">
              <span className="size-2.5 shrink-0 rounded-[3px] bg-[linear-gradient(150deg,#ff6fae,#ff1f6f)]" />
              <span className="truncate">{world.name}</span>
            </span>
            <span className="pl-[18px] font-mono text-[10.5px] text-faint">{world.meta}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function AnyBuildVisual() {
  const builds = useBuilds()
  // A fixed 3×3 grid: the first builds plus the Classic the copy names, so the
  // highlight never falls out of the slice now that the list is long.
  const highlight = builds.filter((build) => build.id === 'c0.0.12a')
  const visible = [
    ...builds.filter((build) => build.id !== 'c0.0.12a').slice(0, 9 - highlight.length),
    ...highlight,
  ]
  return (
    <div className="absolute inset-0 flex items-center justify-center p-6">
      <div className="grid grid-cols-3 gap-1.5">
        {visible.map((build) => (
          <span
            key={build.id}
            className={cx(
              'depth relative grid h-8 place-items-center rounded-[8px] font-mono text-[10px]',
              build.id === 'c0.0.12a'
                ? 'bg-accent/20 text-accent [--depth-edge:rgb(255_46_126/0.5)]'
                : 'bg-bg/60 text-faint',
            )}
          >
            {build.id}
          </span>
        ))}
      </div>
    </div>
  )
}

function InstallerVisual() {
  const t = useT()
  const { intl } = useLocale()
  const release = useLatestRelease()
  const name = release.installer?.name ?? 'Rustium-setup.exe'
  const size = release.installer ? formatBytes(release.installer.size, intl) : '—'

  return (
    <div className="absolute inset-0 flex items-center justify-center p-6">
      <div className="depth relative w-full max-w-[420px] rounded-[14px] bg-bg/50 p-4">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-[9px] bg-accent/15 font-mono text-[10px] text-accent">exe</span>
          <div className="min-w-0 flex-1">
            <p className="truncate font-mono text-[12px] text-fg/90">{name}</p>
            <p className="text-[11px] text-faint">{t.features.installer.sub}</p>
          </div>
          <span className="shrink-0 text-[11px] text-muted">{size}</span>
        </div>
        <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
          <motion.div
            className="h-full rounded-full bg-[linear-gradient(90deg,#ff1f6f,#ff6fae)]"
            initial={{ width: '8%' }}
            whileInView={{ width: '100%' }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
        <div className="mt-3 flex items-center gap-2 text-[11px] text-muted">
          <Check className="size-3.5 text-accent-2" />
          {t.features.installer.keep}
        </div>
      </div>
    </div>
  )
}

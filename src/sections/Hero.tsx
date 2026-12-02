import { motion } from 'motion/react'
import { ArrowRight, Sparkles } from 'lucide-react'

import { Aurora } from '../components/Aurora'
import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { shots } from '../content'
import { useLocale } from '../i18n'
import { asset } from '../lib/asset'
import { buildVars } from '../lib/builds'
import { fill } from '../lib/fill'
import { formatBytes } from '../lib/release'
import { useBuilds } from '../lib/useBuilds'
import { useLatestRelease } from '../lib/useLatestRelease'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const { t, intl } = useLocale()
  const release = useLatestRelease()
  const builds = useBuilds()
  const downloadHref = release.installer?.url ?? release.htmlUrl
  const size = release.installer ? formatBytes(release.installer.size, intl) : '—'

  return (
    <section className="relative overflow-hidden pt-36 pb-10 sm:pt-44">
      <Aurora />
      <div aria-hidden className="grid-lines pointer-events-none absolute inset-x-0 top-0 h-[720px]" />
      <div aria-hidden className="noise pointer-events-none absolute inset-0" />

      <Container className="relative">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <motion.a
            href={release.htmlUrl}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="depth relative inline-flex h-8 items-center gap-2 rounded-[10px] bg-white/[0.05] pl-2 pr-3 text-[13px] text-muted backdrop-blur transition-colors hover:text-fg"
          >
            <Sparkles className="size-3.5 text-accent" />v{release.version} · {fill(t.hero.badge, buildVars(builds))}
            <ArrowRight className="size-3.5" />
          </motion.a>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="mt-6 text-balance text-[40px] font-extrabold leading-[1.04] tracking-[-0.02em] sm:text-[64px] sm:leading-[1.02] md:text-[74px]"
          >
            {t.hero.titleA}
            <br className="hidden sm:block" />{' '}
            {t.hero.titleB}
            <span className="text-gradient">{t.hero.highlight}</span>
            {t.hero.titleC}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
            className="mt-6 max-w-xl text-pretty text-[17px] leading-relaxed text-muted sm:text-[19px]"
          >
            {fill(t.hero.description, buildVars(builds))}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease }}
            className="mt-8 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row"
          >
            <Button size="lg" href={downloadHref} className="w-full sm:w-auto">
              {t.hero.primary}
              <ArrowRight />
            </Button>
            <Button size="lg" variant="secondary" href="#builds" className="w-full sm:w-auto">
              {t.hero.secondary}
            </Button>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-4 text-[13px] text-faint"
          >
            {t.hero.facts[0]} · {size} · {t.hero.facts[1]}
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40, rotateX: 12 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1.1, delay: 0.35, ease }}
          style={{ transformPerspective: 1400 }}
          className="relative mx-auto mt-16 max-w-[1040px] sm:mt-20"
        >
          <div
            aria-hidden
            className="absolute -inset-x-10 -top-10 bottom-0 -z-10 rounded-[40px] bg-[radial-gradient(60%_50%_at_50%_0%,rgb(255_46_126/0.28),transparent)] blur-2xl"
          />
          <div className="depth relative overflow-hidden rounded-window bg-surface shadow-glow">
            <div className="flex h-11 items-center gap-2 border-b border-line bg-bg/40 px-4">
              <span className="round size-2.5 bg-accent/80" />
              <span className="round size-2.5 bg-accent-3/70" />
              <span className="round size-2.5 bg-white/20" />
              <span className="ml-3 font-mono text-[12px] text-faint">{t.hero.windowTitle}</span>
              <span className="ml-auto rounded-[7px] bg-white/[0.06] px-2 py-0.5 text-[11px] text-muted">
                {t.hero.windowMeta}
              </span>
            </div>
            <img
              src={asset(shots.launcher)}
              alt={t.hero.shotAlt}
              width={1350}
              height={788}
              className="aspect-[16/10] w-full object-cover object-top"
            />
          </div>
        </motion.div>
      </Container>
    </section>
  )
}

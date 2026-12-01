import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'

import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { shots } from '../content'
import { useT } from '../i18n'
import { asset } from '../lib/asset'
import { cx } from '../lib/cx'

export function Showcase() {
  const t = useT()
  const [active, setActive] = useState(t.showcase.tabs[0].key)
  const tab = t.showcase.tabs.find((item) => item.key === active) ?? t.showcase.tabs[0]
  const src = shots[tab.key as keyof typeof shots] ?? shots.launcher

  return (
    <section className="border-t border-line py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow={t.showcase.eyebrow} title={t.showcase.title} align="left" />
        <div className="mt-12 grid gap-8 lg:grid-cols-[320px_1fr] lg:gap-12">
          <Reveal>
            <ul className="flex flex-col gap-1">
              {t.showcase.tabs.map((item) => {
                const isActive = item.key === active
                return (
                  <li key={item.key}>
                    <button
                      type="button"
                      onClick={() => setActive(item.key)}
                      aria-pressed={isActive}
                      className={cx(
                        'relative w-full rounded-card-sm px-5 py-4 text-left transition-colors',
                        isActive ? 'bg-surface' : 'hover:bg-white/[0.04]',
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="showcase-active"
                          className="depth absolute inset-0 rounded-card-sm"
                          transition={{ type: 'spring', stiffness: 400, damping: 36 }}
                        />
                      )}
                      <span className={cx('relative block text-[16px] font-extrabold', isActive ? 'text-fg' : 'text-muted')}>
                        {item.title}
                      </span>
                      <span className="relative mt-1 block text-[14px] leading-relaxed text-muted">{item.description}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="depth relative aspect-[16/10] overflow-hidden rounded-card bg-bg shadow-glow">
              <AnimatePresence mode="wait">
                <motion.img
                  key={tab.key}
                  src={asset(src)}
                  alt={tab.alt}
                  initial={{ opacity: 0, y: 12, scale: 0.99 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.99 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 h-full w-full object-contain p-2 sm:p-3"
                />
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

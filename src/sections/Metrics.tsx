import { animate, useInView } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { useLocale, useT } from '../i18n'
import { useBuilds } from '../lib/useBuilds'
import { useLatestRelease } from '../lib/useLatestRelease'

function CountUp({ value, decimals = 0, suffix = '' }: { value: number; decimals?: number; suffix?: string }) {
  const { intl } = useLocale()
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(v),
    })
    return () => controls.stop()
  }, [inView, value])

  return (
    <span ref={ref} className="tabular-nums">
      {display.toLocaleString(intl, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  )
}

type Tile = { value: number; suffix?: string; decimals?: number; label: string }

export function Metrics() {
  const t = useT()
  const release = useLatestRelease()
  const builds = useBuilds()
  const sizeMb = release.installer ? Math.round((release.installer.size / 1024 / 1024) * 10) / 10 : 0

  const tiles: Tile[] = [
    { value: builds.length, label: t.metrics.buildsLabel },
    ...t.metrics.before,
    { value: sizeMb, decimals: 1, suffix: ' MB', label: t.metrics.sizeLabel },
    ...t.metrics.after,
  ]

  return (
    <section className="border-t border-line py-20">
      <Container>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">
          {tiles.map((tile, i) => (
            <Reveal key={tile.label} delay={i * 0.08}>
              <div className="flex flex-col gap-2 md:items-center md:text-center">
                <dd className="order-1 text-[40px] font-extrabold leading-none tracking-[-0.02em] sm:text-[48px]">
                  <CountUp value={tile.value} decimals={tile.decimals} suffix={tile.suffix} />
                </dd>
                <dt className="order-2 text-[14px] text-muted">{tile.label}</dt>
              </div>
            </Reveal>
          ))}
        </dl>
      </Container>
    </section>
  )
}

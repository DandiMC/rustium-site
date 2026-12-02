import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { useT } from '../i18n'
import { buildVars } from '../lib/builds'
import { fill } from '../lib/fill'
import { useBuilds } from '../lib/useBuilds'

// The build selector of the launcher, scrolling: every build its own exe.
export function BuildStrip() {
  const t = useT()
  const builds = useBuilds()
  const ids = builds.map((build) => build.id)
  const doubled = [...ids, ...ids]

  return (
    <section className="py-12">
      <Container>
        <Reveal>
          <p className="text-center text-[13px] text-faint">{fill(t.strip.caption, buildVars(builds))}</p>
        </Reveal>
        <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
          <ul className="flex w-max animate-marquee items-center gap-3 pr-3 hover:[animation-play-state:paused]">
            {doubled.map((id, i) => (
              <li
                key={`${id}-${i}`}
                className="depth relative inline-flex h-9 shrink-0 items-center gap-2 rounded-[10px] bg-white/[0.04] px-3 font-mono text-[12px] text-fg/70"
              >
                <span className="round size-1.5 bg-accent" />
                {id}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}

import { Container } from '../components/Container'
import { LanguagePicker } from '../components/LanguagePicker'
import { Logo } from '../components/Logo'
import { useT } from '../i18n'

export function Footer() {
  const t = useT()

  return (
    <footer className="pb-10 pt-20">
      <Container>
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(4,1fr)] md:gap-12">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-muted">{t.footer.blurb}</p>
            <LanguagePicker className="mt-5" />
          </div>
          {/* Two link columns on phones; on md the wrapper dissolves so each column is a grid item again. */}
          <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:gap-x-6 md:contents">
            {t.footer.columns.map((col) => (
              <div key={col.title}>
                <p className="text-[13px] font-bold text-fg">{col.title}</p>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className="text-[14px] text-muted transition-colors hover:text-fg">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-16 flex flex-col-reverse items-start justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
          <p className="text-[13px] text-faint">{t.footer.legal}</p>
          <div className="flex items-center gap-1">
            {t.footer.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="grid size-9 place-items-center rounded-[10px] text-muted transition-colors hover:bg-white/[0.07] hover:text-fg"
              >
                <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
                  <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.17c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.27 5.68.41.36.78 1.05.78 2.12v3.15c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  )
}

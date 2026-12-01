import { localeInfo, locales, useLocale } from '../i18n'
import { cx } from '../lib/cx'

// The same five pills the launcher shows under "Idioma".
export function LanguagePicker({ className, full }: { className?: string; full?: boolean }) {
  const { t, locale, setLocale } = useLocale()

  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className={cx('flex items-center gap-1', full && 'w-full', className)}
    >
      {locales.map((code) => {
        const active = code === locale
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLocale(code)}
            aria-pressed={active}
            lang={localeInfo[code].htmlLang}
            className={cx(
              'h-8 rounded-[9px] px-2.5 text-[12px] font-bold uppercase tracking-wide transition-colors',
              full && 'flex-1',
              active
                ? 'bg-accent text-white shadow-[0_6px_18px_-8px_rgb(255_46_126/0.9)]'
                : 'text-muted hover:bg-white/[0.07] hover:text-fg',
            )}
          >
            {localeInfo[code].label}
          </button>
        )
      })}
    </div>
  )
}

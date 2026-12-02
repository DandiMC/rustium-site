import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

import { de } from './de'
import { en } from './en'
import { es, type Dict } from './es'
import { fr } from './fr'
import { pt } from './pt'
import { buildVars } from '../lib/builds'
import { fill } from '../lib/fill'
import { useBuilds } from '../lib/useBuilds'

// The languages the launcher itself ships (EN, ES, PT, FR, DE), in its order.
export const locales = ['en', 'es', 'pt', 'fr', 'de'] as const
export type Locale = (typeof locales)[number]

export const localeInfo: Record<Locale, { label: string; htmlLang: string; intl: string }> = {
  en: { label: 'EN', htmlLang: 'en', intl: 'en-US' },
  es: { label: 'ES', htmlLang: 'es', intl: 'es-ES' },
  pt: { label: 'PT', htmlLang: 'pt', intl: 'pt-BR' },
  fr: { label: 'FR', htmlLang: 'fr', intl: 'fr-FR' },
  de: { label: 'DE', htmlLang: 'de', intl: 'de-DE' },
}

const dictionaries: Record<Locale, Dict> = { en, es, pt, fr, de }
const STORAGE_KEY = 'rustium.locale'

function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (locales as readonly string[]).includes(value)
}

// Stored choice first, then the browser's own preferences, then English.
function detectLocale(): Locale {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (isLocale(stored)) return stored
  } catch {
    // Private mode: fall through to the browser language.
  }
  const preferred = [...(navigator.languages ?? []), navigator.language].filter(Boolean)
  for (const tag of preferred) {
    const code = tag.toLowerCase().split('-')[0]
    if (isLocale(code)) return code
  }
  return 'en'
}

type LocaleContextValue = { locale: Locale; intl: string; t: Dict; setLocale: (locale: Locale) => void }

const LocaleContext = createContext<LocaleContextValue>({
  locale: 'en',
  intl: localeInfo.en.intl,
  t: dictionaries.en,
  setLocale: () => undefined,
})

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(detectLocale)
  // The description names a build count, so it follows the launcher's list.
  const builds = useBuilds()

  useEffect(() => {
    const dict = dictionaries[locale]
    const info = localeInfo[locale]
    document.documentElement.lang = info.htmlLang
    document.title = dict.meta.title
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', fill(dict.meta.description, buildVars(builds)))
  }, [locale, builds])

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // The choice only lasts this visit when storage is unavailable.
    }
  }, [])

  const value = useMemo(
    () => ({ locale, intl: localeInfo[locale].intl, t: dictionaries[locale], setLocale }),
    [locale, setLocale],
  )

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useLocale() {
  return useContext(LocaleContext)
}

export function useT(): Dict {
  return useContext(LocaleContext).t
}

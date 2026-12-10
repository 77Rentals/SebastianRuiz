import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Lang, Pair } from '@/content/types'

const KEY = 'sr_lang'

type LangContext = {
  lang: Lang
  setLang: (lang: Lang) => void
  /** Picks the current language out of a pair. */
  t: (pair: Pair) => string
}

const Ctx = createContext<LangContext | null>(null)

function fromQuery(): Lang | null {
  const m = /[?&]lang=(en|es)\b/.exec(window.location.search)
  return m ? (m[1] as Lang) : null
}

function remember(lang: Lang) {
  try {
    window.localStorage.setItem(KEY, lang)
  } catch {
    /* private mode */
  }
}

/** ?lang= wins, then the saved choice, then Spanish for Spanish browsers. */
function initialLang(): Lang {
  const q = fromQuery()
  if (q) return q
  try {
    const saved = window.localStorage.getItem(KEY)
    if (saved === 'en' || saved === 'es') return saved
  } catch {
    /* private mode */
  }
  return (navigator.language || 'en').toLowerCase().startsWith('es') ? 'es' : 'en'
}

export function LangProvider({ meta, children }: { meta: { title: Pair; description: Pair }; children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)

  useEffect(() => {
    if (fromQuery()) remember(lang)
    // Only on first load: a ?lang= link is an explicit choice.
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = meta.title[lang]
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description[lang])
  }, [lang, meta])

  const setLang = useCallback((next: Lang) => {
    remember(next)
    setLangState(next)
  }, [])

  const value = useMemo<LangContext>(() => ({ lang, setLang, t: (pair) => pair[lang] }), [lang, setLang])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useLang() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useLang must be used inside <LangProvider>')
  return ctx
}

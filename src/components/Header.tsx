import { Download, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { buttonVariants } from '@/components/ui/button'
import { links, nav } from '@/content/site'
import { useLang } from '@/lib/lang'
import { cn } from '@/lib/utils'

export function LangToggle() {
  const { lang, setLang, t } = useLang()
  return (
    <button
      type="button"
      aria-label={t(nav.switchLang)}
      onClick={() => setLang(lang === 'en' ? 'es' : 'en')}
      className="inline-flex items-center rounded-full border border-line bg-surface p-[3px] text-[0.85rem] font-semibold"
    >
      {(['en', 'es'] as const).map((code) => (
        <span
          key={code}
          className={cn(
            'rounded-full px-2 py-1 uppercase transition-colors sm:px-2.5',
            lang === code ? 'bg-ink text-white' : 'text-ink-soft',
          )}
        >
          {code}
        </span>
      ))}
    </button>
  )
}

export function Header({ page }: { page: 'home' | 'journey' }) {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const [stuck, setStuck] = useState(false)

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 8)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  // On the home page, section links stay in the document instead of reloading it.
  const href = (h: string) => (page === 'home' && h.startsWith('/#') ? h.slice(1) : h)

  return (
    <>
      <a
        href="#main"
        className="absolute -top-16 left-3 z-[100] rounded-lg bg-ink px-4 py-2.5 text-white focus:top-3"
      >
        {t(nav.skip)}
      </a>
      <header className={cn('sticky top-0 z-50 border-b bg-paper transition-colors', stuck ? 'border-line' : 'border-transparent')}>
        <div className="wrap relative flex min-h-[66px] items-center gap-2 sm:gap-4">
          <a href="/" className="display mr-auto text-lg whitespace-nowrap no-underline sm:text-xl">
            Sebastian Ruiz
          </a>
          <nav
            id="menu"
            aria-label={t(nav.main)}
            className={cn(
              'max-xl:absolute max-xl:inset-x-0 max-xl:top-full max-xl:flex-col max-xl:border-b max-xl:border-line max-xl:bg-paper max-xl:px-[clamp(20px,5vw,56px)] max-xl:pt-2 max-xl:pb-5',
              'xl:flex xl:gap-1',
              open ? 'max-xl:flex' : 'max-xl:hidden',
            )}
          >
            {nav.items.map((item) => {
              const current = page === 'journey' && item.href === '/journey.html'
              return (
                <a
                  key={item.href}
                  href={href(item.href)}
                  aria-current={current ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'font-medium whitespace-nowrap no-underline max-xl:border-b max-xl:border-line max-xl:px-1 max-xl:py-3.5 max-xl:text-lg',
                    'xl:px-3 xl:py-2 xl:text-[0.975rem]',
                    current && 'max-xl:font-bold',
                  )}
                >
                  <span className={cn('xl:underline-reveal', current && 'xl:after:!scale-x-100')}>{t(item.label)}</span>
                </a>
              )
            })}
            <a
              href={t(links.cv)}
              download
              onClick={() => setOpen(false)}
              className={cn(buttonVariants(), 'mt-4 xl:hidden')}
            >
              <Download className="size-4" aria-hidden />
              {t(nav.downloadCv)}
            </a>
          </nav>
          <LangToggle />
          {/* The CV is one tap away at every width: full label on wide screens, "CV" below. */}
          <a href={t(links.cv)} download aria-label={t(nav.downloadCv)} className={cn(buttonVariants({ size: 'sm' }), 'max-sm:px-3')}>
            <Download className="size-4" aria-hidden />
            <span className="xl:hidden">{t(nav.cvShort)}</span>
            <span className="max-xl:hidden">{t(nav.downloadCv)}</span>
          </a>
          <button
            type="button"
            aria-controls="menu"
            aria-expanded={open}
            aria-label={t(nav.menu)}
            onClick={() => setOpen((o) => !o)}
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg border border-line bg-surface xl:hidden"
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </header>
    </>
  )
}

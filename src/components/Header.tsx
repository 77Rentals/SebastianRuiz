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
          className={cn('rounded-full px-2.5 py-1 uppercase', lang === code ? 'bg-ink text-white' : 'text-ink-soft')}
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
        <div className="wrap relative flex min-h-[66px] items-center gap-3 sm:gap-5">
          <a href="/" className="display mr-auto text-xl whitespace-nowrap no-underline">
            Sebastian Ruiz
          </a>
          <nav
            id="menu"
            aria-label={t(nav.main)}
            className={cn(
              'max-lg:absolute max-lg:inset-x-0 max-lg:top-full max-lg:flex-col max-lg:border-b max-lg:border-line max-lg:bg-paper max-lg:px-[clamp(20px,5vw,56px)] max-lg:pt-2 max-lg:pb-5',
              'lg:flex lg:gap-1',
              open ? 'max-lg:flex' : 'max-lg:hidden',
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
                    'font-medium no-underline max-lg:border-b max-lg:border-line max-lg:px-1 max-lg:py-3.5 max-lg:text-lg',
                    'lg:rounded-md lg:px-3 lg:py-2 lg:text-[0.975rem] lg:hover:bg-ink/[0.07]',
                    current && 'max-lg:font-bold lg:rounded-none lg:shadow-[inset_0_-2px_0_var(--color-ink)]',
                  )}
                >
                  {t(item.label)}
                </a>
              )
            })}
          </nav>
          <LangToggle />
          <a href={t(links.cv)} download className={cn(buttonVariants({ size: 'sm' }), 'max-lg:hidden')}>
            <Download className="size-4" aria-hidden />
            {t(nav.downloadCv)}
          </a>
          <button
            type="button"
            aria-controls="menu"
            aria-expanded={open}
            aria-label={t(nav.menu)}
            onClick={() => setOpen((o) => !o)}
            className="inline-flex size-11 items-center justify-center rounded-lg border border-line bg-surface lg:hidden"
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </header>
    </>
  )
}

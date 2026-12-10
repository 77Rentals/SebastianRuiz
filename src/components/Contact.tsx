import { ArrowUpRight, Download } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { contact, footer, hero, links } from '@/content/site'
import { useLang } from '@/lib/lang'

export function Contact({ page }: { page: 'home' | 'journey' }) {
  const { t } = useLang()
  const ways = [
    { label: t(contact.email), value: links.email, href: `mailto:${links.email}`, external: false },
    { label: 'WhatsApp', value: links.phone, href: links.whatsapp, external: true },
    { label: 'LinkedIn', value: links.linkedinLabel, href: links.linkedin, external: true },
  ]
  return (
    <section id="contact" className="on-dark band bg-board text-white">
      <div className="wrap grid items-end gap-x-[clamp(32px,6vw,88px)] gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,320px)]">
        <div>
          <h2 className="title max-w-[16ch]">{t(contact.title)}</h2>
          <p className="lead text-board-soft">{t(contact.lead)}</p>
          <div className="mt-[clamp(28px,4vw,44px)] border-t border-board-line">
            {ways.map((w) => (
              <a
                key={w.label}
                href={w.href}
                {...(w.external ? { target: '_blank', rel: 'noopener' } : {})}
                className="group grid items-baseline gap-x-6 gap-y-1 border-b border-board-line py-[18px] no-underline sm:grid-cols-[9rem_minmax(0,1fr)]"
              >
                <span className="inline-flex items-center gap-1.5 text-[0.95rem] text-board-soft">
                  {w.label}
                  <ArrowUpRight
                    aria-hidden
                    className="size-4 transition-[translate,color] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-human group-focus-visible:text-human"
                  />
                </span>
                <b className="display text-[clamp(1.05rem,0.8rem+1.7vw,2rem)] font-semibold [overflow-wrap:anywhere] transition-colors group-hover:text-human group-focus-visible:text-human">
                  {w.value}
                </b>
              </a>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={t(links.cv)} download className={buttonVariants({ variant: 'human' })}>
              <Download className="size-4" aria-hidden />
              {t(contact.downloadCv)}
            </a>
            {page === 'home' ? (
              <a href="/journey.html" className={buttonVariants({ variant: 'light' })}>
                {t(contact.toJourney)}
              </a>
            ) : (
              <a href="/#ai-systems" className={buttonVariants({ variant: 'light' })}>
                {t(contact.toSystems)}
              </a>
            )}
          </div>
        </div>
        <img
          src="/assets/seb-77rentals.jpg"
          width={960}
          height={1280}
          alt={t(hero.portraitAlt)}
          loading="lazy"
          decoding="async"
          className="aspect-[4/5] w-full rounded-lg bg-board-raised object-cover object-[50%_22%] max-lg:max-w-[320px]"
        />
      </div>
    </section>
  )
}

export function Footer() {
  const { t } = useLang()
  return (
    <footer className="on-dark border-t border-board-line bg-board text-[0.92rem] text-board-soft">
      <div className="wrap flex flex-wrap justify-between gap-x-6 gap-y-2 py-[22px]">
        <p>
          &copy; 2026 Sebastian Ruiz. {t(footer.place)}
        </p>
        <nav aria-label={t(footer.label)} className="flex flex-wrap gap-x-5 gap-y-1.5 text-white [&_a]:underline">
          <a href="/">{t(footer.home)}</a>
          <a href="/journey.html">{t(footer.journey)}</a>
          <a href={t(links.cv)} download>
            {t(footer.cv)}
          </a>
          <a href={links.linkedin} target="_blank" rel="noopener">
            LinkedIn
          </a>
        </nav>
      </div>
    </footer>
  )
}

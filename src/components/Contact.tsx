import { ArrowUpRight, Download } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { WordmarkFooter } from '@/components/ui/wordmark-footer'
import { contact, footer, hero, links, openTo } from '@/content/site'
import { useLang } from '@/lib/lang'

/* The closing block: one primary action (the CV), one secondary (the journey),
   and the direct ways to reach him as small links. */
export function Contact({ page }: { page: 'home' | 'journey' }) {
  const { t } = useLang()
  const ways = [
    { label: t(contact.email), value: links.email, href: `mailto:${links.email}`, external: false },
    { label: 'WhatsApp', value: links.phone, href: links.whatsapp, external: true },
    { label: 'LinkedIn', value: links.linkedinLabel, href: links.linkedin, external: true },
  ]
  return (
    <section id="contact" className="on-dark band bg-board text-white">
      <div className="wrap grid items-center gap-x-[clamp(32px,6vw,88px)] gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,300px)]">
        <div>
          <h2 className="display max-w-[14ch] text-[clamp(2.6rem,1.4rem+5vw,5.5rem)] leading-[0.95] tracking-[-0.03em]">{t(contact.title)}</h2>
          <p className="lead text-board-soft">{t(contact.lead)}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={t(links.cv)} download className={buttonVariants({ variant: 'human', className: 'min-h-14 px-7 text-[1.05rem]' })}>
              <Download className="size-[18px]" aria-hidden />
              {t(contact.downloadCv)}
            </a>
            {page === 'home' ? (
              <a href="/journey.html" className={buttonVariants({ variant: 'light', className: 'min-h-14 px-7' })}>
                {t(contact.toJourney)}
              </a>
            ) : (
              <a href="/#ai-systems" className={buttonVariants({ variant: 'light', className: 'min-h-14 px-7' })}>
                {t(contact.toSystems)}
              </a>
            )}
          </div>
          <ul aria-label={t(contact.ways)} className="mt-9 flex flex-col gap-x-10 gap-y-1 border-t border-board-line pt-5 sm:flex-row sm:flex-wrap">
            {ways.map((w) => (
              <li key={w.label}>
                <a
                  href={w.href}
                  {...(w.external ? { target: '_blank', rel: 'noopener' } : {})}
                  className="group flex min-h-11 flex-col justify-center py-1.5"
                >
                  <span className="inline-flex items-center gap-1 text-[0.85rem] text-board-soft">
                    {w.label}
                    <ArrowUpRight
                      aria-hidden
                      className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                  <span className="w-fit text-[0.98rem] font-semibold [overflow-wrap:anywhere]">
                    <span className="underline-reveal">{w.value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <img
          src={links.portrait}
          width={428}
          height={535}
          alt={t(hero.portraitAlt)}
          loading="lazy"
          decoding="async"
          className="aspect-[4/5] w-full rounded-lg bg-board-raised object-cover max-lg:max-w-[240px]"
        />
      </div>
    </section>
  )
}

export function Footer({ page }: { page: 'home' | 'journey' }) {
  const { t } = useLang()
  const at = (hash: string) => (page === 'home' ? hash : `/${hash}`)
  return (
    <WordmarkFooter
      name="Sebastian Ruiz"
      description={t(footer.role)}
      status={`${t(openTo.roles)} · ${t(openTo.where)}`}
      navLabel={t(footer.label)}
      legal={`© 2026 Sebastian Ruiz. ${t(footer.built)}`}
      columns={[
        {
          title: t(footer.columns.cv),
          links: [
            { label: t(footer.cvEn), href: links.cv.en, download: true },
            { label: t(footer.cvEs), href: links.cv.es, download: true },
          ],
        },
        {
          title: t(footer.columns.site),
          links: [
            { label: t(footer.systems), href: at('#ai-systems') },
            { label: t(footer.experience), href: at('#experience') },
            { label: t(footer.journey), href: '/journey.html' },
          ],
        },
        {
          title: t(footer.columns.contact),
          links: [
            { label: t(footer.email), href: `mailto:${links.email}` },
            { label: 'WhatsApp', href: links.whatsapp, external: true },
            { label: 'LinkedIn', href: links.linkedin, external: true },
          ],
        },
      ]}
    />
  )
}

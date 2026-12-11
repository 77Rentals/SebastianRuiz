import { Download } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { NumberTicker } from '@/components/ui/number-ticker'
import { ReadingReveal } from '@/components/ui/reading-reveal'
import { band, links, nav, results, story } from '@/content/site'
import { useLang } from '@/lib/lang'
import { cn } from '@/lib/utils'

/* Three proofs, the AI adoption result first. */
export function Results() {
  const { t } = useLang()
  return (
    <section id="results" className="bg-surface py-[clamp(48px,7vw,96px)]">
      <div className="wrap">
        <h2 className="sr-only">{t(results.title)}</h2>
        <div className="grid items-stretch gap-x-[clamp(28px,5vw,72px)] gap-y-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
          <figure>
            {/* Eight SDR seats, two still filled. */}
            <div role="img" aria-label={t(results.dotsLabel)} className="flex flex-wrap items-center gap-2.5">
              {Array.from({ length: 8 }, (_, i) => (
                <i
                  key={i}
                  className={cn(
                    'aspect-square w-[clamp(26px,4.2vw,44px)] rounded-full',
                    i < 2 ? 'bg-agent' : 'border-2 border-dashed border-[#9aa5ba]',
                  )}
                />
              ))}
            </div>
            <figcaption className="mt-5">
              <p className="display max-w-[23ch] text-[clamp(1.7rem,1.1rem+2.2vw,2.9rem)] leading-[1.04]">{t(results.teamLine)}</p>
              <p className="mt-3 max-w-[48ch] text-ink-soft">{t(results.teamNote)}</p>
            </figcaption>
          </figure>

          <dl className="grid content-end border-t-2 border-ink">
            {results.figures.map((row, i) => (
              <div key={row.figure.en} className="border-b border-line py-5">
                <dt className="display text-[clamp(1.9rem,1.3rem+1.6vw,2.6rem)] leading-none whitespace-nowrap">
                  <NumberTicker value={t(row.figure)} delay={i * 120} />
                </dt>
                <dd className="mt-2 text-ink-soft">{t(row.text)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

/* His story in three sentences; the words light up as the reader scrolls. */
export function Story() {
  const { t } = useLang()
  return (
    <section className="py-[clamp(56px,8vw,120px)]">
      <div className="wrap">
        <ReadingReveal
          segments={story.segments.map(t)}
          className="display max-w-[30ch] text-[clamp(1.7rem,1rem+3vw,3.4rem)] leading-[1.08] tracking-[-0.025em]"
        />
      </div>
    </section>
  )
}

/* After the systems, when interest peaks: the CV and the journey, with the hook. */
export function CvBand() {
  const { t } = useLang()
  return (
    <section id="beyond" className="bg-human py-[clamp(40px,6vw,72px)] text-ink">
      <div className="wrap grid items-center gap-[clamp(24px,5vw,64px)] md:grid-cols-[220px_minmax(0,1fr)]">
        <img
          src="/assets/seb-cosmo.jpg"
          width={854}
          height={1280}
          alt={t(band.alt)}
          loading="lazy"
          decoding="async"
          className="aspect-[16/10] w-full rounded-lg object-cover object-[50%_30%] md:aspect-square"
        />
        <div>
          <p className="display max-w-[26ch] text-[clamp(1.6rem,1.1rem+2vw,2.7rem)] leading-[1.06]">{t(band.big)}</p>
          <p className="mt-3.5 max-w-[60ch] text-[#3a3206]">{t(band.small)}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={t(links.cv)} download className={buttonVariants()}>
              <Download className="size-4" aria-hidden />
              {t(nav.downloadCv)}
            </a>
            <a href="/journey.html" className={buttonVariants({ variant: 'outline' })}>
              {t(band.journey)}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

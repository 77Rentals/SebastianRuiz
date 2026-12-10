import { NumberTicker } from '@/components/ui/number-ticker'
import { results } from '@/content/site'
import { useLang } from '@/lib/lang'
import { cn } from '@/lib/utils'

export function Results() {
  const { t } = useLang()
  return (
    <section id="results" className="band bg-surface">
      <div className="wrap">
        <div className="grid items-start gap-[clamp(32px,6vw,88px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
          <div>
            <h2 className="title">{t(results.title)}</h2>
            <figure className="mt-7">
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
                <p className="display max-w-[17ch] text-[clamp(1.5rem,1.1rem+1.6vw,2.25rem)] leading-[1.08] tracking-[-0.02em]">
                  {t(results.teamLine)}
                </p>
                <p className="mt-3 max-w-[44ch] text-ink-soft">{t(results.teamNote)}</p>
              </figcaption>
            </figure>
          </div>

          <dl className="border-t-2 border-ink">
            {results.ledger.map((row, i) => (
              <div
                key={row.figure}
                className="grid items-baseline gap-x-6 gap-y-1 border-b border-line py-4 sm:grid-cols-[14.5rem_minmax(0,1fr)]"
              >
                <dt className="display text-[clamp(1.6rem,1.2rem+1.2vw,2rem)] leading-none whitespace-nowrap">
                  <NumberTicker value={row.figure} delay={i * 120} />
                </dt>
                <dd className="text-ink-soft">{t(row.text)}</dd>
              </div>
            ))}
          </dl>
        </div>

        <ul className="mt-[clamp(36px,5vw,56px)] grid gap-3.5 md:grid-cols-3">
          {results.creds.map((c) => (
            <li key={c.name} className="rounded-lg border-l-4 border-ink bg-paper px-5 py-[18px]">
              <strong className="block leading-[1.3] font-semibold">{c.name}</strong>
              <span className="mt-1 block text-[0.95rem] text-ink-soft">{t(c.text)}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

import { Download } from 'lucide-react'
import { PipelineHero } from '@/components/PipelineHero'
import { buttonVariants } from '@/components/ui/button'
import { hero, links, nav, openTo } from '@/content/site'
import { useLang } from '@/lib/lang'

export function Hero() {
  const { t } = useLang()
  return (
    <section id="summary" className="pt-[clamp(24px,4vw,48px)] pb-[clamp(48px,6vw,80px)]">
      <div className="wrap">
        <h1 className="flex animate-rise items-center gap-3.5 text-[1.0625rem] leading-snug">
          <img
            src={links.portrait}
            width={428}
            height={535}
            alt={t(hero.portraitAlt)}
            fetchPriority="high"
            decoding="async"
            className="size-16 shrink-0 rounded-full bg-line object-cover object-[50%_38%]"
          />
          <span className="flex flex-col">
            <span className="font-semibold">Sebastian Ruiz</span>
            <span className="font-medium text-ink-soft">{t(hero.role)}</span>
          </span>
        </h1>

        <p className="display mt-[clamp(16px,2.2vw,26px)] max-w-[19ch] animate-rise text-[clamp(2.5rem,1rem+5vw,5rem)] leading-[0.96] tracking-[-0.03em] text-balance [animation-delay:70ms]">
          {t(hero.statement)}
        </p>

        <div className="mt-[clamp(18px,2.4vw,28px)] grid animate-rise items-end gap-x-[clamp(28px,5vw,72px)] gap-y-6 [animation-delay:160ms] lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <p className="max-w-[62ch] text-[clamp(1.06rem,0.95rem+0.4vw,1.2rem)] text-ink-soft">{t(hero.sub)}</p>
          <div>
            <div className="flex flex-wrap gap-3">
              <a href={t(links.cv)} download className={buttonVariants()}>
                <Download className="size-4" aria-hidden />
                {t(nav.downloadCv)}
              </a>
              <a href="#contact" className={buttonVariants({ variant: 'outline' })}>
                {t(hero.contact)}
              </a>
            </div>
            <p className="mt-5 flex items-start gap-2.5 text-[0.95rem] font-medium">
              <span className="mt-[0.5em] size-2 shrink-0 rounded-full bg-[#1fa463]" aria-hidden />
              <span>
                {t(openTo.roles)} <span className="text-ink-soft">· {t(openTo.where)}</span>
              </span>
            </p>
          </div>
        </div>

        <PipelineHero className="mt-[clamp(28px,4vw,48px)] animate-rise [animation-delay:240ms]" />
      </div>
    </section>
  )
}

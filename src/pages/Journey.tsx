import { Contact, Footer } from '@/components/Contact'
import { Header } from '@/components/Header'
import { buttonVariants } from '@/components/ui/button'
import { chapters } from '@/content/journey'
import { journey, links } from '@/content/site'
import type { Chapter, Shot } from '@/content/types'
import { useHashScroll } from '@/lib/hooks'
import { useLang } from '@/lib/lang'
import { cn } from '@/lib/utils'

function Photo({ shot, className }: { shot: Shot; className?: string }) {
  const { t } = useLang()
  return (
    <img
      src={shot.src}
      width={shot.w}
      height={shot.h}
      alt={t(shot.alt)}
      loading="lazy"
      decoding="async"
      style={{ objectPosition: shot.objectPosition, aspectRatio: shot.aspectRatio }}
      className={cn('size-full rounded-lg bg-line object-cover', className)}
    />
  )
}

function Shots({ shots }: { shots: NonNullable<Chapter['shots']> }) {
  const { kind, images } = shots
  if (kind === 'n3') {
    return (
      <div className="grid grid-cols-[2fr_1fr] gap-2">
        {images.map((s, i) => (
          <Photo key={s.src} shot={s} className={i === 0 ? 'row-span-2' : 'aspect-square'} />
        ))}
      </div>
    )
  }
  if (kind === 'with-logo') {
    return (
      <div className="relative">
        {images.map((s) =>
          s.logo ? (
            <Photo key={s.src} shot={s} className="absolute right-3 bottom-3 size-[76px] bg-white object-contain p-2" />
          ) : (
            <Photo key={s.src} shot={s} className="aspect-[4/3]" />
          ),
        )}
      </div>
    )
  }
  if (kind === 'logo-only') {
    return <Photo shot={images[0]} className="aspect-[16/7] border border-line bg-surface object-contain p-7" />
  }
  return <Photo shot={images[0]} className={images[0].aspectRatio ? undefined : 'aspect-[4/3]'} />
}

function ChapterRow({ chapter, first }: { chapter: Chapter; first: boolean }) {
  const { t } = useLang()
  const next = chapter.next
  return (
    <li
      className={cn(
        'grid items-start gap-x-[clamp(24px,4vw,56px)] gap-y-[18px] py-[clamp(28px,4vw,52px)] lg:grid-cols-[9.5rem_minmax(0,1fr)_minmax(0,1fr)]',
        next
          ? 'on-dark mt-7 rounded-lg bg-ink px-[clamp(20px,3vw,36px)] text-white'
          : first
            ? 'border-t-2 border-ink'
            : 'border-t border-line',
      )}
    >
      <p className={cn('display leading-none tracking-[-0.03em]', next ? 'text-[1.3rem] text-human' : 'text-[clamp(1.8rem,1.4rem+1.4vw,2.6rem)] text-agent')}>
        {t(chapter.year)}
      </p>
      <div className={cn(!chapter.shots && 'lg:col-span-2')}>
        <h3 className="display text-[clamp(1.4rem,1.2rem+0.9vw,1.9rem)] leading-[1.1] tracking-[-0.02em]">{t(chapter.title)}</h3>
        {chapter.paras.map((p) => (
          <p
            key={p.text.en}
            className={cn(
              'mt-3 max-w-[58ch]',
              p.tribute ? 'border-l-4 border-human pl-3.5 text-ink' : next ? 'text-board-soft' : 'text-ink-soft',
            )}
          >
            {t(p.text)}
          </p>
        ))}
        {next && (
          <a href="#contact" className={buttonVariants({ variant: 'human', className: 'mt-5' })}>
            {t(journey.getInTouch)}
          </a>
        )}
      </div>
      {chapter.shots && <Shots shots={chapter.shots} />}
    </li>
  )
}

export function Journey() {
  const { t } = useLang()
  useHashScroll()
  return (
    <>
      <Header page="journey" />
      <main id="main">
        <section className="pt-[clamp(36px,6vw,88px)] pb-[clamp(40px,5vw,64px)]">
          <div className="wrap">
            <h1 className="flex animate-rise flex-wrap items-baseline gap-x-3.5 gap-y-0.5 text-[1.0625rem] leading-snug font-semibold">
              <span>Sebastian Ruiz</span>
              <span className="font-medium text-ink-soft">{t(journey.role)}</span>
            </h1>
            <blockquote className="mt-[clamp(16px,2.4vw,28px)] animate-rise [animation-delay:70ms]">
              <p className="display max-w-[15ch] text-[clamp(2.4rem,1rem+5.4vw,5.2rem)] leading-[0.98] tracking-[-0.034em] text-balance">
                {t(journey.quote)}
              </p>
              <footer className="mt-4 font-semibold">Mark Twain</footer>
            </blockquote>
            <p className="mt-[22px] max-w-[56ch] animate-rise text-[1.15rem] text-ink-soft [animation-delay:160ms]">{t(journey.sub)}</p>
            <div className="mt-[clamp(28px,4vw,44px)] max-w-[68ch] animate-rise rounded-lg border-l-4 border-human bg-surface px-[clamp(18px,3vw,28px)] py-5 [animation-delay:200ms]">
              <h2 className="text-[0.95rem] font-semibold">{t(journey.shortTitle)}</h2>
              <p className="mt-2 text-[1.06rem]">{journey.short.map(t).join(' ')}</p>
            </div>
            <ol className="mt-[clamp(36px,5vw,60px)] grid animate-rise [animation-delay:240ms] max-sm:ml-[7px] max-sm:border-l-2 max-sm:border-ink sm:grid-cols-5 sm:border-t-2 sm:border-ink">
              {journey.route.map((stop, i) => (
                <li
                  key={stop.when.en}
                  className={cn(
                    'relative text-[0.95rem] text-ink-soft max-sm:flex max-sm:items-baseline max-sm:gap-2.5 max-sm:pb-[18px] max-sm:pl-[22px] max-sm:last:pb-0 sm:pt-[18px] sm:pr-3',
                    'before:absolute before:size-3.5 before:rounded-full before:border-2 before:border-ink max-sm:before:top-[5px] max-sm:before:-left-2 sm:before:-top-2 sm:before:left-0',
                    i === journey.route.length - 1 ? 'before:bg-human' : 'before:bg-paper',
                  )}
                >
                  <b className="display block text-[1.1rem] tracking-[-0.02em] text-ink sm:text-[1.3rem]">{t(stop.when)}</b>
                  {t(stop.where)}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="about" className="band bg-surface">
          <div className="wrap grid items-center gap-[clamp(28px,6vw,80px)] md:grid-cols-[minmax(0,380px)_minmax(0,1fr)]">
            <img
              src="/assets/seb-cosmo.jpg"
              width={854}
              height={1280}
              alt={t(journey.aboutAlt)}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full rounded-lg object-cover object-[50%_30%] md:aspect-[4/5]"
            />
            <div>
              <h2 className="title">{t(journey.aboutTitle)}</h2>
              <p className="mt-5 max-w-[52ch] text-[1.2rem]">
                {t(journey.about.before)}
                <a href={links.rentals} target="_blank" rel="noopener" className="font-semibold text-agent underline">
                  77Rentals
                </a>
                {t(journey.about.after)}
              </p>
              <p className="mt-3.5 text-ink-soft">{t(journey.aboutCaption)}</p>
              <ul className="mt-[22px] flex flex-wrap gap-2">
                {journey.tags.map((tag) => (
                  <li key={tag.en} className="rounded-full bg-paper px-3 py-1.5 text-[0.9rem] font-semibold">
                    {t(tag)}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="journey" className="band">
          <div className="wrap">
            <h2 className="title">{t(journey.title)}</h2>
            <ol className="mt-[clamp(32px,5vw,56px)]">
              {chapters.map((c, i) => (
                <ChapterRow key={c.title.en} chapter={c} first={i === 0} />
              ))}
            </ol>
          </div>
        </section>

        <section id="beyond" className="band bg-surface">
          <div className="wrap">
            <h2 className="title">{t(journey.beyondTitle)}</h2>
            <p className="lead">{t(journey.beyondLead)}</p>
            <div className="mt-[clamp(28px,4vw,44px)] rounded-lg bg-human p-[clamp(24px,4vw,48px)]">
              <h3 className="display max-w-[22ch] text-[clamp(1.8rem,1.3rem+2.4vw,3.2rem)] leading-[1.02] tracking-[-0.03em]">
                {t(journey.hand.title)}
              </h3>
              <p className="mt-3.5 max-w-[52ch] text-[1.15rem]">{t(journey.hand.text)}</p>
            </div>
            <ul className="mt-3.5 grid gap-3.5 md:grid-cols-2">
              {journey.others.map((o) => (
                <li key={o.title.en} className="lift rounded-lg bg-paper px-6 py-[22px]">
                  <h3 className="display text-[1.3rem] leading-[1.15] tracking-[-0.02em]">{t(o.title)}</h3>
                  <p className="mt-2 text-ink-soft">{t(o.text)}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Contact page="journey" />
      </main>
      <Footer page="journey" />
    </>
  )
}

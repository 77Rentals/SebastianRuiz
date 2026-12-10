import type { ReactNode } from 'react'
import { earlier, jobs, skills } from '@/content/experience'
import { beyondTeaser, credentials, experience } from '@/content/site'
import { buttonVariants } from '@/components/ui/button'
import { useLang } from '@/lib/lang'

function Row({ when, where, title, children }: { when: string; where: ReactNode; title: string; children: ReactNode }) {
  return (
    <article className="grid gap-x-[clamp(24px,5vw,72px)] gap-y-2.5 border-b border-line py-[clamp(24px,3.4vw,40px)] md:grid-cols-[290px_minmax(0,1fr)]">
      <div>
        <p className="font-semibold">{when}</p>
        <p className="mt-1 text-[0.98rem] text-ink-soft">{where}</p>
      </div>
      <div>
        <h3 className="display text-[clamp(1.4rem,1.2rem+0.9vw,1.85rem)] leading-[1.1] tracking-[-0.02em]">{title}</h3>
        {children}
      </div>
    </article>
  )
}

export function Experience() {
  const { t } = useLang()
  return (
    <section id="experience" className="band bg-surface">
      <div className="wrap">
        <h2 className="title">{t(experience.title)}</h2>
        <div className="mt-[clamp(28px,4vw,48px)] border-t-2 border-ink">
          {jobs.map((job) => (
            <Row
              key={job.org}
              when={t(job.when)}
              where={
                <>
                  {job.org}
                  <br />
                  {t(job.place)}
                </>
              }
              title={t(job.title)}
            >
              <ul className="mt-3.5 grid max-w-[74ch] gap-2.5">
                {job.points.map((p) => (
                  <li key={p.en} className="relative pl-5 before:absolute before:top-[0.62em] before:left-0 before:h-0.5 before:w-[9px] before:bg-agent">
                    {t(p)}
                  </li>
                ))}
              </ul>
            </Row>
          ))}
          <Row when={t(experience.earlierWhen)} where={t(experience.earlierWhere)} title={t(experience.earlierTitle)}>
            <ul className="mt-3.5 grid max-w-[74ch] gap-3">
              {earlier.map((e) => (
                <li key={e.title.en}>
                  <b className="font-semibold">{t(e.title)}</b> <span className="text-ink-soft">{t(e.text)}</span>
                </li>
              ))}
            </ul>
          </Row>
        </div>
      </div>
    </section>
  )
}

const subTitle = 'display text-[clamp(1.7rem,1.3rem+1.6vw,2.5rem)] tracking-[-0.025em]'

export function Credentials() {
  const { t } = useLang()
  return (
    <section id="education" className="band">
      <div className="wrap grid gap-[clamp(40px,6vw,88px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <div>
          <h2 className={subTitle}>{t(credentials.title)}</h2>
          <ul className="mt-6 border-t-2 border-ink">
            {credentials.items.map((c) => (
              <li key={c.name.en} className="border-b border-line py-4">
                <strong className="block leading-[1.3] font-semibold">{t(c.name)}</strong>
                <span className="mt-[3px] block text-[0.97rem] text-ink-soft">{t(c.text)}</span>
              </li>
            ))}
          </ul>
        </div>
        <div id="skills">
          <h2 className={subTitle}>{t(credentials.skillsTitle)}</h2>
          <dl className="mt-6 border-t-2 border-ink">
            {skills.map((s) => (
              <div key={s.label.en} className="border-b border-line py-4">
                <dt className="font-semibold">{t(s.label)}</dt>
                <dd className="mt-1 text-[0.97rem] text-ink-soft">{t(s.text)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

export function BeyondTeaser() {
  const { t } = useLang()
  return (
    <section id="beyond" className="band bg-surface">
      <div className="wrap grid items-center gap-[clamp(24px,5vw,64px)] md:grid-cols-[300px_minmax(0,1fr)]">
        <img
          src="/assets/seb-cosmo.jpg"
          width={854}
          height={1280}
          alt={t(beyondTeaser.alt)}
          loading="lazy"
          decoding="async"
          className="aspect-[16/10] w-full rounded-lg object-cover object-[50%_30%] md:aspect-square"
        />
        <div>
          <p className="display max-w-[28ch] text-[clamp(1.4rem,1.1rem+1.5vw,2.2rem)] leading-[1.15] font-semibold tracking-[-0.02em]">
            {t(beyondTeaser.big)}
          </p>
          <p className="mt-3.5 max-w-[56ch] text-ink-soft">{t(beyondTeaser.small)}</p>
          <a href="/journey.html" className={buttonVariants({ variant: 'outline', className: 'mt-[22px]' })}>
            {t(beyondTeaser.cta)}
          </a>
        </div>
      </div>
    </section>
  )
}

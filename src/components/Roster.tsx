import { ChevronDown } from 'lucide-react'
import { Fragment, useState } from 'react'
import { SpotlightGrid } from '@/components/ui/spotlight-grid'
import { agents } from '@/content/agents'
import { roster } from '@/content/site'
import type { Capability } from '@/content/types'
import { useLang } from '@/lib/lang'
import { cn } from '@/lib/utils'

const capabilities = Object.keys(roster.capabilities) as Capability[]
const count = (c: Capability) => agents.filter((a) => a.capability === c).length
const ordered = capabilities.flatMap((c) => agents.filter((a) => a.capability === c))

/** Renders [[the limit an agent works under]] in red. */
function WithLimits({ text }: { text: string }) {
  return (
    <>
      {text.split(/\[\[(.+?)\]\]/).map((part, i) =>
        i % 2 ? (
          <em key={i} className="font-semibold text-limit not-italic">
            {part}
          </em>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  )
}

/* Collapsed by default: the capabilities and their counts. Opening it lists every
   agent by what it does, with its real name small underneath as proof. */
export function Roster() {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const [filter, setFilter] = useState<Capability | 'all'>('all')
  const shown = ordered.filter((a) => filter === 'all' || a.capability === filter)

  const pick = (c: Capability | 'all') => {
    setFilter(c)
    setOpen(true)
  }

  return (
    <section id="agents" className="band">
      <div className="wrap">
        <h2 className="title">{t(roster.title)}</h2>
        <p className="lead text-ink">{t(roster.lead)}</p>
        <p className="mt-1.5 max-w-[62ch] text-ink-soft">
          {t(roster.summary)} {t(roster.note)}
        </p>

        <div role="group" aria-label={t(roster.filterLabel)} className="mt-7 flex flex-wrap gap-2">
          {(open ? (['all', ...capabilities] as const) : capabilities).map((c) => {
            const on = open && filter === c
            return (
              <button
                key={c}
                type="button"
                aria-pressed={on}
                onClick={() => pick(c)}
                className={cn(
                  'inline-flex min-h-[42px] items-center gap-2 rounded-full border-[1.5px] px-3.5 py-2 text-left text-[0.93rem] font-semibold transition-colors',
                  on ? 'border-ink bg-ink text-white' : 'border-line bg-surface hover:border-ink',
                )}
              >
                {c === 'all' ? t(roster.all) : t(roster.capabilities[c])}
                <b className={cn('font-mono text-[0.82rem] font-semibold', on ? 'text-human' : 'text-ink-soft')}>
                  {c === 'all' ? agents.length : count(c)}
                </b>
              </button>
            )
          })}
        </div>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="agent-list"
          onClick={() => setOpen((o) => !o)}
          className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg border-[1.5px] border-ink px-4 py-2 font-semibold transition-colors hover:bg-ink hover:text-white"
        >
          {t(open ? roster.hide : roster.show)}
          <ChevronDown className={cn('size-4 transition-transform', open && 'rotate-180')} aria-hidden />
        </button>

        <div id="agent-list" hidden={!open}>
          {open && (
            <SpotlightGrid className="mt-[22px] grid animate-swap grid-cols-[repeat(auto-fill,minmax(min(100%,290px),1fr))] gap-px overflow-hidden rounded-lg border border-line bg-line">
              {shown.map((a) => (
                <li key={a.name} className="flex flex-col gap-1.5 bg-surface px-[18px] pt-4 pb-[18px]">
                  <strong className="leading-snug font-semibold">{t(a.role)}</strong>
                  <p className="text-[0.94rem] leading-[1.42] text-ink-soft">
                    <WithLimits text={t(a.text)} />
                  </p>
                  <code className="mt-auto pt-1.5 font-mono text-[0.78rem] [overflow-wrap:anywhere] text-agent">{a.name}</code>
                </li>
              ))}
            </SpotlightGrid>
          )}
        </div>
      </div>
    </section>
  )
}

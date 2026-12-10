import { Fragment, useState } from 'react'
import { SpotlightGrid } from '@/components/ui/spotlight-grid'
import { agents } from '@/content/agents'
import { roster } from '@/content/site'
import type { Team } from '@/content/types'
import { useLang } from '@/lib/lang'
import { cn } from '@/lib/utils'

const teams = Object.keys(roster.filters) as Team[]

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

export function Roster() {
  const { t } = useLang()
  const [team, setTeam] = useState<Team | 'all'>('all')
  const shown = agents.filter((a) => team === 'all' || a.team === team)

  const chip = (value: Team | 'all', label: string, count: number) => (
    <button
      key={value}
      type="button"
      aria-pressed={team === value}
      onClick={() => setTeam(value)}
      className={cn(
        'inline-flex min-h-[42px] items-center gap-2 rounded-full border-[1.5px] px-3.5 py-2 text-[0.93rem] font-semibold',
        team === value ? 'border-ink bg-ink text-white' : 'border-line bg-surface hover:border-ink',
      )}
    >
      {label}
      <b className={cn('font-mono text-[0.82rem] font-semibold', team === value ? 'text-human' : 'text-ink-soft')}>{count}</b>
    </button>
  )

  return (
    <section id="agents" className="band">
      <div className="wrap">
        <h2 className="title">{t(roster.title)}</h2>
        <p className="lead">{t(roster.lead)}</p>
        <div role="group" aria-label={t(roster.filterLabel)} className="mt-7 flex flex-wrap gap-2">
          {chip('all', t(roster.all), agents.length)}
          {teams.map((k) => chip(k, t(roster.filters[k]), agents.filter((a) => a.team === k).length))}
        </div>
        <SpotlightGrid className="mt-[22px] grid grid-cols-[repeat(auto-fill,minmax(min(100%,290px),1fr))] gap-px overflow-hidden rounded-lg border border-line bg-line">
          {shown.map((a) => (
            <li key={a.name} className="flex flex-col gap-1.5 bg-surface px-[18px] pt-4 pb-[18px]">
              <code className="font-mono text-[0.88rem] font-semibold [overflow-wrap:anywhere] text-agent">{a.name}</code>
              <p className="text-[0.94rem] leading-[1.42] text-ink-soft">
                <WithLimits text={t(a.text)} />
              </p>
              <small className="mt-auto pt-1.5 text-[0.78rem] font-semibold opacity-70">{t(roster.teams[a.team])}</small>
            </li>
          ))}
        </SpotlightGrid>
      </div>
    </section>
  )
}

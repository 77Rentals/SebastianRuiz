import { Check, ChevronDown, Play } from 'lucide-react'
import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { board } from '@/content/site'
import { systems } from '@/content/systems'
import type { System } from '@/content/types'
import { useReducedMotion } from '@/lib/hooks'
import { useLang } from '@/lib/lang'
import { cn } from '@/lib/utils'

const legend = [
  { key: 'people', swatch: 'bg-white' },
  { key: 'agent', swatch: 'bg-[#3d68ee]' },
  { key: 'data', swatch: 'border-[1.5px] border-board-soft' },
  { key: 'gate', swatch: 'bg-human' },
  { key: 'limit', swatch: 'border-[1.5px] border-l-[5px] border-board-red' },
] as const

const facts = ['what', 'where', 'safeguard'] as const

/* One system. The run is drawn complete; "Play it step by step" is optional and
   replays it, stopping at the yellow step until a person presses its button. */
function Panel({ system }: { system: System }) {
  const { t } = useLang()
  const reduce = useReducedMotion()
  // null = the complete run; a number = playing, with steps 0..lit lit up.
  const [lit, setLit] = useState<number | null>(null)
  const [approved, setApproved] = useState(false)

  const steps = system.steps
  const playing = lit !== null
  const waiting = playing && lit >= 0 && Boolean(steps[lit].approve) && !approved
  const hasGate = steps.some((s) => s.approve)

  useEffect(() => {
    if (lit === null || waiting) return
    const last = lit >= steps.length - 1
    const id = window.setTimeout(
      () => {
        if (last) {
          setLit(null)
          setApproved(false)
        } else setLit(lit + 1)
      },
      reduce ? 0 : last ? 1400 : lit < 0 ? 200 : 560,
    )
    return () => window.clearTimeout(id)
  }, [lit, waiting, steps.length, reduce])

  const play = () => {
    setApproved(false)
    setLit(-1)
  }

  return (
    <article role="tabpanel" id={`sys-${system.id}`} aria-labelledby={`tab-${system.id}`} className="animate-swap">
      <h3 className="display text-[clamp(1.5rem,1.2rem+1.2vw,2.1rem)] leading-[1.08]">{t(system.name)}</h3>
      <p className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[0.88rem]">
        <span className="rounded-full border border-board-line px-2.5 py-[3px] font-semibold">{t(system.status)}</span>
        {system.deployedAt && <span className="text-board-soft">{t(system.deployedAt)}</span>}
      </p>

      <dl className="mt-5 grid gap-px overflow-hidden rounded-lg border border-board-line bg-board-line">
        {facts.map((key) => (
          <div key={key} className="grid gap-x-5 gap-y-1 bg-board px-4 py-3.5 sm:grid-cols-[8.5rem_minmax(0,1fr)]">
            <dt className={cn('text-[0.88rem] font-semibold', key === 'safeguard' ? 'text-human' : 'text-board-soft')}>
              {t(board.facts[key])}
            </dt>
            <dd className="text-[0.98rem] text-[#e6ebf5]">{t(system.facts[key])}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-x-5 gap-y-2">
        <h4 className="text-[0.95rem] font-semibold">{t(board.run)}</h4>
        {hasGate && (
          <button
            type="button"
            onClick={play}
            disabled={playing}
            className="inline-flex min-h-10 items-center gap-2 rounded-md border border-board-line px-3.5 py-2 text-[0.88rem] font-semibold transition-colors hover:bg-white/10 disabled:opacity-50"
          >
            <Play className="size-3.5" aria-hidden />
            {t(board.play)}
          </button>
        )}
      </div>

      <div
        aria-hidden
        className="mt-4 grid grid-cols-3 gap-x-4 border-b border-board-line pb-2.5 text-center text-[0.82rem] font-semibold text-board-soft max-[700px]:hidden"
      >
        <span>{t(board.lanes.people)}</span>
        <span>{t(board.lanes.agent)}</span>
        <span>{t(board.lanes.data)}</span>
      </div>

      <ol className={cn('flow', playing && 'is-playing')}>
        {steps.map((step, i) => {
          const prev = i > 0 ? steps[i - 1].lane : undefined
          const stepWaiting = waiting && i === lit
          return (
            <li
              key={i}
              data-lane={step.lane}
              data-kind={step.kind}
              data-from={prev && prev !== step.lane ? prev : undefined}
              className={cn('step', playing && i <= lit && 'is-on', stepWaiting && 'is-waiting')}
            >
              <div className="step-card">
                <span className="lane-tag">{t(board.lanes[step.lane])}</span>
                <strong>{t(step.title)}</strong>
                {step.more && <span className="more">{t(step.more)}</span>}
                {step.approve && stepWaiting && (
                  <button
                    type="button"
                    onClick={() => setApproved(true)}
                    className="mt-2.5 min-h-[42px] w-full rounded-md bg-ink px-3 py-2 text-[0.92rem] font-semibold text-white transition-colors hover:bg-agent"
                  >
                    {t(step.approve)}
                  </button>
                )}
                {step.approve && playing && approved && i <= lit && (
                  <span className="mt-2 flex items-center gap-1.5 text-[0.9rem] font-bold">
                    <Check className="size-4" aria-hidden />
                    {t(board.approved)}
                  </span>
                )}
              </div>
            </li>
          )
        })}
      </ol>

      <p aria-live="polite" className="min-h-6 text-[0.92rem] text-human">
        {waiting && t(board.hint)}
      </p>

      <div className="mt-4 border-t border-board-line pt-5">
        <h4 className="mb-2 text-[0.88rem] font-semibold text-board-soft">{t(board.stack)}</h4>
        <ul className="flex flex-wrap gap-1.5">
          {system.stack.map((s) => (
            <li key={s.en} className="rounded-[5px] bg-white/[0.08] px-[9px] py-1 font-mono text-[0.8rem] text-[#e8edf8]">
              {t(s)}
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}

const core = systems.filter((s) => s.group === 'core')
const more = systems.filter((s) => s.group === 'more')

export function SystemsBoard() {
  const { t } = useLang()
  const [active, setActive] = useState(systems[0].id)
  const [showMore, setShowMore] = useState(false)
  const tabs = useRef(new Map<string, HTMLButtonElement>())
  const system = systems.find((s) => s.id === active) ?? systems[0]
  const visible = showMore ? systems : core

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, id: string) => {
    const n = visible.findIndex((s) => s.id === id)
    const last = visible.length - 1
    let to = -1
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') to = n === last ? 0 : n + 1
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') to = n === 0 ? last : n - 1
    else if (e.key === 'Home') to = 0
    else if (e.key === 'End') to = last
    if (to < 0) return
    e.preventDefault()
    setActive(visible[to].id)
    tabs.current.get(visible[to].id)?.focus()
  }

  const tab = (s: System) => {
    const selected = s.id === active
    return (
      <button
        key={s.id}
        ref={(el) => {
          if (el) tabs.current.set(s.id, el)
          else tabs.current.delete(s.id)
        }}
        type="button"
        role="tab"
        id={`tab-${s.id}`}
        aria-controls={`sys-${s.id}`}
        aria-selected={selected}
        tabIndex={selected ? 0 : -1}
        onClick={() => setActive(s.id)}
        onKeyDown={(e) => onKey(e, s.id)}
        className={cn(
          s.group === 'core' ? 'order-1' : 'order-3',
          'grid gap-px px-3.5 py-[11px] text-left transition-colors hover:bg-white/[0.06] hover:text-white',
          'max-lg:w-[210px] max-lg:shrink-0 max-lg:snap-start max-lg:rounded-b-md max-lg:border-t-[3px] max-lg:bg-white/[0.04]',
          'lg:rounded-r-md lg:border-l-[3px]',
          selected ? 'border-human bg-board-raised text-white max-lg:bg-board-raised' : 'border-board-line text-board-soft',
        )}
      >
        <b className="leading-tight font-semibold">{t(s.tab)}</b>
        <small className="text-[0.82rem] leading-[1.3]">{t(s.status)}</small>
      </button>
    )
  }

  return (
    <section id="ai-systems" className="on-dark band bg-board text-white">
      <div className="wrap">
        <h2 className="title">{t(board.title)}</h2>
        <p className="lead text-board-soft">{t(board.lead)}</p>
        <ul className="mt-[26px] flex flex-wrap gap-x-[22px] gap-y-2.5 text-[0.9rem] text-board-soft">
          {legend.map((l) => (
            <li key={l.key} className="flex items-center gap-2">
              <i className={cn('size-3.5 shrink-0 rounded', l.swatch)} />
              {t(board.legend[l.key])}
            </li>
          ))}
        </ul>

        <div className="mt-[clamp(28px,4vw,48px)] grid items-start gap-[clamp(20px,3vw,44px)] lg:grid-cols-[300px_minmax(0,1fr)]">
          {/* The tablist is `contents`, so its tabs and the "More builds" toggle share one
              layout: the first systems, then the toggle, then the rest (via `order`). */}
          <div className="flex gap-2 max-lg:-mx-[clamp(20px,5vw,56px)] max-lg:snap-x max-lg:overflow-x-auto max-lg:px-[clamp(20px,5vw,56px)] max-lg:pt-1 max-lg:pb-3 lg:sticky lg:top-[88px] lg:grid lg:gap-1">
            <div role="tablist" aria-label={t(board.tabs)} className="contents">
              {core.map(tab)}
              {showMore && more.map(tab)}
            </div>
            <button
              type="button"
              aria-expanded={showMore}
              onClick={() => {
                // Closing the list while one of its systems is open goes back to the first system.
                if (showMore && system.group === 'more') setActive(core[0].id)
                setShowMore((v) => !v)
              }}
              className="order-2 flex items-center justify-between gap-2 px-3.5 py-3 text-left text-[0.92rem] font-semibold text-white transition-colors hover:bg-white/[0.06] max-lg:w-[150px] max-lg:shrink-0 max-lg:snap-start max-lg:rounded-md max-lg:border max-lg:border-board-line lg:mt-2 lg:border-t lg:border-board-line"
            >
              <span>
                {t(board.more)} <span className="font-mono text-[0.8rem] text-board-soft">{more.length}</span>
              </span>
              <ChevronDown className={cn('size-4 transition-transform max-lg:-rotate-90', showMore && 'rotate-180 max-lg:rotate-90')} aria-hidden />
            </button>
          </div>

          {/* key: switching systems mounts a fresh panel (and its short fade-in) */}
          <Panel key={system.id} system={system} />
        </div>
      </div>
    </section>
  )
}

import { Check, RotateCcw } from 'lucide-react'
import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { board } from '@/content/site'
import { systems } from '@/content/systems'
import type { System } from '@/content/types'
import { useReducedMotion, useSeen } from '@/lib/hooks'
import { useLang } from '@/lib/lang'
import { cn } from '@/lib/utils'

const legend = [
  { key: 'people', swatch: 'bg-white' },
  { key: 'agent', swatch: 'bg-[#3d68ee]' },
  { key: 'data', swatch: 'border-[1.5px] border-board-soft' },
  { key: 'gate', swatch: 'bg-human' },
  { key: 'limit', swatch: 'border-[1.5px] border-l-[5px] border-board-red' },
] as const

/* One run through a system. Steps light up in order; a step with an `approve`
   label stops the run until a person presses its button. */
function Run({ system, started }: { system: System; started: boolean }) {
  const { t } = useLang()
  const reduce = useReducedMotion()
  const [lit, setLit] = useState(-1)
  const [approved, setApproved] = useState(false)

  const steps = system.steps
  const waiting = lit >= 0 && Boolean(steps[lit].approve) && !approved
  const done = lit === steps.length - 1 && !waiting

  useEffect(() => {
    if (!started || waiting || done) return
    const id = window.setTimeout(() => setLit((n) => n + 1), reduce ? 0 : lit < 0 ? 250 : 560)
    return () => window.clearTimeout(id)
  }, [started, waiting, done, lit, reduce])

  const again = () => {
    setApproved(false)
    setLit(-1)
  }

  return (
    <article role="tabpanel" id={`sys-${system.id}`} aria-labelledby={`tab-${system.id}`}>
      <h3 className="display text-[clamp(1.5rem,1.2rem+1.2vw,2.1rem)] leading-[1.08] tracking-[-0.02em]">{t(system.name)}</h3>
      <span className="mt-2.5 inline-block rounded-full border border-board-line px-2.5 py-[3px] text-[0.85rem] font-semibold">
        {t(system.status)}
      </span>
      <p className="mt-3.5 max-w-[68ch] text-[#dfe5f2]">{t(system.what)}</p>

      <div
        aria-hidden
        className="mt-7 grid grid-cols-3 gap-x-4 border-b border-board-line pb-2.5 text-center text-[0.82rem] font-semibold text-board-soft max-[700px]:hidden"
      >
        <span>{t(board.lanes.people)}</span>
        <span>{t(board.lanes.agent)}</span>
        <span>{t(board.lanes.data)}</span>
      </div>

      <ol className="flow">
        {steps.map((step, i) => {
          const prev = i > 0 ? steps[i - 1].lane : undefined
          const isGate = Boolean(step.approve)
          const stepWaiting = waiting && i === lit
          return (
            <li
              key={i}
              data-lane={step.lane}
              data-kind={step.kind}
              data-from={prev && prev !== step.lane ? prev : undefined}
              className={cn('step', i <= lit && 'is-on', stepWaiting && 'is-waiting')}
            >
              <div className="step-card">
                <span className="lane-tag">{t(board.lanes[step.lane])}</span>
                <strong>{t(step.title)}</strong>
                {step.more && <span className="more">{t(step.more)}</span>}
                {isGate && stepWaiting && (
                  <button
                    type="button"
                    onClick={() => setApproved(true)}
                    className="mt-2.5 min-h-[42px] w-full rounded-md bg-ink px-3 py-2 text-[0.92rem] font-semibold text-white hover:bg-agent"
                  >
                    {t(step.approve!)}
                  </button>
                )}
                {isGate && approved && i <= lit && (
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

      <div className="flex min-h-11 flex-wrap items-center gap-x-5 gap-y-3" aria-live="polite">
        {waiting && <p className="text-[0.92rem] text-human">{t(board.hint)}</p>}
        {done && (
          <button
            type="button"
            onClick={again}
            className="inline-flex min-h-10 items-center gap-2 rounded-md border border-board-line px-3.5 py-2 text-[0.9rem] font-semibold hover:bg-white/10"
          >
            <RotateCcw className="size-4" aria-hidden />
            {t(board.again)}
          </button>
        )}
      </div>

      <div className="mt-[22px] grid gap-x-9 gap-y-5 border-t border-board-line pt-[22px] md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div>
          <h4 className="mb-2 text-[0.9rem] font-semibold text-board-soft">{t(system.safe ? board.safe : board.stands)}</h4>
          <p className="text-[0.98rem] text-[#dfe5f2]">{t(system.safe ?? board.prototype)}</p>
        </div>
        <div>
          <h4 className="mb-2 text-[0.9rem] font-semibold text-board-soft">{t(board.stack)}</h4>
          <ul className="flex flex-wrap gap-1.5">
            {system.stack.map((s) => (
              <li key={s.en} className="rounded-[5px] bg-white/[0.08] px-[9px] py-1 font-mono text-[0.8rem] text-[#e8edf8]">
                {t(s)}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  )
}

export function SystemsBoard() {
  const { t } = useLang()
  const [active, setActive] = useState(systems[0].id)
  const host = useRef<HTMLDivElement>(null)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const seen = useSeen(host)
  const system = systems.find((s) => s.id === active) ?? systems[0]

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, n: number) => {
    const last = systems.length - 1
    let to = -1
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') to = n === last ? 0 : n + 1
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') to = n === 0 ? last : n - 1
    else if (e.key === 'Home') to = 0
    else if (e.key === 'End') to = last
    if (to < 0) return
    e.preventDefault()
    setActive(systems[to].id)
    tabs.current[to]?.focus()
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

        <div ref={host} className="mt-[clamp(28px,4vw,48px)] grid items-start gap-[clamp(20px,3vw,44px)] lg:grid-cols-[300px_minmax(0,1fr)]">
          <div
            role="tablist"
            aria-label={t(board.tabs)}
            aria-orientation="vertical"
            className="flex gap-2 max-lg:-mx-[clamp(20px,5vw,56px)] max-lg:snap-x max-lg:overflow-x-auto max-lg:px-[clamp(20px,5vw,56px)] max-lg:pt-1 max-lg:pb-3 lg:sticky lg:top-[88px] lg:grid lg:gap-1"
          >
            {systems.map((s, n) => {
              const selected = s.id === active
              return (
                <button
                  key={s.id}
                  ref={(el) => {
                    tabs.current[n] = el
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${s.id}`}
                  aria-controls={`sys-${s.id}`}
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(s.id)}
                  onKeyDown={(e) => onKey(e, n)}
                  className={cn(
                    'grid gap-px px-3.5 py-[11px] text-left hover:bg-white/[0.06] hover:text-white',
                    'max-lg:w-[210px] max-lg:shrink-0 max-lg:snap-start max-lg:rounded-b-md max-lg:border-t-[3px] max-lg:bg-white/[0.04]',
                    'lg:rounded-r-md lg:border-l-[3px]',
                    selected ? 'border-human bg-board-raised text-white max-lg:bg-board-raised' : 'border-board-line text-board-soft',
                  )}
                >
                  <b className="leading-tight font-semibold">{t(s.name)}</b>
                  <small className="text-[0.82rem] leading-[1.3]">{t(s.status)}</small>
                </button>
              )
            })}
          </div>

          {/* key: switching systems starts a fresh run */}
          <Run key={system.id} system={system} started={seen} />
        </div>
      </div>
    </section>
  )
}

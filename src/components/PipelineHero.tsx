import { UserCheck } from 'lucide-react'
import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { pipeline } from '@/content/site'
import { useReducedMotion } from '@/lib/hooks'
import { useLang } from '@/lib/lang'
import { cn } from '@/lib/utils'

type Path = { key: string; d: string; stage: 0 | 1 | 2 }

const stageOf = (from: string): 0 | 1 | 2 => (from.startsWith('s') ? 0 : from.startsWith('a') ? 1 : 2)

/* Sources flow into the agents, every path crosses the yellow approval node,
   and only then becomes an outcome. The nodes are ordinary HTML laid out by
   CSS grid (a column per stage on wide panels, a row per stage on narrow ones);
   the connecting curves are measured from wherever the nodes ended up. */
export function PipelineHero({ className }: { className?: string }) {
  const { t, lang } = useLang()
  const reduce = useReducedMotion()
  const box = useRef<HTMLDivElement>(null)
  const nodes = useRef(new Map<string, HTMLElement>())
  const [paths, setPaths] = useState<Path[]>([])
  const [size, setSize] = useState({ w: 0, h: 0 })

  const setNode = useCallback(
    (id: string) => (el: HTMLElement | null) => {
      if (el) nodes.current.set(id, el)
      else nodes.current.delete(id)
    },
    [],
  )

  const measure = useCallback(() => {
    const host = box.current
    if (!host) return
    const c = host.getBoundingClientRect()
    const next: Path[] = []
    for (const [from, to] of pipeline.edges) {
      const a = nodes.current.get(from)?.getBoundingClientRect()
      const b = nodes.current.get(to)?.getBoundingClientRect()
      if (!a || !b) continue
      let d: string
      if (b.left >= a.right - 1) {
        // stages side by side: leave from the right edge, arrive at the left edge
        const x1 = a.right - c.left
        const y1 = a.top + a.height / 2 - c.top
        const x2 = b.left - c.left
        const y2 = b.top + b.height / 2 - c.top
        const mx = (x1 + x2) / 2
        d = `M${x1.toFixed(1)} ${y1.toFixed(1)} C${mx.toFixed(1)} ${y1.toFixed(1)} ${mx.toFixed(1)} ${y2.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`
      } else {
        // stages stacked: leave from the bottom edge, arrive at the top edge
        const x1 = a.left + a.width / 2 - c.left
        const y1 = a.bottom - c.top
        const x2 = b.left + b.width / 2 - c.left
        const y2 = b.top - c.top
        const my = (y1 + y2) / 2
        d = `M${x1.toFixed(1)} ${y1.toFixed(1)} C${x1.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`
      }
      next.push({ key: `${from}-${to}`, d, stage: stageOf(from) })
    }
    setPaths(next)
    setSize({ w: c.width, h: c.height })
  }, [])

  useLayoutEffect(() => {
    measure()
    const host = box.current
    if (!host) return
    const ro = new ResizeObserver(measure)
    ro.observe(host)
    document.fonts?.ready.then(measure).catch(() => {})
    return () => ro.disconnect()
  }, [measure, lang])

  const stroke = ['var(--color-board-soft)', '#7f9bff', 'var(--color-human)']
  const node = 'relative z-10 rounded-lg border-[1.5px] px-3 py-2.5 text-[0.8rem] leading-[1.3] font-semibold @2xl:text-[0.86rem]'
  const head = 'mb-1 hidden text-[0.76rem] font-semibold text-board-soft @2xl:block'

  return (
    <figure className={cn('on-dark @container rounded-lg bg-board p-4 text-white sm:p-6', className)}>
      <figcaption className="sr-only">{t(pipeline.label)}</figcaption>
      <div
        ref={box}
        className="relative grid gap-y-8 @2xl:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)_auto_minmax(0,1fr)] @2xl:items-center @2xl:gap-x-[clamp(28px,6cqw,72px)]"
      >
        <svg
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0 size-full overflow-visible"
          viewBox={`0 0 ${size.w || 1} ${size.h || 1}`}
          fill="none"
        >
          {paths.map((p) => (
            <path key={p.key} d={p.d} stroke={stroke[p.stage]} strokeOpacity={p.stage === 2 ? 0.75 : 0.45} strokeWidth={1.5} />
          ))}
          {!reduce &&
            paths.map((p, i) => (
              <circle key={`${p.key}-${p.d}`} r={3.5} fill={p.stage === 2 ? 'var(--color-human)' : '#ffffff'}>
                <animateMotion
                  path={p.d}
                  dur="2.6s"
                  begin={`${(p.stage * 0.85 + (i % 3) * 0.35).toFixed(2)}s`}
                  repeatCount="indefinite"
                />
              </circle>
            ))}
        </svg>

        <div>
          <p className={head}>{t(pipeline.columns.sources)}</p>
          <ul className="grid grid-cols-2 gap-2 @2xl:grid-cols-1 @2xl:gap-2.5">
            {pipeline.sources.map((s) => (
              <li key={s.id} ref={setNode(s.id)} className={cn(node, 'border-board-line bg-board-raised')}>
                {t(s.label)}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className={head}>{t(pipeline.columns.agents)}</p>
          <ul className="grid grid-cols-3 gap-2 @2xl:grid-cols-1 @2xl:gap-3">
            {pipeline.agents.map((a) => (
              <li key={a.id} ref={setNode(a.id)} className={cn(node, 'border-agent-bright bg-agent-bright')}>
                {t(a.label)}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex justify-center">
          <div
            ref={setNode(pipeline.gate.id)}
            className={cn(
              node,
              'flex items-center gap-2 border-human bg-human text-ink @2xl:w-[6.75rem] @2xl:flex-col @2xl:py-4 @2xl:text-center',
              !reduce && 'animate-wait',
            )}
          >
            <UserCheck className="size-5 shrink-0" aria-hidden />
            {t(pipeline.gate.label)}
          </div>
        </div>

        <div>
          <p className={head}>{t(pipeline.columns.outcomes)}</p>
          <ul className="grid grid-cols-3 gap-2 @2xl:grid-cols-1 @2xl:gap-3">
            {pipeline.outcomes.map((o) => (
              <li key={o.id} ref={setNode(o.id)} className={cn(node, 'border-white bg-white text-ink')}>
                {t(o.label)}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-x-6 gap-y-1.5 border-t border-board-line pt-4 text-[0.85rem] leading-snug @2xl:flex-row @2xl:items-baseline">
        <p className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="size-2.5 rounded-full bg-[#45d483]" aria-hidden />
          {t(pipeline.running.title)}
        </p>
        <ul className="flex flex-col gap-x-6 gap-y-1 text-board-soft @2xl:flex-row">
          {pipeline.running.items.map((item) => (
            <li key={item.en}>{t(item)}</li>
          ))}
        </ul>
      </div>
    </figure>
  )
}

import { useEffect, useLayoutEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

/**
 * Counts the numbers in a figure up from zero the first time it scrolls into view.
 *
 * Adapted from Magic UI's Number Ticker (21st.dev/@dillionverma/components/number-ticker):
 * - takes the display string ("$760K–$950K+", "24 + 3") and animates every number in it,
 *   keeping each number's decimals, instead of a single numeric `value`;
 * - a requestAnimationFrame ease-out replaces framer-motion's spring, so no dependency;
 * - the final figure is always in the accessibility tree (sr-only copy), and with
 *   prefers-reduced-motion it is simply shown as is;
 * - an invisible copy of the final figure reserves the width, so nothing shifts.
 */
const NUMBER = /\d+(?:\.\d+)?/g

export function NumberTicker({
  value,
  duration = 1400,
  delay = 0,
  className,
}: {
  value: string
  /** ms */
  duration?: number
  /** ms, after the figure enters the viewport */
  delay?: number
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const animate = useRef(false)

  // Before paint: decide whether to animate, and if so start from zero.
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    animate.current =
      'IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.textContent = animate.current ? frame(value, 0) : value
  }, [value])

  useEffect(() => {
    const el = ref.current
    if (!el || !animate.current) return
    let raf = 0
    let timer = 0
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        timer = window.setTimeout(() => {
          const start = performance.now()
          const tick = (now: number) => {
            const t = Math.min(1, (now - start) / duration)
            el.textContent = frame(value, t === 1 ? 1 : 1 - 2 ** (-10 * t))
            if (t < 1) raf = requestAnimationFrame(tick)
          }
          raf = requestAnimationFrame(tick)
        }, delay)
      },
      { threshold: 0.5 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      clearTimeout(timer)
      cancelAnimationFrame(raf)
      el.textContent = value
    }
  }, [value, duration, delay])

  return (
    <span className={cn('inline-grid tabular-nums', className)}>
      <span className="sr-only">{value}</span>
      <span aria-hidden className="invisible col-start-1 row-start-1">
        {value}
      </span>
      <span ref={ref} aria-hidden className="col-start-1 row-start-1" />
    </span>
  )
}

/** The figure with every number scaled by `progress` (0 to 1), decimals kept. */
function frame(value: string, progress: number) {
  return value.replace(NUMBER, (n) => {
    const places = n.split('.')[1]?.length ?? 0
    return progress === 1 ? n : (parseFloat(n) * progress).toFixed(places)
  })
}

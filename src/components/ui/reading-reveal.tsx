import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

/**
 * A short paragraph whose words go from muted to full ink as it scrolls past
 * eye level, so reading it pulls the reader down the page.
 *
 * Adapted from "Reading Text Reveal" by @waleedkibhen
 * (21st.dev/@waleedkibhen/components/reading-text-reveal):
 * - same idea (scroll progress -> number of revealed words, eased with rAF), but
 *   the block keeps its natural height instead of a 400vh scroll track;
 * - only opacity changes, so it stays on the compositor;
 * - the scroll listener only runs while the block is near the viewport;
 * - with prefers-reduced-motion every word is simply shown.
 */
export function ReadingReveal({ segments, className }: { segments: string[]; className?: string }) {
  const host = useRef<HTMLParagraphElement>(null)
  const words = segments.flatMap((s) => s.split(' '))
  const total = words.length
  const [shown, setShown] = useState(total)

  useEffect(() => {
    const el = host.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(total)
      return
    }
    let raf = 0
    let target = 0
    let current = 0
    let listening = false

    const step = () => {
      current += (target - current) * 0.14
      if (Math.abs(target - current) > 0.002) {
        setShown(Math.floor(current * total))
        raf = requestAnimationFrame(step)
      } else {
        current = target
        setShown(Math.round(target * total))
      }
    }
    const onScroll = () => {
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      // 0 when the top of the block reaches 85% of the viewport, 1 when its bottom reaches 55%.
      const start = vh * 0.85
      const end = vh * 0.55 - rect.height
      target = Math.max(0, Math.min(1, (start - rect.top) / (start - end)))
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(step)
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !listening) {
          window.addEventListener('scroll', onScroll, { passive: true })
          listening = true
        } else if (!entry.isIntersecting && listening) {
          window.removeEventListener('scroll', onScroll)
          listening = false
        }
        onScroll()
      },
      { rootMargin: '20% 0px' },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [total])

  return (
    <p ref={host} className={className}>
      {/* Screen readers get the plain text once, not one span per word. */}
      <span className="sr-only">{segments.join(' ')}</span>
      <span aria-hidden>
        {words.map((word, i) => (
          <span key={i} className={cn('transition-opacity duration-300 ease-out', i < shown ? 'opacity-100' : 'opacity-25')}>
            {word}{' '}
          </span>
        ))}
      </span>
    </p>
  )
}

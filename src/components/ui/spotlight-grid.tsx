import { useEffect, useRef, type ComponentPropsWithoutRef } from 'react'
import { cn } from '@/lib/utils'

/**
 * A list whose tiles catch a soft agent-blue light that follows the mouse; the 1px
 * gaps between tiles (the grid's `gap-px` lines) light up brightest, like a border.
 *
 * Adapted from EaseMize's Spotlight Card (21st.dev/@jahed/components/spotlight-card):
 * same pointer-driven CSS variables and fixed-attachment radial gradients, but
 * - one listener on the grid instead of a document listener per card;
 * - the glow lives in `.spotlight` in index.css (no injected <style> tag), in the
 *   site's agent blue instead of a hue that shifts with the cursor;
 * - it only exists for a fine pointer that can hover, and not with
 *   prefers-reduced-motion; touch and keyboard users get the plain grid.
 */
export function SpotlightGrid({ className, ...props }: ComponentPropsWithoutRef<'ul'>) {
  const ref = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf = 0
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        el.style.setProperty('--spot-x', `${e.clientX}px`)
        el.style.setProperty('--spot-y', `${e.clientY}px`)
      })
    }
    el.addEventListener('pointermove', onMove)
    return () => {
      el.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return <ul ref={ref} className={cn('spotlight', className)} {...props} />
}

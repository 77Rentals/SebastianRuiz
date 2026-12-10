import { useEffect, useState, type RefObject } from 'react'

export function useReducedMotion() {
  const [reduce, setReduce] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const on = () => setReduce(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return reduce
}

/** True once the element has been on screen. */
export function useSeen(ref: RefObject<Element | null>, threshold = 0.12) {
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || seen) return
    if (!('IntersectionObserver' in window)) {
      setSeen(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true)
          io.disconnect()
        }
      },
      { threshold },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [ref, seen, threshold])
  return seen
}

/** The page renders after load, so a #section link has to be honoured by hand. */
export function useHashScroll() {
  useEffect(() => {
    if (window.location.hash.length < 2) return
    let target: HTMLElement | null = null
    try {
      target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)))
    } catch {
      /* malformed hash */
    }
    target?.scrollIntoView({ behavior: 'instant' as ScrollBehavior })
  }, [])
}

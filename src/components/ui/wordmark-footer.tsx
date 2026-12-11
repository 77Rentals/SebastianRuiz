import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

/**
 * Footer with the name set huge and fading into the background.
 *
 * Adapted from "Footer with Big Wordmark" by @vilqor (MIT)
 * (21st.dev/@vilqor/components/wordmark-footer):
 * - uses the site's board (navy) tokens and display face instead of a serif;
 * - link columns stay open at every width (three short columns fit a phone),
 *   so the phone accordion is gone;
 * - column titles are plain text, and links get an underline that draws in.
 */
export type FooterLink = { label: string; href: string; download?: boolean; external?: boolean }
export type FooterColumn = { title: string; links: FooterLink[] }

export interface WordmarkFooterProps extends HTMLAttributes<HTMLElement> {
  name: string
  description?: string
  status?: string
  navLabel?: string
  columns: FooterColumn[]
  legal: string
}

export function WordmarkFooter({ name, description, status, navLabel = 'Footer', columns, legal, className, ...props }: WordmarkFooterProps) {
  return (
    <footer className={cn('on-dark relative overflow-hidden border-t border-board-line bg-board text-white', className)} {...props}>
      <div className="wrap grid gap-x-12 gap-y-10 pt-14 pb-8 md:grid-cols-12 md:pt-16">
        <div className="md:col-span-5">
          <span className="display block text-[1.6rem] leading-none">{name}</span>
          {description && <p className="mt-3.5 max-w-[34ch] text-[0.95rem] text-board-soft">{description}</p>}
          {status && (
            <p className="mt-5 inline-flex items-start gap-2.5 text-[0.92rem] text-white">
              <span className="mt-[0.45em] size-2 shrink-0 rounded-full bg-[#45d483]" aria-hidden />
              {status}
            </p>
          )}
        </div>
        <nav aria-label={navLabel} className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 md:col-span-7">
          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-[0.85rem] font-semibold text-board-soft">{col.title}</p>
              <ul className="mt-3 grid gap-1">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      download={l.download}
                      {...(l.external ? { target: '_blank', rel: 'noopener' } : {})}
                      className="inline-flex min-h-9 items-center text-[0.95rem]"
                    >
                      <span className="underline-reveal">{l.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <p className="wrap pb-6 text-[0.85rem] text-board-soft">{legal}</p>
      {/* the name, set large and fading into the background */}
      <p
        aria-hidden
        className="display pointer-events-none -mb-[0.16em] bg-[linear-gradient(to_bottom,rgb(255_255_255/0.2),transparent_88%)] bg-clip-text text-center text-[clamp(3.2rem,15.2vw,17rem)] leading-[0.9] tracking-[-0.04em] whitespace-nowrap text-transparent select-none"
      >
        {name}
      </p>
    </footer>
  )
}

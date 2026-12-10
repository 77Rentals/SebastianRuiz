import { cva, type VariantProps } from 'class-variance-authority'
import type { ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

/* Use `buttonVariants()` on links, `<Button>` on real buttons. */
export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-lg border-[1.5px] font-semibold no-underline transition-colors',
  {
    variants: {
      variant: {
        solid: 'border-ink bg-ink text-white hover:border-agent hover:bg-agent',
        outline: 'border-ink bg-transparent text-ink hover:bg-ink hover:text-white',
        light: 'border-white bg-transparent text-white hover:bg-white hover:text-ink',
        human: 'border-human bg-human text-ink hover:border-white hover:bg-white',
      },
      size: {
        default: 'min-h-12 px-[22px] py-3',
        sm: 'min-h-10 px-4 py-2 text-[0.95rem]',
      },
    },
    defaultVariants: { variant: 'solid', size: 'default' },
  },
)

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof buttonVariants>

export function Button({ className, variant, size, type = 'button', ...props }: ButtonProps) {
  return <button type={type} className={cn(buttonVariants({ variant, size }), className)} {...props} />
}

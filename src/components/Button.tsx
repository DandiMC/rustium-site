import type { ComponentPropsWithoutRef, ReactNode } from 'react'

import { cx } from '../lib/cx'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'md' | 'lg'

const base =
  'inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap font-bold transition-[background-color,color,transform,box-shadow,filter] duration-200 active:scale-[0.985] disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0'

// The launcher's Jugar button: pink gradient, white heavy label, soft glow.
const variants: Record<Variant, string> = {
  primary:
    'bg-[linear-gradient(180deg,#ff4d97,#ff1f6f)] text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.28),0_12px_28px_-12px_rgb(255_31_111/0.85)] hover:brightness-110',
  secondary:
    'depth relative bg-white/[0.06] text-fg hover:bg-white/[0.1] hover:[--depth-edge:rgb(255_255_255/0.24)]',
  ghost: 'text-muted hover:bg-white/[0.07] hover:text-fg',
}

// Heights match the inputs they sit beside: md = 44px, lg = 52px.
const sizes: Record<Size, string> = {
  md: 'h-11 rounded-control px-5 text-[14px]',
  lg: 'h-13 rounded-control-lg px-6 text-[15px]',
}

type Common = { variant?: Variant; size?: Size; className?: string; children: ReactNode }
type ButtonProps =
  | (Common & { href: string } & ComponentPropsWithoutRef<'a'>)
  | (Common & { href?: undefined } & ComponentPropsWithoutRef<'button'>)

export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', className, children, ...rest } = props
  const classes = cx(base, variants[variant], sizes[size], className)
  if ('href' in rest && rest.href !== undefined) {
    return (
      <a className={classes} {...(rest as ComponentPropsWithoutRef<'a'>)}>
        {children}
      </a>
    )
  }
  return (
    <button type="button" className={classes} {...(rest as ComponentPropsWithoutRef<'button'>)}>
      {children}
    </button>
  )
}

import { brand } from '../content'
import { asset } from '../lib/asset'
import { cx } from '../lib/cx'

// The launcher's own wordmark: RUSTIUM, with "RubyDung RS" underneath.
export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cx('relative grid size-8 shrink-0 place-items-center', className)}
    >
      <img src={asset('rustium-icon.png')} alt="" className="size-8 rounded-[10px]" />
    </span>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <a href="#top" className={cx('group inline-flex items-center gap-2.5', className)}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="text-[15px] font-extrabold uppercase tracking-[0.14em] text-fg">{brand.name}</span>
        <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-faint">RubyDung RS</span>
      </span>
    </a>
  )
}

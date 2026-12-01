import { cx } from '../lib/cx'

// Slow-moving colour fields behind the hero and the closing call to action,
// in the launcher's magenta, violet and deep plum.
export function Aurora({ className, intensity = 1 }: { className?: string; intensity?: number }) {
  return (
    <div aria-hidden className={cx('pointer-events-none absolute inset-0 overflow-hidden', className)} style={{ opacity: intensity }}>
      <div className="round absolute left-1/2 top-[-20%] h-[70%] w-[90%] -translate-x-1/2 animate-aurora-a rounded-full bg-[radial-gradient(closest-side,rgb(255_46_126/0.34),transparent)] blur-3xl" />
      <div className="round absolute left-[10%] top-[0%] h-[60%] w-[55%] animate-aurora-b rounded-full bg-[radial-gradient(closest-side,rgb(168_85_247/0.24),transparent)] blur-3xl" />
      <div className="round absolute right-[5%] top-[10%] h-[55%] w-[50%] animate-aurora-c rounded-full bg-[radial-gradient(closest-side,rgb(255_111_174/0.22),transparent)] blur-3xl" />
    </div>
  )
}

import { cn } from '../lib/cn'
import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from 'react'


/** Fades its children up the first time they scroll into view. */
export function Reveal({
  children,
  as: Tag = 'div',
  delay = 0,
  className,
}: {
  children: ReactNode
  as?: ElementType
  delay?: number
  className?: string
}) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible')
          observer.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag ref={ref} className={cn('reveal', className)} style={{ '--delay': `${delay}ms` } as CSSProperties}>
      {children}
    </Tag>
  )
}

export function Eyebrow({ children, tone = 'light' }: { children: ReactNode; tone?: 'light' | 'dark' }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide uppercase',
        tone === 'light' ? 'bg-brand-50 text-brand-600 ring-1 ring-brand-100' : 'bg-white/8 text-brand-200 ring-1 ring-white/10',
      )}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {children}
    </span>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = 'light',
  align = 'center',
}: {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  tone?: 'light' | 'dark'
  align?: 'center' | 'left'
}) {
  return (
    <Reveal className={cn('max-w-2xl', align === 'center' && 'mx-auto text-center')}>
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <h2
        className={cn(
          'mt-5 font-display text-4xl font-bold tracking-tight text-balance sm:text-5xl',
          tone === 'light' ? 'text-ink-950' : 'text-white',
        )}
      >
        {title}
      </h2>
      {description && (
        <p className={cn('mt-5 text-lg leading-relaxed text-pretty', tone === 'light' ? 'text-ink-500' : 'text-ink-400')}>
          {description}
        </p>
      )}
    </Reveal>
  )
}

type ButtonProps = {
  href: string
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'dark' | 'forest' | 'ghost-light'
  className?: string
}

export function Button({ href, children, variant = 'primary', className }: ButtonProps) {
  const styles = {
    primary:
      'bg-accent-500 text-white shadow-[0_8px_24px_-8px_rgb(242_85_44/0.6)] hover:bg-accent-600 hover:shadow-[0_12px_28px_-8px_rgb(242_85_44/0.7)]',
    secondary: 'bg-white text-ink-900 ring-1 ring-ink-200 hover:ring-ink-400 hover:bg-cream-50',
    dark: 'bg-ink-950 text-white hover:bg-ink-800',
    forest: 'bg-[#1c4536] text-white shadow-[0_8px_24px_-8px_rgb(28_69_54/0.6)] hover:bg-[#153429]',
    'ghost-light': 'bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/15',
  }[variant]

  return (
    <a
      href={href}
      className={cn(
        'group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500 active:scale-[0.98]',
        styles,
        className,
      )}
    >
      {children}
    </a>
  )
}

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('mx-auto w-full max-w-7xl px-5 sm:px-8', className)}>{children}</div>
}

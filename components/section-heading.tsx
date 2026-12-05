import { cn } from '@/lib/utils'

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn('text-xs font-medium uppercase tracking-[0.3em] text-primary', className)}>{children}</p>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  className,
  as: Tag = 'h2',
  id,
}: {
  eyebrow: string
  title: string
  intro?: string
  className?: string
  as?: 'h1' | 'h2'
  id?: string
}) {
  return (
    <div className={cn('flex max-w-2xl flex-col gap-4', className)}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <Tag id={id} className="text-balance font-serif text-4xl font-light leading-[1.05] text-primary md:text-6xl">{title}</Tag>
      {intro ? <p className="text-pretty leading-relaxed text-muted-foreground">{intro}</p> : null}
    </div>
  )
}

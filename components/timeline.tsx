import { Award } from 'lucide-react'
import { timeline } from '@/data/cv'
import { Reveal } from './reveal'
import { cn } from '@/lib/utils'

export function Timeline() {
  return (
    <ol className="relative flex flex-col gap-16 border-l border-primary/30 pl-6 md:gap-20 md:pl-0 md:border-l-0">
      {timeline.map((period) => (
        <li key={period.years} className="relative grid gap-6 md:grid-cols-12 md:gap-10">
          <span className="absolute -left-[29px] top-3 size-2.5 rounded-full bg-primary md:hidden" aria-hidden />
          <Reveal className="md:col-span-3 md:sticky md:top-28 md:self-start">
            <h2 className="font-serif text-4xl font-light tabular-nums text-primary md:text-5xl">{period.years}</h2>
          </Reveal>
          <ul className="flex flex-col md:col-span-9 md:border-l md:border-primary/30">
            {period.items.map((item, i) => (
              <Reveal as="li" key={item.title + i} delay={0.04 * i} className="relative">
                <div
                  className={cn(
                    'flex flex-col gap-1 border-b border-border py-5 md:flex-row md:items-baseline md:justify-between md:gap-6 md:pl-10',
                    item.highlight && 'bg-accent/40 px-4 md:px-10',
                  )}
                >
                  <span className="absolute -left-[5px] top-7 hidden size-2.5 rounded-full border border-primary bg-background md:block" aria-hidden />
                  <p className="flex items-center gap-3 font-serif text-2xl font-light text-foreground">
                    {item.highlight ? <Award className="size-5 shrink-0 text-primary" aria-label="Prize" /> : null}
                    {item.title}
                  </p>
                  {item.detail ? (
                    <p className={cn('text-xs uppercase tracking-[0.2em] md:text-right', item.highlight ? 'font-medium text-primary' : 'text-muted-foreground')}>
                      {item.detail}
                    </p>
                  ) : null}
                </div>
              </Reveal>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  )
}

import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '@/data/projects'
import { cn } from '@/lib/utils'

export function ProjectCard({ project, className, tall }: { project: Project; className?: string; tall?: boolean }) {
  const { card } = project
  return (
    <Link href={`/projects/${project.slug}`} className={cn('group flex flex-col gap-5', className)}>
      <div className={cn('relative w-full overflow-hidden bg-accent/50', tall ? 'aspect-[4/5]' : 'aspect-[5/4]')}>
        <Image
          src={card.src}
          alt={card.alt}
          fill
          sizes="(min-width: 1024px) 45vw, 100vw"
          className={cn(
            'transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]',
            card.kind === 'drawing' ? 'object-contain p-6 md:p-10' : 'object-cover',
          )}
        />
        <span className="absolute left-0 top-0 bg-primary px-3 py-2 font-serif text-2xl leading-none text-primary-foreground">
          {project.number}
        </span>
      </div>
      <div className="flex items-start justify-between gap-6 border-t border-border pt-4">
        <div className="flex flex-col gap-2">
          <h3 className="font-serif text-3xl font-light leading-tight text-primary md:text-4xl">{project.title}</h3>
          <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
            {project.category} <span aria-hidden>·</span> Semester {project.semester} <span aria-hidden>·</span> {project.location}
          </p>
        </div>
        <span className="flex shrink-0 items-center gap-2 pt-2 text-xs font-medium uppercase tracking-[0.25em] text-primary">
          <span className="hidden sm:inline">View project</span>
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
        </span>
      </div>
    </Link>
  )
}

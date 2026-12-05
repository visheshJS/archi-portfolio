import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import type { Project } from '@/data/projects'
import { Reveal } from './reveal'

export function ProjectHero({ project }: { project: Project }) {
  const facts = [
    { k: 'Project type', v: project.category },
    { k: 'Semester', v: project.semester },
    project.siteArea ? { k: 'Site area', v: project.siteArea } : null,
    { k: 'Location', v: project.location },
    { k: 'Software used', v: project.software.join(', ') },
  ].filter(Boolean) as { k: string; v: string }[]

  return (
    <header className="flex flex-col">
      <div className="grid lg:min-h-[88vh] lg:grid-cols-12">
        <div className="flex flex-col justify-end gap-8 bg-primary px-5 pb-12 pt-28 text-primary-foreground md:px-10 lg:col-span-5 lg:pb-16">
          <Link href="/projects" className="flex items-center gap-2 self-start text-xs uppercase tracking-[0.3em] text-accent transition-colors hover:text-primary-foreground">
            <ArrowLeft className="size-4" aria-hidden /> All works
          </Link>
          <Reveal className="flex flex-col gap-4">
            <span className="font-serif text-8xl font-light leading-none text-accent md:text-9xl">{project.number}</span>
            <h1 className="text-balance font-serif text-5xl font-light uppercase leading-[0.95] tracking-[0.08em] md:text-6xl">
              {project.title}
            </h1>
          </Reveal>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-primary-foreground/25 pt-6">
            {facts.map((f) => (
              <div key={f.k} className="flex flex-col gap-1">
                <dt className="text-[11px] uppercase tracking-[0.25em] text-accent">{f.k}</dt>
                <dd className="text-sm">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative min-h-[50vh] bg-accent lg:col-span-7">
          <Image
            src={project.cover.src}
            alt={project.cover.alt}
            fill
            priority
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>

      <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-12">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-primary lg:col-span-3">About the project</p>
        <Reveal className="lg:col-span-8">
          <p className="text-pretty font-serif text-2xl font-light leading-snug text-foreground md:text-4xl md:leading-tight">
            {project.description}
          </p>
        </Reveal>
      </div>
    </header>
  )
}

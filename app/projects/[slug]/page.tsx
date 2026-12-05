import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { ProjectHero } from '@/components/project-hero'
import { ProjectGallery } from '@/components/project-gallery'
import { getAdjacentProjects, getProject, projects } from '@/data/projects'

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return {}
  return {
    title: project.title,
    description: project.description,
    openGraph: { images: [project.cover.src] },
  }
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()
  const { prev, next } = getAdjacentProjects(slug)

  return (
    <article>
      <ProjectHero project={project} />

      <nav aria-label="Project sections" className="sticky top-16 z-30 border-y border-border bg-background/95 backdrop-blur-sm md:top-20">
        <ul className="mx-auto flex max-w-7xl gap-6 overflow-x-auto px-5 py-3 md:px-10">
          {project.sections.map((s) => (
            <li key={s.id} className="shrink-0">
              <a href={`#${s.id}`} className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground transition-colors hover:text-primary">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
        <ProjectGallery sections={project.sections} />
      </div>

      <nav aria-label="More projects" className="grid border-t border-border md:grid-cols-2">
        <Link href={`/projects/${prev.slug}`} className="group flex flex-col gap-3 border-b border-border px-5 py-12 transition-colors hover:bg-accent/40 md:border-b-0 md:border-r md:px-10">
          <span className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-primary">
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" aria-hidden /> Previous
          </span>
          <span className="font-serif text-4xl font-light text-primary md:text-5xl">
            {prev.number} {prev.title}
          </span>
        </Link>
        <Link href={`/projects/${next.slug}`} className="group flex flex-col items-end gap-3 px-5 py-12 text-right transition-colors hover:bg-accent/40 md:px-10">
          <span className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-primary">
            Next <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </span>
          <span className="font-serif text-4xl font-light text-primary md:text-5xl">
            {next.number} {next.title}
          </span>
        </Link>
      </nav>
    </article>
  )
}

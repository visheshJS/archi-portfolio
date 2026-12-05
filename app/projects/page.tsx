import type { Metadata } from 'next'
import { ProjectCard } from '@/components/project-card'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { projects } from '@/data/projects'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Studio projects by Aayesha Kohli: Borstal School, Shopping Complex, Container House and Tibetan Refuge Habitat.',
}

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pb-28 pt-32 md:px-10 md:pt-44">
      <SectionHeading as="h1" eyebrow="Selected works · 2023–2026" title="Projects" intro="Campus planning, commercial design, adaptive reuse and community housing — each presented through its original drawings, diagrams and views." className="mb-20" />
      <div className="grid gap-x-10 gap-y-20 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 2) * 0.1} className={i % 2 === 1 ? 'md:mt-32' : ''}>
            <ProjectCard project={p} tall={i % 3 === 0} />
          </Reveal>
        ))}
      </div>
    </div>
  )
}

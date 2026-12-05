import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Hero } from '@/components/hero'
import { ProjectCard } from '@/components/project-card'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { projects } from '@/data/projects'
import { paintings, photography, sketches } from '@/data/archive'
import { site } from '@/data/site'
import { timeline } from '@/data/cv'

export default function HomePage() {
  const archivePreview = [paintings[1], sketches[0], photography[5], paintings[5], photography[9]]
  const prizes = timeline.flatMap((t) => t.items.filter((i) => i.highlight))

  return (
    <>
      <Hero />

      <section aria-labelledby="works" className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
        <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading id="works" eyebrow="Content" title="Selected works" intro="Four studio projects across institutional, commercial and residential typologies." />
          <Link href="/projects" className="flex items-center gap-2 self-start text-xs font-medium uppercase tracking-[0.3em] text-primary hover:underline md:self-auto">
            All projects <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
        <div className="grid gap-x-10 gap-y-20 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.1} className={i % 2 === 1 ? 'md:mt-32' : ''}>
              <ProjectCard project={p} tall={i % 3 === 0} />
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="about-preview" className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-12">
          <Reveal className="relative mx-auto w-3/4 max-w-sm lg:col-span-4 lg:w-full">
            <Image src={site.portrait.src} alt={site.portrait.alt} width={site.portrait.width} height={site.portrait.height} sizes="(min-width: 1024px) 28vw, 70vw" className="h-auto w-full" />
          </Reveal>
          <div className="flex flex-col gap-8 lg:col-span-7 lg:col-start-6">
            <p className="text-xs font-medium uppercase tracking-[0.35em] text-accent">About</p>
            <h2 id="about-preview" className="font-serif text-5xl font-light uppercase tracking-[0.08em] md:text-6xl">{site.name}</h2>
            <p className="text-pretty font-serif text-2xl font-light leading-snug md:text-3xl">{site.about}</p>
            <Link href="/about" className="flex items-center gap-2 self-start border-b border-accent pb-1 text-xs font-medium uppercase tracking-[0.3em] text-accent transition-colors hover:text-primary-foreground">
              Curriculum vitae <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="archive-preview" className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
        <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading id="archive-preview" eyebrow="05 — The Archive" title="Paintings, prints, sketches & photographs" />
          <Link href="/archive" className="flex items-center gap-2 self-start text-xs font-medium uppercase tracking-[0.3em] text-primary hover:underline md:self-auto">
            Enter the archive <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-12 md:gap-6">
          {archivePreview.map((item, i) => (
            <Reveal
              key={item.src}
              delay={i * 0.06}
              className={['col-span-2 md:col-span-5 md:row-span-2', 'md:col-span-4', 'md:col-span-3', 'md:col-span-3', 'col-span-2 md:col-span-4'][i]}
            >
              <Link href="/archive" className="group relative block h-full min-h-48 overflow-hidden bg-secondary">
                <Image src={item.src} alt={item.alt} fill sizes="(min-width: 768px) 40vw, 50vw" className="object-cover transition-transform duration-1000 group-hover:scale-105" />
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="recognition" className="border-t border-border">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading id="recognition" eyebrow="Workshops & Competitions" title="Recognition" />
          </div>
          <ul className="flex flex-col lg:col-span-8">
            {prizes.map((p) => (
              <li key={p.title} className="flex flex-col gap-1 border-b border-border py-6 md:flex-row md:items-baseline md:justify-between">
                <span className="font-serif text-3xl font-light text-primary">{p.title}</span>
                <span className="text-xs uppercase tracking-[0.22em] text-foreground">{p.detail}</span>
              </li>
            ))}
            <li className="pt-6">
              <Link href="/achievements" className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.3em] text-primary hover:underline">
                Full timeline <ArrowRight className="size-4" aria-hidden />
              </Link>
            </li>
          </ul>
        </div>
      </section>
    </>
  )
}

'use client'

import { useMemo, useState } from 'react'
import type { ProjectSection } from '@/data/projects'
import { ImageFrame } from './image-frame'
import { ImageLightbox } from './image-lightbox'
import { Reveal } from './reveal'
import { cn } from '@/lib/utils'

export function ProjectGallery({ sections }: { sections: ProjectSection[] }) {
  const flat = useMemo(() => sections.flatMap((s) => s.images), [sections])
  const [open, setOpen] = useState<number | null>(null)

  let cursor = 0
  return (
    <>
      <div className="flex flex-col gap-24 md:gap-36">
        {sections.map((section, si) => {
          const start = cursor
          cursor += section.images.length
          const flipped = si % 2 === 1
          const [lead, ...rest] = section.images
          return (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className="scroll-mt-28">
              <div className={cn('grid gap-8 lg:grid-cols-12 lg:gap-12')}>
                <Reveal
                  className={cn(
                    'flex flex-col gap-4 lg:col-span-4 lg:self-start lg:sticky lg:top-28',
                    flipped && 'lg:order-2 lg:col-start-9',
                  )}
                >
                  <p className="text-xs font-medium uppercase tracking-[0.3em] text-rose tabular-nums">
                    {String(si + 1).padStart(2, '0')} — {section.label}
                  </p>
                  <h2 id={`${section.id}-title`} className="text-balance font-serif text-3xl font-light leading-tight text-primary md:text-4xl">
                    {section.title}
                  </h2>
                  {section.note ? <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{section.note}</p> : null}
                  <span className="mt-2 h-px w-16 bg-primary" aria-hidden />
                </Reveal>

                <div className={cn('flex flex-col gap-10 lg:col-span-8', flipped && 'lg:order-1 lg:col-start-1')}>
                  <Reveal>
                    <ImageFrame image={lead} onOpen={() => setOpen(start)} priority={si === 0} />
                  </Reveal>
                  {rest.length ? (
                    <div className={cn('grid gap-10', rest.length > 1 && 'md:grid-cols-2', rest.length === 1 && 'md:w-4/5', rest.length === 1 && !flipped && 'md:ml-auto')}>
                      {rest.map((image, i) => (
                        <Reveal key={image.src + i} delay={0.08 * i}>
                          <ImageFrame image={image} onOpen={() => setOpen(start + 1 + i)} sizes="(min-width: 1024px) 45vw, 100vw" />
                        </Reveal>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
            </section>
          )
        })}
      </div>
      <ImageLightbox images={flat} index={open} onClose={() => setOpen(null)} onIndexChange={setOpen} />
    </>
  )
}

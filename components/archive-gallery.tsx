'use client'

import Image from 'next/image'
import { useMemo, useState } from 'react'
import type { ArtworkGroup } from '@/data/archive'
import { ImageLightbox } from './image-lightbox'
import { Reveal } from './reveal'

function Caption({ caption }: { caption?: string }) {
  if (!caption) return null
  const [title, rest] = caption.split(' — ')
  return (
    <figcaption className="flex flex-col gap-1 pt-3">
      <span className="font-serif text-lg leading-tight text-primary">{title}</span>
      {rest ? <span className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">{rest}</span> : null}
    </figcaption>
  )
}

export function ArchiveGallery({ groups }: { groups: ArtworkGroup[] }) {
  const flat = useMemo(() => groups.flatMap((g) => g.items), [groups])
  const [open, setOpen] = useState<number | null>(null)
  let cursor = 0

  return (
    <>
      <div className="flex flex-col gap-28">
        {groups.map((group, gi) => {
          const start = cursor
          cursor += group.items.length
          const columns = group.id === 'sketches' ? 'sm:columns-2 lg:columns-3' : group.id === 'printmaking' ? 'columns-2 lg:columns-4' : 'columns-2 lg:columns-3'
          return (
            <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`} className="scroll-mt-28">
              <Reveal className="mb-10 flex flex-col justify-between gap-4 border-t border-primary pt-6 md:flex-row md:items-end">
                <div className="flex items-baseline gap-5">
                  <span className="font-serif text-xl text-rose tabular-nums">{String.fromCharCode(65 + gi)}.</span>
                  <h2 id={`${group.id}-title`} className="font-serif text-4xl font-light uppercase tracking-[0.12em] text-primary md:text-5xl">
                    {group.title}
                  </h2>
                </div>
                <p className="max-w-sm text-pretty text-sm leading-relaxed text-muted-foreground">{group.intro}</p>
              </Reveal>
              <div className={`${columns} gap-5 md:gap-8`}>
                {group.items.map((item, i) => (
                  <Reveal key={item.src} delay={0.05 * (i % 4)} className="mb-8 break-inside-avoid md:mb-10">
                    <figure>
                      <button
                        type="button"
                        onClick={() => setOpen(start + i)}
                        className="group block w-full overflow-hidden bg-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                        aria-label={`Open full-screen view: ${item.caption ?? item.alt}`}
                      >
                        <Image
                          src={item.src}
                          alt={item.alt}
                          width={item.width}
                          height={item.height}
                          sizes="(min-width: 1024px) 30vw, 50vw"
                          className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                      </button>
                      <Caption caption={item.caption && item.caption !== 'Printmaking' ? item.caption : undefined} />
                    </figure>
                  </Reveal>
                ))}
              </div>
            </section>
          )
        })}
      </div>
      <ImageLightbox images={flat} index={open} onClose={() => setOpen(null)} onIndexChange={setOpen} />
    </>
  )
}

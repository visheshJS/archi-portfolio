import type { Metadata } from 'next'
import { ArchiveGallery } from '@/components/archive-gallery'
import { SectionHeading } from '@/components/section-heading'
import { archiveGroups } from '@/data/archive'

export const metadata: Metadata = {
  title: 'The Archive',
  description: 'Paintings, printmaking, live sketches and photography by Aayesha Kohli.',
}

export default function ArchivePage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pb-28 pt-32 md:px-10 md:pt-44">
      <div className="mb-20 flex flex-col justify-between gap-10 md:flex-row md:items-end">
        <SectionHeading as="h1" eyebrow="05" title="The Archive" intro="Work beyond the studio — the hand, the eye and the observation of space through painting, print, sketch and lens." />
        <nav aria-label="Archive categories">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {archiveGroups.map((g) => (
              <li key={g.id}>
                <a href={`#${g.id}`} className="text-xs uppercase tracking-[0.25em] text-primary hover:underline">
                  {g.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <ArchiveGallery groups={archiveGroups} />
    </div>
  )
}

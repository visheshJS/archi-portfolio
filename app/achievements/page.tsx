import type { Metadata } from 'next'
import { SectionHeading } from '@/components/section-heading'
import { Timeline } from '@/components/timeline'

export const metadata: Metadata = {
  title: 'Workshops & Competitions',
  description: 'Workshops, competitions and achievements of Aayesha Kohli from 2023 to 2027.',
}

export default function AchievementsPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pb-28 pt-32 md:px-10 md:pt-44">
      <SectionHeading as="h1" eyebrow="Curriculum vitae" title="Workshops & Competitions" intro="Hands-on workshops in craft and painting, national student competitions, and recognition along the way." className="mb-20" />
      <Timeline />
    </div>
  )
}

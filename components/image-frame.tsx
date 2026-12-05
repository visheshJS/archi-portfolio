import Image from 'next/image'
import { Expand } from 'lucide-react'
import type { PortfolioImage } from '@/data/site'
import { cn } from '@/lib/utils'

/** A clickable image presented at its natural proportions — never cropped. */
export function ImageFrame({
  image,
  onOpen,
  sizes = '(min-width: 1024px) 60vw, 100vw',
  priority,
  className,
  showCaption = true,
}: {
  image: PortfolioImage
  onOpen: () => void
  sizes?: string
  priority?: boolean
  className?: string
  showCaption?: boolean
}) {
  return (
    <figure className={cn('flex flex-col gap-3', className)}>
      <button
        type="button"
        onClick={onOpen}
        className="group relative block w-full overflow-hidden bg-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        aria-label={`Open full-screen view: ${image.caption ?? image.alt}`}
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={sizes}
          priority={priority}
          className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.02]"
        />
        <span className="absolute right-3 top-3 flex size-9 items-center justify-center bg-background/90 text-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
          <Expand className="size-4" aria-hidden />
        </span>
      </button>
      {showCaption && image.caption ? (
        <figcaption className="text-xs uppercase tracking-[0.22em] text-muted-foreground">{image.caption}</figcaption>
      ) : null}
    </figure>
  )
}

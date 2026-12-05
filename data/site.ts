import meta from './image-meta.json'

export type PortfolioImage = {
  src: string
  width: number
  height: number
  alt: string
  caption?: string
  /** Technical drawings must never be cropped. */
  kind: 'drawing' | 'photo'
}

const sizes = meta as unknown as Record<string, [number, number]>

export function img(
  src: string,
  alt: string,
  options: { caption?: string; kind?: PortfolioImage['kind'] } = {},
): PortfolioImage {
  const size = sizes[src]
  if (!size) throw new Error(`Missing portfolio asset: ${src}`)
  return {
    src,
    width: size[0],
    height: size[1],
    alt,
    caption: options.caption,
    kind: options.kind ?? 'drawing',
  }
}

export const site = {
  name: 'Aayesha Kohli',
  title: 'Architecture Portfolio',
  tagline: 'Selected Works from 2023–2026',
  email: 'aayeshakohli68@gmail.com',
  phone: '+91 7217817267',
  phoneHref: 'tel:+917217817267',
  instagram: {
    handle: '@_exclusiveaayesha',
    // The PDF lists "intasgram.net/_exclusiveaayesha" — interpreted as this Instagram profile.
    url: 'https://www.instagram.com/_exclusiveaayesha',
  },
  linkedin: {
    label: 'Aayesha Kohli',
    // Not provided in the PDF. Add the profile URL here to make the link live.
    url: null as string | null,
  },
  magazineUrl: 'https://heyzine.com/flip-book/909eeb3ac8.html',
  portfolioPdf: '/documents/portfolio.pdf',
  portrait: img('/images/profile/aayesha-kohli-portrait.webp', 'Portrait of Aayesha Kohli', {
    kind: 'photo',
  }),
  about:
    'I am a fourth-year Architecture student exploring architecture through design, sketching, and photography. I enjoy observing spaces, details, and their context, and translating these observations through visual exploration. I am looking to gain professional experience, learn through real projects, and further develop my understanding of architectural design.',
}

export const navLinks = [
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/archive', label: 'Archive' },
  { href: '/achievements', label: 'Workshops' },
  { href: '/contact', label: 'Contact' },
]

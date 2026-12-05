import { img, type PortfolioImage } from './site'

const a = '/images/archive'

export type ArtworkGroup = {
  id: string
  title: string
  intro: string
  items: PortfolioImage[]
}

const art = (path: string, alt: string, caption?: string) =>
  img(`${a}/${path}`, alt, { caption, kind: 'photo' })

export const paintings: PortfolioImage[] = [
  art('paintings/untitled-wash-painting-2024.webp', 'Wash painting of a green arched corridor', 'Untitled / Wash Painting — Wash colours, 2024'),
  art('paintings/murlidhar-gond-painting-2024.webp', 'Gond painting of a tree with peacocks and fish', 'Murlidhar / Gond Painting — Acrylic colours, 2024'),
  art('paintings/ayonija-phad-painting-2023.webp', 'Phad painting with figures on a red ground', 'Ayonija / Phad Painting — Natural colours, 2023'),
  art('paintings/untitled-miniature-painting-2024.webp', 'Framed miniature painting of a woman at a window', 'Untitled / Miniature Painting — Natural colours, 2024'),
  art('paintings/banithani-miniature-painting-2025.webp', 'Miniature painting of Bani Thani in profile', 'Banithani / Miniature Painting — Natural colours, 2025'),
  art('paintings/khana-fresco-2025.webp', 'Fresco of Krishna playing the flute', 'Khana / Fresco — Natural colours, 2025'),
]

export const printmaking: PortfolioImage[] = [
  art('printmaking/printmaking-01.webp', 'Black and white relief print of a vessel with spiral patterns', 'Printmaking'),
  art('printmaking/printmaking-02.webp', 'Rust-toned textured print', 'Printmaking'),
  art('printmaking/printmaking-03.webp', 'Blue print of a figure seated by water', 'Printmaking'),
  art('printmaking/printmaking-04.webp', 'Etching of ghats and steps along a river', 'Printmaking'),
]

export const sketches: PortfolioImage[] = [
  art('sketches/jaldhara-live-sketch-2026.webp', 'Watercolour live sketch of stepped stone terraces and trees at Jaldhara', 'Jaldhara / Live Sketches — Water colours, 2026'),
  art('sketches/atariya-live-sketch-2026.webp', 'Watercolour live sketch of a garden cafe with hanging swings at Atariya', 'Atariya / Live Sketches — Water colours, 2026'),
  art('sketches/mool-cafe-live-sketch-2026.webp', 'Watercolour live sketch of the interior counter of Mool Cafe', 'Mool Cafe / Live Sketches — Water colours, 2026'),
]

const photoAlts = [
  'Arcaded heritage pavilion under a cloudy sky',
  'Weathered heritage building with pigeons in the foreground',
  'Peacock standing on grass beside a road',
  'Black and white photograph of a carved archway',
  'Upward view between two dark walls against a blue sky',
  'Lit corridor with a chequered floor framed by arches',
  'Classical dancer performing on an orange-lit stage',
  'Facade of Hawa Mahal, Jaipur',
  'Line-art mural on a terracotta wall',
  'Hilltop fort overlooking green valleys and a lake',
  'Festival canopy against a pink evening sky',
  'Steel star sculpture in a stone courtyard',
]

export const photography: PortfolioImage[] = photoAlts.map((alt, i) =>
  art(`photography/photograph-${String(i + 1).padStart(2, '0')}.webp`, alt),
)

export const archiveGroups: ArtworkGroup[] = [
  {
    id: 'paintings',
    title: 'Paintings',
    intro: 'Traditional Indian painting forms learnt through workshops — wash, Gond, Phad, miniature and fresco.',
    items: paintings,
  },
  {
    id: 'printmaking',
    title: 'Printmaking',
    intro: 'Relief and intaglio prints exploring texture, line and tone.',
    items: printmaking,
  },
  {
    id: 'sketches',
    title: 'Sketches',
    intro: 'Live watercolour sketches made on site.',
    items: sketches,
  },
  {
    id: 'photography',
    title: 'Photography',
    intro: 'Observations of light, heritage, detail and everyday space.',
    items: photography,
  },
]

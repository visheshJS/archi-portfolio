export const education = [
  { school: 'School of Architecture & Planning', place: 'Banasthali Vidyapith, Rajasthan', years: '2023–Present' },
  { school: 'Bharti Public School', place: 'Delhi', years: '2021–2023' },
  { school: 'Dyal Singh Public School', place: 'Karnal', years: '2018–2021' },
]

export const software = [
  { group: 'Drafting & 3D Modelling', tools: ['AutoCAD', 'SketchUp', 'Rhino'] },
  { group: 'BIM', tools: ['Revit'] },
  { group: 'Adobe', tools: ['Photoshop', 'Premiere Pro'] },
  { group: 'Presentation', tools: ['Canva'] },
  { group: 'Microsoft Office', tools: ['MS Word', 'PowerPoint', 'MS Excel'] },
]

export const languages = ['English', 'Hindi']

export const documentation = [
  'Nritya Kala Mandir, Banasthali Vidyapith',
  'Heritage Walk – Govind Devji Temple to Jaigarh Fort, Rajasthan',
  'Diggi Kalyan Temple, Rajasthan',
]

export type TimelineItem = { title: string; detail?: string; highlight?: boolean }

export const timeline: { years: string; items: TimelineItem[] }[] = [
  {
    years: '2023–2024',
    items: [
      { title: 'Cement Workshop' },
      { title: 'POP Workshop' },
      { title: 'Phad Painting', detail: 'Conducted by Kritika Joshi during HOW Workshop' },
      { title: 'Theatre Workshop in ZNC 66th' },
      { title: 'D15 ZNC 66th', detail: 'Participated' },
      { title: 'HUDCO Trophy 66th', detail: 'Participated' },
      { title: 'Temple Workshops' },
    ],
  },
  {
    years: '2024–2025',
    items: [
      { title: 'Blue Pottery', detail: 'Jaipur' },
      { title: 'Miniature Painting at City Palace' },
      { title: 'Gond Painting HOW Workshop' },
      { title: 'Pre HOW Workshop', detail: 'Conducted using cardboard scrap waste' },
      { title: 'Wash Painting' },
      { title: 'Fluid Paint Workshop', detail: 'Conducted by Ar. Fenny Patel' },
    ],
  },
  {
    years: '2025–2026',
    items: [
      { title: 'Film Making Competition', detail: 'Conducted by NASA India 67th' },
      { title: 'Miniature Painting at City Palace' },
      { title: 'Fresco at City Palace' },
      { title: 'Photography Competition', detail: 'Conducted by NASA India' },
      { title: 'CPK Trophy', detail: 'Conducted by NASA India 68th' },
      { title: 'ANDC 68th' },
      { title: 'Design Rendering Workshop', detail: 'Conducted by Ar. Dhaivat' },
    ],
  },
  {
    years: '2026–2027',
    items: [
      { title: 'Jaipur Architecture Festival', detail: '1st prize in Stonemart competition', highlight: true },
      { title: 'Arcaisa 23rd Forum', detail: '1st prize in Vernacular Wisdom competition', highlight: true },
      { title: 'BRICS Summit', detail: 'Social media team, Banasthali Vidyapith' },
    ],
  },
]

import { img, type PortfolioImage } from './site'

export type ProjectSection = {
  id: string
  label: string
  title: string
  note?: string
  images: PortfolioImage[]
}

export type Project = {
  slug: string
  number: string
  title: string
  category: string
  semester: string
  siteArea?: string
  location: string
  software: string[]
  description: string
  pdfPages: string
  cover: PortfolioImage
  card: PortfolioImage
  sections: ProjectSection[]
}

const b = '/images/borstal-school'
const s = '/images/shopping-complex'
const c = '/images/container-house'
const t = '/images/tibetan-habitat'

export const projects: Project[] = [
  {
    slug: 'borstal-school',
    number: '01',
    title: 'Borstal School',
    category: 'Institutional',
    semester: '4',
    siteArea: '20 Acres',
    location: 'Delhi',
    software: ['AutoCAD'],
    pdfPages: '8–15',
    description:
      'The project explores the campus planning of a Borstal School, designed to provide young offenders with an opportunity to learn, grow, and rebuild their lives. It focuses on creating a supportive environment through thoughtfully planned spaces for education, rehabilitation, recreation, and everyday activities, while creating a balance between security, independence, and a sense of belonging.',
    cover: img(`${b}/cover/borstal-school-cover-sketch.webp`, 'Hand-drawn elevation sketch of the Borstal School entrance', { kind: 'photo' }),
    card: img(`${b}/renders/borstal-school-rehab-building-3d.webp`, 'Hand-rendered 3D view of the rehabilitation building', { kind: 'drawing' }),
    sections: [
      {
        id: 'introduction',
        label: 'Project Introduction',
        title: 'The brief',
        images: [img(`${b}/cover/borstal-school-introduction-sheet.webp`, 'Borstal School introduction sheet with project information and entrance sketch', { caption: 'Introduction sheet' })],
      },
      {
        id: 'concept',
        label: 'Concept & Site Location',
        title: 'Concept and location',
        note: 'Concept sketches studying the daily life and needs of residents, alongside the site location in Delhi.',
        images: [img(`${b}/concept/borstal-school-concept-and-location.webp`, 'Concept sketches and site location map for the Borstal School', { caption: 'Concept / Location' })],
      },
      {
        id: 'master-plan',
        label: 'Campus Master Plan',
        title: 'Campus master plan',
        note: 'Residential blocks, OAT, admin block and playground organised around the internal road network with two entrance/exit points.',
        images: [img(`${b}/plans/borstal-school-campus-master-plan.webp`, 'Campus master plan showing residential blocks, OAT, admin block and playground', { caption: 'Master plan' })],
      },
      {
        id: 'area-programming',
        label: 'Area Programming',
        title: 'Area programming',
        note: '1. Rehab. building · 2. Educ. building · 3. Parking · 4. 12m wide road · 5. 9m wide road — with residential, hospital and commercial blocks.',
        images: [img(`${b}/site-analysis/borstal-school-area-programming.webp`, 'Site plan with area programming: residential, hospital and commercial blocks', { caption: 'Area programming' })],
      },
      {
        id: 'rehabilitation-building',
        label: 'Rehabilitation Building',
        title: 'Rehab. building plan',
        note: 'Reception, admin office, surveillance room, counselling, art, music and meditation rooms, common hall, exhibition hall, semi-open area, TV, choice, therapy and vocational rooms.',
        images: [
          img(`${b}/plans/borstal-school-rehabilitation-building-plan.webp`, 'Rehabilitation building plan with numbered area programming', { caption: 'Rehab. building plan' }),
          img(`${b}/renders/borstal-school-oat-and-rehab-3d-views.webp`, 'OAT seating view and rehab building 3D view', { caption: 'OAT seating view / Rehab building 3D view' }),
        ],
      },
      {
        id: 'education-building',
        label: 'Educational Building',
        title: 'Educ. building plan',
        note: 'Reception, admin office, surveillance room, classrooms, library, conference room and computer lab arranged around a courtyard.',
        images: [
          img(`${b}/plans/borstal-school-education-building-plan.webp`, 'Educational building plan arranged around a courtyard', { caption: 'Educ. building plan' }),
          img(`${b}/renders/borstal-school-market-and-education-3d-views.webp`, 'Commercial market view and education building 3D view', { caption: 'Commercial market view / Education building 3D view' }),
        ],
      },
      {
        id: '3d-views',
        label: '3D Views',
        title: 'Building visualisations',
        images: [
          img(`${b}/renders/borstal-school-rehab-building-3d.webp`, 'Rehab building 3D view, hand-rendered', { caption: 'Rehab building 3D view' }),
          img(`${b}/renders/borstal-school-education-building-3d.webp`, 'Education building 3D view, hand-rendered', { caption: 'Education building 3D view' }),
        ],
      },
    ],
  },
  {
    slug: 'shopping-complex',
    number: '02',
    title: 'Shopping Complex',
    category: 'Commercial',
    semester: '5',
    siteArea: '5000 sqm',
    location: 'Jaipur',
    software: ['AutoCAD', 'Revit'],
    pdfPages: '16–23',
    description:
      "The project explores the planning and design of a shopping complex as a commercial and recreational destination. It focuses on organising retail, dining, and entertainment spaces while creating a distinct architectural identity through the integration of Jaipur's heritage and Harry Potter-inspired design elements.",
    cover: img(`${s}/cover/shopping-complex-elevation-perspective.webp`, 'Front elevation and 3D perspective of the shopping complex', { kind: 'photo' }),
    card: img(`${s}/renders/shopping-complex-3d-perspective.webp`, '3D perspective view of the shopping complex', { kind: 'drawing' }),
    sections: [
      {
        id: 'introduction',
        label: 'Project Introduction',
        title: 'The brief',
        images: [img(`${s}/cover/shopping-complex-introduction-sheet.webp`, 'Shopping complex introduction sheet', { caption: 'Introduction sheet' })],
      },
      {
        id: 'concept',
        label: 'Location · Concept · Form',
        title: 'Location, concept and form development',
        note: 'Site location, form development, similarities between both the architectural features, and the lamps used in the food court.',
        images: [img(`${s}/concept/shopping-complex-location-concept-form.webp`, 'Location maps, form development diagrams and architectural inspiration', { caption: 'Location / Concept / Form development' })],
      },
      {
        id: 'plans',
        label: 'Floor Plans',
        title: 'Basement to fourth floor',
        note: 'Typical basement with parking and ramps; anchor shops, kiosks and atrium on ground to second floors; gaming zone, food stalls, office area and canteen above — all fronting the 24m wide road.',
        images: [
          img(`${s}/plans/shopping-complex-basement-and-ground-floor-plans.webp`, 'Typical basement plan and ground floor plan', { caption: 'Typical basement plan / Ground floor plan' }),
          img(`${s}/plans/shopping-complex-first-and-second-floor-plans.webp`, 'First floor plan and second floor plan', { caption: '1st floor plan / 2nd floor plan' }),
          img(`${s}/plans/shopping-complex-third-and-fourth-floor-plans.webp`, 'Third floor plan and fourth floor plan', { caption: '3rd floor plan / 4th floor plan' }),
        ],
      },
      {
        id: 'sections',
        label: 'Sections',
        title: "Sections AA' and BB'",
        images: [img(`${s}/sections/shopping-complex-sections-aa-bb.webp`, "Building sections AA' and BB' with levels from B3 to L6", { caption: "Section AA' / Section BB'" })],
      },
      {
        id: 'structure',
        label: 'Structural Detail',
        title: 'Structure detail of parking wall',
        images: [img(`${s}/sections/shopping-complex-parking-wall-structure-detail.webp`, 'Structural detail of the basement parking wall with details at A and B', { caption: 'Structure detail of parking wall' })],
      },
      {
        id: 'views',
        label: 'Views',
        title: 'Front elevation and 3D perspective',
        images: [
          img(`${s}/renders/shopping-complex-elevation-and-perspective.webp`, 'Front elevation view and 3D perspective view sheet', { caption: 'Front elevation view / 3D perspective view' }),
          img(`${s}/renders/shopping-complex-3d-perspective.webp`, '3D perspective view of the shopping complex', { caption: '3D perspective view' }),
        ],
      },
    ],
  },
  {
    slug: 'container-house',
    number: '03',
    title: 'Container House',
    category: 'Residential',
    semester: '5',
    location: 'Kerala',
    software: ['AutoCAD', 'SketchUp'],
    pdfPages: '24–29',
    description:
      'The project explores container housing as a sustainable, modular, and cost-effective housing through the adaptive reuse of shipping containers. It focuses on transforming shipping containers into functional living spaces by studying their sizes, uses, and structural configurations.',
    cover: img(`${c}/cover/container-house-cover-render.webp`, 'Rendered view of the container house raised on columns with an external staircase', { kind: 'photo' }),
    card: img(`${c}/cover/container-house-cover-render.webp`, 'Rendered view of the container house', { kind: 'photo' }),
    sections: [
      {
        id: 'introduction',
        label: 'Project Introduction',
        title: 'The brief',
        images: [img(`${c}/cover/container-house-introduction-sheet.webp`, 'Container house introduction sheet', { caption: 'Introduction sheet' })],
      },
      {
        id: 'concept',
        label: 'Concept',
        title: 'Materials, approach and diagrams',
        note: 'Material used (shipping container, glass openings, concrete foundation, steel structure), design approach, bubble diagram, zoning diagram, form development and structural details.',
        images: [img(`${c}/concept/container-house-concept-diagrams.webp`, 'Concept sheet: materials, design approach, bubble and zoning diagrams, form development and structural details', { caption: 'Concept sheet' })],
      },
      {
        id: 'plan',
        label: 'Floor Plan',
        title: 'Plan',
        note: '1. Entrance · 2. Kitchen-living · 3. Toilet · 4. Bedroom-1 · 5. Bedroom-2 · 6. M. bedroom · 7. Dining',
        images: [img(`${c}/plans/container-house-floor-plan.webp`, 'Container house floor plan with dimensions and area programming', { caption: 'Plan' })],
      },
      {
        id: 'sections',
        label: 'Sections',
        title: "Section AA' and BB'",
        images: [img(`${c}/sections/container-house-sections-aa-bb.webp`, "Container house sections AA' and BB'", { caption: "Section AA' / Section BB'" })],
      },
      {
        id: 'exploded-views',
        label: 'Exploded 3D Views',
        title: 'Exploded axonometrics',
        images: [
          img(`${c}/renders/container-house-exploded-3d-view-1.webp`, 'Exploded 3D view 1 of the container house', { caption: 'Exploded 3D view 1' }),
          img(`${c}/renders/container-house-exploded-axonometric.webp`, 'Exploded 3D view 2 of the container house', { caption: 'Exploded 3D view 2' }),
        ],
      },
      {
        id: 'interiors',
        label: 'Interior 3D Views',
        title: 'Inside the containers',
        images: [
          img(`${c}/renders/container-house-interior-views.webp`, 'Interior 3D views: staircase and dining, and bunk bedroom', { caption: 'Interior 3D view 1 / Interior 3D view 2', kind: 'photo' }),
          img(`${c}/renders/container-house-exploded-3d-view-2-and-interiors.webp`, 'Sheet with exploded 3D view 2 and interior views', { caption: 'Exploded 3D view 2 / Interior views sheet' }),
        ],
      },
    ],
  },
  {
    slug: 'tibetan-refuge-habitat',
    number: '04',
    title: 'Tibetan Refuge Habitat',
    category: 'Residential',
    semester: '6',
    siteArea: '12 Acres',
    location: 'Kalimpong, West Bengal',
    software: ['AutoCAD', 'Revit'],
    pdfPages: '30–37',
    description:
      'A residential community planned for Tibetan refugees, with an emphasis on creating a sense of belonging, identity and community. The project explores how architecture can respond to the needs of a displaced population while providing spaces for everyday living, social interaction and cultural continuity. The aim was to create more than just housing, a place that people could recognize as home.',
    cover: img(`${t}/cover/tibetan-habitat-cover-facade.webp`, 'Rendered facade of a residential block', { kind: 'photo' }),
    card: img(`${t}/renders/tibetan-habitat-1bhk-3d-view.webp`, '1BHK unit building 3D view', { kind: 'drawing' }),
    sections: [
      {
        id: 'introduction',
        label: 'Project Introduction',
        title: 'The brief',
        note: '14 residential blocks · 280 residential units · 280 families · 1,000 estimated residents · 10 blocks of 1BHK · 4 blocks of 2BHK',
        images: [img(`${t}/cover/tibetan-habitat-introduction-sheet.webp`, 'Tibetan Refuge Habitat introduction sheet', { caption: 'Introduction sheet' })],
      },
      {
        id: 'concept',
        label: 'Concept · Form · Location',
        title: 'A home within a community',
        note: 'Concept and form development — shelter, culture, community — and the site context in Kalimpong.',
        images: [
          img(`${t}/concept/tibetan-habitat-concept-form-location.webp`, 'Concept, form development and location sheet', { caption: 'Concept / Form development / Location' }),
          img(`${t}/concept/tibetan-habitat-concept-sketch.webp`, 'Concept sketch: a home within a community', { caption: 'Concept sketch' }),
        ],
      },
      {
        id: '1bhk',
        label: '1BHK Unit Building',
        title: '1BHK — plans and sections',
        note: 'Ground floor plan, typical floor plan and 1BHK unit plan (bedroom, WC, open kitchen & dining), with sections AA′ and BB′.',
        images: [
          img(`${t}/plans/tibetan-habitat-1bhk-building-plans.webp`, 'Ground floor plan, typical floor plan and unit plan of the 1BHK unit building', { caption: 'Ground & typical floor plans / 1BHK unit plan' }),
          img(`${t}/sections/tibetan-habitat-1bhk-building-sections.webp`, "Sections AA' and BB' of the 1BHK unit building", { caption: "Section AA' / Section BB'" }),
        ],
      },
      {
        id: '2bhk',
        label: '2BHK Unit Building',
        title: '2BHK — plans and sections',
        note: 'Ground floor plan, typical floor plan and 2BHK unit plan (two bedrooms, WC, kitchen & dining), with sections AA′ and BB′.',
        images: [
          img(`${t}/plans/tibetan-habitat-2bhk-building-plans.webp`, 'Ground floor plan, typical floor plan and unit plan of the 2BHK unit building', { caption: 'Ground & typical floor plans / 2BHK unit plan' }),
          img(`${t}/sections/tibetan-habitat-2bhk-building-sections.webp`, "Sections AA' and BB' of the 2BHK unit building", { caption: "Section AA' / Section BB'" }),
        ],
      },
      {
        id: 'monastery',
        label: 'Monastery',
        title: 'Plan — monastery',
        note: 'Main shrine hall [Dukhang], inner sanctum [Gonkhang], courtyard [Chora], side chapels and library, monk quarters, kitchen, and the 2m wide Kora circumambulation path.',
        images: [img(`${t}/plans/tibetan-habitat-monastery-plan.webp`, 'Monastery plan with shrine hall, inner sanctum, courtyard and kora path', { caption: 'Plan monastery' })],
      },
      {
        id: 'views',
        label: '3D Views',
        title: '1BHK unit 3D views',
        images: [
          img(`${t}/renders/tibetan-habitat-1bhk-3d-views.webp`, 'Views sheet with 1BHK unit 3D views', { caption: '1BHK unit 3D views' }),
          img(`${t}/renders/tibetan-habitat-1bhk-3d-view.webp`, '1BHK unit building 3D view', { caption: '1BHK unit 3D view' }),
          img(`${t}/renders/tibetan-habitat-1bhk-elevation-view.webp`, '1BHK unit building rendered elevation', { caption: '1BHK unit 3D view' }),
        ],
      },
    ],
  },
]

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug)
}

export function getAdjacentProjects(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug)
  return {
    prev: projects[(i - 1 + projects.length) % projects.length],
    next: projects[(i + 1) % projects.length],
  }
}

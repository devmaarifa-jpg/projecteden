export interface Project {
  slug: string
  title: string
  subtitle: string
  location: string
  year: string
  description: string
  images: string[]
}

export const projects: Project[] = [
  {
    slug: 'ericks-residence',
    title: "Erick's Residence",
    subtitle: 'Residential Garden Design',
    location: 'Nairobi, Kenya',
    year: '2025',
    description:
      'A private garden that extends contemporary architecture into layered outdoor rooms. Reflecting water, calibrated lighting, and textured planting create moments of quiet transition across the site.',
    images: [
      '/portfolio/ericks-residence/Rev1_2 - Photo.jpg',
      '/portfolio/ericks-residence/Rev1_8 - Photo.jpg',
      '/portfolio/ericks-residence/Rev1_13 - Photo_12 - Photo.jpg',
      '/portfolio/ericks-residence/Rev1_13 - Photo_14 - Photo.jpg',
      '/portfolio/ericks-residence/Rev1_13 - Photo_15 - Photo.jpg',
      '/portfolio/ericks-residence/Rev1_13 - Photo_16 - Photo.jpg',
      '/portfolio/ericks-residence/Rev1_15 - Photo_16 - Photo.jpg',
      '/portfolio/ericks-residence/Rev1_16 - Photo_16 - Photo.jpg',
      '/portfolio/ericks-residence/Rev1_19 - Photo_16 - Photo.jpg',
      '/portfolio/ericks-residence/Rev1_20 - Photo_16 - Photo.jpg',
      '/portfolio/ericks-residence/Rev1_28 - Photo_16 - Photo.jpg',
      '/portfolio/ericks-residence/Rev1_29 - Photo_16 - Photo.jpg',
      '/portfolio/ericks-residence/Rev1_30 - Photo_16 - Photo.jpg',
      '/portfolio/ericks-residence/Rev1_31 - Photo_16 - Photo.jpg',
      '/portfolio/ericks-residence/Rev1_32 - Photo_16 - Photo.jpg',
      '/portfolio/ericks-residence/Rev1_33 - Photo_16 - Photo.jpg',
      '/portfolio/ericks-residence/Rev1_34 - Photo_16 - Photo_2 - Photo.jpg',
      '/portfolio/ericks-residence/Rev1_35 - Photo_16 - Photo_10 - Photo.jpg',
      '/portfolio/ericks-residence/Rev1_36 - Photo_16 - Photo_10 - Photo.jpg',
      '/portfolio/ericks-residence/indoor planter.jpg',
      '/portfolio/ericks-residence/Rooftop plater.jpg',
    ],
  },
  {
    slug: 'kabarak-residence',
    title: 'Kabarak Residence',
    subtitle: 'Private Estate Landscape',
    location: 'Kabarak, Kenya',
    year: '2024',
    description:
      'A large estate composition organized through terraces, native tree canopies, and circulation routes that reveal topography in sequence. The project balances scale, maintenance logic, and ecological restoration.',
    images: [
      '/portfolio/kabarak-residence/img64.jpg',
      '/portfolio/kabarak-residence/img225.jpg',
      '/portfolio/kabarak-residence/img233.jpg',
      '/portfolio/kabarak-residence/img241.jpg',
      '/portfolio/kabarak-residence/img249.jpg',
    ],
  },
  {
    slug: 'coast-residence',
    title: 'Coast Residence',
    subtitle: 'Coastal Garden Design',
    location: 'Mombasa, Kenya',
    year: '2024',
    description:
      'A salt-tolerant coastal landscape designed to frame ocean views while preserving privacy and thermal comfort. Tropical planting layers and outdoor gathering spaces create a durable, low-friction lifestyle setting.',
    images: [
      '/portfolio/coast-residence/WhatsApp Image 2026-04-10 at 09.49.27.jpeg',
      '/portfolio/coast-residence/WhatsApp Image 2026-04-10 at 09.49.28.jpeg',
      '/portfolio/coast-residence/WhatsApp Image 2026-04-10 at 10.04.40.jpeg',
      '/portfolio/coast-residence/WhatsApp Image 2026-04-10 at 10.08.29.jpeg',
    ],
  },
  {
    slug: 'muthee-family-residence',
    title: 'Muthee Family Residence',
    subtitle: 'Residential Garden Design',
    location: 'Nairobi, Kenya',
    year: '2026',
    description:
      'A family residence landscape balancing lush planting, functional outdoor living areas, and durable hardscape finishes tailored to everyday use.',
    images: [
      '/portfolio/muthee-family-residence/IMG20260612142506.jpg',
      '/portfolio/muthee-family-residence/IMG20260613145934.jpg',
      '/portfolio/muthee-family-residence/IMG20260613150751.jpg',
      '/portfolio/muthee-family-residence/IMG20260613150819.jpg',
      '/portfolio/muthee-family-residence/IMG20260613150831.jpg',
      '/portfolio/muthee-family-residence/IMG20260613150835.jpg',
      '/portfolio/muthee-family-residence/IMG20260613150911.jpg',
      '/portfolio/muthee-family-residence/IMG20260613150923.jpg',
      '/portfolio/muthee-family-residence/IMG20260613150925.jpg',
      '/portfolio/muthee-family-residence/IMG20260613150946.jpg',
      '/portfolio/muthee-family-residence/IMG20260613151007.jpg',
      '/portfolio/muthee-family-residence/IMG20260613151031.jpg',
      '/portfolio/muthee-family-residence/IMG20260613151204.jpg',
      '/portfolio/muthee-family-residence/IMG20260613154314.jpg',
      '/portfolio/muthee-family-residence/IMG20260613154316.jpg',
      '/portfolio/muthee-family-residence/IMG20260613154400.jpg',
      '/portfolio/muthee-family-residence/IMG20260613154405.jpg',
    ],
  },
]

export function getProjectBySlug(slug: string | undefined) {
  return projects.find((p) => p.slug === slug)
}

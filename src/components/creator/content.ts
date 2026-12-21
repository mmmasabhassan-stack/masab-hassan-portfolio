import {
  certifications,
  currentRole,
  education,
  personalLife,
  profile,
  projects,
  services,
  stats,
  timeline,
  topSkills,
} from '@/lib/data'

/**
 * Everything the new homepage shows, derived from src/lib/data.ts so there is
 * still one place to edit your content.
 */

const realLink = (url: string | null | undefined) => (url && url !== '#' ? url : undefined)
const pad = (n: number) => String(n).padStart(2, '0')

export const FIRST_NAME = profile.name.split(' ')[0].toLowerCase()
export const CONTACT_HREF = `mailto:${profile.email}`

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
] as const

/* ------------------------------------------------------------------ */
/*  Hero                                                               */
/* ------------------------------------------------------------------ */
export const HERO_TAGLINE = `${currentRole.title} at ${currentRole.org}`.toLowerCase()
export const HERO_PORTRAIT = '/images/profile-hero.png'

/**
 * "Living portrait" expressions. Drop transparent PNGs of your 3D character into
 * public/images/character/ (same size, same framing) and list them here. Any you
 * leave out fall back to HERO_PORTRAIT. Example:
 *   neutral: '/images/character/neutral.png', left: '/images/character/look-left.png',
 *   right: '/images/character/look-right.png', up: '/images/character/look-up.png',
 *   down: '/images/character/look-down.png', face: '/images/character/wink.png',
 *   press: '/images/character/laugh.png'
 */
export const HERO_CHARACTER: {
  neutral?: string
  left?: string
  right?: string
  up?: string
  down?: string
  face?: string
  press?: string
} = {}

/* ------------------------------------------------------------------ */
/*  Now: current role, shown right under the certificate strip         */
/* ------------------------------------------------------------------ */
export const CURRENT_ROLE = currentRole

/* ------------------------------------------------------------------ */
/*  About                                                              */
/* ------------------------------------------------------------------ */
export const ABOUT_TEXT = profile.about.split('\n')[0].trim()
export const ABOUT_STATS = stats
export const ABOUT_STACK = topSkills

const FIGMA_ASSETS =
  'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7'

export type CornerObject = {
  src: string
  className: string
  fade: { delay: number; x: number }
  float: { duration: number; distance: number; rotate: number; delay: number }
  parallax: number
}

/** Decorative 3D objects from the design, one in each corner of the About section. */
export const ABOUT_OBJECTS: CornerObject[] = [
  {
    src: `${FIGMA_ASSETS}/moon_icon.11395d36.png`,
    className: 'top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[120px] sm:w-[160px] md:w-[210px]',
    fade: { delay: 0.1, x: -80 },
    float: { duration: 6.5, distance: 14, rotate: -3, delay: 0 },
    parallax: 70,
  },
  {
    src: `${FIGMA_ASSETS}/p59_1.4659672e.png`,
    className: 'bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] w-[100px] sm:w-[140px] md:w-[180px]',
    fade: { delay: 0.25, x: -80 },
    float: { duration: 7.5, distance: 12, rotate: 4, delay: 1.2 },
    parallax: -50,
  },
  {
    src: `${FIGMA_ASSETS}/lego_icon-1.703bb594.png`,
    className: 'top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[120px] sm:w-[160px] md:w-[210px]',
    fade: { delay: 0.15, x: 80 },
    float: { duration: 7, distance: 16, rotate: 3, delay: 0.6 },
    parallax: 50,
  },
  {
    src: `${FIGMA_ASSETS}/Group_134-1.2e04f3ce.png`,
    className: 'bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] w-[130px] sm:w-[170px] md:w-[220px]',
    fade: { delay: 0.3, x: 80 },
    float: { duration: 8, distance: 12, rotate: -4, delay: 1.8 },
    parallax: -70,
  },
]

/* ------------------------------------------------------------------ */
/*  Services                                                           */
/* ------------------------------------------------------------------ */
export const SERVICES = services.map((service, index) => ({
  number: pad(index + 1),
  name: service.title,
  description: service.description,
}))

/* ------------------------------------------------------------------ */
/*  Projects                                                           */
/* ------------------------------------------------------------------ */
export type ProjectCardData = {
  number: string
  name: string
  client: string
  problem: string
  technologies: readonly string[]
  stats: [string, string][]
  image: string
  href?: string
}

export const PROJECTS: ProjectCardData[] = projects.map((project, index) => ({
  number: pad(index + 1),
  name: project.title,
  client: project.client,
  problem: project.problem,
  technologies: project.technologies,
  stats: Object.entries(project.stats),
  image: project.image,
  href: realLink(project.demo),
}))

/* ------------------------------------------------------------------ */
/*  Documents: certificates and letters, opened in the on-page viewer  */
/* ------------------------------------------------------------------ */
export type ViewerDoc = {
  src: string
  title: string
  subtitle?: string
  note?: string
  verifyUrl?: string
  /** Width and height of the image file, so the viewer can size it before it loads. */
  size?: readonly [number, number]
}

/** Width × height of the files in public/certificates. Update the numbers if you swap a file. */
const DOC_SIZES: Record<string, readonly [number, number]> = {
  '/certificates/chfi-ec-council.png': [1684, 1328],
  '/certificates/devops-engineer-expert.png': [1190, 840],
  '/certificates/azure-administrator-associate.png': [1190, 840],
  '/certificates/navttc-ai-corvit.png': [1600, 1095],
  '/certificates/azure-ai-fundamentals.png': [480, 345],
  '/certificates/coursera-ml-stanford.png': [480, 381],
  '/certificates/aws-ml-ai.png': [484, 374],
  '/certificates/systems-limited-letter.png': [1484, 2048],
  '/certificates/paa-internship-iiap.jpg': [1920, 1366],
  '/certificates/call-drives-tech-letter.jpg': [330, 480],
  '/certificates/bsse-degree-cust.jpg': [1500, 1167],
  '/certificates/chfi-badge.png': [1024, 1024],
}

/* ------------------------------------------------------------------ */
/*  Experience (+ degree)                                              */
/* ------------------------------------------------------------------ */
type Proof = { readonly image: string; readonly label: string }

type ExperienceRow = {
  period: string
  title: string
  org: string
  description: string
  /** Letter or certificate that backs this row up, if there is one. */
  proof?: Proof
}

const experienceRows: ExperienceRow[] = [
  ...timeline.map((item) => ({
    period: item.period,
    title: item.title,
    org: item.org,
    description: item.description,
    proof: 'proof' in item ? item.proof : undefined,
  })),
  {
    period: education.period,
    title: education.degree,
    org: education.school,
    description: `Degree conferred ${education.conferred}. Grounded in the software development life cycle, unit testing and software design.`,
    proof: education.proof,
  },
]

/** The letters and certificates behind the experience list, in list order. */
export const EXPERIENCE_DOCS: ViewerDoc[] = experienceRows.flatMap((row) =>
  row.proof
    ? [
        {
          src: row.proof.image,
          title: row.title,
          subtitle: `${row.org.split(' · ')[0]} · ${row.proof.label}`,
          size: DOC_SIZES[row.proof.image],
        },
      ]
    : [],
)

export const EXPERIENCE = experienceRows.map((row) => ({
  ...row,
  /** Where this row's document sits in EXPERIENCE_DOCS, or -1 when it has none. */
  docIndex: row.proof ? EXPERIENCE_DOCS.findIndex((doc) => doc.src === row.proof?.image) : -1,
}))

/* ------------------------------------------------------------------ */
/*  Certifications                                                     */
/* ------------------------------------------------------------------ */
export const CERTIFICATIONS = certifications.map((cert) => ({
  title: cert.title,
  issuer: cert.issuer,
  image: cert.image,
  meta: cert.meta,
  verifyUrl: realLink(cert.verifyUrl),
}))

/** The certificate images, in card order, for the viewer. */
export const CERTIFICATION_DOCS: ViewerDoc[] = CERTIFICATIONS.map((cert) => ({
  src: cert.image,
  title: cert.title,
  subtitle: cert.issuer,
  note: cert.meta,
  verifyUrl: cert.verifyUrl,
  size: DOC_SIZES[cert.image],
}))

/* ------------------------------------------------------------------ */
/*  Marquee under the hero: certificates only, each opens the viewer   */
/* ------------------------------------------------------------------ */
const CHFI_BADGE: ViewerDoc = {
  src: '/certificates/chfi-badge.png',
  title: 'Computer Hacking Forensic Investigator (CHFI)',
  subtitle: 'EC-Council · Badge',
  size: DOC_SIZES['/certificates/chfi-badge.png'],
}

const ALL_DOCS = [...CERTIFICATION_DOCS, ...EXPERIENCE_DOCS, CHFI_BADGE]
const docsFor = (sources: string[]) => sources.flatMap((src) => ALL_DOCS.find((doc) => doc.src === src) ?? [])

export const MARQUEE_ROWS: [ViewerDoc[], ViewerDoc[]] = [
  docsFor([
    '/certificates/chfi-ec-council.png',
    '/certificates/devops-engineer-expert.png',
    '/certificates/azure-administrator-associate.png',
    '/certificates/azure-ai-fundamentals.png',
    '/certificates/aws-ml-ai.png',
  ]),
  docsFor([
    '/certificates/navttc-ai-corvit.png',
    '/certificates/bsse-degree-cust.jpg',
    '/certificates/coursera-ml-stanford.png',
    '/certificates/paa-internship-iiap.jpg',
    '/certificates/chfi-badge.png',
  ]),
]

/** Every certificate in the strip, once, in strip order, for the viewer. */
export const MARQUEE_DOCS: ViewerDoc[] = [...MARQUEE_ROWS[0], ...MARQUEE_ROWS[1]]

/* ------------------------------------------------------------------ */
/*  Hobbies (personal), near the bottom of the page                    */
/* ------------------------------------------------------------------ */
const HOBBY_ORDER = [
  { icon: 'travel', label: 'On the road', alt: 'Masab’s 2026 Honda CB150F' },
  { icon: 'pets', label: 'Royal breeds', alt: 'One of Masab’s Cane Corsos' },
  { icon: 'events', label: 'On stage', alt: 'Masab hosting Qawali Night 2025 at Systems Limited' },
] as const

export const HOBBIES = HOBBY_ORDER.flatMap(({ icon, label, alt }) => {
  const item = personalLife.highlights.find((highlight) => highlight.icon === icon)
  if (!item) return []
  return [
    {
      label,
      title: item.title,
      description: item.description,
      alt,
      // The events card borrows the first Qawali Night photo.
      image: 'image' in item ? item.image : personalLife.stories[0].images[0],
    },
  ]
})

/* ------------------------------------------------------------------ */
/*  Contact                                                            */
/* ------------------------------------------------------------------ */
export const CONTACT = {
  name: profile.name,
  email: profile.email,
  phone: profile.phone,
  whatsapp: profile.whatsapp,
  linkedIn: profile.linkedIn,
  linkedInServices: profile.linkedInServices,
  github: profile.github,
  location: profile.location,
  cvPath: profile.cvPath,
  availability: [profile.availabilityProjects, profile.availabilityJobs],
}

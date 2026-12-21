/**
 * All copy, links and image URLs for the page live here.
 * Swap CONTACT_EMAIL and the project `href`s for real ones before going live.
 */

export const CONTACT_EMAIL = 'hello@example.com';
export const CONTACT_HREF = `mailto:${CONTACT_EMAIL}`;

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Price', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
] as const;

/* ------------------------------------------------------------------ */
/*  Hero                                                               */
/* ------------------------------------------------------------------ */
export const HERO_TAGLINE = 'a 3d creator driven by crafting striking and unforgettable projects';

export const HERO_PORTRAIT =
  'https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png';

/* ------------------------------------------------------------------ */
/*  Marquee (21 GIFs — first 11 in row one, remaining 10 in row two)   */
/*                                                                     */
/*  Heads-up: these are the URLs from the original brief, but          */
/*  motionsites.ai no longer serves them (they return its 404 page).   */
/*  Any tile that fails to load falls back to a project render (see    */
/*  MARQUEE_FALLBACK_IMAGES), so swap in your own reel here.           */
/* ------------------------------------------------------------------ */
export const MARQUEE_IMAGES = [
  'https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif',
  'https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif',
  'https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif',
  'https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif',
  'https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif',
  'https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif',
  'https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif',
  'https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif',
  'https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif',
  'https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif',
  'https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif',
  'https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif',
  'https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif',
  'https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif',
  'https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif',
  'https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif',
  'https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif',
  'https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif',
  'https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif',
  'https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif',
  'https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif',
] as const;

/* ------------------------------------------------------------------ */
/*  About                                                              */
/* ------------------------------------------------------------------ */
export const ABOUT_TEXT =
  "With more than five years of experience in design, i focus on branding, web design, and user experience, i truly enjoy working with businesses that aim to stand out and present their best image. Let's build something incredible together!";

const FIGMA_ASSETS =
  'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7';

export type CornerObject = {
  src: string;
  /** Position + responsive width classes (exact spec values). */
  className: string;
  /** FadeIn entrance. */
  fade: { delay: number; x: number };
  /** Idle float loop (upgrade). */
  float: { duration: number; distance: number; rotate: number; delay: number };
  /** Scroll parallax travel in px (upgrade). */
  parallax: number;
};

export const ABOUT_OBJECTS: CornerObject[] = [
  {
    // Top-left: moon icon
    src: `${FIGMA_ASSETS}/moon_icon.11395d36.png`,
    className: 'top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[120px] sm:w-[160px] md:w-[210px]',
    fade: { delay: 0.1, x: -80 },
    float: { duration: 6.5, distance: 14, rotate: -3, delay: 0 },
    parallax: 70,
  },
  {
    // Bottom-left: 3D object
    src: `${FIGMA_ASSETS}/p59_1.4659672e.png`,
    className: 'bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] w-[100px] sm:w-[140px] md:w-[180px]',
    fade: { delay: 0.25, x: -80 },
    float: { duration: 7.5, distance: 12, rotate: 4, delay: 1.2 },
    parallax: -50,
  },
  {
    // Top-right: lego icon
    src: `${FIGMA_ASSETS}/lego_icon-1.703bb594.png`,
    className: 'top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[120px] sm:w-[160px] md:w-[210px]',
    fade: { delay: 0.15, x: 80 },
    float: { duration: 7, distance: 16, rotate: 3, delay: 0.6 },
    parallax: 50,
  },
  {
    // Bottom-right: 3D group
    src: `${FIGMA_ASSETS}/Group_134-1.2e04f3ce.png`,
    className: 'bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] w-[130px] sm:w-[170px] md:w-[220px]',
    fade: { delay: 0.3, x: 80 },
    float: { duration: 8, distance: 12, rotate: -4, delay: 1.8 },
    parallax: -70,
  },
];

/* ------------------------------------------------------------------ */
/*  Services                                                           */
/* ------------------------------------------------------------------ */
export const SERVICES = [
  {
    number: '01',
    name: '3D Modeling',
    description:
      'Creation of detailed objects, characters, or environments tailored to specific client needs, ideal for games, products, and visualizations.',
  },
  {
    number: '02',
    name: 'Rendering',
    description:
      'High-quality, photorealistic renders that showcase designs with custom lighting, textures, and materials to bring concepts to life.',
  },
  {
    number: '03',
    name: 'Motion Design',
    description:
      'Dynamic animations and motion graphics that add energy and storytelling to brands, products, and digital experiences.',
  },
  {
    number: '04',
    name: 'Branding',
    description:
      'Crafting cohesive visual identities — from logos to full brand systems — that communicate a clear and memorable presence.',
  },
  {
    number: '05',
    name: 'Web Design',
    description:
      'Designing clean, modern, and conversion-focused websites with attention to layout, typography, and user experience.',
  },
] as const;

/* ------------------------------------------------------------------ */
/*  Projects                                                           */
/* ------------------------------------------------------------------ */
const img = (file: string) =>
  `https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2F${file}&w=1280&q=85`;

export type Project = {
  number: string;
  name: string;
  category: 'Client' | 'Personal';
  /** Optional live URL. Without one the button renders as a plain button. */
  href?: string;
  images: {
    /** Left column, top */
    colOneTop: string;
    /** Left column, bottom */
    colOneBottom: string;
    /** Right column, tall */
    colTwo: string;
  };
};

export const PROJECTS: Project[] = [
  {
    number: '01',
    name: 'Nextlevel Studio',
    category: 'Client',
    images: {
      colOneTop: img('hf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png'),
      colOneBottom: img('hf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png'),
      colTwo: img('hf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png'),
    },
  },
  {
    number: '02',
    name: 'Aura Brand Identity',
    category: 'Personal',
    images: {
      colOneTop: img('hf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png'),
      colOneBottom: img('hf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png'),
      colTwo: img('hf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png'),
    },
  },
  {
    number: '03',
    name: 'Solaris Digital',
    category: 'Client',
    images: {
      colOneTop: img('hf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png'),
      colOneBottom: img('hf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png'),
      colTwo: img('hf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png'),
    },
  },
];

/**
 * Stand-ins for marquee tiles whose GIF fails to load: the nine project renders,
 * interleaved across projects and requested at 840px wide (2x a 420px tile).
 */
export const MARQUEE_FALLBACK_IMAGES = (['colTwo', 'colOneTop', 'colOneBottom'] as const).flatMap((slot) =>
  PROJECTS.map((project) => project.images[slot].replace('&w=1280', '&w=840')),
);

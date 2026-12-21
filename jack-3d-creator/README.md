# Jack — 3D Creator (v2.0)

Portfolio landing page built with React 18, TypeScript, Vite, Tailwind CSS 3, Framer Motion 12 and Lucide React.

## Run it

```bash
cd jack-3d-creator
npm install
npm run dev        # http://localhost:5173
```

```bash
npm run build      # production build in dist/
npm run preview    # serve the build locally
npm run typecheck  # TypeScript only
```

## Where things live

```
src/
  data/content.ts        all copy, links, image URLs (edit this first)
  components/
    FadeIn.tsx           whileInView entrance (motion.create for any tag)
    Magnet.tsx           mouse-following magnetic wrapper
    AnimatedText.tsx     character-by-character scroll reveal
    ContactButton.tsx    gradient "Contact Me" pill
    LiveProjectButton.tsx
  sections/              Hero → Marquee → About → Services → Projects
  index.css              global reset, .hero-heading, button + card styles
```

Before going live, set `CONTACT_EMAIL` and any project `href` in `src/data/content.ts`.

## What changed in 2.0

Every value from the original brief is kept. On top of that:

- **Smoother motion**: the magnet writes transforms directly once per frame (no React re-renders); the marquee follows a spring-smoothed copy of the spec scroll offset; the About text reveals as a soft sweep instead of a hard letter edge.
- **Depth**: light scroll parallax on the hero and the About objects, which also float gently; service dividers draw themselves in.
- **Responsive fixes**: the hero uses the small-viewport height on phones (no content under the browser bar); marquee rows are centred so no empty edge appears on any width (tiles scale to 280×180 below 640px); project card images are capped by screen height so a stuck card always fits on laptop screens; cards cap at 1600px wide on ultra-wide displays.
- **Polish**: light sweep and spring press on the Contact pill, arrow nudge on Live Project, gradient service numbers on hover, image zoom on project hover, hover effects only on devices that can hover.
- **Accessibility and performance**: honours "reduce motion"; screen readers read the About text once; visible keyboard focus; the hero portrait is preloaded; images decode asynchronously and lazy-load below the fold.

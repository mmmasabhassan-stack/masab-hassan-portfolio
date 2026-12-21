import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useRef } from 'react';
import FadeIn from '../components/FadeIn';
import LiveProjectButton from '../components/LiveProjectButton';
import { PROJECTS, type Project } from '../data/content';

export default function ProjectsSection() {
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ['start start', 'end end'] });
  const totalCards = PROJECTS.length;

  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 pb-16 pt-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:pb-20 sm:pt-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pb-24 md:pt-32"
    >
      <FadeIn
        as="h2"
        y={40}
        className="hero-heading mb-16 text-center font-black uppercase leading-none tracking-tight sm:mb-20 md:mb-28"
        style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
      >
        Project
      </FadeIn>

      <div ref={stackRef} className="relative mx-auto max-w-[1600px]">
        {PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={index}
            progress={scrollYProgress}
            range={[index / totalCards, 1]}
            targetScale={1 - (totalCards - 1 - index) * 0.03}
          />
        ))}
      </div>
    </section>
  );
}

type ProjectCardProps = {
  project: Project;
  index: number;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
};

function ProjectCard({ project, index, progress, range, targetScale }: ProjectCardProps) {
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div className="sticky top-24 h-[85vh] md:top-32">
      <motion.article
        style={{ scale, top: `${index * 28}px` }}
        className="relative origin-top rounded-[40px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8"
      >
        {/* Top row: number, category, name, live button */}
        <div className="mb-4 flex flex-wrap items-end justify-between gap-x-6 gap-y-4 sm:mb-6 md:mb-8">
          <div className="flex min-w-0 items-end gap-4 sm:gap-6">
            <span
              className="hero-heading shrink-0 font-black leading-none"
              style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
            >
              {project.number}
            </span>
            <div className="flex min-w-0 flex-col gap-1 pb-1 sm:gap-2 sm:pb-2">
              <span
                className="font-light uppercase tracking-widest text-[#D7E2EA]/60"
                style={{ fontSize: 'clamp(0.7rem, 1.1vw, 0.95rem)' }}
              >
                {project.category}
              </span>
              <h3
                className="font-medium uppercase leading-tight text-[#D7E2EA]"
                style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
              >
                {project.name}
              </h3>
            </div>
          </div>

          <LiveProjectButton href={project.href} />
        </div>

        {/* Images: 40% column with two stacked, 60% column with one tall */}
        <div className="grid grid-cols-[2fr_3fr] gap-3 sm:gap-4">
          <div className="flex flex-col gap-3 sm:gap-4">
            <ProjectImage src={project.images.colOneTop} alt={`${project.name}, detail`} className="project-img-top" />
            <ProjectImage
              src={project.images.colOneBottom}
              alt={`${project.name}, close-up`}
              className="project-img-bottom"
            />
          </div>
          <ProjectImage src={project.images.colTwo} alt={`${project.name}, main render`} className="h-full" />
        </div>
      </motion.article>
    </div>
  );
}

type ProjectImageProps = {
  src: string;
  alt: string;
  className: string;
};

function ProjectImage({ src, alt, className }: ProjectImageProps) {
  return (
    <div
      className={`group/img relative isolate overflow-hidden rounded-[40px] bg-[#151515] sm:rounded-[50px] md:rounded-[60px] ${className}`}
    >
      {/* Absolutely positioned so the photo's own size never stretches the grid row */}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="absolute inset-0 h-full w-full select-none object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/img:scale-[1.04]"
      />
    </div>
  );
}

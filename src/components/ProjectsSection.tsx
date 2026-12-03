import { FEATURED_PROJECTS } from '../data/projects';
import { ProjectCard } from './ProjectCard';

interface ProjectsSectionProps {
  onOpenCaseStudy: (slug: string) => void;
}

export function ProjectsSection({ onOpenCaseStudy }: ProjectsSectionProps) {
  return (
    <section
      id="work"
      className="-mt-8 rounded-t-[2.25rem] bg-[#080808] pt-24 pb-32 sm:-mt-10 sm:rounded-t-[3.5rem] sm:pt-32 sm:pb-44"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-10">
        <div className="text-center">
          <h2 className="heading-silver font-display text-[clamp(3.1rem,9.5vw,7.5rem)] leading-[0.88] font-black tracking-[-0.045em] uppercase">
            PROJECTS
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-[#85858D] sm:text-base">
            Selected AI/ML, multi-agent, and product engineering builds—focused on real systems
            rather than coursework clutter.
          </p>
        </div>

        {/* Sticky stacking thin-outlined cards matching the reference screenshots */}
        <div className="mt-14 space-y-8">
          {FEATURED_PROJECTS.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              stickyIndex={idx}
              onOpenCaseStudy={onOpenCaseStudy}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

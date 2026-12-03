import { ArrowUpRight } from 'lucide-react';
import type { FeaturedProject } from '../data/projects';
import { GitHubIcon } from './BrandIcons';
import {
  AurenPreview,
  BoardroomPreview,
  CallItDonePreview,
  CogniLabPreview,
  MosaicPreview,
  PreflightPreview,
} from './ProjectVisuals';

interface ProjectCardProps {
  project: FeaturedProject;
  stickyIndex: number;
  onOpenCaseStudy: (slug: string) => void;
}

const CARD_ACCENTS: Record<FeaturedProject['id'], string> = {
  'boardroom-ai': '#818CF8',
  preflight: '#2DD4BF',
  cognilab: '#E879F9',
  auren: '#38BDF8',
  'call-it-done': '#FB923C',
  mosaic: '#A78BFA',
};

function renderProjectPreview(id: FeaturedProject['id']) {
  switch (id) {
    case 'boardroom-ai':
      return <BoardroomPreview />;
    case 'preflight':
      return <PreflightPreview />;
    case 'cognilab':
      return <CogniLabPreview />;
    case 'auren':
      return <AurenPreview />;
    case 'call-it-done':
      return <CallItDonePreview />;
    case 'mosaic':
      return <MosaicPreview />;
  }
}

export function ProjectCard({ project, stickyIndex, onOpenCaseStudy }: ProjectCardProps) {
  const accent = CARD_ACCENTS[project.id];

  return (
    <article
      className="group relative overflow-hidden rounded-[2rem] border border-white/25 bg-[#080808] p-6 transition-all duration-300 hover:border-white/55 sm:p-9 lg:sticky"
      style={{ top: `${80 + stickyIndex * 18}px` }}
    >
      {/* Subtle card-specific corner ambient glow */}
      <div
        className="pointer-events-none absolute -top-28 -left-24 h-64 w-64 rounded-full opacity-15 blur-[100px] transition-opacity duration-500 group-hover:opacity-30"
        style={{ backgroundColor: accent }}
      />

      {/* Reference-style header row */}
      <div className="relative z-10 flex flex-col justify-between gap-5 border-b border-white/10 pb-6 md:flex-row md:items-center">
        <div className="flex items-start gap-5 sm:gap-7">
          <span className="font-display text-5xl leading-none font-black tracking-tight text-[#F7F7F7] sm:text-6xl">
            {project.number}
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.2em]">
              <span style={{ color: accent }}>{project.category.toUpperCase()}</span>
              <span className="text-white/25">·</span>
              <span className="text-[#AEB2BA]">{project.status.toUpperCase()}</span>
            </div>
            <h3 className="mt-1.5 font-display text-2xl font-black tracking-tight uppercase text-[#F7F7F7] sm:text-4xl">
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-[#AEB2BA]">&ldquo;{project.tagline}&rdquo;</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} GitHub repository`}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 font-mono text-[10px] tracking-[0.18em] text-[#AEB2BA] transition hover:border-white/50 hover:text-[#F7F7F7]"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              GITHUB
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              title="Repository not yet uploaded"
              className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-white/10 px-4 py-2 font-mono text-[10px] tracking-[0.18em] text-[#85858D]/65 opacity-55"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              REPO PENDING
            </button>
          )}

          {project.liveDemoUrl ? (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 font-mono text-[10px] tracking-[0.18em] text-[#AEB2BA] transition hover:border-white/50 hover:text-[#F7F7F7]"
            >
              DEMO
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              title="No live deployment — runs locally via repository instructions"
              className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-full border border-white/10 px-4 py-2 font-mono text-[10px] tracking-[0.18em] text-[#85858D]/60 opacity-45"
            >
              DEMO
            </button>
          )}

          {project.hasCaseStudy && project.caseStudy ? (
            <a
              href={`/projects/${project.caseStudy.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onOpenCaseStudy(project.caseStudy!.slug);
              }}
              data-cursor="OPEN"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F7F7] px-5 py-2 font-mono text-[10px] font-semibold tracking-[0.18em] text-[#080808] transition hover:scale-[1.03] hover:bg-white"
            >
              CASE STUDY
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              title="Detailed case study will be added after repository upload"
              className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-full border border-white/15 px-5 py-2 font-mono text-[10px] tracking-[0.18em] text-[#85858D]/70 opacity-60"
            >
              COMING SOON
            </button>
          )}
        </div>
      </div>

      {/* Summary + Tech Stack */}
      <div className="relative z-10 mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-center">
        <p className="text-sm leading-relaxed text-[#AEB2BA] sm:text-base lg:col-span-8">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1.5 lg:col-span-4 lg:justify-end">
          {project.stack.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/15 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-[#AEB2BA]"
            >
              {tech}
            </span>
          ))}
          {project.stack.length > 6 && (
            <span className="rounded-full border border-white/15 px-2.5 py-1 font-mono text-[10px] text-[#85858D]">
              +{project.stack.length - 6}
            </span>
          )}
        </div>
      </div>

      {/* Vibrant Project-Specific Showcase Preview */}
      <div className="relative z-10 mt-6">{renderProjectPreview(project.id)}</div>
    </article>
  );
}

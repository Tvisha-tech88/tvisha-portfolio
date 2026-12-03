import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react';
import {
  CASE_STUDY_PROJECTS,
  type FeaturedProject,
  type ProjectCaseStudyData,
} from '../data/projects';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { GitHubIcon } from './BrandIcons';
import { CaseStudyArchitecture } from './CaseStudyArchitecture';
import {
  BoardroomPreview,
  CallItDonePreview,
  CogniLabPreview,
  PreflightPreview,
} from './ProjectVisuals';

gsap.registerPlugin(ScrollTrigger);

interface CaseStudyPageProps {
  project: FeaturedProject & { caseStudy: ProjectCaseStudyData };
  onBackToPortfolio: () => void;
  onNavigateCaseStudy: (slug: string) => void;
}

const PROJECT_ACCENTS: Record<FeaturedProject['id'], string> = {
  'boardroom-ai': '#818CF8',
  preflight: '#2DD4BF',
  cognilab: '#E879F9',
  auren: '#38BDF8',
  'call-it-done': '#FB923C',
  mosaic: '#A78BFA',
};

function renderHeroVisual(project: FeaturedProject & { caseStudy: ProjectCaseStudyData }) {
  if (project.caseStudy.screenshots && project.caseStudy.screenshots.length > 0) {
    return (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {project.caseStudy.screenshots.map((shot) => (
          <figure
            key={shot.caption}
            className="overflow-hidden rounded-2xl border border-white/15 bg-[#101012]"
          >
            <img
              src={shot.src}
              alt={shot.alt}
              className="h-56 w-full object-cover object-top sm:h-64"
            />
            <figcaption className="border-t border-white/10 px-4 py-3 font-mono text-[11px] text-[#AEB2BA]">
              {shot.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    );
  }

  switch (project.id) {
    case 'boardroom-ai':
      return <BoardroomPreview />;
    case 'preflight':
      return <PreflightPreview />;
    case 'cognilab':
      return <CogniLabPreview />;
    case 'call-it-done':
      return <CallItDonePreview />;
    default:
      return null;
  }
}

export function CaseStudyPage({
  project,
  onBackToPortfolio,
  onNavigateCaseStudy,
}: CaseStudyPageProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  const accent = PROJECT_ACCENTS[project.id];
  const cs = project.caseStudy;

  const currentIdx = CASE_STUDY_PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject =
    currentIdx > 0 ? CASE_STUDY_PROJECTS[currentIdx - 1] : CASE_STUDY_PROJECTS[CASE_STUDY_PROJECTS.length - 1];
  const nextProject =
    currentIdx >= 0 && currentIdx < CASE_STUDY_PROJECTS.length - 1
      ? CASE_STUDY_PROJECTS[currentIdx + 1]
      : CASE_STUDY_PROJECTS[0];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [project.id]);

  useScrollAnimation(
    pageRef,
    () => {
      gsap.utils.toArray<HTMLElement>('.cs-reveal').forEach((block) => {
        gsap.fromTo(
          block,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: block,
              start: 'top 85%',
              once: true,
            },
          }
        );
      });
    },
    [project.id]
  );

  return (
    <div ref={pageRef} className="min-h-screen bg-[#080808] text-[#F7F7F7]">
      {/* Sticky Case Study Navigation Bar */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080808]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-5 py-4 sm:px-10">
          <button
            type="button"
            onClick={onBackToPortfolio}
            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-[#AEB2BA] transition hover:text-[#F7F7F7]"
          >
            <ArrowLeft className="h-4 w-4" />
            BACK TO PORTFOLIO
          </button>

          <span className="hidden font-mono text-[11px] tracking-[0.2em] text-[#85858D] sm:inline">
            CASE STUDY {project.number} // {project.title}
          </span>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-1.5 font-mono text-[10px] tracking-[0.18em] text-[#F7F7F7] transition hover:border-white/50"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              GITHUB
            </a>
          )}
        </div>
      </header>

      <main>
        {/* ================================================================
            A. PROJECT HERO (Black #080808)
           ================================================================ */}
        <section className="bg-[#080808] pt-14 pb-24 sm:pt-20 sm:pb-32">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-10">
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] tracking-[0.2em]">
              <span style={{ color: accent }}>PROJECT {project.number}</span>
              <span className="text-white/25">/</span>
              <span className="text-[#AEB2BA]">{project.category.toUpperCase()}</span>
              <span className="rounded-full border border-white/15 px-3 py-0.5 text-[10px] text-[#AEB2BA]">
                {project.status}
              </span>
            </div>

            <h1 className="heading-silver mt-5 font-display text-[clamp(2.8rem,8.5vw,6.8rem)] leading-[0.9] font-black tracking-[-0.045em] uppercase">
              {project.title}
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#AEB2BA] sm:text-xl">
              {cs.heroSummary}
            </p>

            {/* Stack & Actions */}
            <div className="mt-8 flex flex-col justify-between gap-6 border-y border-white/10 py-6 lg:flex-row lg:items-center">
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/15 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-[#F7F7F7]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#F7F7F7] px-5 py-2.5 font-mono text-xs font-semibold tracking-[0.16em] text-[#080808] transition hover:bg-white"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    VIEW REPOSITORY
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}

                {project.liveDemoUrl ? (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 font-mono text-xs tracking-[0.16em] text-[#F7F7F7] transition hover:border-white/60"
                  >
                    LIVE DEMO
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    title="Runs locally via repository setup; no public deployment URL"
                    className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 font-mono text-xs tracking-[0.16em] text-[#85858D] opacity-55"
                  >
                    NO LIVE DEMO (LOCAL)
                  </button>
                )}
              </div>
            </div>

            {/* Actual Project Screenshots or Architecture Preview */}
            <div className="mt-10">{renderHeroVisual(project)}</div>
          </div>
        </section>

        {/* ================================================================
            B. OVERVIEW · C. PROBLEM STATEMENT · D. THE SOLUTION (White #F7F7F7)
           ================================================================ */}
        <section className="-mt-8 rounded-t-[2.25rem] bg-[#F7F7F7] pt-20 pb-28 text-[#080808] sm:-mt-10 sm:rounded-t-[3.5rem] sm:pt-28 sm:pb-36">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-10">
            <div className="cs-reveal">
              <div className="font-mono text-[11px] tracking-[0.24em] text-[#85858D]">
                01 // OVERVIEW
              </div>
              <h2 className="mt-3 font-display text-3xl font-black tracking-tight uppercase sm:text-5xl">
                CONTEXT &amp; PURPOSE
              </h2>

              <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#080808]/10 pt-8 md:grid-cols-2">
                <div>
                  <h3 className="font-mono text-[11px] tracking-[0.2em] text-[#85858D]">
                    WHAT IT DOES
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#383A42] sm:text-base">
                    {cs.overview.whatItDoes}
                  </p>
                </div>
                <div>
                  <h3 className="font-mono text-[11px] tracking-[0.2em] text-[#85858D]">
                    WHO IT IS FOR
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#383A42] sm:text-base">
                    {cs.overview.targetUsers}
                  </p>
                </div>
                <div>
                  <h3 className="font-mono text-[11px] tracking-[0.2em] text-[#85858D]">
                    PROBLEM ADDRESSED
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#383A42] sm:text-base">
                    {cs.overview.problemAddressed}
                  </p>
                </div>
                <div>
                  <h3 className="font-mono text-[11px] tracking-[0.2em] text-[#85858D]">
                    WHY IT WAS BUILT
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#383A42] sm:text-base">
                    {cs.overview.whyBuilt}
                  </p>
                </div>
              </div>
            </div>

            {/* C. Problem Statement & D. The Solution */}
            <div className="cs-reveal mt-16 grid grid-cols-1 gap-8 border-t border-[#080808]/10 pt-14 md:grid-cols-12">
              <div className="md:col-span-5">
                <div className="font-mono text-[11px] tracking-[0.24em] text-[#85858D]">
                  02 // PROBLEM STATEMENT
                </div>
                <h2 className="mt-3 font-display text-2xl font-black tracking-tight uppercase sm:text-4xl">
                  THE CHALLENGE
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#383A42] sm:text-base">
                  {cs.problemStatement}
                </p>
              </div>

              <div className="rounded-3xl border border-[#080808]/12 bg-white p-6 sm:p-8 md:col-span-7">
                <div className="font-mono text-[11px] tracking-[0.24em] text-[#85858D]">
                  03 // THE SOLUTION
                </div>
                <h2 className="mt-2 font-display text-2xl font-black tracking-tight uppercase sm:text-3xl">
                  PRODUCT &amp; CAPABILITIES
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#383A42] sm:text-base">
                  {cs.solution.summary}
                </p>

                <ul className="mt-5 space-y-3 border-t border-[#080808]/10 pt-5">
                  {cs.solution.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5 text-sm text-[#22242A]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#080808]" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            E. SYSTEM ARCHITECTURE (Black #080808)
           ================================================================ */}
        <section className="-mt-8 rounded-t-[2.25rem] bg-[#080808] pt-20 pb-28 sm:-mt-10 sm:rounded-t-[3.5rem] sm:pt-28 sm:pb-36">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-10">
            <div className="cs-reveal">
              <div className="font-mono text-[11px] tracking-[0.24em]" style={{ color: accent }}>
                04 // SYSTEM ARCHITECTURE
              </div>
              <h2 className="heading-silver mt-3 font-display text-3xl font-black tracking-tight uppercase sm:text-5xl">
                INTERACTIVE ARCHITECTURE
              </h2>

              <div className="mt-8">
                <CaseStudyArchitecture
                  intro={cs.architecture.intro}
                  flowSummary={cs.architecture.flowSummary}
                  nodes={cs.architecture.nodes}
                  accent={accent}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            F. TECHNICAL IMPLEMENTATION & H. CHALLENGES (White #F7F7F7)
           ================================================================ */}
        <section className="-mt-8 rounded-t-[2.25rem] bg-[#F7F7F7] pt-20 pb-28 text-[#080808] sm:-mt-10 sm:rounded-t-[3.5rem] sm:pt-28 sm:pb-36">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-10">
            <div className="cs-reveal">
              <div className="font-mono text-[11px] tracking-[0.24em] text-[#85858D]">
                05 // TECHNICAL IMPLEMENTATION
              </div>
              <h2 className="mt-3 font-display text-3xl font-black tracking-tight uppercase sm:text-5xl">
                HOW IT WORKS UNDER THE HOOD
              </h2>

              <div className="mt-10 border-t border-[#080808]/10">
                {cs.technicalImplementation.map((item, idx) => (
                  <div
                    key={item.title}
                    className="grid grid-cols-1 gap-4 border-b border-[#080808]/10 py-8 md:grid-cols-12"
                  >
                    <div className="font-display text-3xl font-black text-[#080808] md:col-span-2">
                      0{idx + 1}
                    </div>
                    <h3 className="font-display text-lg font-extrabold uppercase md:col-span-4">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#383A42] sm:text-base md:col-span-6">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="cs-reveal mt-16">
              <div className="font-mono text-[11px] tracking-[0.24em] text-[#85858D]">
                06 // CHALLENGES &amp; ENGINEERING DECISIONS
              </div>
              <h2 className="mt-3 font-display text-3xl font-black tracking-tight uppercase sm:text-5xl">
                TRADE-OFFS &amp; SOLUTIONS
              </h2>

              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                {cs.challengesAndDecisions.map((entry) => (
                  <div
                    key={entry.challenge}
                    className="rounded-3xl border border-[#080808]/12 bg-white p-6 sm:p-8"
                  >
                    <div className="font-mono text-[10px] tracking-[0.2em] text-[#85858D]">
                      CHALLENGE
                    </div>
                    <p className="mt-2 font-display text-base font-bold text-[#080808] sm:text-lg">
                      {entry.challenge}
                    </p>
                    <div className="mt-5 border-t border-[#080808]/10 pt-4 font-mono text-[10px] tracking-[0.2em] text-[#85858D]">
                      ENGINEERING DECISION
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#383A42]">{entry.decision}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            G. CONTRIBUTIONS · I. RESULTS · J. FUTURE SCOPE · K. LINKS (Black #080808)
           ================================================================ */}
        <section className="-mt-8 rounded-t-[2.25rem] bg-[#080808] pt-20 pb-24 sm:-mt-10 sm:rounded-t-[3.5rem] sm:pt-28 sm:pb-32">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-10">
            <div className="cs-reveal grid grid-cols-1 gap-8 md:grid-cols-2">
              {/* G. My Contributions */}
              <div className="rounded-3xl border border-white/15 bg-[#101012] p-6 sm:p-8">
                <div className="font-mono text-[11px] tracking-[0.22em]" style={{ color: accent }}>
                  07 // MY CONTRIBUTIONS
                </div>
                <p className="mt-3 font-mono text-xs text-[#AEB2BA]">
                  {cs.myContributions.teamContext}
                </p>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#F7F7F7]/90">
                  {cs.myContributions.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: accent }}
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* I. Results */}
              <div className="rounded-3xl border border-white/15 bg-[#101012] p-6 sm:p-8">
                <div className="font-mono text-[11px] tracking-[0.22em] text-[#AEB2BA]">
                  08 // VERIFIED RESULTS &amp; TESTING
                </div>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#F7F7F7]/90">
                  {cs.results.map((res) => (
                    <li key={res} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: accent }} />
                      <span>{res}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* J. Future Scope */}
            <div className="cs-reveal mt-8 rounded-3xl border border-white/15 bg-[#101012] p-6 sm:p-8">
              <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-[#85858D]">
                <Sparkles className="h-4 w-4" style={{ color: accent }} />
                09 // FUTURE SCOPE (POTENTIAL EXTENSIONS)
              </div>
              <ul className="mt-4 grid grid-cols-1 gap-3 text-sm leading-relaxed text-[#AEB2BA] md:grid-cols-2">
                {cs.futureScope.map((item) => (
                  <li
                    key={item}
                    className="rounded-xl border border-white/10 bg-[#080808] p-4"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* K. Project Links & Prev/Next Navigation */}
            <div className="cs-reveal mt-12 flex flex-col justify-between gap-6 border-t border-white/15 pt-10 md:flex-row md:items-center">
              <div className="flex flex-wrap items-center gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#F7F7F7] px-6 py-3 font-mono text-xs font-semibold tracking-[0.16em] text-[#080808] transition hover:bg-white"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    OPEN ON GITHUB
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={onBackToPortfolio}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 font-mono text-xs tracking-[0.16em] text-[#F7F7F7] transition hover:border-white/60"
                >
                  <ArrowLeft className="h-4 w-4" />
                  ALL PROJECTS
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`/projects/${prevProject.caseStudy.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateCaseStudy(prevProject.caseStudy.slug);
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 font-mono text-[11px] tracking-[0.15em] text-[#AEB2BA] transition hover:border-white/45 hover:text-[#F7F7F7]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  PREV: {prevProject.title}
                </a>
                <a
                  href={`/projects/${nextProject.caseStudy.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateCaseStudy(nextProject.caseStudy.slug);
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 font-mono text-[11px] tracking-[0.15em] text-[#AEB2BA] transition hover:border-white/45 hover:text-[#F7F7F7]"
                >
                  NEXT: {nextProject.title}
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

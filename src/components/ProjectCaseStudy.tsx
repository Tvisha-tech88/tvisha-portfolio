import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Info, X } from 'lucide-react';
import type { FeaturedProject } from '../data/projects';
import { GitHubIcon } from './BrandIcons';

interface ProjectCaseStudyProps {
  project: FeaturedProject | null;
  onClose: () => void;
}

export function ProjectCaseStudy({ project, onClose }: ProjectCaseStudyProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key={project.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#080808]/90 p-3 backdrop-blur-md sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[2rem] border border-white/25 bg-[#080808] p-6 sm:p-10"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-6">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] tracking-[0.18em] text-[#85858D]">
                  <span className="text-[#F7F7F7]">{project.number}</span>
                  <span>/</span>
                  <span>{project.category.toUpperCase()}</span>
                  <span className="rounded-full border border-white/15 px-2.5 py-0.5 text-[10px] text-[#AEB2BA]">
                    {project.status}
                  </span>
                </div>
                <h2
                  id="case-study-title"
                  className="heading-silver mt-3 font-display text-3xl font-black tracking-tight uppercase sm:text-5xl"
                >
                  {project.title}
                </h2>
                <p className="mt-2 text-base text-[#AEB2BA]">&ldquo;{project.tagline}&rdquo;</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-[#F7F7F7] transition hover:border-white/50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#101012] p-3.5 text-xs text-[#AEB2BA]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#85858D]" />
              <span>{project.caseStudy.visualNote}</span>
            </div>

            <div className="mt-8 space-y-7 text-sm leading-relaxed text-[#AEB2BA] sm:text-base">
              <section>
                <h3 className="font-mono text-[11px] tracking-[0.2em] text-[#85858D]">
                  01 // OVERVIEW
                </h3>
                <p className="mt-2 text-[#F7F7F7]">{project.caseStudy.overview}</p>
              </section>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <section className="rounded-2xl border border-white/10 bg-[#101012] p-5">
                  <h3 className="font-mono text-[11px] tracking-[0.2em] text-[#85858D]">
                    02 // PROBLEM
                  </h3>
                  <p className="mt-2 text-sm">{project.caseStudy.problemStatement}</p>
                </section>
                <section className="rounded-2xl border border-white/10 bg-[#101012] p-5">
                  <h3 className="font-mono text-[11px] tracking-[0.2em] text-[#85858D]">
                    03 // WHY IT MATTERS
                  </h3>
                  <p className="mt-2 text-sm">{project.caseStudy.whyItMatters}</p>
                </section>
              </div>

              <section>
                <h3 className="font-mono text-[11px] tracking-[0.2em] text-[#85858D]">
                  04 // SOLUTION
                </h3>
                <p className="mt-2 text-[#F7F7F7]">{project.caseStudy.solution}</p>
              </section>

              <section>
                <h3 className="font-mono text-[11px] tracking-[0.2em] text-[#85858D]">
                  05 // TECHNICAL ARCHITECTURE
                </h3>
                <ul className="mt-3 space-y-2">
                  {project.caseStudy.technicalArchitecture.map((item) => (
                    <li
                      key={item}
                      className="rounded-xl border border-white/10 bg-[#101012] px-4 py-2.5 text-sm text-[#F7F7F7]/90"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              {project.caseStudy.implementedVsPlanned && (
                <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/15 bg-[#101012] p-5">
                    <h4 className="font-mono text-[11px] tracking-[0.18em] text-[#F7F7F7]">
                      IMPLEMENTED
                    </h4>
                    <ul className="mt-2.5 space-y-1.5 text-xs text-[#AEB2BA]">
                      {project.caseStudy.implementedVsPlanned.implemented.map((item) => (
                        <li key={item}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-[#101012] p-5">
                    <h4 className="font-mono text-[11px] tracking-[0.18em] text-[#85858D]">
                      IN DEVELOPMENT / PLANNED
                    </h4>
                    <ul className="mt-2.5 space-y-1.5 text-xs text-[#85858D]">
                      {project.caseStudy.implementedVsPlanned.planned.map((item) => (
                        <li key={item}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                </section>
              )}

              <section>
                <h3 className="font-mono text-[11px] tracking-[0.2em] text-[#85858D]">
                  06 // MY CONTRIBUTION
                </h3>
                <p className="mt-2 text-[#F7F7F7]">{project.caseStudy.myContribution}</p>
              </section>

              <section>
                <h3 className="font-mono text-[11px] tracking-[0.2em] text-[#85858D]">
                  07 // TECHNOLOGY STACK
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/15 px-3 py-1 font-mono text-xs text-[#F7F7F7]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </section>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <section className="rounded-2xl border border-white/10 bg-[#101012] p-5">
                  <h3 className="font-mono text-[11px] tracking-[0.2em] text-[#85858D]">
                    08 // CHALLENGES
                  </h3>
                  <ul className="mt-2.5 space-y-1.5 text-sm">
                    {project.caseStudy.engineeringChallenges.map((c) => (
                      <li key={c}>• {c}</li>
                    ))}
                  </ul>
                </section>
                <section className="rounded-2xl border border-white/10 bg-[#101012] p-5">
                  <h3 className="font-mono text-[11px] tracking-[0.2em] text-[#85858D]">
                    09 // KEY LEARNINGS
                  </h3>
                  <ul className="mt-2.5 space-y-1.5 text-sm">
                    {project.caseStudy.whatILearned.map((l) => (
                      <li key={l}>• {l}</li>
                    ))}
                  </ul>
                </section>
              </div>

              <section className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                <div className="flex flex-wrap gap-3">
                  <a
                    href={project.caseStudy.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 font-mono text-xs text-[#F7F7F7] transition hover:border-white/60"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    GITHUB
                    {project.caseStudy.githubIsPlaceholder && (
                      <span className="text-[10px] text-[#85858D]">(PLACEHOLDER)</span>
                    )}
                  </a>

                  {project.caseStudy.liveDemoUrl && (
                    <a
                      href={project.caseStudy.liveDemoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#F7F7F7] px-5 py-2.5 font-mono text-xs font-semibold text-[#080808] transition hover:bg-white"
                    >
                      <ExternalLink className="h-4 w-4" />
                      LIVE DEMO
                      {project.caseStudy.liveDemoIsPlaceholder && (
                        <span className="text-[10px] opacity-65">(PLACEHOLDER)</span>
                      )}
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="font-mono text-xs tracking-widest text-[#85858D] hover:text-[#F7F7F7]"
                >
                  CLOSE [ESC]
                </button>
              </section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

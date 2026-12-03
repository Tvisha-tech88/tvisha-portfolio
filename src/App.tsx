import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { WhatIDoSection } from './components/WhatIDoSection';
import { Footer } from './components/Footer';
import { getProjectBySlug } from './data/projects';

const ProjectsSection = lazy(() =>
  import('./components/ProjectsSection').then((m) => ({ default: m.ProjectsSection }))
);
const ExperienceSection = lazy(() =>
  import('./components/ExperienceSection').then((m) => ({ default: m.ExperienceSection }))
);
const ContactSection = lazy(() =>
  import('./components/ContactSection').then((m) => ({ default: m.ContactSection }))
);
const CaseStudyPage = lazy(() =>
  import('./components/CaseStudyPage').then((m) => ({ default: m.CaseStudyPage }))
);

function parseCaseStudySlug(pathname: string): string | null {
  const cleaned = pathname.replace(/\/+$/, '');
  const match = /^\/projects\/([^/]+)$/.exec(cleaned);
  return match ? match[1] : null;
}

export function App() {
  const [slug, setSlug] = useState<string | null>(() =>
    typeof window !== 'undefined' ? parseCaseStudySlug(window.location.pathname) : null
  );

  useEffect(() => {
    const onPopState = () => {
      setSlug(parseCaseStudySlug(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const openCaseStudy = useCallback((targetSlug: string) => {
    const targetPath = `/projects/${targetSlug}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setSlug(targetSlug);
  }, []);

  const backToPortfolio = useCallback(() => {
    window.history.pushState({}, '', '/');
    setSlug(null);
    window.requestAnimationFrame(() => {
      window.setTimeout(() => {
        document.getElementById('work')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    });
  }, []);

  const activeCaseStudyProject = slug ? getProjectBySlug(slug) : undefined;

  // Update document title cleanly for direct case study URLs
  useEffect(() => {
    if (activeCaseStudyProject) {
      document.title = `${activeCaseStudyProject.title} — Case Study | TVISHA®`;
    } else {
      document.title = 'TVISHA® — AI/ML Engineer & Product Builder';
    }
  }, [activeCaseStudyProject]);

  if (activeCaseStudyProject) {
    return (
      <div className="relative min-h-screen bg-[#080808] text-[#F7F7F7]">
        <CustomCursor />
        <Suspense fallback={<div className="min-h-screen bg-[#080808]" />}>
          <CaseStudyPage
            project={activeCaseStudyProject}
            onBackToPortfolio={backToPortfolio}
            onNavigateCaseStudy={openCaseStudy}
          />
        </Suspense>
        <Footer />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-[#080808] text-[#F7F7F7]">
      <CustomCursor />
      <Navbar />

      <main>
        {/* 1. Home — Black */}
        <HeroSection />
        {/* 2. About Me — Black */}
        <AboutSection />
        {/* 3. What I Do — White */}
        <WhatIDoSection />
        {/* 4–6. Below-the-fold lazy sections */}
        <Suspense fallback={<div className="min-h-[40vh] bg-[#080808]" />}>
          {/* 4. Selected Projects — Black */}
          <ProjectsSection onOpenCaseStudy={openCaseStudy} />
          {/* 5. Experience & Achievements — White */}
          <ExperienceSection />
          {/* 6. Contact — Black */}
          <ContactSection />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}

export default App;

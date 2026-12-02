import { lazy, Suspense } from 'react';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { WhatIDoSection } from './components/WhatIDoSection';
import { Footer } from './components/Footer';

const ProjectsSection = lazy(() =>
  import('./components/ProjectsSection').then((m) => ({ default: m.ProjectsSection }))
);
const ExperienceSection = lazy(() =>
  import('./components/ExperienceSection').then((m) => ({ default: m.ExperienceSection }))
);
const ContactSection = lazy(() =>
  import('./components/ContactSection').then((m) => ({ default: m.ContactSection }))
);

export function App() {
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
          <ProjectsSection />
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

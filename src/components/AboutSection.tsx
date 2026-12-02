import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROFILE } from '../data/profile';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useScrollAnimation(sectionRef, () => {
    gsap.fromTo(
      '.about-reveal',
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      }
    );
  }, []);

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-[#080808] pt-24 pb-32 sm:pt-32 sm:pb-44"
    >
      <div className="mx-auto max-w-4xl px-6 text-center sm:px-10">
        <h2 className="about-reveal heading-silver font-display text-[clamp(3.2rem,9.5vw,7.8rem)] leading-[0.88] font-black tracking-[-0.04em] uppercase">
          ABOUT ME
        </h2>

        <div className="about-reveal mx-auto mt-10 max-w-2xl space-y-5 text-sm leading-relaxed text-[#AEB2BA] sm:text-lg sm:leading-relaxed">
          <p className="text-[#F7F7F7]">
            I&apos;m a Computer Science Engineering student specializing in AI and Machine Learning
            at {PROFILE.academic.university} (Class of {PROFILE.academic.expectedGraduation}).
          </p>
          <p>
            I enjoy exploring the intersection of artificial intelligence, engineering, and product
            thinking—building practical products, experimenting with agentic AI and data science,
            and turning ideas into working solutions.
          </p>
        </div>

        {/* Restrained metadata strip */}
        <div className="about-reveal mx-auto mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-y border-white/10 py-4 font-mono text-[10px] tracking-[0.2em] text-[#85858D]">
          <span>CHITKARA UNIVERSITY, PUNJAB</span>
          <span className="hidden text-white/20 sm:inline">/</span>
          <span>B.E. CSE — AI &amp; ML</span>
          <span className="hidden text-white/20 sm:inline">/</span>
          <span>CLASS OF {PROFILE.academic.expectedGraduation}</span>
        </div>

        <div className="about-reveal mt-10">
          <MagneticButton onClick={scrollToContact} cursorLabel="CONNECT">
            <span className="contact-pill-glow inline-flex items-center justify-center rounded-full px-8 py-3 font-mono text-[11px] font-medium tracking-[0.2em] text-[#F7F7F7]">
              CONTACT ME
            </span>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}

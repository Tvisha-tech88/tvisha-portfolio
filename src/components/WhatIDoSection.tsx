import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

gsap.registerPlugin(ScrollTrigger);

interface DisciplineRow {
  number: string;
  title: string;
  description: string;
  focusAreas: string[];
}

const DISCIPLINES: DisciplineRow[] = [
  {
    number: '01',
    title: 'AI & MACHINE LEARNING',
    description:
      'Building intelligent systems, exploring predictive modelling, machine learning workflows and practical AI applications.',
    focusAreas: ['Scikit-learn', 'TensorFlow / Keras', 'OpenCV', 'Predictive Modelling'],
  },
  {
    number: '02',
    title: 'GENERATIVE AI & AGENTIC SYSTEMS',
    description:
      'Exploring LLM-powered applications, retrieval-augmented generation, AI agents and intelligent automation.',
    focusAreas: ['Multi-Agent Systems', 'RAG Concepts', 'Google ADK / Gemini', 'Azure OpenAI'],
  },
  {
    number: '03',
    title: 'PRODUCT ENGINEERING',
    description:
      'Building full-stack applications, connecting frontend experiences with backend systems and turning ideas into usable products.',
    focusAreas: ['React & TypeScript', 'FastAPI / Express', 'Flask & Django', 'API Systems'],
  },
  {
    number: '04',
    title: 'DATA SCIENCE & ANALYTICS',
    description:
      'Working with data processing, exploratory analysis, modelling, visualisation and extracting meaningful insights.',
    focusAreas: ['Python', 'NumPy & Pandas', 'Data Validation', 'Statistical Modeling'],
  },
];

export function WhatIDoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  useScrollAnimation(sectionRef, () => {
    gsap.fromTo(
      '.whatido-row',
      { opacity: 0, y: 22 },
      {
        opacity: 1,
        y: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.whatido-list',
          start: 'top 80%',
          once: true,
        },
      }
    );
  }, []);

  return (
    <section
      id="what-i-do"
      ref={sectionRef}
      className="-mt-8 rounded-t-[2.25rem] bg-[#F7F7F7] pt-24 pb-32 text-[#080808] sm:-mt-10 sm:rounded-t-[3.5rem] sm:pt-32 sm:pb-40"
    >
      <div className="mx-auto max-w-[1200px] px-6 sm:px-10">
        <h2 className="text-center font-display text-[clamp(3.1rem,9.5vw,7.5rem)] leading-[0.88] font-black tracking-[-0.045em] uppercase text-[#080808]">
          WHAT I DO
        </h2>

        {/* Editorial Numbered Categories matching the Services screenshot */}
        <div className="whatido-list mt-16 border-t border-[#080808]/10">
          {DISCIPLINES.map((item, idx) => {
            const isHovered = hoveredIdx === idx;
            return (
              <div
                key={item.number}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="whatido-row group grid grid-cols-1 gap-4 border-b border-[#080808]/10 py-9 transition-colors duration-300 md:grid-cols-12 md:items-start md:py-12"
              >
                <div className="font-display text-5xl leading-none font-black tracking-tight text-[#080808] transition-transform duration-300 sm:text-6xl md:col-span-3 md:group-hover:translate-x-1">
                  {item.number}
                </div>

                <div className="md:col-span-9">
                  <h3
                    className={`font-display text-xl font-extrabold tracking-tight uppercase text-[#080808] transition-transform duration-300 sm:text-2xl ${
                      isHovered ? 'translate-x-1' : ''
                    }`}
                  >
                    {item.title}
                  </h3>

                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#52545C] sm:text-base">
                    {item.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-full border border-[#080808]/12 px-3 py-1 font-mono text-[10px] tracking-wider text-[#52545C] transition-colors group-hover:border-[#080808]/35 group-hover:text-[#080808]"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

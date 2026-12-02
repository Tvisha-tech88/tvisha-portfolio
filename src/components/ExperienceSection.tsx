import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

gsap.registerPlugin(ScrollTrigger);

interface AchievementRow {
  number: string;
  title: string;
  subtitle: string;
  badge: string;
  description: string;
}

const EXPERIENCE_ROWS: AchievementRow[] = [
  {
    number: '01',
    title: 'HACKINDIA 2025',
    subtitle: 'Call-It-Done',
    badge: 'TOP 5',
    description:
      'Placed Top 5 with Call-It-Done, an autonomous meeting companion combining a Chrome extension and web workspace.',
  },
  {
    number: '02',
    title: 'JOGET HACKATHON',
    subtitle: 'Hackathon Award',
    badge: 'SECOND PRIZE',
    description:
      'Awarded Second Prize for designing and delivering a practical application under hackathon deadlines.',
  },
  {
    number: '03',
    title: 'PAYPAL HACKATHON',
    subtitle: 'Hackathon Participation',
    badge: 'PARTICIPANT',
    description:
      'Participated in the PayPal Hackathon, collaborating and rapid-prototyping under competitive event constraints.',
  },
  {
    number: '04',
    title: 'GIRLSCRIPT SUMMER OF CODE',
    subtitle: 'Open-Source Program',
    badge: 'CONTRIBUTOR',
    description:
      'Contributed pull requests, issue fixes, and collaborative code improvements to open-source repositories.',
  },
  {
    number: '05',
    title: 'OPENAI BUILD WEEK',
    subtitle: 'Mosaic',
    badge: 'SOLO PROJECT',
    description:
      'Designed and shipped Mosaic independently during OpenAI Build Week, exploring AI-assisted product building.',
  },
  {
    number: '06',
    title: 'WOMEN IN AI',
    subtitle: 'Global Community',
    badge: 'MEMBER',
    description:
      'Member of Women in AI, a global community empowering women in artificial intelligence through learning, collaboration and opportunities across the AI ecosystem.',
  },
  {
    number: '07',
    title: 'DEBATING SOCIETY',
    subtitle: 'Chitkara University',
    badge: 'PARTICIPATION & LEADERSHIP',
    description:
      "Active involvement in Chitkara University's Debating Society, developing communication, public speaking, critical thinking and leadership skills.",
  },
  {
    number: '08',
    title: 'MICROSOFT AZURE FUNDAMENTALS (AZ-900)',
    subtitle: 'Cloud Certification',
    badge: 'CERTIFIED',
    description:
      'Microsoft Certified: Azure Fundamentals (AZ-900). Previously held Microsoft Azure AI Fundamentals (AI-900) as a historical credential.',
  },
];

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useScrollAnimation(sectionRef, () => {
    gsap.fromTo(
      '.exp-row',
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.exp-list',
          start: 'top 80%',
          once: true,
        },
      }
    );
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="-mt-8 rounded-t-[2.25rem] bg-[#F7F7F7] pt-24 pb-32 text-[#080808] sm:-mt-10 sm:rounded-t-[3.5rem] sm:pt-32 sm:pb-44"
    >
      <div className="mx-auto max-w-[1200px] px-6 sm:px-10">
        <h2 className="text-center font-display text-[clamp(3rem,9.2vw,7.4rem)] leading-[0.88] font-black tracking-[-0.045em] uppercase text-[#080808]">
          EXPERIENCE
        </h2>

        <div className="exp-list mt-16 border-t border-[#080808]/10">
          {EXPERIENCE_ROWS.map((item) => (
            <div
              key={item.number}
              className="exp-row group grid grid-cols-1 gap-4 border-b border-[#080808]/10 py-8 md:grid-cols-12 md:items-start md:py-10"
            >
              <div className="font-display text-4xl leading-none font-black text-[#080808] transition-transform duration-300 sm:text-5xl md:col-span-2 md:group-hover:translate-x-1">
                {item.number}
              </div>

              <div className="md:col-span-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full border border-[#080808]/20 px-3 py-0.5 font-mono text-[10px] font-medium tracking-wider text-[#080808]">
                    {item.badge}
                  </span>
                  <span className="font-mono text-[11px] text-[#85858D]">{item.subtitle}</span>
                </div>
                <h3 className="mt-2.5 font-display text-xl font-extrabold tracking-tight uppercase text-[#080808] sm:text-2xl">
                  {item.title}
                </h3>
              </div>

              <p className="text-sm leading-relaxed text-[#52545C] sm:text-base md:col-span-5">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

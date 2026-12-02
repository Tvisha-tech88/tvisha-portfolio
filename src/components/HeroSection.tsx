import { motion } from 'framer-motion';
import { PROFILE } from '../data/profile';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { AvatarScene } from './AvatarScene';
import { MagneticButton } from './MagneticButton';

export function HeroSection() {
  const reducedMotion = useReducedMotion();

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#080808] pt-20 pb-8 sm:pt-24 sm:pb-10"
    >
      {/* Unified Hero Stage: giant headline + large integrated overlapping floating head */}
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-center justify-center px-4 sm:px-10">
        {/* Giant single-line silver heading */}
        <motion.h1
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="heading-silver pointer-events-none relative z-0 w-full text-center font-display text-[clamp(2.35rem,8.3vw,8.6rem)] leading-[0.88] font-black tracking-[-0.045em] uppercase select-none lg:whitespace-nowrap"
        >
          {PROFILE.heroTitleLine}
        </motion.h1>

        {/* Centered floating head moved upward ~18px while preserving overlap and full silhouette */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 -mt-11 flex w-full items-center justify-center sm:-mt-16 lg:-mt-[4.75rem]"
        >
          {/* ~35-40% of desktop viewport width with sensible max/min bounds and preserved 1:1 aspect ratio */}
          <div className="aspect-square w-[74vw] max-w-[330px] sm:w-[54vw] sm:max-w-[440px] lg:w-[37vw] lg:max-w-[530px] lg:min-w-[430px]">
            <AvatarScene className="h-full w-full" />
          </div>
        </motion.div>
      </div>

      {/* Bottom row: Descriptor bottom-left, glowing pill CONTACT ME bottom-right */}
      <div className="relative z-20 mx-auto -mt-4 flex w-full max-w-[1440px] flex-col items-start justify-between gap-6 px-6 sm:-mt-6 sm:flex-row sm:items-end sm:px-10">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.22 }}
          className="max-w-xs sm:max-w-sm"
        >
          <p className="font-sans text-[11px] leading-relaxed font-medium tracking-[0.06em] uppercase text-[#AEB2BA] sm:text-xs">
            {PROFILE.heroDescriptor}
          </p>
        </motion.div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.28 }}
        >
          <MagneticButton onClick={scrollToContact} cursorLabel="SAY HI">
            <span className="contact-pill-glow inline-flex items-center justify-center rounded-full px-8 py-3 font-mono text-[11px] font-medium tracking-[0.2em] text-[#F7F7F7]">
              CONTACT ME
            </span>
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}

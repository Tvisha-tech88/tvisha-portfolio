import { useEffect, useRef, useState } from 'react';
import avatarColorUrl from '../assets/tvisha-avatar.png';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function AvatarScene({ className = '' }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const glideRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const [isDesktopFinePointer, setIsDesktopFinePointer] = useState(false);

  useEffect(() => {
    const checkDevice = () => {
      const fine = window.matchMedia?.('(pointer: fine)').matches ?? false;
      const wide = window.innerWidth >= 768;
      setIsDesktopFinePointer(fine && wide);
    };
    checkDevice();
    window.addEventListener('resize', checkDevice, { passive: true });
    return () => window.removeEventListener('resize', checkDevice);
  }, []);

  useEffect(() => {
    const el = glideRef.current;
    if (!el) return;

    if (reducedMotion) {
      el.style.transform = 'translate3d(0px, 0px, 0px)';
      return;
    }

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let scrollOffsetY = 0;
    let rafId = 0;
    const startTime = performance.now();

    const maxOffset = 18; // restrained, subtle glide in px

    const onMouseMove = (e: MouseEvent) => {
      if (!isDesktopFinePointer) return;
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const distance = Math.hypot(dx, dy);
      const proximityRadius = rect.width * 0.78;

      if (distance <= proximityRadius && distance > 0.001) {
        // Smooth falloff: strongest near center, fading to 0 at boundary
        const proximityFactor = 1 - distance / proximityRadius;
        const smoothFactor = proximityFactor * (2 - proximityFactor);
        const normX = dx / proximityRadius;
        const normY = dy / proximityRadius;
        targetX = normX * maxOffset * (0.65 + 0.35 * smoothFactor);
        targetY = normY * maxOffset * (0.65 + 0.35 * smoothFactor);
      } else {
        targetX = 0;
        targetY = 0;
      }
    };

    const onMouseLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    const onScroll = () => {
      const vh = window.innerHeight || 800;
      const progress = Math.min(1, Math.max(0, window.scrollY / vh));
      scrollOffsetY = progress * 22;
    };

    const animate = (now: number) => {
      const elapsedSec = (now - startTime) / 1000;
      const floatY = Math.sin(elapsedSec * 1.45) * 6;

      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      el.style.transform = `translate3d(${currentX.toFixed(2)}px, ${(
        currentY +
        floatY +
        scrollOffsetY
      ).toFixed(2)}px, 0px)`;

      rafId = window.requestAnimationFrame(animate);
    };

    if (isDesktopFinePointer) {
      window.addEventListener('mousemove', onMouseMove, { passive: true });
      document.addEventListener('mouseleave', onMouseLeave);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    rafId = window.requestAnimationFrame(animate);

    return () => {
      if (isDesktopFinePointer) {
        window.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseleave', onMouseLeave);
      }
      window.removeEventListener('scroll', onScroll);
      window.cancelAnimationFrame(rafId);
    };
  }, [isDesktopFinePointer, reducedMotion]);

  return (
    <div ref={containerRef} className={`relative h-full w-full select-none ${className}`}>
      {/* Subtle studio backlight halo behind the floating head */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-[68%] w-[68%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35 blur-[90px]"
        style={{
          background:
            'radial-gradient(circle, rgba(174,178,186,0.22) 0%, rgba(155,112,255,0.08) 55%, transparent 75%)',
        }}
      />

      {/* Pure XY translation layer — strictly front-facing, zero rotation or perspective */}
      <div
        ref={glideRef}
        className="flex h-full w-full items-center justify-center will-change-transform"
      >
        <img
          src={avatarColorUrl}
          alt="Stylized 3D portrait avatar of Tvisha Bansal"
          draggable={false}
          className="h-[90%] w-[90%] object-contain drop-shadow-[0_26px_54px_rgba(0,0,0,0.85)] select-none"
        />
      </div>
    </div>
  );
}

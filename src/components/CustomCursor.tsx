import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function CustomCursor() {
  const reducedMotion = useReducedMotion();
  const [isFinePointer] = useState(() =>
    typeof window !== 'undefined' ? Boolean(window.matchMedia?.('(pointer: fine)').matches) : false
  );
  const enabled = !reducedMotion && isFinePointer;
  const [label, setLabel] = useState<string>('');
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return;

    document.body.classList.add('custom-cursor-active');

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      const cursorTarget = target?.closest('[data-cursor]') as HTMLElement | null;
      const interactive = target?.closest('a, button, [role="button"], input, textarea');

      setLabel(cursorTarget?.getAttribute('data-cursor') || '');
      setIsHoveringInteractive(Boolean(interactive || cursorTarget));
    };

    const onDown = () => setIsPressed(true);
    const onUp = () => setIsPressed(false);

    const animate = () => {
      ringX += (mouseX - ringX) * 0.2;
      ringY += (mouseY - ringY) * 0.2;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = window.requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    rafId = window.requestAnimationFrame(animate);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[100] hidden mix-blend-difference md:block"
      aria-hidden="true"
    >
      <div
        ref={ringRef}
        className="fixed top-0 left-0 transition-[width,height] duration-200"
        style={{
          marginLeft: label ? '-34px' : isHoveringInteractive ? '-20px' : '-14px',
          marginTop: label ? '-16px' : isHoveringInteractive ? '-20px' : '-14px',
          width: label ? '68px' : isHoveringInteractive ? '40px' : '28px',
          height: label ? '32px' : isHoveringInteractive ? '40px' : '28px',
        }}
      >
        <div
          className={`flex h-full w-full items-center justify-center rounded-full border border-[#F7F7F7] transition-transform duration-200 ${
            label ? 'bg-[#F7F7F7] font-mono text-[9px] font-semibold tracking-wider text-[#080808]' : 'bg-transparent'
          } ${isPressed ? 'scale-90' : ''}`}
        >
          {label}
        </div>
      </div>

      <div
        ref={dotRef}
        className="fixed top-0 left-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-[#F7F7F7]"
      />
    </div>
  );
}

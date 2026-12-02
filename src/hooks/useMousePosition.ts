import { useEffect, useState } from 'react';

export interface MousePosition {
  x: number;
  y: number;
  normalizedX: number; // -1 to 1
  normalizedY: number; // -1 to 1
}

export function useMousePosition(disabled = false): MousePosition {
  const [position, setPosition] = useState<MousePosition>({
    x: 0,
    y: 0,
    normalizedX: 0,
    normalizedY: 0,
  });

  useEffect(() => {
    if (disabled) return;

    let frameId = 0;
    let latestX = 0;
    let latestY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      latestX = event.clientX;
      latestY = event.clientY;

      if (frameId) return;
      frameId = window.requestAnimationFrame(() => {
        const width = window.innerWidth || 1;
        const height = window.innerHeight || 1;
        setPosition({
          x: latestX,
          y: latestY,
          normalizedX: (latestX / width) * 2 - 1,
          normalizedY: -((latestY / height) * 2 - 1),
        });
        frameId = 0;
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [disabled]);

  return position;
}

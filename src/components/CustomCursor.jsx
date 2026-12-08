import { useEffect, useRef, useState } from 'react';

const TRAIL_COUNT = 6;

export default function CustomCursor() {
  const trailRefs = useRef([]);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return undefined;
    }

    let mouseX = -120;
    let mouseY = -120;
    const trailPoints = Array.from({ length: TRAIL_COUNT }, () => ({ x: -120, y: -120 }));
    let rafId = null;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setActive(true);
    };

    const onMouseLeave = () => setActive(false);

    const animate = () => {
      let leaderX = mouseX;
      let leaderY = mouseY;
      trailPoints.forEach((pt, idx) => {
        pt.x += (leaderX - pt.x) * (0.36 - idx * 0.03);
        pt.y += (leaderY - pt.y) * (0.36 - idx * 0.03);
        leaderX = pt.x;
        leaderY = pt.y;
        const node = trailRefs.current[idx];
        if (node) {
          node.style.transform = `translate3d(${pt.x}px, ${pt.y}px, 0) scale(${1 - idx * 0.12})`;
        }
      });

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  if (!active) return null;

  return (
    <>
      {Array.from({ length: TRAIL_COUNT }).map((_, idx) => (
        <div
          key={idx}
          ref={(el) => {
            trailRefs.current[idx] = el;
          }}
          className="custom-cursor-trail"
          style={{ opacity: 0.9 - idx * 0.13 }}
          aria-hidden="true"
        />
      ))}
    </>
  );
}

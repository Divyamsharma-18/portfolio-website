import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let x = 0;
    let y = 0;
    let animationFrame: number | null = null;

    const updatePosition = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;

      if (animationFrame !== null) return;

      animationFrame = requestAnimationFrame(() => {
        const cursor = cursorRef.current;
        if (cursor) {
          cursor.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
          cursor.classList.add('is-visible');
        }
        animationFrame = null;
      });
    };

    const updateHoverState = (e: MouseEvent) => {
      if (!(e.target instanceof Element)) return;
      cursorRef.current?.classList.toggle('is-hovering', Boolean(e.target.closest('a, button')));
    };

    window.addEventListener('mousemove', updatePosition);
    window.addEventListener('mouseover', updateHoverState);

    return () => {
      window.removeEventListener('mousemove', updatePosition);
      window.removeEventListener('mouseover', updateHoverState);
      if (animationFrame !== null) cancelAnimationFrame(animationFrame);
    };
  }, []);

  return <div ref={cursorRef} className="custom-cursor" />;
}
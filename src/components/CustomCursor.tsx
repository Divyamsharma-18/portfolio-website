import { useEffect, useRef } from 'react';

const TRAIL_STAR_COUNT = 72;
const TRAIL_COLORS = ['#fff8e7', '#f8c8e8', '#d9c8ff', '#ffe8a3'];

interface TrailStar {
  element: HTMLSpanElement;
  active: boolean;
  bornAt: number;
  lifetime: number;
  x: number;
  y: number;
  velocityX: number;
  velocityY: number;
  size: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
}

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const trailStarsRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (!window.matchMedia('(min-width: 768px) and (hover: hover) and (pointer: fine)').matches) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const trailStars: TrailStar[] = trailStarsRef.current.flatMap((element) =>
      element ? [{
        element,
        active: false,
        bornAt: 0,
        lifetime: 0,
        x: 0,
        y: 0,
        velocityX: 0,
        velocityY: 0,
        size: 0,
        rotation: 0,
        rotationSpeed: 0,
        opacity: 0
      }] : []
    );

    let pointerX = 0;
    let pointerY = 0;
    let previousX = 0;
    let previousY = 0;
    let emissionX = 0;
    let emissionY = 0;
    let lastFrameTime = 0;
    let emissionBudget = 1;
    let nextStar = 0;
    let activeStars = 0;
    let hasPointer = false;
    let hasPreviousPosition = false;
    let animationFrame: number | null = null;

    const spawnStar = (x: number, y: number, directionX: number, directionY: number, now: number) => {
      const star = trailStars[nextStar];
      nextStar = (nextStar + 1) % trailStars.length;

      if (!star.active) activeStars += 1;
      star.active = true;
      star.bornAt = now;
      star.lifetime = 620 + Math.random() * 240;
      star.size = 3 + Math.random() * 4.5;
      star.rotation = Math.random() * 360;
      star.rotationSpeed = (Math.random() - 0.5) * 100;
      star.opacity = 0.55 + Math.random() * 0.4;

      const normalX = -directionY;
      const normalY = directionX;
      const curve = (Math.random() - 0.5) * 8;
      star.x = x + normalX * curve;
      star.y = y + normalY * curve;
      star.velocityX = normalX * (Math.random() - 0.5) * 14 - directionX * (2 + Math.random() * 7);
      star.velocityY = normalY * (Math.random() - 0.5) * 14 - 5 - Math.random() * 8;

      const color = TRAIL_COLORS[Math.floor(Math.random() * TRAIL_COLORS.length)];
      star.element.style.width = `${star.size}px`;
      star.element.style.height = `${star.size}px`;
      star.element.style.backgroundColor = color;
      star.element.style.color = color;
      star.element.style.filter = `drop-shadow(0 0 2.5px ${color})`;
      star.element.style.opacity = String(star.opacity);
      star.element.style.transform = `translate3d(${star.x}px, ${star.y}px, 0) translate(-50%, -50%) rotate(${star.rotation}deg) scale(1)`;
    };

    const animate = (now: number) => {
      animationFrame = null;
      if (!hasPointer) return;

      const cursor = cursorRef.current;
      if (cursor) {
        cursor.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0) translate(-50%, -50%)`;
        cursor.classList.add('is-visible');
      }

      const elapsed = lastFrameTime ? Math.min(now - lastFrameTime, 50) : 16;
      lastFrameTime = now;

      if (!hasPreviousPosition) {
        previousX = emissionX = pointerX;
        previousY = emissionY = pointerY;
        hasPreviousPosition = true;
      } else {
        const moveX = pointerX - previousX;
        const moveY = pointerY - previousY;
        const distance = Math.hypot(moveX, moveY);
        const directionX = distance ? moveX / distance : 0;
        const directionY = distance ? moveY / distance : 0;

        if (!reducedMotion.matches && distance > 0) {
          const speed = distance / Math.max(elapsed, 1);
          const spacing = Math.max(7, 12 - Math.min(speed * 1.3, 5));
          const pathX = pointerX - emissionX;
          const pathY = pointerY - emissionY;
          const pathLength = Math.hypot(pathX, pathY);
          const desiredStars = Math.floor(pathLength / spacing);

          emissionBudget = Math.min(4, emissionBudget + elapsed * 0.075);
          const emittedStars = Math.min(desiredStars, Math.floor(emissionBudget), 8);

          if (emittedStars > 0) {
            for (let i = 1; i <= emittedStars; i += 1) {
              const progress = i / emittedStars;
              spawnStar(
                emissionX + pathX * progress,
                emissionY + pathY * progress,
                directionX,
                directionY,
                now
              );
            }
            emissionBudget -= emittedStars;
            emissionX = pointerX;
            emissionY = pointerY;
          }
        }

        previousX = pointerX;
        previousY = pointerY;
      }

      for (const star of trailStars) {
        if (!star.active) continue;

        const age = now - star.bornAt;
        if (age >= star.lifetime) {
          star.active = false;
          activeStars -= 1;
          star.element.style.opacity = '0';
          continue;
        }

        const progress = age / star.lifetime;
        const remaining = 1 - progress;
        const seconds = age / 1000;
        const x = star.x + star.velocityX * seconds;
        const y = star.y + star.velocityY * seconds;
        const scale = 0.35 + remaining * 0.65;
        star.element.style.opacity = String(star.opacity * remaining * remaining);
        star.element.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) rotate(${star.rotation + star.rotationSpeed * seconds}deg) scale(${scale})`;
      }

      if (activeStars > 0) animationFrame = requestAnimationFrame(animate);
    };

    const handleMouseMove = (event: MouseEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      hasPointer = true;

      if (animationFrame === null) animationFrame = requestAnimationFrame(animate);
    };

    const handleMouseOver = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      cursorRef.current?.classList.toggle('is-hovering', Boolean(event.target.closest('a, button')));
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      if (animationFrame !== null) cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <>
      <div className="cursor-trail" aria-hidden="true">
        {Array.from({ length: TRAIL_STAR_COUNT }, (_, index) => (
          <span
            key={index}
            ref={(element) => {
              trailStarsRef.current[index] = element;
            }}
            className="cursor-trail-star"
          />
        ))}
      </div>
      <div ref={cursorRef} className="custom-cursor" aria-hidden="true">
        <span className="custom-cursor-star" />
      </div>
    </>
  );
}

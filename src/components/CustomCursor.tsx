import { useEffect, useRef } from 'react';

const TRAIL_STAR_COUNT = 96;
const TRAIL_COLORS = ['#fff8e7', '#f8c8e8', '#d9c8ff', '#ffe8a3'];
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

interface TrailStar {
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
  color: string;
  speedFactor: number;
}

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!window.matchMedia('(min-width: 768px) and (hover: hover) and (pointer: fine)').matches) return;

    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const stars: TrailStar[] = Array.from({ length: TRAIL_STAR_COUNT }, () => ({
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
      opacity: 0,
      color: '',
      speedFactor: 0
    }));
    const starPath = new Path2D();

    for (let point = 0; point < 10; point += 1) {
      const angle = -Math.PI / 2 + (point * Math.PI) / 5;
      const radius = point % 2 === 0 ? 1 : 0.45;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      if (point === 0) starPath.moveTo(x, y);
      else starPath.lineTo(x, y);
    }
    starPath.closePath();

    let pointerX = 0;
    let pointerY = 0;
    let previousX = 0;
    let previousY = 0;
    let nextStar = 0;
    let activeStars = 0;
    let hasPointer = false;
    let hasPreviousPosition = false;
    let animationFrame: number | null = null;
    let pixelRatio = 1;

    const resizeCanvas = () => {
      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(window.innerWidth * pixelRatio);
      canvas.height = Math.round(window.innerHeight * pixelRatio);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
    };

    const spawnStar = (
      x: number,
      y: number,
      directionX: number,
      directionY: number,
      tailPosition: number,
      speedFactor: number,
      now: number
    ) => {
      const star = stars[nextStar];
      nextStar = (nextStar + 1) % stars.length;

      if (!star.active) activeStars += 1;
      star.active = true;
      star.bornAt = now;
      star.lifetime = 650 + Math.random() * 300;
      star.size = (2.5 + Math.random() * 3.5) * (1 - tailPosition * 0.35);
      star.rotation = Math.random() * Math.PI * 2;
      star.rotationSpeed = (Math.random() - 0.5) * 1.8;
      star.opacity = (0.55 + Math.random() * 0.4) * (1 - tailPosition * 0.45);
      star.color = TRAIL_COLORS[Math.floor(Math.random() * TRAIL_COLORS.length)];
      star.speedFactor = speedFactor;

      const normalX = -directionY;
      const normalY = directionX;
      const scatter = (Math.random() - 0.5) * (5 + tailPosition * 13);
      star.x = x + normalX * scatter;
      star.y = y + normalY * scatter;
      const trailSpeed = (24 + speedFactor * 34 + Math.random() * 28) * (1 + tailPosition * 0.3);
      star.velocityX = -directionX * trailSpeed + normalX * (Math.random() - 0.5) * 18;
      star.velocityY = -directionY * trailSpeed + normalY * (Math.random() - 0.5) * 18;
    };

    const drawStar = (star: TrailStar, now: number) => {
      const age = now - star.bornAt;
      if (age >= star.lifetime) {
        star.active = false;
        activeStars -= 1;
        return;
      }

      const remaining = 1 - age / star.lifetime;
      const seconds = age / 1000;
      const x = star.x + star.velocityX * seconds;
      const y = star.y + star.velocityY * seconds;
      const tailLength = 100 + star.speedFactor * 65;
      const distanceRatio = clamp(Math.hypot(pointerX - x, pointerY - y) / tailLength, 0, 1);
      const scale = (0.25 + remaining * 0.75) * (1 - distanceRatio * 0.55);
      const opacity = star.opacity * remaining * remaining * (1 - distanceRatio * 0.8);
      if (opacity <= 0.01) return;

      const size = star.size * scale * pixelRatio;
      const rotation = star.rotation + star.rotationSpeed * seconds;
      const cos = Math.cos(rotation) * size;
      const sin = Math.sin(rotation) * size;

      context.setTransform(cos, sin, -sin, cos, x * pixelRatio, y * pixelRatio);
      context.globalAlpha = opacity;
      context.fillStyle = star.color;
      context.fill(starPath);
    };

    const animate = (now: number) => {
      animationFrame = null;
      if (!hasPointer) return;

      const cursor = cursorRef.current;
      if (cursor) {
        cursor.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0) translate(-50%, -50%)`;
        cursor.classList.add('is-visible');
      }

      if (!hasPreviousPosition) {
        previousX = pointerX;
        previousY = pointerY;
        hasPreviousPosition = true;
      } else {
        const moveX = pointerX - previousX;
        const moveY = pointerY - previousY;
        const distance = Math.hypot(moveX, moveY);

        if (!reducedMotion.matches && distance > 0) {
          const directionX = moveX / distance;
          const directionY = moveY / distance;
          const speedFactor = clamp(distance / 12, 0, 1.5);
          const emittedStars = Math.min(Math.ceil(distance / 3.5), 16);

          for (let index = 0; index < emittedStars; index += 1) {
            // Bias samples toward the cursor for a dense core and sparse tail.
            const progress = 1 - Math.pow(Math.random(), 2.2);
            spawnStar(
              previousX + moveX * progress,
              previousY + moveY * progress,
              directionX,
              directionY,
              1 - progress,
              speedFactor,
              now
            );
          }
        }

        previousX = pointerX;
        previousY = pointerY;
      }

      context.setTransform(1, 0, 0, 1, 0, 0);
      context.clearRect(0, 0, canvas.width, canvas.height);
      for (const star of stars) {
        if (star.active) drawStar(star, now);
      }
      context.globalAlpha = 1;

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

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      if (animationFrame !== null) cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="cursor-trail" aria-hidden="true" />
      <div ref={cursorRef} className="custom-cursor" aria-hidden="true">
        <span className="custom-cursor-star" />
      </div>
    </>
  );
}

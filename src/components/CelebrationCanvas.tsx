import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  alpha: number;
  decay: number;
  size: number;
  gravity: number;
  friction: number;
  shape?: 'circle' | 'heart' | 'star';
  angle?: number;
  rotationSpeed?: number;
}

interface FireworkRocket {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  vx: number;
  vy: number;
  color: string;
  trail: { x: number; y: number }[];
  trailLength: number;
  isSpecialHeart: boolean;
}

export default function CelebrationCanvas({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    let rockets: FireworkRocket[] = [];

    // Sound-free cute colors for Suruchi's theme: lovely pinks, romantic roses, pastel lavender, magical golds, sweet creams
    const colors = [
      '#FF6B8B', // Pastel Pink
      '#FF8E53', // Soft Coral/Gold
      '#FF4B72', // Rich Rose
      '#D16BFF', // Sweet Violet
      '#FFE66D', // Fairy Gold
      '#FFBAC7', // Soft Baby Pink
    ];

    const resizeCanvas = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    const resizeObserver = new ResizeObserver(() => {
      resizeCanvas();
    });
    resizeObserver.observe(canvas.parentElement || document.body);

    const createHeartExplosion = (x: number, y: number, color: string) => {
      const particleCount = 65;
      for (let i = 0; i < particleCount; i++) {
        // Parametric angle
        const theta = (i / particleCount) * Math.PI * 2;
        
        // Heart formula
        const hx = 16 * Math.pow(Math.sin(theta), 3);
        const hy = -(13 * Math.cos(theta) - 5 * Math.cos(2 * theta) - 2 * Math.cos(3 * theta) - Math.cos(4 * theta));
        
        // Scale and add minor variations
        const speedMultiplier = 0.25 + Math.random() * 0.15;
        const vx = hx * speedMultiplier;
        const vy = hy * speedMultiplier;

        particles.push({
          x,
          y,
          vx,
          vy,
          color,
          alpha: 1,
          decay: 0.012 + Math.random() * 0.008,
          size: 2.5 + Math.random() * 2,
          gravity: 0.03,
          friction: 0.98,
          shape: 'heart',
        });
      }
    };

    const createStandardExplosion = (x: number, y: number, color: string) => {
      const particleCount = 40 + Math.floor(Math.random() * 30);
      for (let i = 0; i < particleCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1.5 + Math.random() * 4.5;
        
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color,
          alpha: 1,
          decay: 0.015 + Math.random() * 0.012,
          size: 1.5 + Math.random() * 2.5,
          gravity: 0.05,
          friction: 0.98,
          shape: Math.random() > 0.4 ? 'circle' : 'star',
          angle: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.1,
        });
      }
    };

    const launchRocket = () => {
      const startX = Math.random() * canvas.width;
      const startY = canvas.height;
      const targetX = 100 + Math.random() * (canvas.width - 200);
      const targetY = 100 + Math.random() * (canvas.height * 0.5);

      const dx = targetX - startX;
      const dy = targetY - startY;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const speed = 6 + Math.random() * 5;
      const duration = distance / speed;

      const vx = (dx / distance) * speed;
      const vy = (dy / distance) * speed;
      const color = colors[Math.floor(Math.random() * colors.length)];
      
      rockets.push({
        x: startX,
        y: startY,
        targetX,
        targetY,
        vx,
        vy,
        color,
        trail: [],
        trailLength: 6 + Math.floor(Math.random() * 6),
        isSpecialHeart: Math.random() > 0.45, // ~55% trace custom hearts
      });
    };

    // Confetti pop generator
    const triggerConfettiPop = (x: number, y: number) => {
      const count = 70;
      const confettiColors = ['#FF4B72', '#FF6B8B', '#FF8E53', '#FFF176', '#81D4FA', '#FFF', '#F48FB1'];
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 3 + Math.random() * 9;
        const shapeRand = Math.random();
        const shape = shapeRand < 0.35 ? 'heart' : shapeRand < 0.70 ? 'star' : 'circle';

        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
          alpha: 1,
          decay: 0.008 + Math.random() * 0.01,
          size: 3 + Math.random() * 4,
          gravity: 0.12,
          friction: 0.96,
          shape,
          angle: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.2,
        });
      }
    };

    // Trigger an initial burst of sweet confetti
    triggerConfettiPop(canvas.width * 0.25, canvas.height * 0.3);
    triggerConfettiPop(canvas.width * 0.75, canvas.height * 0.3);
    triggerConfettiPop(canvas.width / 2, canvas.height / 2);

    let frameCount = 0;

    const animate = () => {
      frameCount++;
      // Dark/semi-transparent background overlay to give a romantic night trail
      ctx.fillStyle = 'rgba(15, 10, 24, 0.22)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Spawn new rockets
      if (frameCount % 45 === 0) {
        launchRocket();
      }

      // Draw and update Rockets
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.x += r.vx;
        r.y += r.vy;

        // Save trails
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > r.trailLength) {
          r.trail.shift();
        }

        // Draw rocket trails
        ctx.beginPath();
        ctx.strokeStyle = r.color;
        ctx.lineWidth = 2.5;
        for (let j = 0; j < r.trail.length; j++) {
          const pt = r.trail[j];
          if (j === 0) {
            ctx.moveTo(pt.x, pt.y);
          } else {
            ctx.lineTo(pt.x, pt.y);
          }
        }
        ctx.stroke();

        // Draw active glowing tip
        ctx.beginPath();
        ctx.arc(r.x, r.y, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();

        // Check target proximity or if moving down
        const distToTarget = Math.sqrt(Math.pow(r.targetX - r.x, 2) + Math.pow(r.targetY - r.y, 2));
        if (distToTarget <= 20 || r.vy >= 0 || r.y <= r.targetY) {
          // Explode!
          if (r.isSpecialHeart) {
            createHeartExplosion(r.x, r.y, r.color);
          } else {
            createStandardExplosion(r.x, r.y, r.color);
          }
          rockets.splice(i, 1);
        }
      }

      // Draw and update Particles (Confetti + Sparkles)
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.vx *= p.friction;
        p.vy *= p.friction;
        p.vy += p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.angle !== undefined && p.rotationSpeed !== undefined) {
          p.angle += p.rotationSpeed;
        }

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        if (p.angle !== undefined) {
          ctx.rotate(p.angle);
        }

        ctx.fillStyle = p.color;

        if (p.shape === 'heart') {
          // Draw mini hearts
          ctx.beginPath();
          const s = p.size;
          ctx.moveTo(0, -s / 4);
          ctx.bezierCurveTo(-s / 2, -s, -s, -s / 2, -s, 0);
          ctx.bezierCurveTo(-s, s / 2, -s / 4, s, 0, s * 1.25);
          ctx.bezierCurveTo(s / 4, s, s, s / 2, s, 0);
          ctx.bezierCurveTo(s, -s / 2, s / 2, -s, 0, -s / 4);
          ctx.closePath();
          ctx.fill();
        } else if (p.shape === 'star') {
          // Draw cute multi-pointed sparkles of gold and white
          ctx.beginPath();
          const spikes = 4;
          const outerRadius = p.size;
          const innerRadius = p.size * 0.4;
          let rot = (Math.PI / 2) * 3;
          let cx = 0;
          let cy = 0;
          let step = Math.PI / spikes;

          ctx.moveTo(0, -outerRadius);
          for (let sIdx = 0; sIdx < spikes; sIdx++) {
            cx = Math.cos(rot) * outerRadius;
            cy = Math.sin(rot) * outerRadius;
            ctx.lineTo(cx, cy);
            rot += step;

            cx = Math.cos(rot) * innerRadius;
            cy = Math.sin(rot) * innerRadius;
            ctx.lineTo(cx, cy);
            rot += step;
          }
          ctx.lineTo(0, -outerRadius);
          ctx.closePath();
          ctx.fill();
        } else {
          // Circle or standard spark
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // Occasional extra random confetti popup in background
    const confettiInterval = setInterval(() => {
      if (Math.random() > 0.4) {
        triggerConfettiPop(Math.random() * canvas.width, Math.random() * canvas.height * 0.8);
      }
    }, 4000);

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      clearInterval(confettiInterval);
    };
  }, [active]);

  return (
    <canvas
      id="celebration-screen-canvas"
      ref={canvasRef}
      className="absolute top-0 left-0 w-full h-full pointer-events-none z-0"
    />
  );
}

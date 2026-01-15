
import React, { useEffect, useRef, useCallback } from 'react';
import { Particle, MousePosition } from '../types';

const GOOGLE_COLORS = [
  '#4285F4', // Blue
  '#EA4335', // Red
  '#FBBC05', // Yellow
  '#34A853', // Green
];

const AntigravityBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<Particle[]>([]);
  const mouse = useRef<MousePosition>({
    x: null,
    y: null,
    radius: 400, // Wider influence for more dispersion
  });
  const time = useRef(0);

  const initParticles = useCallback((width: number, height: number) => {
    const newParticles: Particle[] = [];
    
    // Use a grid-based approach for "average dispersion"
    const spacing = 45; // Pixels between particles
    const cols = Math.ceil(width / spacing);
    const rows = Math.ceil(height / spacing);
    
    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows; r++) {
        // Add "Jitter" so it's not a perfect boring grid, but still evenly spread
        const posX = (c * spacing) + (Math.random() - 0.5) * spacing;
        const posY = (r * spacing) + (Math.random() - 0.5) * spacing;
        
        // Randomly skip ~15% to make it look more organic
        if (Math.random() < 0.15) continue;

        const color = GOOGLE_COLORS[Math.floor(Math.random() * GOOGLE_COLORS.length)];
        
        newParticles.push({
          x: posX,
          y: posY,
          originX: posX,
          originY: posY,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          size: Math.random() < 0.1 ? Math.random() * 1.5 + 1.2 : Math.random() * 0.7 + 0.3,
          color,
          density: Math.random() * 20 + 10,
          shape: 'dot',
          angle: 0,
          rotationSpeed: 0,
          opacity: Math.random() * 0.3 + 0.2,
        });
      }
    }
    particles.current = newParticles;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles(canvas.width, canvas.height);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.current.x = null;
      mouse.current.y = null;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);
    handleResize();

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      time.current += 0.015; 
      const breathPulse = Math.sin(time.current * 1.0);
      
      const width = canvas.width;
      const height = canvas.height;
      const particleList = particles.current;
      const mX = mouse.current.x;
      const mY = mouse.current.y;
      const mRadius = mouse.current.radius;

      // Default to center if no mouse
      const targetX = mX ?? width / 2;
      const targetY = mY ?? height / 2;

      for (let i = 0; i < particleList.length; i++) {
        const p = particleList[i];

        const dx = targetX - p.x;
        const dy = targetY - p.y;
        const distance = Math.sqrt(dx * dx + dy * dy) || 1;
        const force = distance < mRadius ? (mRadius - distance) / mRadius : 0;

        if (distance < mRadius) {
          // 1. GATHERING FORCE (Softened)
          const gatherStrength = 0.08; 
          p.vx += (dx / distance) * gatherStrength * force;
          p.vy += (dy / distance) * gatherStrength * force;

          // 2. REPULSION CORE (Prevents clumping at the mouse tip)
          // This keeps the particles "evenly dispersed" even when they follow.
          if (distance < 60) {
            const repel = (60 - distance) / 60;
            p.vx -= (dx / distance) * repel * 0.6;
            p.vy -= (dy / distance) * repel * 0.6;
          }

          // 3. BREATHING FORCE (Radial expansion/contraction)
          const pulseIntensity = 0.35 * breathPulse * force;
          p.vx -= (dx / distance) * pulseIntensity;
          p.vy -= (dy / distance) * pulseIntensity;

          // 4. TURBULENCE (Keeps them from settling into lines)
          p.vx += (Math.sin(p.y * 0.01 + time.current) * 0.05);
          p.vy += (Math.cos(p.x * 0.01 + time.current) * 0.05);
        } else {
          // AMBIENT DRIFT
          p.vx += Math.sin(p.y * 0.005 + time.current) * 0.01;
          p.vy += Math.cos(p.x * 0.005 + time.current) * 0.01;
        }

        // Viscosity
        p.vx *= 0.95;
        p.vy *= 0.95;

        p.x += p.vx;
        p.y += p.vy;

        // Wrap
        const margin = 50;
        if (p.x < -margin) p.x = width + margin;
        if (p.x > width + margin) p.x = -margin;
        if (p.y < -margin) p.y = height + margin;
        if (p.y > height + margin) p.y = -margin;

        // Rendering
        ctx.save();
        const localBreath = force * breathPulse;
        const dynamicSize = p.size * (1 + localBreath * 0.25);
        const dynamicOpacity = p.opacity * (1 + localBreath * 0.15);
        
        ctx.globalAlpha = Math.max(0.05, Math.min(0.7, dynamicOpacity));
        ctx.fillStyle = p.color;
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, dynamicSize, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [initParticles]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
};

export default AntigravityBackground;

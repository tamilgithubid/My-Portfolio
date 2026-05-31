import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
}

export default function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, active: false });
  const lastScrollYRef = useRef(0);
  const scrollSpeedRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    
    // Scale canvas for high-DPI/Retina screens
    const handleResize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
      initParticles();
    };

    const initParticles = () => {
      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      
      // Dynamic density based on screen size
      const count = Math.min(Math.floor((width * height) / 10000), 100);
      particles = [];

      const colors = ['#22d3ee', '#6c63ff', '#a855f7']; // Cyan, purple, violet

      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.4, // Slow, elegant drifting
          vy: (Math.random() - 0.5) * 0.4,
          radius: Math.random() * 2 + 1.2,
          color: colors[Math.floor(Math.random() * colors.length)],
          alpha: Math.random() * 0.4 + 0.2
        });
      }
    };

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;

      ctx.clearRect(0, 0, width, height);

      // Decelerate scroll speed smoothly (inertia decay)
      scrollSpeedRef.current *= 0.93;
      const scrollForce = scrollSpeedRef.current;
      const isWarping = Math.abs(scrollForce) > 0.75;

      // 1. Update and Draw Particles
      particles.forEach((p) => {
        // Move particle coordinates. Vertical movement integrates scroll force
        const speedY = p.vy - scrollForce; 
        p.x += p.vx;
        p.y += speedY;

        // Wrap boundaries smoothly so space remains infinite during travel
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        // Mouse magnetic pull (only active when not in extreme warp flight)
        if (mouseRef.current.active && Math.abs(scrollForce) < 4) {
          const dx = mouseRef.current.x - p.x;
          const dy = mouseRef.current.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < 180) {
            const force = (180 - dist) / 180;
            p.x += (dx / dist) * force * 0.4;
            p.y += (dy / dist) * force * 0.4;
          }
        }

        ctx.beginPath();
        
        if (isWarping) {
          // RENDER HIGH-TECH WARP STREAKS
          const streakLength = scrollForce * 3.5;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - p.vx * 1.5, p.y - streakLength);
          ctx.strokeStyle = p.color;
          ctx.lineWidth = p.radius * (1 + Math.abs(scrollForce) * 0.04);
          ctx.globalAlpha = Math.min(p.alpha * (1 + Math.abs(scrollForce) * 0.08), 0.8);
          ctx.stroke();
        } else {
          // RENDER STANDARD GLOWING NEURAL NODES
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = p.alpha;
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 3;
          ctx.fill();
          ctx.shadowBlur = 0; // Reset shadow for CPU efficiency
        }
      });

      // 2. Draw Neural Connections (Lines between nearby particles - fade out when warping)
      if (Math.abs(scrollForce) < 5) {
        const meshFactor = (5 - Math.abs(scrollForce)) / 5; // Fades out grid connections cleanly on speed
        ctx.lineWidth = 0.75;
        
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const p1 = particles[i];
            const p2 = particles[j];

            const dx = p1.x - p2.x;
            const dy = p1.y - p2.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 100) {
              const alpha = ((100 - dist) / 100) * 0.12 * meshFactor;
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              
              const grad = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y);
              grad.addColorStop(0, p1.color);
              grad.addColorStop(1, p2.color);

              ctx.strokeStyle = grad;
              ctx.globalAlpha = alpha;
              ctx.stroke();
            }
          }
        }
      }

      // 3. Draw Lines Connecting Mouse to nearby particles
      if (mouseRef.current.active && Math.abs(scrollForce) < 3) {
        particles.forEach((p) => {
          const dx = mouseRef.current.x - p.x;
          const dy = mouseRef.current.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 150) {
            const alpha = ((150 - dist) / 150) * 0.18;
            ctx.beginPath();
            ctx.moveTo(mouseRef.current.x, mouseRef.current.y);
            ctx.lineTo(p.x, p.y);
            ctx.strokeStyle = '#22d3ee';
            ctx.globalAlpha = alpha;
            ctx.stroke();
          }
        });
      }

      ctx.globalAlpha = 1.0;
      animationFrameId = requestAnimationFrame(draw);
    };

    // Tracking scroll velocity
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const diff = currentScrollY - lastScrollYRef.current;
      scrollSpeedRef.current = diff * 0.22; // Scale scroll physics factor
      lastScrollYRef.current = currentScrollY;
    };

    // Listeners for mouse tracking
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    const handleMouseEnter = () => {
      mouseRef.current.active = true;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    // Initialize and run
    lastScrollYRef.current = window.scrollY;
    handleResize();
    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-10"
      style={{ mixBlendMode: 'screen' }}
    />
  );
}

import React, { useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useLocation } from "react-router-dom";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  opacity: number;
}

const ParticleCanvas: React.FC<{ theme: string }> = ({ theme }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<Particle[]>([]);
  const requestRef = useRef<number>(0);

  const config = useMemo(() => {
    switch (theme) {
      case "home":
        return { count: 40, speed: 0.2, size: [1, 3], color: "rgba(255, 184, 0, 0.4)", link: true };
      case "services":
        return { count: 60, speed: 0.5, size: [1, 2], color: "rgba(255, 255, 255, 0.2)", link: true };
      case "insights":
        return { count: 80, speed: 0.3, size: [0.5, 1.5], color: "rgba(255, 102, 0, 0.3)", link: false };
      case "lab":
        return { count: 120, speed: 0.1, size: [0.5, 1], color: "rgba(255, 184, 0, 0.2)", link: false };
      default:
        return { count: 30, speed: 0.2, size: [1, 2], color: "rgba(255, 255, 255, 0.1)", link: true };
    }
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init();
    };

    const init = () => {
      particles.current = Array.from({ length: config.count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * config.speed,
        vy: (Math.random() - 0.5) * config.speed,
        size: Math.random() * (config.size[1] - config.size[0]) + config.size[0],
        color: config.color,
        opacity: Math.random() * 0.5 + 0.2,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const p = particles.current;
      for (let i = 0; i < p.length; i++) {
        const part = p[i];
        ctx.beginPath();
        ctx.arc(part.x, part.y, part.size, 0, Math.PI * 2);
        ctx.fillStyle = part.color;
        ctx.globalAlpha = part.opacity;
        ctx.fill();

        part.x += part.vx;
        part.y += part.vy;

        if (part.x < 0 || part.x > canvas.width) part.vx *= -1;
        if (part.y < 0 || part.y > canvas.height) part.vy *= -1;

        if (config.link) {
          for (let j = i + 1; j < p.length; j++) {
            const part2 = p[j];
            const dx = part.x - part2.x;
            const dy = part.y - part2.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 150) {
              ctx.beginPath();
              ctx.moveTo(part.x, part.y);
              ctx.lineTo(part2.x, part2.y);
              ctx.strokeStyle = config.color;
              ctx.globalAlpha = (1 - dist / 150) * 0.2;
              ctx.stroke();
            }
          }
        }
      }
      requestRef.current = requestAnimationFrame(draw);
    };

    window.addEventListener("resize", resize);
    resize();
    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(requestRef.current);
    };
  }, [config]);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-40" />;
};

const ThemeElements: React.FC<{ theme: string }> = ({ theme }) => {
  switch (theme) {
    case "home":
      return (
        <>
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              x: [0, 50, 0],
              y: [0, -30, 0]
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute top-[-10%] right-[-5%] w-[800px] h-[800px] bg-brand-yellow/5 blur-[150px] rounded-full"
          />
          <motion.div
            animate={{ 
              scale: [1, 1.1, 1],
              x: [0, -40, 0],
              y: [0, 60, 0]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] bg-brand-saffron/5 blur-[120px] rounded-full"
          />
        </>
      );
    case "services":
      return (
        <div className="absolute inset-0 opacity-[0.03]" style={{ 
          backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '100px 100px'
        }} />
      );
    case "insights":
      return (
        <div className="absolute inset-0 opacity-[0.03]" style={{ 
          backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }} />
      );
    case "lab":
      return (
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-yellow/10 to-transparent" />
          <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-brand-yellow/10 to-transparent" />
        </div>
      );
    default:
      return null;
  }
};

export const DynamicBackground: React.FC<{ variant?: number }> = () => {
  const location = useLocation();
  
  const theme = useMemo(() => {
    const path = location.pathname;
    if (path === "/") return "home";
    if (path.startsWith("/services")) return "services";
    if (path === "/news") return "insights";
    if (path === "/visibility-lab") return "lab";
    return "default";
  }, [location.pathname]);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-brand-black">
      <AnimatePresence mode="wait">
        <motion.div
          key={theme}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
        >
          <ThemeElements theme={theme} />
          <ParticleCanvas theme={theme} />
        </motion.div>
      </AnimatePresence>
      
      {/* Noise Texture */}
      <div className="absolute inset-0 opacity-[0.015] mix-blend-overlay pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </div>
  );
};


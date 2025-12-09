import React, { useRef, useState, useEffect } from 'react';
import { motion, Variants, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { Github, Linkedin, Mail, MapPin, Download, ArrowDown, Terminal } from 'lucide-react';
import { RESUME_DATA } from '../constants';
import { TextReveal } from './TextReveal';

const ConstellationEffect = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const particles: { x: number; y: number; vx: number; vy: number; size: number }[] = [];
    const particleCount = width < 768 ? 40 : 80;
    const connectionDistance = 150;
    const mouseDistance = 200;

    let mouse = { x: -1000, y: -1000 };

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 1,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Update and draw particles
      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;

        // Bounce off edges
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Mouse interaction
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < mouseDistance) {
          const forceDirectionX = dx / dist;
          const forceDirectionY = dy / dist;
          const force = (mouseDistance - dist) / mouseDistance;
          // Gentle repel
          p.vx -= forceDirectionX * force * 0.05;
          p.vy -= forceDirectionY * force * 0.05;
        }

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = document.documentElement.classList.contains('dark') ? 'rgba(139, 92, 246, 0.5)' : 'rgba(139, 92, 246, 0.3)';
        ctx.fill();

        // Draw connections
        for (let j = i; j < particles.length; j++) {
          const p2 = particles[j];
          const dx2 = p.x - p2.x;
          const dy2 = p.y - p2.y;
          const dist2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);

          if (dist2 < connectionDistance) {
            ctx.beginPath();
            ctx.strokeStyle = document.documentElement.classList.contains('dark') 
              ? `rgba(139, 92, 246, ${1 - dist2 / connectionDistance})` 
              : `rgba(139, 92, 246, ${(1 - dist2 / connectionDistance) * 0.5})`;
            ctx.lineWidth = 1;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      });

      requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY + window.scrollY; // Adjust for scroll if canvas is absolute
    };

    // Since Hero is relative and canvas is absolute inside, we use page coordinates but need to offset
    // Actually, mousemove on window gives client coordinates. 
    // Let's attach listener to window.
    const handleWindowMouseMove = (e: MouseEvent) => {
       const rect = canvas.getBoundingClientRect();
       mouse.x = e.clientX - rect.left;
       mouse.y = e.clientY - rect.top;
    }

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleWindowMouseMove);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleWindowMouseMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none opacity-50 dark:opacity-40" />;
};

export const Hero = () => {
  const ref = useRef(null);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  
  const indicatorOpacity = useTransform(scrollY, [0, 100], [1, 0]);
  const indicatorPointerEvents = useTransform(scrollY, (y) => y > 50 ? 'none' : 'auto');

  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 2.5 // Wait for preloader
      }
    }
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 30, filter: "blur(10px)" },
    show: { 
      opacity: 1, 
      y: 0,
      filter: "blur(0px)",
      transition: { type: "spring", stiffness: 50 }
    }
  };

  return (
    <section 
      ref={ref}
      id="home" 
      className="min-h-screen flex flex-col items-center justify-center pt-20 relative overflow-hidden bg-zinc-50 dark:bg-dark-bg"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.4] dark:opacity-[0.07] pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-zinc-50 dark:to-dark-bg pointer-events-none" />
      
      <ConstellationEffect />

      <motion.div 
        style={{ y: y1 }}
        className="absolute top-20 right-0 -mr-20 -mt-20 w-96 h-96 bg-gradient-to-br from-primary-500/20 to-secondary-500/20 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-screen animate-blob opacity-70" 
      />
      <motion.div 
        style={{ y: y2 }}
        className="absolute bottom-20 left-0 -ml-20 -mb-20 w-80 h-80 bg-gradient-to-tr from-violet-500/20 to-fuchsia-500/20 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-screen animate-blob animation-delay-2000 opacity-70" 
      />
      
      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 pb-32"
      >
        <motion.div 
          variants={item} 
          whileHover={{ scale: 1.05 }}
          className="inline-flex items-center gap-2 px-4 py-2 mb-8 text-xs font-bold tracking-wider text-primary-600 dark:text-primary-300 uppercase bg-white/50 dark:bg-zinc-800/50 backdrop-blur-md border border-zinc-200 dark:border-zinc-700 rounded-full shadow-lg cursor-pointer hover:shadow-primary-500/20 transition-all"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
          </span>
          Available for New Projects
        </motion.div>
        
        <div className="mb-6">
           <motion.div variants={item} className="text-xl sm:text-2xl font-mono text-primary-500 mb-2 font-normal">
             Hi, I'm
           </motion.div>
           <motion.div variants={item} className="relative">
             <h1 className="text-5xl sm:text-7xl md:text-8xl font-extrabold tracking-tight text-zinc-900 dark:text-white relative z-10 hover:skew-x-2 transition-transform duration-300">
               <span className="inline-block bg-clip-text text-transparent bg-gradient-to-r from-zinc-900 via-primary-500 via-secondary-500 to-zinc-900 dark:from-white dark:via-primary-400 dark:via-secondary-400 dark:to-white bg-[length:200%_auto] animate-gradient-x pb-2">
                 {RESUME_DATA.name}
               </span>
             </h1>
             {/* Glitch Shadow Effect */}
             <div className="absolute top-0 left-0 w-full text-5xl sm:text-7xl md:text-8xl font-extrabold tracking-tight text-primary-500/20 dark:text-primary-500/20 blur-[2px] animate-pulse pointer-events-none" style={{ transform: 'translate(4px, 4px)' }}>
               {RESUME_DATA.name}
             </div>
           </motion.div>
        </div>

        <motion.div variants={item} className="mb-10 relative inline-block group">
           <div className="absolute -inset-1 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg blur opacity-25 group-hover:opacity-60 transition duration-500"></div>
           <div className="relative px-6 py-3 bg-white dark:bg-dark-card rounded-lg border border-zinc-200 dark:border-zinc-800 flex items-center gap-3">
             <Terminal className="text-primary-500 animate-pulse" size={24} />
             <TextReveal className="text-xl sm:text-2xl text-zinc-600 dark:text-zinc-300 font-mono font-bold">
               {RESUME_DATA.title}
             </TextReveal>
           </div>
        </motion.div>
        
        <motion.div variants={item} className="flex flex-wrap justify-center gap-6 text-zinc-600 dark:text-zinc-400 mb-12">
          <a href={`mailto:${RESUME_DATA.contact.email}`} className="flex items-center gap-2 hover:text-primary-500 transition-colors group">
            <motion.div 
              whileHover={{ rotate: 360, backgroundColor: "rgba(139, 92, 246, 0.2)" }}
              transition={{ duration: 0.5 }}
              className="p-2 bg-zinc-100 dark:bg-zinc-800 rounded-full text-zinc-900 dark:text-white"
            >
              <Mail size={18} />
            </motion.div>
            {RESUME_DATA.contact.email}
          </a>
          <div className="flex items-center gap-2 group">
            <motion.div 
               animate={{ y: [0, -5, 0] }}
               transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
               className="p-2 bg-zinc-100 dark:bg-zinc-800 rounded-full text-zinc-900 dark:text-white"
            >
              <MapPin size={18} />
            </motion.div>
            {RESUME_DATA.contact.location}
          </div>
        </motion.div>

        <motion.div variants={item} className="flex flex-wrap justify-center gap-4">
          <motion.a 
            href={RESUME_DATA.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-8 py-4 bg-zinc-900 text-white rounded-xl hover:bg-zinc-800 transition-all shadow-xl shadow-zinc-900/20 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100 font-medium relative overflow-hidden group"
          >
             <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            <Github size={20} className="relative z-10" />
            <span className="relative z-10">GitHub</span>
          </motion.a>
          <motion.a 
            href={RESUME_DATA.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-8 py-4 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-all shadow-xl shadow-primary-600/30 font-medium relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-black/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            <Linkedin size={20} className="relative z-10" />
            <span className="relative z-10">LinkedIn</span>
          </motion.a>
          <motion.button 
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-8 py-4 border border-zinc-200 dark:border-zinc-700 rounded-xl hover:border-primary-500 dark:hover:border-primary-500 hover:text-primary-600 dark:hover:text-primary-400 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm transition-all font-medium"
          >
            <Download size={20} />
            CV
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Scroll Down Indicator */}
      <motion.div 
        style={{ opacity: indicatorOpacity, pointerEvents: indicatorPointerEvents }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer z-20 w-full text-center"
        onClick={() => {
          document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
        }}
      >
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-zinc-400 dark:text-zinc-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors"
        >
          <span className="text-[10px] uppercase tracking-[0.2em] font-bold">Scroll Down</span>
          <ArrowDown size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
};
import React, { useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { RESUME_DATA } from '../constants';
import { ExternalLink, Github, Code, ArrowRight } from 'lucide-react';
import { TextReveal } from './TextReveal';

const CodeWindow = ({ isHovered }: { isHovered: boolean }) => {
  return (
    <div className="w-full h-32 bg-zinc-900 rounded-t-xl border-b border-zinc-800 p-4 font-mono text-xs flex flex-col gap-2 relative overflow-hidden select-none">
      <div className="flex gap-1.5 mb-2 opacity-50">
        <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
        <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
      </div>
      <div className="text-zinc-500">
        <span className="text-purple-400">~/project</span> <span className="text-zinc-600">git:(</span><span className="text-red-400">main</span><span className="text-zinc-600">)</span>
      </div>
      <div className="text-zinc-300 flex items-center">
        <span className="text-green-400 mr-2">$</span>
        {isHovered ? (
          <motion.span
            initial={{ width: 0 }}
            animate={{ width: "auto" }}
            transition={{ duration: 0.8, ease: "linear" }}
            className="overflow-hidden whitespace-nowrap inline-block border-r-2 border-zinc-500 pr-1"
          >
            npm run deploy
          </motion.span>
        ) : (
          <span className="text-zinc-500">ls -la</span>
        )}
      </div>
      {isHovered && (
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ delay: 1 }}
           className="text-emerald-400 mt-1"
        >
          &gt; Build success! (2.4s)
        </motion.div>
      )}
    </div>
  )
}

const ProjectCard = ({ project, index }: { project: any, index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      x.set(e.clientX - rect.left);
      y.set(e.clientY - rect.top);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative h-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Animated Moving Border Gradient */}
      <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-primary-500 via-secondary-500 to-primary-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm animate-border-beam" />
      
      <motion.div 
        ref={ref}
        onMouseMove={handleMouseMove}
        whileHover={{ y: -8, rotateX: 2, rotateY: 2 }}
        className="relative h-full bg-white dark:bg-dark-card rounded-2xl overflow-hidden border border-zinc-200 dark:border-dark-border flex flex-col z-10 transition-colors transform-gpu"
      >
        {/* Spotlight Overlay */}
        <motion.div
          className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition duration-300 group-hover:opacity-100"
          style={{
            background: useMotionTemplate`
              radial-gradient(
                650px circle at ${x}px ${y}px,
                rgba(139, 92, 246, 0.1),
                transparent 80%
              )
            `,
          }}
        />
        
        {/* Mini Code Window Header */}
        <CodeWindow isHovered={isHovered} />

        <div className="relative p-8 pt-6 flex flex-col z-20 flex-grow">
          <div className="flex justify-between items-start mb-4">
             <h3 className="text-2xl font-bold text-zinc-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
              {project.title}
            </h3>
            <div className="flex gap-2">
              <a href={RESUME_DATA.contact.github} className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors text-zinc-500 dark:text-zinc-400 hover:text-primary-500 dark:hover:text-primary-400" title="View Code">
                <Github size={18} />
              </a>
              <button className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors text-zinc-500 dark:text-zinc-400 hover:text-primary-500 dark:hover:text-primary-400" title="Live Demo">
                <ExternalLink size={18} />
              </button>
            </div>
          </div>

          <p className="text-zinc-600 dark:text-zinc-400 mb-6 leading-relaxed text-sm">
            {project.description[0]}
          </p>

          <div className="mt-auto space-y-4">
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t: string, i: number) => (
                <motion.span 
                  key={i} 
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i + 0.2 }}
                  className="text-xs font-mono px-2 py-1 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 group-hover:border-primary-500/30 transition-colors"
                >
                  {t}
                </motion.span>
              ))}
            </div>
            
            <div className="pt-2 flex items-center text-sm font-bold text-primary-600 dark:text-primary-400 opacity-0 group-hover:opacity-100 transition-all transform translate-x-[-10px] group-hover:translate-x-0 duration-300">
              View Project <ArrowRight size={16} className="ml-1" />
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-zinc-50 dark:bg-dark-bg relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-primary-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-secondary-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-2 text-primary-600 dark:text-primary-400 font-mono mb-4">
            <Code size={16} />
            <span>PORTFOLIO</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-white mb-6">
            <TextReveal>Featured Projects</TextReveal>
          </h2>
          <p className="max-w-2xl mx-auto text-zinc-600 dark:text-zinc-400 text-lg">
            A collection of robust full-stack applications showcasing microservices, AI integration, and scalable architecture.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {RESUME_DATA.projects.map((project, idx) => (
            <ProjectCard key={idx} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};
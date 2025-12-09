import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { RESUME_DATA } from '../constants';
import { Code2, Database, Globe, Cpu, Server, Box } from 'lucide-react';
import { TextReveal } from './TextReveal';

const icons = {
  "Languages": Code2,
  "Technologies": Server,
  "Concepts & Tools": Box
};

const SkillCard = ({ category, idx }: { category: any, idx: number }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 500, damping: 100 });
  const mouseY = useSpring(y, { stiffness: 500, damping: 100 });

  const rotateX = useTransform(mouseY, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseXFromCenter = e.clientX - rect.left - width / 2;
    const mouseYFromCenter = e.clientY - rect.top - height / 2;
    x.set(mouseXFromCenter / width);
    y.set(mouseYFromCenter / height);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const Icon = icons[category.category as keyof typeof icons] || Database;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: idx * 0.1 }}
      style={{
        perspective: 1000,
      }}
      className="h-full"
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="h-full bg-white dark:bg-dark-card p-8 rounded-3xl border border-zinc-200 dark:border-dark-border relative group overflow-hidden"
      >
        <div 
          style={{ transform: "translateZ(50px)" }}
          className="absolute -right-10 -top-10 text-zinc-100 dark:text-zinc-800 opacity-50 group-hover:scale-110 transition-transform duration-500"
        >
          <Icon size={180} strokeWidth={1} />
        </div>

        <div style={{ transform: "translateZ(20px)" }} className="relative z-10">
          <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-2xl flex items-center justify-center mb-6 text-primary-600 dark:text-primary-400 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-primary-500/20">
            <Icon size={24} />
          </div>
          
          <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-6 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
            {category.category}
          </h3>
          
          <div className="flex flex-wrap gap-2">
            {category.skills.map((skill: string, sIdx: number) => (
              <motion.span 
                key={sIdx}
                whileHover={{ scale: 1.1, y: -2 }}
                className="px-3 py-1.5 text-sm font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 rounded-lg border border-zinc-200 dark:border-zinc-700 hover:border-primary-500 dark:hover:border-primary-500 hover:text-primary-600 dark:hover:text-primary-400 transition-all cursor-default shadow-sm hover:shadow-md"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-white dark:bg-dark-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-2 text-primary-600 dark:text-primary-400 font-mono mb-4">
            <Cpu size={16} />
            <span>TECHNOLOGIES</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-white mb-6">
            <TextReveal>Technical Arsenal</TextReveal>
          </h2>
          <p className="max-w-2xl mx-auto text-zinc-600 dark:text-zinc-400 text-lg">
             A comprehensive suite of tools and technologies I leverage to build scalable, high-performance solutions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {RESUME_DATA.skills.map((category, idx) => (
            <SkillCard key={idx} category={category} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};
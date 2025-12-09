import React from 'react';
import { motion } from 'framer-motion';
import { RESUME_DATA } from '../constants';
import { Briefcase, Calendar, MapPin, Target } from 'lucide-react';
import { TextReveal } from './TextReveal';

export const Experience = () => {
  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-zinc-50 dark:bg-dark-bg">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
           <div className="flex items-center justify-center gap-2 text-primary-600 dark:text-primary-400 font-mono mb-4">
            <Target size={16} />
            <span>CAREER PATH</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-white">
            <TextReveal>Professional Experience</TextReveal>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Vertical line with gradient drawing animation */}
          <motion.div 
            initial={{ height: 0 }}
            whileInView={{ height: '100%' }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 top-0 bg-gradient-to-b from-primary-500 via-secondary-500 to-transparent w-0.5 rounded-full opacity-30 dark:opacity-50"
          ></motion.div>

          <div className="space-y-16">
            {RESUME_DATA.experience.map((job, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  idx % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Horizontal Connector Beam (Desktop only) */}
                <motion.div 
                   initial={{ width: 0, opacity: 0 }}
                   whileInView={{ width: '2rem', opacity: 1 }}
                   viewport={{ once: true }}
                   transition={{ delay: 0.5, duration: 0.5 }}
                   className={`absolute top-8 h-[2px] bg-gradient-to-r from-primary-500 to-transparent ${idx % 2 === 0 ? 'left-[50%] -translate-x-full origin-right' : 'left-[50%] origin-left'} hidden md:block w-8 z-0`}
                   style={{ 
                     [idx % 2 === 0 ? 'marginRight' : 'marginLeft']: '2px' // offset for dot
                   }}
                />

                {/* Timeline Dot */}
                <div className="absolute left-[-4px] md:left-1/2 transform -translate-x-1/2 mt-1.5 md:mt-8 z-10 flex items-center justify-center">
                   {/* Breathing Glow */}
                   <motion.div
                     animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0.5, 0.2] }}
                     transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                     className="absolute w-12 h-12 bg-primary-500/50 rounded-full blur-xl"
                   />
                  <motion.div 
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    className="w-5 h-5 bg-primary-500 rounded-full border-4 border-white dark:border-dark-bg relative z-20 shadow-lg"
                  >
                    <div className="absolute inset-0 bg-white dark:bg-primary-300 rounded-full animate-ping opacity-75"></div>
                  </motion.div>
                </div>

                {/* Content Card */}
                <div className="ml-8 md:ml-0 md:w-1/2 relative">
                   <motion.div 
                     whileHover={{ y: -5 }}
                     className={`p-8 bg-white dark:bg-dark-card rounded-2xl shadow-sm border border-zinc-200 dark:border-dark-border hover:shadow-xl hover:shadow-primary-500/10 hover:border-primary-500/30 transition-all duration-300 group ${
                       idx % 2 === 0 ? 'md:mr-10' : 'md:ml-10'
                     }`}
                   >
                    <div className="flex flex-col gap-3 mb-6">
                      <h3 className="text-2xl font-bold text-zinc-900 dark:text-white group-hover:text-primary-500 transition-colors">{job.role}</h3>
                      <div className="flex items-center gap-2 text-lg font-semibold text-zinc-700 dark:text-zinc-300">
                        <Briefcase size={18} className="text-primary-500" />
                        {job.company}
                      </div>
                      
                      <div className="flex flex-wrap gap-4 text-sm font-mono text-zinc-500 dark:text-zinc-400 mt-2">
                        <div className="flex items-center gap-1.5 bg-zinc-100 dark:bg-zinc-800 px-3 py-1 rounded-full">
                          <Calendar size={14} />
                          {job.date}
                        </div>
                        <div className="flex items-center gap-1.5 bg-zinc-100 dark:bg-zinc-800 px-3 py-1 rounded-full">
                          <MapPin size={14} />
                          {job.location}
                        </div>
                      </div>
                    </div>
                    
                    <ul className="space-y-4">
                      {job.description.map((desc, dIdx) => (
                        <motion.li 
                          key={dIdx} 
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.2 + (dIdx * 0.1), duration: 0.5 }}
                          className="text-zinc-600 dark:text-zinc-400 flex gap-3 leading-relaxed"
                        >
                          <span className="text-secondary-500 mt-1.5 text-lg">›</span>
                          <span>{desc}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                </div>
                
                {/* Empty space for the other side */}
                <div className="hidden md:block md:w-1/2"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
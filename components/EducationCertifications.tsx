import React from 'react';
import { motion } from 'framer-motion';
import { RESUME_DATA } from '../constants';
import { GraduationCap, Award, Calendar, MapPin, Sparkles } from 'lucide-react';
import { TextReveal } from './TextReveal';

export const EducationCertifications = () => {
  return (
    <section id="education" className="py-24 relative bg-white dark:bg-dark-bg overflow-hidden">
      {/* Floating Background Icons */}
      <motion.div 
        animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 left-10 text-zinc-100 dark:text-zinc-800 pointer-events-none opacity-50"
      >
        <GraduationCap size={200} />
      </motion.div>
      <motion.div 
        animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-20 right-10 text-zinc-100 dark:text-zinc-800 pointer-events-none opacity-50"
      >
        <Award size={180} />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Education Column */}
          <div>
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="mb-10 flex items-center gap-4"
            >
              <div className="p-3 bg-primary-100 dark:bg-primary-900/30 rounded-2xl text-primary-600 dark:text-primary-400">
                <GraduationCap size={32} />
              </div>
              <h2 className="text-3xl font-bold text-zinc-900 dark:text-white">
                <TextReveal>Education</TextReveal>
              </h2>
            </motion.div>

            <div className="space-y-8">
              {RESUME_DATA.education.map((edu, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  whileHover={{ x: 10 }}
                  className="bg-zinc-50 dark:bg-dark-card p-8 rounded-3xl border border-zinc-200 dark:border-dark-border relative overflow-hidden group"
                >
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <GraduationCap size={100} />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2 relative z-10">{edu.institution}</h3>
                  <div className="text-lg text-primary-600 dark:text-primary-400 font-medium mb-4 relative z-10">{edu.degree}</div>
                  
                  <div className="flex flex-wrap gap-4 text-sm text-zinc-500 dark:text-zinc-400 mb-6 relative z-10 font-mono">
                    <div className="flex items-center gap-1">
                      <Calendar size={14} />
                      {edu.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin size={14} />
                      {edu.location}
                    </div>
                  </div>

                  <ul className="space-y-2 relative z-10">
                    {edu.details.map((detail, dIdx) => (
                      <li key={dIdx} className="text-zinc-600 dark:text-zinc-300 flex gap-2">
                        <span className="text-primary-500">•</span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications Column */}
          <div>
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="mb-10 flex items-center gap-4"
            >
              <div className="p-3 bg-secondary-100 dark:bg-secondary-900/30 rounded-2xl text-secondary-600 dark:text-secondary-400">
                <Award size={32} />
              </div>
              <h2 className="text-3xl font-bold text-zinc-900 dark:text-white">
                <TextReveal>Certifications</TextReveal>
              </h2>
            </motion.div>

            <div className="space-y-6">
              {RESUME_DATA.certifications.map((cert, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02, rotate: 1 }}
                  className="bg-white dark:bg-dark-card p-6 rounded-2xl border border-zinc-200 dark:border-dark-border shadow-sm hover:shadow-xl hover:border-secondary-500/50 transition-all duration-300 group cursor-default"
                >
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-lg font-bold text-zinc-900 dark:text-white group-hover:text-secondary-500 transition-colors">{cert.name}</h3>
                    <Sparkles className="text-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity" size={20} />
                  </div>
                  <span className="inline-block px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-xs font-mono text-zinc-500 dark:text-zinc-400 mb-3">
                    {cert.issuer}
                  </span>
                  <p className="text-sm text-zinc-600 dark:text-zinc-300">{cert.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
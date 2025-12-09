import React, { useState, useEffect } from 'react';
import { RESUME_DATA } from '../constants';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Footer = () => {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const checkScrollTop = () => {
      if (!showScroll && window.scrollY > 400) {
        setShowScroll(true);
      } else if (showScroll && window.scrollY <= 400) {
        setShowScroll(false);
      }
    };

    window.addEventListener('scroll', checkScrollTop);
    return () => {
      window.removeEventListener('scroll', checkScrollTop);
    };
  }, [showScroll]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-zinc-950 text-zinc-300 py-12 relative border-t border-zinc-900">
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.05]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">{RESUME_DATA.name}</h2>
            <p className="text-zinc-500 font-mono">{RESUME_DATA.title}</p>
          </div>

          <div className="flex gap-6">
            <motion.a 
              whileHover={{ y: -5, color: '#8b5cf6' }} 
              href={RESUME_DATA.contact.github} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-zinc-400 transition-colors"
            >
              <Github size={24} />
            </motion.a>
            <motion.a 
              whileHover={{ y: -5, color: '#0ea5e9' }} 
              href={RESUME_DATA.contact.linkedin} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-zinc-400 transition-colors"
            >
              <Linkedin size={24} />
            </motion.a>
            <motion.a 
              whileHover={{ y: -5, color: '#f472b6' }} 
              href={`mailto:${RESUME_DATA.contact.email}`} 
              className="text-zinc-400 transition-colors"
            >
              <Mail size={24} />
            </motion.a>
          </div>
        </div>

        <div className="border-t border-zinc-900 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-zinc-600">
          <p>© {new Date().getFullYear()} All rights reserved.</p>
          <p className="flex items-center gap-2">
            Built with <span className="text-zinc-400">React</span> & <span className="text-zinc-400">Tailwind</span>
          </p>
        </div>
      </div>

      <AnimatePresence>
        {showScroll && (
          <motion.button 
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            className="absolute right-8 top-0 transform -translate-y-1/2 p-4 bg-primary-600 hover:bg-primary-500 text-white rounded-full shadow-lg shadow-primary-600/30 transition-all z-20"
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
};
import React from 'react';
import { motion } from 'framer-motion';
import { SKILLS } from '../constants';

const Skills: React.FC = () => {
  return (
    <section
      id="skills"
      className="py-32 bg-background dark:bg-primary text-primary dark:text-white relative overflow-hidden transition-colors duration-500"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between md:items-end mb-16 md:mb-20 gap-6 md:gap-8">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-12 bg-secondary" />
              <span className="text-secondary font-bold tracking-[0.2em] uppercase text-sm">
                What I Work With
              </span>
            </div>
            <h2 className="font-serif text-5xl sm:text-6xl md:text-8xl font-black leading-none text-primary dark:text-white">
              Skills<span className="text-secondary">.</span>
            </h2>
          </div>
          <p className="max-w-md text-gray-600 dark:text-gray-400 text-base md:text-lg leading-relaxed text-left md:text-right font-medium">
            The full stack I lean on to design, ship, and operate platform-grade systems end-to-end.
          </p>
        </div>

        {/* Brutalist Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {SKILLS.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -8, x: -4 }}
                className="group relative bg-white dark:bg-primary border-2 border-primary dark:border-white/30 rounded-2xl p-7 flex flex-col justify-between min-h-[280px] transition-shadow duration-300 shadow-[6px_6px_0px_0px_rgba(45,49,66,1)] dark:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.6)] hover:shadow-[10px_10px_0px_0px_#EF8354] dark:hover:shadow-[10px_10px_0px_0px_#EF8354]"
              >
                {/* Top */}
                <div className="flex justify-between items-start">
                  <span className="font-mono text-lg font-bold text-gray-300 dark:text-gray-600 group-hover:text-secondary transition-colors">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="p-3 rounded-full bg-background dark:bg-white/10 group-hover:bg-secondary group-hover:text-white transition-colors duration-300">
                    <Icon size={22} strokeWidth={2} />
                  </div>
                </div>

                {/* Title */}
                <div className="mt-6">
                  <h3 className="font-serif text-xl md:text-2xl font-bold mb-5 leading-tight group-hover:text-secondary transition-colors">
                    {skill.category}
                  </h3>

                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-2">
                    {skill.items.map((item) => (
                      <span
                        key={item}
                        className="px-3 py-1.5 bg-background dark:bg-white/10 border border-gray-200 dark:border-white/10 rounded-full text-xs font-semibold text-primary dark:text-white transition-colors"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom */}
                <div className="mt-6 pt-5 border-t border-gray-100 dark:border-white/10 text-[11px] font-bold uppercase tracking-wider text-gray-400 group-hover:text-secondary transition-colors">
                  {skill.items.length} technologies
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Skills;

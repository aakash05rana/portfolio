import React from 'react';
import { motion } from 'framer-motion';
import { ACHIEVEMENTS } from '../constants';

const Achievements: React.FC = () => {
  return (
    <section
      id="achievements"
      className="py-12 md:py-14 bg-background dark:bg-primary text-primary dark:text-white transition-colors duration-500"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8 md:mb-10">
          <div className="h-px w-12 bg-secondary" />
          <span className="text-secondary font-bold tracking-[0.2em] uppercase text-sm">
            Recognition
          </span>
        </div>

        {/* Strip */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {ACHIEVEMENTS.map((a, i) => {
            const Icon = a.icon;
            return (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="group flex items-start gap-4 p-5 rounded-2xl border border-primary/10 dark:border-white/10 hover:border-secondary/60 dark:hover:border-secondary/60 transition-colors"
              >
                <div className="p-2.5 rounded-xl bg-secondary/10 border border-secondary/20 group-hover:bg-secondary group-hover:border-secondary transition-colors shrink-0">
                  <Icon size={18} className="text-secondary group-hover:text-white transition-colors" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-serif text-base md:text-lg font-bold leading-tight mb-1">
                    {a.title}
                  </h3>
                  <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                    {a.detail}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Achievements;

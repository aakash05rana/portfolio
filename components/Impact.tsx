import React from 'react';
import { motion } from 'framer-motion';
import { IMPACT_STATS } from '../constants';

const Impact: React.FC = () => {
  return (
    <section
      id="impact"
      className="relative py-14 md:py-16 bg-background dark:bg-primary text-primary dark:text-white transition-colors duration-500 overflow-hidden"
    >
      {/* Subtle grid backdrop */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.04] dark:opacity-[0.08] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
        }}
      />

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-12 md:mb-16 gap-6 md:gap-8">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-12 bg-secondary" />
              <span className="text-secondary font-bold tracking-[0.2em] uppercase text-sm">
                Selected Impact
              </span>
            </div>
            <h2 className="font-serif text-5xl sm:text-6xl md:text-8xl font-black leading-none">
              Numbers<span className="text-secondary">.</span>
            </h2>
          </div>
          <p className="max-w-md text-gray-600 dark:text-gray-400 text-base md:text-lg leading-relaxed font-medium md:text-right">
            Uptime sustained, traffic served, incidents resolved before customers notice.
          </p>
        </div>

        {/* Stat grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {IMPACT_STATS.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: i * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -8 }}
                className="group relative p-7 md:p-8 rounded-3xl bg-white dark:bg-white/5 border border-primary/10 dark:border-white/10 backdrop-blur-sm transition-shadow duration-500 hover:shadow-2xl hover:shadow-secondary/15"
              >
                {/* Accent line */}
                <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-secondary/40 to-transparent group-hover:via-secondary transition-colors" />

                <div className="flex items-start justify-between mb-7">
                  <motion.div
                    whileHover={{ rotate: 8 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                    className="p-3 rounded-2xl bg-secondary/10 border border-secondary/20 group-hover:bg-secondary group-hover:border-secondary transition-colors duration-300"
                  >
                    <Icon size={22} className="text-secondary group-hover:text-white transition-colors" />
                  </motion.div>
                  <span className="font-mono text-xs text-gray-400 uppercase tracking-widest">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>

                <div className="font-serif font-black leading-none tracking-tight mb-4 flex items-baseline flex-wrap gap-x-1 min-w-0">
                  <span className="text-4xl sm:text-5xl md:text-6xl">{stat.value}</span>
                  <span className="text-secondary text-xl md:text-2xl font-bold">{stat.suffix}</span>
                </div>

                <h3 className="font-serif text-lg md:text-xl font-bold mb-3">
                  {stat.label}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                  {stat.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Impact;

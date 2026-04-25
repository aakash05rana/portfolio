import React from 'react';
import { SKILLS } from '../constants';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-32 bg-background dark:bg-primary text-primary dark:text-white relative overflow-hidden transition-colors duration-500">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-12 bg-secondary" />
              <span className="text-secondary font-bold tracking-[0.2em] uppercase text-sm">
                What I Work With
              </span>
            </div>
            <h2 className="font-serif text-6xl md:text-8xl font-black leading-none text-primary dark:text-white">
              Skills<span className="text-secondary">.</span>
            </h2>
          </div>
          <p className="max-w-md text-gray-600 dark:text-gray-400 text-lg leading-relaxed text-left md:text-right font-medium">
            Technologies and tools I use to build scalable, production-grade systems.
          </p>
        </div>

        {/* Brutalist Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SKILLS.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div
                key={skill.id}
                className="group relative bg-white dark:bg-primary border-2 border-primary dark:border-white rounded-2xl p-8 flex flex-col justify-between min-h-[320px] transition-all duration-300 hover:-translate-y-2 hover:-translate-x-2 shadow-[8px_8px_0px_0px_rgba(45,49,66,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,1)] hover:shadow-[12px_12px_0px_0px_#EF8354] dark:hover:shadow-[12px_12px_0px_0px_#EF8354]"
              >
                {/* Top */}
                <div className="flex justify-between items-start">
                  <span className="font-mono text-xl font-bold text-gray-300 dark:text-gray-600 group-hover:text-secondary transition-colors">
                    0{index + 1}
                  </span>
                  <div className="p-3 rounded-full bg-background dark:bg-white/10 group-hover:bg-secondary group-hover:text-white transition-colors duration-300">
                    <Icon size={24} strokeWidth={2} />
                  </div>
                </div>

                {/* Title */}
                <div>
                  <h3 className="font-serif text-2xl md:text-3xl font-bold mb-6 leading-tight group-hover:text-secondary transition-colors">
                    {skill.category}
                  </h3>

                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-2">
                    {skill.items.map((item) => (
                      <span
                        key={item}
                        className="px-4 py-2 bg-background dark:bg-white/10 border border-gray-200 dark:border-white/10 rounded-full text-sm font-semibold text-primary dark:text-white transition-colors"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom */}
                <div className="mt-6 pt-6 border-t border-gray-100 dark:border-white/10 text-sm font-bold uppercase tracking-wider text-gray-400 group-hover:text-secondary transition-colors">
                  {skill.items.length} technologies
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Skills;

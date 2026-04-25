import React, { useState } from 'react';
import { Plus, Minus, ArrowUpRight, Sparkles } from 'lucide-react';
import { EXPERIENCE } from '../constants';
import ProjectDetailView, { type ProjectDetailData } from './ProjectDetailView';

const Experience: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(EXPERIENCE[0].id);
  const [detailData, setDetailData] = useState<ProjectDetailData | null>(null);

  const toggleOpen = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  /* Build the unified detail payload from a CompanyProject */
  const openProjectDetail = (projName: string) => {
    for (const exp of EXPERIENCE) {
      if (!exp.projects) continue;
      const proj = exp.projects.find(p => p.name === projName);
      if (!proj) continue;
      const d = proj.details;

      /* Build metrics from the highlight badges */
      const metrics: { label: string; value: string }[] = [];
      // Extract any numbers from highlights for metrics
      proj.highlights.forEach(h => {
        const match = h.match(/(\d+[\w+/]*\+?\s*[\w/]*)/);
        if (match) metrics.push({ label: h.replace(match[0], '').trim(), value: match[0].trim() });
      });

      setDetailData({
        title: proj.name,
        subtitle: d.title,
        description: d.description,
        type: exp.company,
        pillars: d.pillars,
        highlights: d.highlights,
        technologies: d.technologies,
        metrics: metrics.length >= 2 ? metrics : undefined,
      });
      return;
    }
  };

  return (
    <section id="experience" className="py-14 md:py-16 bg-background dark:bg-primary text-primary dark:text-white transition-colors duration-500">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 md:mb-12 border-b border-gray-300 dark:border-white/10 pb-6 transition-colors">
          <h2 className="font-serif text-6xl md:text-8xl font-black leading-none text-primary dark:text-white">
            Journey<span className="text-secondary">.</span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 font-medium mt-4 md:mt-0 max-w-sm text-right">
            A timeline of impactful roles, engineering depth, and strategic growth.
          </p>
        </div>

        {/* Accordion */}
        <div className="flex flex-col">
          {EXPERIENCE.map((job, index) => {
            const isOpen = openId === job.id;

            return (
              <div
                key={job.id}
                className="group border-b border-gray-300 dark:border-white/10 last:border-0 transition-colors"
              >
                <button
                  onClick={() => toggleOpen(job.id)}
                  className="w-full py-12 flex flex-col md:flex-row items-start md:items-center justify-between text-left group-hover:bg-white dark:group-hover:bg-white/5 transition-colors duration-500 px-4 -mx-4 rounded-3xl"
                >
                  {/* Left */}
                  <div className="flex items-start md:items-center gap-6 md:gap-16 w-full md:w-auto">
                    <span className="font-mono text-xl text-gray-400 group-hover:text-secondary transition-colors pt-2 md:pt-0">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className={`font-serif text-3xl md:text-5xl font-bold transition-colors duration-300 ${isOpen ? 'text-secondary' : 'text-primary dark:text-white group-hover:text-primary/80 dark:group-hover:text-white/80'}`}>
                        {job.role}
                      </h3>
                      <p className="text-lg text-gray-500 dark:text-gray-400 mt-2 font-medium flex items-center gap-2">
                        {job.company}
                        {isOpen && <ArrowUpRight size={16} className="text-secondary" />}
                      </p>
                    </div>
                  </div>

                  {/* Right */}
                  <div className="flex items-center justify-between w-full md:w-auto gap-8 mt-8 md:mt-0 pl-12 md:pl-0">
                    <span className="font-mono text-sm text-gray-500 uppercase tracking-wider">{job.period}</span>
                    <div className={`w-14 h-14 rounded-full border border-gray-300 dark:border-white/20 flex items-center justify-center transition-all duration-300 ${isOpen ? 'bg-primary dark:bg-white border-primary dark:border-white text-white dark:text-primary rotate-180' : 'bg-transparent text-primary dark:text-white group-hover:border-primary dark:group-hover:border-white group-hover:bg-primary/5 dark:group-hover:bg-white/5'}`}>
                      {isOpen ? <Minus size={24} /> : <Plus size={24} />}
                    </div>
                  </div>
                </button>

                {/* Expanded Content */}
                <div
                  className={`grid overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] ${
                    isOpen ? 'grid-rows-[1fr] opacity-100 pb-12' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden pl-0 md:pl-[calc(4rem+2rem)] pr-0 md:pr-32">
                    <div className="pt-6 border-l-2 border-secondary/20 pl-8 ml-2 md:ml-0">

                      <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl mb-8">
                        {job.description}
                      </p>

                      {/* ── Project Cards (clickable → opens detail view) ── */}
                      {job.projects && (
                        <div className="grid md:grid-cols-3 gap-4 mb-8">
                          {job.projects.map((proj) => {
                            const ProjIcon = proj.icon;
                            return (
                              <button
                                key={proj.name}
                                onClick={(e) => { e.stopPropagation(); openProjectDetail(proj.name); }}
                                className="group/card text-left bg-white dark:bg-white/5 border-2 border-gray-200 dark:border-white/10 rounded-2xl p-6 transition-all duration-300 hover:border-secondary hover:-translate-y-2 hover:-translate-x-1 hover:shadow-[8px_8px_0px_0px_#EF8354] cursor-pointer relative overflow-hidden"
                              >
                                {/* Shimmer overlay on hover */}
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-secondary/5 to-transparent translate-x-[-100%] group-hover/card:translate-x-[100%] transition-transform duration-700 pointer-events-none" />

                                <div className="relative z-10">
                                  <div className="flex items-center gap-3 mb-3">
                                    <div className="p-2.5 rounded-xl bg-secondary/10 border border-secondary/20 group-hover/card:bg-secondary group-hover/card:border-secondary transition-all duration-300">
                                      <ProjIcon size={20} className="text-secondary group-hover/card:text-white transition-colors" />
                                    </div>
                                    <h4 className="font-serif text-lg font-bold group-hover/card:text-secondary transition-colors">{proj.name}</h4>
                                  </div>
                                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 leading-relaxed">
                                    {proj.summary}
                                  </p>
                                  <div className="flex flex-wrap gap-2 mb-5">
                                    {proj.highlights.map((h) => (
                                      <span key={h} className="px-3 py-1 bg-background dark:bg-white/10 rounded-full text-xs font-semibold">
                                        {h}
                                      </span>
                                    ))}
                                  </div>
                                  <div className="flex items-center gap-2 text-sm font-bold text-secondary">
                                    <Sparkles size={16} className="group-hover/card:animate-spin-slow" />
                                    Explore Project
                                    <ArrowUpRight size={16} className="group-hover/card:translate-x-1 group-hover/card:-translate-y-1 transition-transform" />
                                  </div>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {/* Achievements (for Coding Ninjas) */}
                      {job.achievements && (
                        <ul className="space-y-4 mb-8">
                          {job.achievements.map((ach, i) => (
                            <li key={i} className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl flex gap-3">
                              <span className="text-secondary font-bold mt-1">—</span>
                              {ach}
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Skills Badges */}
                      {job.skills && (
                        <div className="flex flex-wrap gap-3">
                          {job.skills.map((skill) => (
                            <span key={skill} className="px-5 py-2 bg-white dark:bg-white/10 border border-gray-200 dark:border-white/10 rounded-full text-sm font-bold text-primary dark:text-white shadow-sm tracking-wide">
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}

                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* ── Project Detail View ── */}
      {detailData && (
        <ProjectDetailView
          data={detailData}
          onClose={() => setDetailData(null)}
        />
      )}
    </section>
  );
};

export default Experience;

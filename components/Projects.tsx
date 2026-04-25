import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, ExternalLink, Sparkles } from 'lucide-react';
import { PROJECTS } from '../constants';
import ProjectDetailView, { type ProjectDetailData } from './ProjectDetailView';
import Tilt from './Tilt';

const Projects: React.FC = () => {
  const [detailData, setDetailData] = useState<ProjectDetailData | null>(null);

  const openDetail = (projectId: string) => {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project) return;

    setDetailData({
      title: project.title,
      subtitle: project.type,
      description: project.longDescription,
      type: project.type,
      highlights: project.highlights,
      technologies: project.technologies,
      link: project.link,
      github: project.github,
    });
  };

  return (
    <section
      id="projects"
      className="py-14 md:py-16 bg-background dark:bg-primary text-primary dark:text-white relative overflow-hidden transition-colors duration-500"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between md:items-end mb-12 md:mb-16 gap-6 md:gap-8">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-12 bg-secondary" />
              <span className="text-secondary font-bold tracking-[0.2em] uppercase text-sm">
                Featured Work
              </span>
            </div>
            <h2 className="font-serif text-5xl sm:text-6xl md:text-8xl font-black leading-none text-primary dark:text-white">
              Projects<span className="text-secondary">.</span>
            </h2>
          </div>
          <p className="max-w-md text-gray-600 dark:text-gray-400 text-base md:text-lg leading-relaxed text-left md:text-right font-medium">
            Selected work spanning open-source platform demos, AI tooling, and real-time backends.
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.7,
                delay: index * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <Tilt
                max={6}
                scale={1.012}
                className="cursor-pointer h-full"
              >
                <div
                  onClick={() => openDetail(project.id)}
                  className="group relative bg-white dark:bg-primary border-2 border-primary dark:border-white/30 rounded-2xl p-7 md:p-8 transition-shadow duration-300 shadow-[8px_8px_0px_0px_rgba(45,49,66,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.6)] hover:shadow-[12px_12px_0px_0px_#EF8354] dark:hover:shadow-[12px_12px_0px_0px_#EF8354] overflow-hidden h-full flex flex-col"
                >
                  {/* Shimmer overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-secondary/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 pointer-events-none" />

                  <div className="relative z-10 flex flex-col h-full">
                    {/* Top */}
                    <div className="flex justify-between items-start mb-5">
                      <span className="font-mono text-lg font-bold text-gray-300 dark:text-gray-600 group-hover:text-secondary transition-colors">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="px-3 py-1 bg-secondary/10 border border-secondary/20 rounded-full text-[10px] font-bold text-secondary uppercase tracking-wider">
                        {project.type}
                      </span>
                    </div>

                    {/* Content */}
                    <h3 className="font-serif text-2xl md:text-3xl font-bold mb-3 leading-tight group-hover:text-secondary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-6 flex-1">
                      {project.description}
                    </p>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-background dark:bg-white/10 border border-gray-200 dark:border-white/10 rounded-full text-xs font-semibold"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="px-3 py-1 text-xs font-semibold text-secondary">
                          +{project.technologies.length - 4} more
                        </span>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="mt-auto pt-5 border-t border-gray-100 dark:border-white/10 flex items-center gap-4 flex-wrap">
                      <span className="text-sm font-bold text-secondary flex items-center gap-2">
                        <Sparkles size={16} className="group-hover:animate-spin-slow" />
                        Explore
                        <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </span>

                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="text-sm font-bold text-gray-400 hover:text-secondary transition-colors flex items-center gap-1 ml-auto"
                        >
                          <ExternalLink size={14} /> Live
                        </a>
                      )}

                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="text-sm font-bold text-gray-400 hover:text-secondary transition-colors flex items-center gap-1"
                        >
                          <Github size={14} /> Code
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </Tilt>
            </motion.div>
          ))}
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

export default Projects;

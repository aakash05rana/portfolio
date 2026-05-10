import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { WRITING } from '../constants';

const Writing: React.FC = () => {
  return (
    <section
      id="writing"
      className="py-12 md:py-14 bg-background dark:bg-primary text-primary dark:text-white transition-colors duration-500"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8 md:mb-10">
          <div className="h-px w-12 bg-secondary" />
          <span className="text-secondary font-bold tracking-[0.2em] uppercase text-sm">
            Writing
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-5 md:gap-6">
          {WRITING.map((post, i) => {
            const Icon = post.icon;
            return (
              <motion.a
                key={post.href}
                href={post.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col gap-4 p-6 md:p-7 rounded-2xl border border-primary/10 dark:border-white/10 hover:border-secondary/60 dark:hover:border-secondary/60 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="p-2.5 rounded-xl bg-secondary/10 border border-secondary/20 group-hover:bg-secondary group-hover:border-secondary transition-colors shrink-0">
                    <Icon size={18} className="text-secondary group-hover:text-white transition-colors" />
                  </div>
                  <ArrowUpRight
                    size={20}
                    className="text-gray-400 group-hover:text-secondary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wider font-semibold">
                    <span>{post.publication}</span>
                    <span className="opacity-50">·</span>
                    <span>{post.date}</span>
                  </div>
                  <h3 className="font-serif text-lg md:text-xl font-bold leading-tight mb-2 group-hover:text-secondary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-sm md:text-base text-gray-500 dark:text-gray-400 leading-relaxed">
                    {post.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 mt-auto pt-2">
                  {post.tags.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2.5 py-1 rounded-full bg-primary/5 dark:bg-white/5 text-primary/70 dark:text-white/70 border border-primary/10 dark:border-white/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Writing;

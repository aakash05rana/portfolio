import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, ArrowUpRight, Mail } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';

const CONTACTS = [
  {
    label: 'GitHub',
    handle: '@aakash05rana',
    href: SOCIAL_LINKS.github,
    Icon: Github,
  },
  {
    label: 'LinkedIn',
    handle: '@aakash05rana',
    href: SOCIAL_LINKS.linkedin,
    Icon: Linkedin,
  },
  {
    label: 'X / Twitter',
    handle: '@aakash05rana',
    href: SOCIAL_LINKS.twitter,
    Icon: Twitter,
  },
];

const Footer: React.FC = () => {
  return (
    <footer className="relative bg-primary dark:bg-primary text-white pt-20 md:pt-24 pb-10 rounded-t-[3rem] border-t border-white/5 dark:border-white/5 transition-colors duration-500 overflow-hidden">
      {/* Soft glow accents */}
      <div
        aria-hidden
        className="absolute top-[-20%] left-[10%] w-[500px] h-[500px] bg-secondary/15 rounded-full blur-3xl pointer-events-none"
      />
      <div
        aria-hidden
        className="absolute -bottom-1/3 right-[10%] w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-6 relative">

        {/* Top row: portrait + headline */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 mb-16 md:mb-20 items-center">
          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-3 flex justify-start"
          >
            <div className="relative">
              {/* Spinning ring */}
              <motion.div
                aria-hidden
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-2 rounded-full"
                style={{
                  background:
                    'conic-gradient(from 0deg, transparent 30%, #EF8354 50%, transparent 70%)',
                  filter: 'blur(2px)',
                }}
              />
              <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden ring-4 ring-white/10 shadow-2xl shadow-secondary/30">
                <img
                  src="/aakash_profile.jpeg"
                  alt="Aakash Rana"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              {/* Status dot */}
              <span className="absolute bottom-3 right-3 w-5 h-5 bg-green-400 rounded-full border-4 border-primary dark:border-black">
                <span className="absolute inset-0 bg-green-400 rounded-full animate-ping opacity-60" />
              </span>
            </div>
          </motion.div>

          {/* Headline + CTA */}
          <div className="lg:col-span-9">
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-4xl md:text-6xl font-bold leading-tight mb-6"
            >
              Let&apos;s build something{' '}
              <span className="bg-gradient-to-r from-secondary via-orange-400 to-secondary bg-clip-text text-transparent italic">
                remarkable
              </span>{' '}
              together.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="text-gray-300 text-base md:text-lg max-w-2xl mb-8 leading-relaxed"
            >
              Open to senior backend, platform, or authorization-focused roles —
              especially remote teams shipping multi-tenant SaaS, AI infrastructure,
              or developer tooling.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="flex flex-wrap items-center gap-4"
            >
              <a
                href={SOCIAL_LINKS.email}
                className="group inline-flex items-center gap-2 px-7 py-4 bg-white text-primary rounded-full font-bold text-base hover:bg-secondary hover:text-white transition-all duration-300 hover:shadow-2xl hover:shadow-secondary/40 hover:-translate-y-1"
              >
                <Mail size={18} />
                Get in touch
                <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-7 py-4 border border-white/20 rounded-full font-bold text-base text-white hover:border-white hover:bg-white/5 transition-all duration-300 hover:-translate-y-1"
              >
                Download résumé
                <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            </motion.div>
          </div>
        </div>

        {/* Email row */}
        <div className="pt-10 mb-10 border-t border-white/10">
          <a
            href={SOCIAL_LINKS.email}
            className="group inline-flex items-baseline gap-3 hover:text-secondary transition-colors"
          >
            <span className="font-serif text-3xl md:text-5xl font-bold tracking-tight">
              aakash05rana@gmail.com
            </span>
            <ArrowUpRight
              size={28}
              className="text-gray-500 group-hover:text-secondary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all shrink-0"
            />
          </a>
          <div className="text-gray-400 mt-3 text-sm md:text-base font-medium">
            Gurugram, India · Open to US/UK remote
          </div>
        </div>

        {/* Contact cards (replaces tiny icon buttons) */}
        <div className="grid sm:grid-cols-3 gap-3 md:gap-4 mb-12">
          {CONTACTS.map(({ label, handle, href, Icon }, i) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
              className="group flex items-center justify-between p-5 md:p-6 rounded-2xl border border-white/10 hover:border-secondary hover:bg-white/[0.04] transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 group-hover:bg-secondary group-hover:border-secondary transition-colors">
                  <Icon size={18} className="text-white group-hover:text-white transition-colors" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold mb-1">
                    {label}
                  </div>
                  <div className="font-mono text-sm md:text-base text-white">
                    {handle}
                  </div>
                </div>
              </div>
              <ArrowUpRight
                size={20}
                className="text-gray-500 group-hover:text-secondary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all shrink-0"
              />
            </motion.a>
          ))}
        </div>

        <div className="border-t border-white/10 pt-8 text-sm text-gray-500">
          &copy; {new Date().getFullYear()} Aakash Rana
        </div>
      </div>
    </footer>
  );
};

export default Footer;

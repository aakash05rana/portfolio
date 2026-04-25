import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, ArrowUpRight, MapPin, Mail } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="relative bg-primary dark:bg-black text-white pt-24 pb-12 rounded-t-[3rem] transition-colors duration-500 overflow-hidden">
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

        {/* Contact details */}
        <div className="grid md:grid-cols-2 gap-10 mb-16 pt-10 border-t border-white/10">
          <div className="space-y-3">
            <a
              href={SOCIAL_LINKS.email}
              className="block text-2xl md:text-3xl font-serif hover:text-secondary transition-colors"
            >
              aakash05rana@gmail.com
            </a>
            <div className="flex items-center gap-2 text-gray-400">
              <MapPin size={16} />
              <span>Gurugram, India · Open to US/UK remote</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-5 md:justify-end">
            {[
              { href: SOCIAL_LINKS.github,   Icon: Github,   label: 'GitHub' },
              { href: SOCIAL_LINKS.linkedin, Icon: Linkedin, label: 'LinkedIn' },
              { href: SOCIAL_LINKS.twitter,  Icon: Twitter,  label: 'Twitter' },
            ].map(({ href, Icon, label }) => (
              <motion.a
                key={label}
                whileHover={{ y: -3, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="p-3 rounded-full border border-white/10 hover:border-secondary hover:text-secondary transition-colors"
              >
                <Icon size={22} />
              </motion.a>
            ))}
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 gap-3">
          <p>&copy; {new Date().getFullYear()} Aakash Rana. All rights reserved.</p>
          <p>Built with React, Vite, Tailwind &amp; framer-motion.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

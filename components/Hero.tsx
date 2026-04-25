import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { Github, Linkedin, Twitter, Mail, Sparkles, ArrowRight } from 'lucide-react';
import { SOCIAL_LINKS, HERO_TITLES, HERO_INTRO, HERO_STATS } from '../constants';
import CountUp from './CountUp';

const Hero: React.FC = () => {
  const [titleIdx, setTitleIdx] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollY } = useScroll();
  const heroBgY = useTransform(scrollY, [0, 600], [0, 80]);
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0.4]);

  // Mouse-following orb
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const orbX = useSpring(mx, { stiffness: 60, damping: 22, mass: 1.5 });
  const orbY = useSpring(my, { stiffness: 60, damping: 22, mass: 1.5 });

  useEffect(() => {
    const t = setInterval(() => {
      setTitleIdx((i) => (i + 1) % HERO_TITLES.length);
    }, 2400);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const rect = sectionRef.current?.getBoundingClientRect();
      if (!rect) return;
      mx.set(e.clientX - rect.left);
      my.set(e.clientY - rect.top);
    };
    const el = sectionRef.current;
    el?.addEventListener('mousemove', onMove);
    return () => el?.removeEventListener('mousemove', onMove);
  }, [mx, my]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative min-h-screen flex items-center pt-32 pb-24 overflow-hidden bg-background dark:bg-primary transition-colors duration-500"
    >
      {/* Decorative blobs (parallax) */}
      <motion.div
        style={{ y: heroBgY, opacity: heroOpacity }}
        aria-hidden
        className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-secondary/10 dark:bg-secondary/15 rounded-full blur-3xl pointer-events-none"
      />
      <motion.div
        style={{ y: heroBgY, opacity: heroOpacity }}
        aria-hidden
        className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-100/60 dark:bg-blue-900/20 rounded-full blur-3xl pointer-events-none"
      />

      {/* Mouse-following gradient orb */}
      <motion.div
        aria-hidden
        style={{ x: orbX, y: orbY, translateX: '-50%', translateY: '-50%' }}
        className="hidden md:block absolute pointer-events-none w-[420px] h-[420px] rounded-full bg-secondary/20 dark:bg-secondary/15 blur-[120px] mix-blend-screen"
      />

      {/* Subtle dotted grid */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.05] dark:opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(currentColor 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage: 'radial-gradient(ellipse at top, black 25%, transparent 70%)',
          WebkitMaskImage: 'radial-gradient(ellipse at top, black 25%, transparent 70%)',
        }}
      />

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 w-full relative z-10 flex flex-col gap-14 md:gap-16">

        {/* Top: Split Layout */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-start">

          {/* Left: Headline */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-white/10 border border-gray-100 dark:border-white/10 rounded-full shadow-sm mb-8 backdrop-blur-sm"
            >
              <span className="relative flex w-2 h-2">
                <span className="absolute inline-flex w-full h-full bg-secondary rounded-full opacity-60 animate-ping" />
                <span className="relative inline-flex w-2 h-2 bg-secondary rounded-full" />
              </span>
              <motion.span
                key={titleIdx}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="text-xs font-bold tracking-widest uppercase text-primary dark:text-white"
              >
                {HERO_TITLES[titleIdx]}
              </motion.span>
            </motion.div>

            <h1 className="font-serif text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-black leading-[0.95] md:leading-[0.9] text-primary dark:text-white tracking-tighter">
              <motion.span
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                Engineering
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="block mt-2 italic font-light bg-gradient-to-r from-secondary via-secondary to-orange-400 bg-clip-text text-transparent"
              >
                at the platform layer.
              </motion.span>
            </h1>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.2, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 h-1 w-32 bg-gradient-to-r from-secondary to-transparent origin-left"
            />
          </div>

          {/* Right: Intro & Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-end h-full lg:pt-12 space-y-8"
          >
            <p className="text-lg sm:text-xl md:text-2xl text-gray-600 dark:text-gray-300 leading-relaxed font-medium">
              {HERO_INTRO}
            </p>

            <div className="flex flex-col sm:flex-row gap-5">
              <motion.a
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                href="#impact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('impact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group flex items-center justify-center gap-3 px-8 py-4 bg-primary dark:bg-white text-white dark:text-primary font-bold rounded-full hover:bg-secondary dark:hover:bg-secondary dark:hover:text-white transition-colors duration-300 shadow-lg shadow-primary/20 dark:shadow-white/10 hover:shadow-secondary/30"
              >
                <Sparkles size={20} className="group-hover:rotate-12 transition-transform" />
                See the impact
                <ArrowRight size={18} className="opacity-0 group-hover:opacity-100 -ml-2 group-hover:ml-0 transition-all" />
              </motion.a>

              <motion.a
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                href={SOCIAL_LINKS.email}
                className="group flex items-center justify-center gap-3 px-8 py-4 bg-white dark:bg-transparent border-2 border-primary/15 dark:border-white/20 text-primary dark:text-white font-bold rounded-full hover:border-primary dark:hover:border-white transition-colors duration-300"
              >
                <Mail size={20} className="group-hover:text-secondary transition-colors" />
                Let's talk
              </motion.a>
            </div>

            {/* Social */}
            <div className="flex items-center gap-8 pt-4">
              {[
                { href: SOCIAL_LINKS.github,   Icon: Github,   label: 'GitHub' },
                { href: SOCIAL_LINKS.linkedin, Icon: Linkedin, label: 'LinkedIn' },
                { href: SOCIAL_LINKS.twitter,  Icon: Twitter,  label: 'Twitter' },
                { href: SOCIAL_LINKS.email,    Icon: Mail,     label: 'Email' },
              ].map(({ href, Icon, label }) => (
                <motion.a
                  whileHover={{ y: -3, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-gray-400 hover:text-secondary dark:hover:text-secondary transition-colors"
                >
                  <Icon size={24} />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom: Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {HERO_STATS.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.7 + i * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -6, x: -4 }}
                className="group relative bg-white dark:bg-white/5 border-2 border-primary dark:border-white/20 rounded-2xl p-5 md:p-8 transition-shadow duration-300 shadow-[6px_6px_0px_0px_rgba(45,49,66,1)] dark:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.15)] hover:shadow-[10px_10px_0px_0px_#EF8354] dark:hover:shadow-[10px_10px_0px_0px_#EF8354]"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-gray-400 text-[10px] md:text-xs font-bold uppercase tracking-wider leading-tight">
                    {stat.label}
                  </span>
                  <Icon className="text-secondary shrink-0" size={20} />
                </div>
                <p className="text-4xl md:text-5xl font-black text-primary dark:text-white font-serif tracking-tight">
                  <CountUp to={stat.value} suffix={stat.suffix} />
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Hero;

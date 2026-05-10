import React, { useEffect, useState, useRef, useCallback } from 'react';
import { X, ChevronRight, ExternalLink, Github, ArrowDown, Layers, Zap, Shield, Cpu } from 'lucide-react';
import type { ProjectPillar } from '../types';

/* ─── Unified props: works for both Experience sub-projects & Featured projects ─── */
export interface ProjectDetailData {
  title: string;
  subtitle?: string;            // e.g. "Senior Platform Engineer"
  description: string;
  type?: string;                 // badge label like "AI/ML Project"
  pillars?: ProjectPillar[];     // architecture pillars (experience projects)
  highlights: string[];
  technologies: string[];
  link?: string;
  github?: string;
  metrics?: { label: string; value: string }[];
}

interface Props {
  data: ProjectDetailData;
  onClose: () => void;
}

/* ─── Pillar icons mapping ─── */
const PILLAR_ICONS = [Shield, Layers, Cpu, Zap];

/* ─── Animated Counter ─── */
const AnimatedValue: React.FC<{ value: string; delay: number; active: boolean }> = ({ value, delay, active }) => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (!active) return;
    const t = setTimeout(() => setShow(true), delay);
    return () => clearTimeout(t);
  }, [active, delay]);
  return (
    <span className={`inline-block transition-all duration-500 ${show ? 'opacity-100 translate-y-0 count-pulse' : 'opacity-0 translate-y-4'}`}>
      {value}
    </span>
  );
};

const ProjectDetailView: React.FC<Props> = ({ data, onClose }) => {
  const [active, setActive] = useState(false);
  const [visibleIds, setVisibleIds] = useState<Set<string>>(new Set());
  const panelRef = useRef<HTMLDivElement>(null);

  /* ── Entrance ── */
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setActive(true));
    });
    return () => { document.body.style.overflow = ''; };
  }, []);

  /* ── Stagger reveal via IntersectionObserver ──
   * Refs from children fire BEFORE the parent useEffect runs, so we can't
   * rely on observerRef being ready when child refs arrive. We collect all
   * pending elements in a Set and observe them once the observer is built.
   */
  const observerRef = useRef<IntersectionObserver | null>(null);
  const pendingElsRef = useRef<Set<HTMLElement>>(new Set());

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleIds((prev) => new Set(prev).add(entry.target.id));
          }
        });
      },
      { root: panelRef.current, threshold: 0.15 }
    );
    observerRef.current = obs;
    pendingElsRef.current.forEach((el) => obs.observe(el));
    pendingElsRef.current.clear();

    /* Safety net: if the observer somehow misses an element (e.g. it was
     * already inside the viewport at mount time and the browser fires no
     * intersection event), mark the hero items visible after a short delay
     * so the modal never appears empty. */
    const safety = window.setTimeout(() => {
      setVisibleIds((prev) => {
        if (prev.size > 0) return prev;
        const next = new Set(prev);
        if (panelRef.current) {
          panelRef.current
            .querySelectorAll<HTMLElement>('[id^="detail-"]')
            .forEach((el) => next.add(el.id));
        }
        return next;
      });
    }, 600);

    return () => {
      obs.disconnect();
      window.clearTimeout(safety);
    };
  }, []);

  const observeRef = useCallback((el: HTMLElement | null) => {
    if (!el) return;
    if (observerRef.current) {
      observerRef.current.observe(el);
    } else {
      pendingElsRef.current.add(el);
    }
  }, []);

  /* ── Close ── */
  const handleClose = () => {
    setActive(false);
    setTimeout(onClose, 500);
  };

  /* ── Esc key ── */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') handleClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const vis = (id: string) => visibleIds.has(id) ? 'visible' : '';

  return (
    <div
      className={`fixed inset-0 z-[200] detail-overlay ${active ? 'active' : ''}`}
      onClick={handleClose}
    >
      {/* Backdrop blur */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md" />

      {/* Panel */}
      <div
        ref={panelRef}
        className="detail-panel absolute inset-x-0 bottom-0 top-0 md:top-8 md:left-4 md:right-4 lg:left-8 lg:right-8 bg-white dark:bg-[#1a1d2e] md:rounded-t-3xl overflow-y-auto overflow-x-hidden"
        onClick={(e) => e.stopPropagation()}
      >

        {/* ─── Accent stripe top edge ─── */}
        <div className="h-1.5 accent-stripe w-full flex-shrink-0" />

        {/* ─── Sticky header / close bar ─── */}
        <div className="sticky top-0 z-30 bg-white/90 dark:bg-[#1a1d2e]/90 backdrop-blur-lg border-b border-gray-200/50 dark:border-white/10">
          <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              {data.type && (
                <span className="px-4 py-1.5 bg-secondary/10 border border-secondary/30 rounded-full text-xs font-bold text-secondary uppercase tracking-widest">
                  {data.type}
                </span>
              )}
              <span className="text-sm font-medium text-gray-400 dark:text-gray-500 hidden md:inline">
                {data.subtitle || data.title}
              </span>
            </div>
            <button
              onClick={handleClose}
              className="close-btn-detail w-12 h-12 rounded-full border-2 border-gray-300 dark:border-white/20 flex items-center justify-center text-primary dark:text-white hover:bg-secondary hover:border-secondary hover:text-white"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* ─── Hero Section ─── */}
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 pt-16 pb-12 md:pt-24 md:pb-20">
          <div
            id="detail-hero"
            ref={observeRef}
            className={`stagger-item ${vis('detail-hero')}`}
            style={{ transitionDelay: '100ms' }}
          >
            {data.subtitle && (
              <p className="text-secondary font-bold tracking-[0.15em] uppercase text-sm mb-4">
                {data.subtitle}
              </p>
            )}
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-black leading-[0.95] text-primary dark:text-white mb-8">
              {data.title}
              <span className="text-secondary">.</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-500 dark:text-gray-400 max-w-3xl leading-relaxed font-light">
              {data.description}
            </p>
          </div>

          {/* Links row */}
          {(data.link || data.github) && (
            <div
              id="detail-links"
              ref={observeRef}
              className={`stagger-item ${vis('detail-links')} flex flex-wrap gap-4 mt-10`}
              style={{ transitionDelay: '250ms' }}
            >
              {data.link && data.link !== 'private' && (
                <a
                  href={data.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link inline-flex items-center gap-3 px-8 py-4 bg-primary dark:bg-white text-white dark:text-primary font-bold rounded-full border-2 border-primary dark:border-white hover:bg-secondary hover:border-secondary hover:text-white dark:hover:bg-secondary dark:hover:border-secondary dark:hover:text-white transition-all duration-300 shadow-[4px_4px_0px_0px_rgba(45,49,66,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-[6px_6px_0px_0px_#EF8354] hover:-translate-y-0.5"
                >
                  <ExternalLink size={18} />
                  Visit Live
                </a>
              )}
              {data.github && data.github !== 'private-repository' && (
                <a
                  href={data.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link inline-flex items-center gap-3 px-8 py-4 bg-transparent text-primary dark:text-white font-bold rounded-full border-2 border-gray-300 dark:border-white/30 hover:border-secondary hover:text-secondary transition-all duration-300"
                >
                  <Github size={18} />
                  Source Code
                </a>
              )}
            </div>
          )}

          {/* Scroll indicator */}
          <div
            id="detail-scroll-hint"
            ref={observeRef}
            className={`stagger-item ${vis('detail-scroll-hint')} mt-16 flex flex-col items-center gap-2`}
            style={{ transitionDelay: '400ms' }}
          >
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-gray-400 dark:text-gray-500">Scroll to explore</span>
            <ArrowDown size={18} className="text-secondary scroll-indicator" />
          </div>
        </div>

        {/* ─── Divider ─── */}
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <div
            id="detail-divider-1"
            ref={observeRef}
            className={`accent-line ${vis('detail-divider-1')} h-0.5 bg-secondary/30 mb-20`}
          />
        </div>

        {/* ─── Metrics (if provided) ─── */}
        {data.metrics && data.metrics.length > 0 && (
          <div className="max-w-[1200px] mx-auto px-6 md:px-12 mb-24">
            <div className={`grid grid-cols-2 md:grid-cols-${Math.min(data.metrics.length, 4)} gap-6`}>
              {data.metrics.map((m, i) => (
                <div
                  key={m.label}
                  id={`detail-metric-${i}`}
                  ref={observeRef}
                  className={`stagger-item ${vis(`detail-metric-${i}`)} text-center p-8 bg-background dark:bg-white/5 border-2 border-primary/10 dark:border-white/10 rounded-2xl`}
                  style={{ transitionDelay: `${i * 100 + 100}ms` }}
                >
                  <div className="font-serif text-4xl md:text-5xl font-black text-secondary mb-2">
                    <AnimatedValue value={m.value} delay={i * 150 + 300} active={active} />
                  </div>
                  <div className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ─── Architecture Pillars ─── */}
        {data.pillars && data.pillars.length > 0 && (
          <div className="max-w-[1200px] mx-auto px-6 md:px-12 mb-24">
            <div
              id="detail-pillars-header"
              ref={observeRef}
              className={`stagger-item ${vis('detail-pillars-header')} mb-12`}
              style={{ transitionDelay: '100ms' }}
            >
              <div className="flex items-center gap-4 mb-3">
                <div className="h-px w-12 bg-secondary" />
                <span className="text-secondary font-bold tracking-[0.2em] uppercase text-xs">Deep Dive</span>
              </div>
              <h2 className="font-serif text-4xl md:text-5xl font-black text-primary dark:text-white">
                Architecture<span className="text-secondary">.</span>
              </h2>
            </div>

            <div className={`grid md:grid-cols-${Math.min(data.pillars.length, 3)} gap-6`}>
              {data.pillars.map((pillar, i) => {
                const PIcon = PILLAR_ICONS[i % PILLAR_ICONS.length];
                return (
                  <div
                    key={pillar.title}
                    id={`detail-pillar-${i}`}
                    ref={observeRef}
                    className={`pillar-card ${vis(`detail-pillar-${i}`)} group/pillar bg-white dark:bg-white/5 border-2 border-primary/10 dark:border-white/10 rounded-2xl p-8 hover:border-secondary/50 hover:shadow-[8px_8px_0px_0px_#EF8354] hover:-translate-y-1 hover:-translate-x-1 transition-all duration-300 cursor-default`}
                    style={{ transitionDelay: `${i * 150 + 200}ms` }}
                  >
                    {/* Pillar icon + title */}
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 rounded-xl bg-secondary/10 border border-secondary/20 flex items-center justify-center group-hover/pillar:bg-secondary group-hover/pillar:border-secondary transition-all duration-300">
                        <PIcon size={22} className="text-secondary group-hover/pillar:text-white transition-colors" />
                      </div>
                      <h3 className="font-serif text-xl font-bold text-primary dark:text-white">{pillar.title}</h3>
                    </div>

                    {/* Items */}
                    <ul className="space-y-4">
                      {pillar.items.map((item, j) => {
                        const [boldPart, ...rest] = item.split(':');
                        const hasColon = item.includes(':');
                        return (
                          <li
                            key={j}
                            id={`detail-pillar-${i}-item-${j}`}
                            ref={observeRef}
                            className={`highlight-item ${vis(`detail-pillar-${i}-item-${j}`)} text-sm text-gray-600 dark:text-gray-300 leading-relaxed flex gap-3`}
                            style={{ transitionDelay: `${j * 80 + i * 100 + 400}ms` }}
                          >
                            <ChevronRight size={16} className="text-secondary flex-shrink-0 mt-0.5" />
                            <span>
                              {hasColon ? (
                                <>
                                  <strong className="text-primary dark:text-white font-semibold">{boldPart}:</strong>
                                  {rest.join(':')}
                                </>
                              ) : item}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ─── Key Highlights ─── */}
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 mb-24">
          <div
            id="detail-highlights-header"
            ref={observeRef}
            className={`stagger-item ${vis('detail-highlights-header')} mb-12`}
            style={{ transitionDelay: '100ms' }}
          >
            <div className="flex items-center gap-4 mb-3">
              <div className="h-px w-12 bg-secondary" />
              <span className="text-secondary font-bold tracking-[0.2em] uppercase text-xs">Impact</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-black text-primary dark:text-white">
              Highlights<span className="text-secondary">.</span>
            </h2>
          </div>

          <div className="space-y-0">
            {data.highlights.map((hl, i) => (
              <div
                key={i}
                id={`detail-hl-${i}`}
                ref={observeRef}
                className={`highlight-item ${vis(`detail-hl-${i}`)} group/hl flex gap-6 items-start py-6 border-b border-gray-100 dark:border-white/5 last:border-0 hover:pl-4 transition-all duration-300`}
                style={{ transitionDelay: `${i * 80 + 150}ms` }}
              >
                <span className="font-mono text-lg font-bold text-secondary/40 group-hover/hl:text-secondary transition-colors pt-0.5 flex-shrink-0">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed group-hover/hl:text-primary dark:group-hover/hl:text-white transition-colors">
                  {hl}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ─── Divider ─── */}
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <div
            id="detail-divider-2"
            ref={observeRef}
            className={`accent-line ${vis('detail-divider-2')} h-0.5 bg-secondary/30 mb-20`}
          />
        </div>

        {/* ─── Tech Stack ─── */}
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 mb-24">
          <div
            id="detail-tech-header"
            ref={observeRef}
            className={`stagger-item ${vis('detail-tech-header')} mb-12`}
            style={{ transitionDelay: '100ms' }}
          >
            <div className="flex items-center gap-4 mb-3">
              <div className="h-px w-12 bg-secondary" />
              <span className="text-secondary font-bold tracking-[0.2em] uppercase text-xs">Stack</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-black text-primary dark:text-white">
              Technologies<span className="text-secondary">.</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            {data.technologies.map((tech, i) => (
              <span
                key={tech}
                id={`detail-tech-${i}`}
                ref={observeRef}
                className={`tech-badge-anim ${vis(`detail-tech-${i}`)} px-6 py-3 bg-white dark:bg-white/10 border-2 border-primary/10 dark:border-white/10 rounded-full text-sm font-bold text-primary dark:text-white shadow-sm hover:border-secondary hover:shadow-[4px_4px_0px_0px_#EF8354] hover:-translate-y-1 hover:-translate-x-0.5 transition-all duration-300 cursor-default`}
                style={{ transitionDelay: `${i * 50 + 150}ms` }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* ─── Bottom CTA / Back ─── */}
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 pb-20">
          <div
            id="detail-bottom"
            ref={observeRef}
            className={`stagger-item ${vis('detail-bottom')} flex flex-col md:flex-row items-center justify-between gap-8 pt-12 border-t-2 border-primary/10 dark:border-white/10`}
            style={{ transitionDelay: '100ms' }}
          >
            <div>
              <p className="font-serif text-2xl font-bold text-primary dark:text-white">
                Interested in the details?
              </p>
              <p className="text-gray-500 dark:text-gray-400 mt-1">Let's chat about the architecture and decisions behind this project.</p>
            </div>
            <div className="flex gap-4">
              <a
                href="mailto:aakash05rana@gmail.com"
                className="px-8 py-4 bg-secondary text-white font-bold rounded-full border-2 border-secondary hover:bg-secondary/90 transition-all shadow-[4px_4px_0px_0px_rgba(45,49,66,1)] hover:shadow-[6px_6px_0px_0px_rgba(45,49,66,1)] hover:-translate-y-0.5"
              >
                Get in Touch
              </a>
              <button
                onClick={handleClose}
                className="px-8 py-4 bg-transparent text-primary dark:text-white font-bold rounded-full border-2 border-gray-300 dark:border-white/20 hover:border-primary dark:hover:border-white transition-all"
              >
                Close
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProjectDetailView;

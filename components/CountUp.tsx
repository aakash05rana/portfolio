import React, { useEffect, useRef, useState } from 'react';

interface CountUpProps {
  to: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
  className?: string;
}

const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Format the running value. For targets >= 1000 we render in "K" units
// (e.g. 1000 -> "1K"), matching the design's compact display.
const format = (val: number, to: number): string => {
  if (to >= 1000) {
    const k = val / 1000;
    // Show one decimal while counting, drop it once we land on the target.
    return `${k.toFixed(val < to ? 1 : 0)}K`.replace('.0K', 'K');
  }
  return Math.round(val).toLocaleString();
};

const CountUp: React.FC<CountUpProps> = ({
  to,
  duration = 1.6,
  suffix = '',
  prefix = '',
  className = '',
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  // Initialise at the TARGET so the correct, final number is always on screen
  // even if the animation never runs (no IntersectionObserver, reduced motion,
  // element never scrolled into view, etc.).
  const [val, setVal] = useState<number>(to);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // Respect reduced-motion: snap to the final value, no animation.
    if (prefersReducedMotion()) {
      setVal(to);
      return;
    }

    let raf = 0;
    let started = false;

    const animateUp = () => {
      if (started) return;
      started = true;
      const start = performance.now();
      setVal(0);
      const tick = (now: number) => {
        const t = Math.min((now - start) / (duration * 1000), 1);
        // easeOutExpo — fast then settles.
        const eased = t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);
        if (t >= 1) {
          setVal(to); // guarantee the exact final value
        } else {
          setVal(to * eased);
          raf = requestAnimationFrame(tick);
        }
      };
      raf = requestAnimationFrame(tick);
    };

    // No IntersectionObserver support → just animate to the final value.
    if (typeof IntersectionObserver === 'undefined') {
      animateUp();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          animateUp();
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(node);

    // Safety net: if the observer never fires, re-assert the final value.
    const fallback = window.setTimeout(() => {
      if (!started) setVal(to);
    }, 2500);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
      clearTimeout(fallback);
    };
  }, [to, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {format(val, to)}
      {suffix}
    </span>
  );
};

export default CountUp;

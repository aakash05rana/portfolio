import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { GitBranch, Search, Sparkles, RefreshCw, Check, Clock } from 'lucide-react';

/**
 * A continuously-running visualization of a Temporal-style research workflow:
 *
 *                          ┌─ fetch_evidence ─┐
 *  question → decompose ───┼─ fetch_evidence ─┼─→ synthesize → answer
 *                          └─ fetch_evidence ─┘
 *
 * Each activity moves through queued → running → done. Once per outer cycle
 * one of the parallel evidence activities visibly retries. Loops forever.
 */

type Status = 'queued' | 'running' | 'retry' | 'done';

const TICK_MS = 1100;
const PHASES = 6; // decompose, parallel-1, parallel-2, synthesize, done-flash, reset

interface ActivityNode {
  id: string;
  label: string;
  Icon: typeof GitBranch;
  /** column position 0-4 */
  col: number;
  /** row offset for parallel activities (-1, 0, 1) */
  row: -1 | 0 | 1;
}

const ACTIVITIES: ActivityNode[] = [
  { id: 'decompose',  label: 'decompose',      Icon: GitBranch, col: 1, row: 0  },
  { id: 'evidence_a', label: 'fetch_evidence', Icon: Search,    col: 2, row: -1 },
  { id: 'evidence_b', label: 'fetch_evidence', Icon: Search,    col: 2, row: 0  },
  { id: 'evidence_c', label: 'fetch_evidence', Icon: Search,    col: 2, row: 1  },
  { id: 'synthesize', label: 'synthesize',     Icon: Sparkles,  col: 3, row: 0  },
];

// SVG geometry — viewBox is 1000 x 380, padded 60 each side
const COL_X = [120, 320, 540, 760, 940];
const ROW_Y = [110, 190, 270] as const; // top, middle, bottom

const BTN_W = 192;
const BTN_H = 56;

function statusFor(activity: ActivityNode, tick: number, retryActivity: string | null): Status {
  // tick → which phase of the workflow we're in
  // 0: decompose running
  // 1: decompose done, all evidence running
  // 2: evidence still running (parallel takes 2 ticks)
  // 3: evidence done, synthesize running
  // 4: all done (brief flash)
  // 5: reset (everything queued)
  if (tick === 5) return 'queued';

  if (activity.id === 'decompose') {
    if (tick === 0) return 'running';
    return 'done';
  }
  if (activity.id.startsWith('evidence')) {
    if (tick === 0) return 'queued';
    if (tick === 1 || tick === 2) {
      if (activity.id === retryActivity && tick === 2) return 'retry';
      return 'running';
    }
    return 'done';
  }
  if (activity.id === 'synthesize') {
    if (tick < 3) return 'queued';
    if (tick === 3) return 'running';
    return 'done';
  }
  return 'queued';
}

function nodeFor(id: string) {
  return ACTIVITIES.find(a => a.id === id)!;
}

function nodeCenter(node: ActivityNode): [number, number] {
  return [COL_X[node.col], ROW_Y[node.row + 1]];
}

const STATUS_STYLES: Record<Status, { ring: string; text: string; bg: string; icon: string }> = {
  queued:  { ring: 'stroke-gray-300 dark:stroke-white/15', text: 'text-gray-400 dark:text-gray-500', bg: 'fill-white dark:fill-white/5',     icon: 'text-gray-400 dark:text-gray-500' },
  running: { ring: 'stroke-secondary',                     text: 'text-secondary',                   bg: 'fill-secondary/10',                  icon: 'text-secondary' },
  retry:   { ring: 'stroke-red-500',                       text: 'text-red-500',                     bg: 'fill-red-500/10',                    icon: 'text-red-500' },
  done:    { ring: 'stroke-emerald-500 dark:stroke-emerald-400', text: 'text-emerald-600 dark:text-emerald-400', bg: 'fill-emerald-500/10', icon: 'text-emerald-600 dark:text-emerald-400' },
};

const WorkflowDemo: React.FC = () => {
  const [tick, setTick] = useState(0);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setTick(prev => {
        const next = (prev + 1) % PHASES;
        if (next === 0) setCycle(c => c + 1);
        return next;
      });
    }, TICK_MS);
    return () => clearInterval(id);
  }, []);

  // Pick a different evidence activity to retry every 2 cycles
  const retryActivity = cycle % 2 === 1 ? ['evidence_a', 'evidence_b', 'evidence_c'][cycle % 3] : null;

  // Edges defined as parent → child IDs
  const EDGES: Array<[string, string]> = [
    ['decompose', 'evidence_a'],
    ['decompose', 'evidence_b'],
    ['decompose', 'evidence_c'],
    ['evidence_a', 'synthesize'],
    ['evidence_b', 'synthesize'],
    ['evidence_c', 'synthesize'],
  ];

  return (
    <section
      id="workflow"
      className="relative py-16 md:py-20 bg-background dark:bg-primary text-primary dark:text-white transition-colors duration-500 overflow-hidden"
    >
      {/* Subtle grid backdrop */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.04] dark:opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 80%)',
        }}
      />

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-10 md:mb-14 gap-6 md:gap-8">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-12 bg-secondary" />
              <span className="text-secondary font-bold tracking-[0.2em] uppercase text-sm">
                Live · Workflow Sample
              </span>
            </div>
            <h2 className="font-serif text-5xl sm:text-6xl md:text-7xl font-black leading-[0.95]">
              In motion<span className="text-secondary">.</span>
            </h2>
          </div>
          <p className="max-w-md text-gray-600 dark:text-gray-400 text-base md:text-lg leading-relaxed font-medium md:text-right">
            A research agent decomposing, fetching evidence in parallel, retrying on flake, synthesizing. Pulled from{' '}
            <a
              href="https://github.com/aakash05rana/durable-llm-workflows"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary font-semibold hover:underline"
            >
              durable-llm-workflows
            </a>
            .
          </p>
        </div>

        {/* The visualization */}
        <div className="relative w-full">
          <svg
            viewBox="0 0 1000 380"
            className="w-full h-auto"
            role="img"
            aria-label="Animated research workflow: decompose, parallel evidence fetch, synthesize"
          >
            {/* Edges */}
            {EDGES.map(([fromId, toId]) => {
              const from = nodeFor(fromId);
              const to = nodeFor(toId);
              const [x1, y1] = nodeCenter(from);
              const [x2, y2] = nodeCenter(to);
              const fromS = statusFor(from, tick, retryActivity);
              const toS = statusFor(to, tick, retryActivity);

              // edge active = parent done AND child not queued
              const active =
                fromS === 'done' &&
                (toS === 'running' || toS === 'retry' || toS === 'done');

              const x1Edge = x1 + BTN_W / 2;
              const x2Edge = x2 - BTN_W / 2;
              const midX = (x1Edge + x2Edge) / 2;
              const path = `M ${x1Edge} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2Edge} ${y2}`;

              return (
                <g key={`${fromId}-${toId}`}>
                  <path
                    d={path}
                    fill="none"
                    className={
                      active
                        ? 'stroke-secondary'
                        : 'stroke-gray-300 dark:stroke-white/15'
                    }
                    strokeWidth={active ? 2.4 : 1.4}
                    strokeDasharray={active ? '0' : '4 4'}
                  />
                  {active && (
                    <motion.circle
                      r={5}
                      className="fill-secondary"
                      initial={{ offsetDistance: '0%' }}
                      animate={{ offsetDistance: '100%' }}
                      transition={{
                        duration: 0.9,
                        ease: 'easeInOut',
                      }}
                      style={{
                        offsetPath: `path('${path}')`,
                        offsetRotate: '0deg',
                      }}
                    />
                  )}
                </g>
              );
            })}

            {/* Activity nodes */}
            {ACTIVITIES.map((a) => {
              const [cx, cy] = nodeCenter(a);
              const status = statusFor(a, tick, retryActivity);
              const styles = STATUS_STYLES[status];

              return (
                <motion.g
                  key={a.id}
                  initial={false}
                  animate={{
                    scale: status === 'running' || status === 'retry' ? [1, 1.04, 1] : 1,
                  }}
                  transition={{
                    duration: 0.9,
                    repeat: status === 'running' || status === 'retry' ? Infinity : 0,
                    ease: 'easeInOut',
                  }}
                  style={{ originX: `${cx}px`, originY: `${cy}px` }}
                >
                  <rect
                    x={cx - BTN_W / 2}
                    y={cy - BTN_H / 2}
                    width={BTN_W}
                    height={BTN_H}
                    rx={14}
                    className={`${styles.bg} ${styles.ring}`}
                    strokeWidth={2}
                  />

                  {/* Status pulse ring when running */}
                  {(status === 'running' || status === 'retry') && (
                    <motion.rect
                      x={cx - BTN_W / 2}
                      y={cy - BTN_H / 2}
                      width={BTN_W}
                      height={BTN_H}
                      rx={14}
                      fill="none"
                      className={status === 'retry' ? 'stroke-red-500' : 'stroke-secondary'}
                      strokeWidth={2}
                      initial={{ opacity: 0.6, scale: 1 }}
                      animate={{ opacity: 0, scale: 1.18 }}
                      transition={{ duration: 1.1, repeat: Infinity, ease: 'easeOut' }}
                      style={{ transformOrigin: `${cx}px ${cy}px` }}
                    />
                  )}

                  {/* Label */}
                  <text
                    x={cx + 6}
                    y={cy + 5}
                    className={`font-mono ${styles.text} text-[14px]`}
                    textAnchor="middle"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    fontSize="14"
                  >
                    {a.label}
                  </text>
                </motion.g>
              );
            })}

            {/* Endpoint labels */}
            <text
              x={20}
              y={ROW_Y[1] + 5}
              className="fill-gray-500 dark:fill-gray-400"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              fontSize="13"
              fontWeight="600"
            >
              question
            </text>
            <text
              x={980}
              y={ROW_Y[1] + 5}
              textAnchor="end"
              className="fill-gray-500 dark:fill-gray-400"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              fontSize="13"
              fontWeight="600"
            >
              answer
            </text>
          </svg>

          {/* Legend below */}
          <div className="mt-8 flex flex-wrap justify-center gap-6 text-[11px] uppercase tracking-widest font-semibold">
            <span className="flex items-center gap-2 text-gray-500">
              <span className="w-2 h-2 rounded-full bg-gray-300 dark:bg-white/30 inline-block" />
              Queued
            </span>
            <span className="flex items-center gap-2 text-secondary">
              <RefreshCw size={12} className="animate-spin-slow" />
              Running
            </span>
            <span className="flex items-center gap-2 text-red-500">
              <Clock size={12} />
              Retrying
            </span>
            <span className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
              <Check size={12} />
              Done
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkflowDemo;

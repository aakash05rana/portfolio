import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GitBranch, Search, Sparkles, RefreshCw, Check, Clock, Hash } from 'lucide-react';

/**
 * A continuously-running visualization of a Temporal-style research workflow.
 * Wrapped in a Temporal-UI-styled frame: workflow id, RUNNING pill, ms-precision
 * elapsed timer, per-activity duration badges, and a streaming log feed below.
 */

type Status = 'queued' | 'running' | 'retry' | 'done';

const TICK_MS = 1100;
const PHASES = 6; // 0..5

interface ActivityNode {
  id: string;
  label: string;
  Icon: typeof GitBranch;
  col: number;
  row: -1 | 0 | 1;
}

const ACTIVITIES: ActivityNode[] = [
  { id: 'decompose',  label: 'decompose',      Icon: GitBranch, col: 1, row: 0  },
  { id: 'evidence_a', label: 'fetch_evidence', Icon: Search,    col: 2, row: -1 },
  { id: 'evidence_b', label: 'fetch_evidence', Icon: Search,    col: 2, row: 0  },
  { id: 'evidence_c', label: 'fetch_evidence', Icon: Search,    col: 2, row: 1  },
  { id: 'synthesize', label: 'synthesize',     Icon: Sparkles,  col: 3, row: 0  },
];

const COL_X = [120, 320, 540, 760, 940];
const ROW_Y = [110, 190, 270] as const;

const BTN_W = 196;
const BTN_H = 60;

function statusFor(activity: ActivityNode, tick: number, retryActivity: string | null): Status {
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

const STATUS_STYLES: Record<Status, { ring: string; text: string; bg: string }> = {
  queued:  { ring: 'stroke-gray-300 dark:stroke-white/15',                       text: 'text-gray-400 dark:text-gray-500',                  bg: 'fill-white dark:fill-white/[0.04]' },
  running: { ring: 'stroke-secondary',                                            text: 'text-secondary',                                    bg: 'fill-secondary/10'                  },
  retry:   { ring: 'stroke-red-500',                                              text: 'text-red-500',                                      bg: 'fill-red-500/10'                    },
  done:    { ring: 'stroke-emerald-500 dark:stroke-emerald-400',                  text: 'text-emerald-600 dark:text-emerald-400',            bg: 'fill-emerald-500/10'                },
};

interface ActivityRecord {
  durationMs: number;
}
const PRECOMPUTED_DURATIONS: Record<string, number> = {
  decompose: 1100,
  evidence_a: 1840,
  evidence_b: 2260,
  evidence_c: 1670,
  synthesize: 980,
};

interface LogEntry {
  id: number;
  ts: number; // ms since cycle start
  text: React.ReactNode;
  level: 'info' | 'warn' | 'ok';
}

function shortId(seed: number) {
  // Deterministic per cycle so the workflow id changes but is stable within a cycle.
  const hex = Math.abs(Math.sin(seed) * 0xffffff).toString(16).padStart(6, '0').slice(0, 6);
  return `research-${hex.slice(0, 6)}`;
}

const WorkflowDemo: React.FC = () => {
  const [tick, setTick] = useState(0);
  const [cycle, setCycle] = useState(0);
  const [elapsed, setElapsed] = useState(0); // ms since current cycle started
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const logIdRef = useRef(0);
  const lastTickRef = useRef(-1);

  // Phase advance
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

  // Smooth elapsed timer (resets each cycle)
  useEffect(() => {
    const start = performance.now();
    let raf: number;
    const loop = () => {
      setElapsed(performance.now() - start);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [cycle]);

  const retryActivity = cycle % 2 === 1 ? ['evidence_a', 'evidence_b', 'evidence_c'][cycle % 3] : null;

  const workflowId = shortId(cycle + 1);
  const completed = tick === 4 || tick === 5;
  const statusLabel: 'RUNNING' | 'COMPLETED' = completed ? 'COMPLETED' : 'RUNNING';

  // Emit log entries on tick transitions
  useEffect(() => {
    if (tick === lastTickRef.current) return;
    lastTickRef.current = tick;

    const ts = elapsed;
    const newEntries: LogEntry[] = [];
    const id = () => ++logIdRef.current;

    if (tick === 0) {
      newEntries.push({
        id: id(), ts, level: 'info',
        text: <><span className="text-gray-500">workflow</span> <span className="text-secondary">{workflowId}</span> started</>,
      });
      newEntries.push({
        id: id(), ts: ts + 5, level: 'info',
        text: <><span className="text-gray-500">activity</span> <span>decompose_question</span> queued</>,
      });
    } else if (tick === 1) {
      newEntries.push({
        id: id(), ts, level: 'ok',
        text: <><span className="text-gray-500">activity</span> decompose_question <span className="text-emerald-400">completed</span> in {(PRECOMPUTED_DURATIONS.decompose / 1000).toFixed(2)}s</>,
      });
      newEntries.push({
        id: id(), ts: ts + 8, level: 'info',
        text: <>fetch_evidence × 3 fanned out (parallel)</>,
      });
    } else if (tick === 2 && retryActivity) {
      newEntries.push({
        id: id(), ts, level: 'warn',
        text: <><span className="text-gray-500">activity</span> {retryActivity} retrying (attempt 2/4)</>,
      });
    } else if (tick === 3) {
      ['a', 'b', 'c'].forEach((suffix, i) => {
        const name = `evidence_${suffix}` as const;
        newEntries.push({
          id: id(), ts: ts + i * 14, level: 'ok',
          text: <><span className="text-gray-500">activity</span> fetch_evidence_{suffix} <span className="text-emerald-400">completed</span> in {(PRECOMPUTED_DURATIONS[name] / 1000).toFixed(2)}s</>,
        });
      });
      newEntries.push({
        id: id(), ts: ts + 60, level: 'info',
        text: <><span className="text-gray-500">activity</span> synthesize_answer queued</>,
      });
    } else if (tick === 4) {
      newEntries.push({
        id: id(), ts, level: 'ok',
        text: <><span className="text-gray-500">activity</span> synthesize_answer <span className="text-emerald-400">completed</span> in {(PRECOMPUTED_DURATIONS.synthesize / 1000).toFixed(2)}s</>,
      });
      newEntries.push({
        id: id(), ts: ts + 6, level: 'ok',
        text: <><span className="text-gray-500">workflow</span> {workflowId} <span className="text-emerald-400">completed</span></>,
      });
    }

    if (newEntries.length === 0) return;
    setLogs(prev => [...prev, ...newEntries].slice(-10));
  }, [tick, cycle, elapsed, retryActivity, workflowId]);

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

        {/* Temporal-UI styled frame */}
        <div className="rounded-3xl border border-primary/10 dark:border-white/10 bg-white/40 dark:bg-white/[0.02] backdrop-blur-sm overflow-hidden">
          {/* Top bar: workflow id + status + elapsed */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 px-5 md:px-7 py-3.5 border-b border-primary/10 dark:border-white/10 bg-white/30 dark:bg-white/[0.02] font-mono text-[12px]">
            <div className="flex items-center gap-2">
              <Hash size={12} className="text-gray-500" />
              <span className="text-gray-500">workflow_id</span>
              <span className="text-primary dark:text-white font-semibold">{workflowId}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className={
                "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10.5px] font-bold uppercase tracking-wider " +
                (completed
                  ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30'
                  : 'bg-secondary/15 text-secondary border border-secondary/30')
              }>
                <span className={
                  "w-1.5 h-1.5 rounded-full " +
                  (completed ? 'bg-emerald-500 dark:bg-emerald-400' : 'bg-secondary animate-pulse')
                } />
                {statusLabel}
              </span>
            </div>
            <div className="flex items-center gap-2 ml-auto">
              <Clock size={12} className="text-gray-500" />
              <span className="text-gray-500">elapsed</span>
              <span className="text-primary dark:text-white font-semibold tabular-nums">
                {(elapsed / 1000).toFixed(2)}s
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-gray-500">runs</span>
              <span className="text-primary dark:text-white font-semibold tabular-nums">{cycle + 1}</span>
            </div>
          </div>

          {/* The visualization */}
          <div className="px-5 md:px-7 pt-4 pb-2">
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
                        transition={{ duration: 0.9, ease: 'easeInOut' }}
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
                const dur = PRECOMPUTED_DURATIONS[a.id];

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
                      x={cx}
                      y={cy + 1}
                      className={`${styles.text}`}
                      textAnchor="middle"
                      fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                      fontSize="13.5"
                      fontWeight="600"
                    >
                      {a.label}
                    </text>

                    {/* Duration / status badge below the node */}
                    <text
                      x={cx}
                      y={cy + BTN_H / 2 + 18}
                      className={`${styles.text}`}
                      textAnchor="middle"
                      fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                      fontSize="10.5"
                      opacity={0.85}
                    >
                      {status === 'queued' && '— queued —'}
                      {status === 'running' && `${(dur / 1000).toFixed(2)}s`}
                      {status === 'retry' && `retry · attempt 2/4`}
                      {status === 'done' && `✓ ${(dur / 1000).toFixed(2)}s`}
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
          </div>

          {/* Log feed */}
          <div className="border-t border-primary/10 dark:border-white/10 bg-[#1a1d29] dark:bg-[#0f1117]">
            <div className="flex items-center gap-2 px-5 md:px-7 py-2.5 border-b border-white/5">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-gray-400 font-semibold">
                event log · live
              </span>
            </div>
            <div className="px-5 md:px-7 py-3 font-mono text-[12px] text-gray-300 leading-[1.7] min-h-[152px] max-h-[152px] overflow-hidden flex flex-col-reverse">
              <AnimatePresence initial={false}>
                {logs.slice(-6).map(entry => (
                  <motion.div
                    key={entry.id}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="flex gap-3"
                  >
                    <span className="text-gray-600 tabular-nums shrink-0 w-[60px]">
                      [{(entry.ts / 1000).toFixed(2)}s]
                    </span>
                    <span className={
                      entry.level === 'warn' ? 'text-red-400'
                      : entry.level === 'ok' ? 'text-gray-200'
                      : 'text-gray-300'
                    }>
                      {entry.text}
                    </span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Legend below */}
        <div className="mt-6 flex flex-wrap justify-center gap-6 text-[11px] uppercase tracking-widest font-semibold">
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
    </section>
  );
};

export default WorkflowDemo;

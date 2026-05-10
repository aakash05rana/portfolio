import React, { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Static SVG of the Genesis AuthZ request lifecycle. Hover any node — the
 * connected edges and reachable neighbors stay vivid; everything else fades.
 */

interface Node {
  id: string;
  label: string;
  sub?: string;
  x: number;
  y: number;
  w?: number;
  h?: number;
  /** muted = supporting infrastructure rendered with secondary styling */
  variant?: 'primary' | 'sso' | 'data';
}

const NODES: Node[] = [
  { id: 'client',   label: 'Client',                x: 80,  y: 250, variant: 'primary' },
  { id: 'apisix',   label: 'APISIX Gateway',        x: 280, y: 250, variant: 'primary' },
  { id: 'service',  label: 'Backend Service',       sub: 'FastAPI / Node.js', x: 480, y: 250, variant: 'primary' },
  { id: 'sdk',      label: 'autonomize-sdk',        sub: 'Python · 50+ releases',  x: 700, y: 250, variant: 'primary' },
  { id: 'authz',    label: 'Genesis AuthZ',         sub: 'FastAPI · Postgres',     x: 920, y: 250, variant: 'primary' },

  { id: 'fga',      label: 'OpenFGA',               sub: 'ReBAC store',            x: 920, y: 380, variant: 'data' },
  { id: 'audit',    label: 'Postgres',              sub: 'Audit + tuples',         x: 1140, y: 380, variant: 'data' },

  { id: 'keycloak', label: 'Keycloak SSO',          sub: 'Azure AD · Cigna SSO',   x: 280, y: 100, variant: 'sso' },
  { id: 'spi',      label: 'Event Listener SPI',    sub: 'Java · custom',          x: 540, y: 100, variant: 'sso' },
];

interface Edge {
  from: string;
  to: string;
  label?: string;
}

const EDGES: Edge[] = [
  { from: 'client',   to: 'apisix',  label: 'OIDC' },
  { from: 'apisix',   to: 'service', label: 'JWT'  },
  { from: 'service',  to: 'sdk' },
  { from: 'sdk',      to: 'authz',   label: 'check / write' },
  { from: 'authz',    to: 'fga' },
  { from: 'authz',    to: 'audit' },
  { from: 'keycloak', to: 'spi',     label: 'org events' },
  { from: 'spi',      to: 'authz',   label: 'tuples' },
];

const NODE_W = 192;
const NODE_H = 64;

function center(n: Node): [number, number] { return [n.x, n.y]; }

function nodeById(id: string) { return NODES.find(n => n.id === id)!; }

/** Build a smooth cubic path between two node centers, hugging their box edges. */
function edgePath(from: Node, to: Node): string {
  const [x1, y1] = center(from);
  const [x2, y2] = center(to);

  const horizontal = Math.abs(y1 - y2) < 10;
  const startX = horizontal ? x1 + NODE_W / 2 : x1;
  const endX   = horizontal ? x2 - NODE_W / 2 : x2;
  const startY = horizontal ? y1               : y1 + NODE_H / 2;
  const endY   = horizontal ? y2               : y2 - NODE_H / 2;

  if (horizontal) {
    const midX = (startX + endX) / 2;
    return `M ${startX} ${startY} C ${midX} ${startY}, ${midX} ${endY}, ${endX} ${endY}`;
  }
  const midY = (startY + endY) / 2;
  return `M ${startX} ${startY} C ${startX} ${midY}, ${endX} ${midY}, ${endX} ${endY}`;
}

const VARIANT_BG: Record<NonNullable<Node['variant']>, string> = {
  primary: 'fill-white dark:fill-white/[0.04]',
  sso:     'fill-white dark:fill-white/[0.04]',
  data:    'fill-white dark:fill-white/[0.04]',
};
const VARIANT_RING: Record<NonNullable<Node['variant']>, string> = {
  primary: 'stroke-primary dark:stroke-white/40',
  sso:     'stroke-blue-400 dark:stroke-blue-400',
  data:    'stroke-emerald-500 dark:stroke-emerald-400',
};

const SystemDiagram: React.FC = () => {
  const [hover, setHover] = useState<string | null>(null);

  // Compute set of "active" nodes given current hover (hover + direct neighbors)
  const active = new Set<string>();
  if (hover) {
    active.add(hover);
    EDGES.forEach(e => {
      if (e.from === hover) active.add(e.to);
      if (e.to === hover) active.add(e.from);
    });
  }

  const isActive = (id: string) => !hover || active.has(id);
  const edgeActive = (e: Edge) => !hover || (active.has(e.from) && active.has(e.to));

  return (
    <section
      id="architecture"
      className="relative py-14 md:py-16 bg-background dark:bg-primary text-primary dark:text-white transition-colors duration-500 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-12 md:mb-14 gap-6 md:gap-8">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-12 bg-secondary" />
              <span className="text-secondary font-bold tracking-[0.2em] uppercase text-sm">
                System · Genesis AuthZ
              </span>
            </div>
            <h2 className="font-serif text-5xl sm:text-6xl md:text-7xl font-black leading-[0.95]">
              Architecture<span className="text-secondary">.</span>
            </h2>
          </div>
          <p className="max-w-md text-gray-600 dark:text-gray-400 text-base md:text-lg leading-relaxed font-medium md:text-right">
            Genesis AuthZ — designed and built from scratch to replace per-service RBAC across the platform. Owns ~80 endpoints across 8+ services behind a single SDK. Hover any node to highlight its neighbors.
          </p>
        </div>

        {/* Diagram */}
        <div className="rounded-3xl border border-primary/10 dark:border-white/10 bg-white/40 dark:bg-white/[0.02] backdrop-blur-sm p-6 md:p-10 overflow-x-auto">
          <svg
            viewBox="0 0 1240 460"
            className="w-full min-w-[860px] h-auto"
            role="img"
            aria-label="Genesis AuthZ architecture: client requests flow through APISIX, the backend service, the SDK and into the AuthZ service backed by OpenFGA and Postgres. Keycloak event listeners feed authorization tuples into the same service."
          >
            {/* Edges */}
            {EDGES.map((e) => {
              const fromN = nodeById(e.from);
              const toN = nodeById(e.to);
              const path = edgePath(fromN, toN);
              const opacity = edgeActive(e) ? 1 : 0.18;

              return (
                <g key={`${e.from}-${e.to}`} style={{ opacity, transition: 'opacity 250ms' }}>
                  <path
                    d={path}
                    fill="none"
                    className="stroke-primary/50 dark:stroke-white/35"
                    strokeWidth={1.6}
                    markerEnd="url(#arrowhead)"
                  />
                  {e.label && (() => {
                    const [x1, y1] = center(fromN);
                    const [x2, y2] = center(toN);
                    const mx = (x1 + x2) / 2;
                    const my = (y1 + y2) / 2;
                    return (
                      <g>
                        <rect
                          x={mx - 38}
                          y={my - 11}
                          width={76}
                          height={22}
                          rx={11}
                          className="fill-background dark:fill-primary stroke-primary/15 dark:stroke-white/15"
                          strokeWidth={1}
                        />
                        <text
                          x={mx}
                          y={my + 4}
                          textAnchor="middle"
                          fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                          fontSize="11"
                          className="fill-gray-500 dark:fill-gray-400"
                          fontWeight="600"
                        >
                          {e.label}
                        </text>
                      </g>
                    );
                  })()}
                </g>
              );
            })}

            {/* Arrowhead */}
            <defs>
              <marker
                id="arrowhead"
                viewBox="0 0 10 10"
                refX="9"
                refY="5"
                markerWidth="7"
                markerHeight="7"
                orient="auto"
              >
                <path d="M 0 0 L 10 5 L 0 10 z" className="fill-primary/50 dark:fill-white/35" />
              </marker>
            </defs>

            {/* Nodes */}
            {NODES.map((n) => {
              const variant = n.variant ?? 'primary';
              const opacity = isActive(n.id) ? 1 : 0.35;

              return (
                <motion.g
                  key={n.id}
                  style={{ opacity, transition: 'opacity 250ms' }}
                  onMouseEnter={() => setHover(n.id)}
                  onMouseLeave={() => setHover(null)}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="cursor-pointer"
                >
                  <rect
                    x={n.x - NODE_W / 2}
                    y={n.y - NODE_H / 2}
                    width={NODE_W}
                    height={NODE_H}
                    rx={14}
                    className={`${VARIANT_BG[variant]} ${VARIANT_RING[variant]}`}
                    strokeWidth={1.6}
                  />

                  {hover === n.id && (
                    <motion.rect
                      x={n.x - NODE_W / 2}
                      y={n.y - NODE_H / 2}
                      width={NODE_W}
                      height={NODE_H}
                      rx={14}
                      fill="none"
                      className="stroke-secondary"
                      strokeWidth={2}
                      initial={{ opacity: 0.7, scale: 1 }}
                      animate={{ opacity: 0, scale: 1.08 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'easeOut' }}
                      style={{ transformOrigin: `${n.x}px ${n.y}px` }}
                    />
                  )}

                  <text
                    x={n.x}
                    y={n.sub ? n.y - 4 : n.y + 5}
                    textAnchor="middle"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    fontSize="14"
                    fontWeight="600"
                    className="fill-primary dark:fill-white"
                  >
                    {n.label}
                  </text>
                  {n.sub && (
                    <text
                      x={n.x}
                      y={n.y + 14}
                      textAnchor="middle"
                      fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                      fontSize="10.5"
                      className="fill-gray-500 dark:fill-gray-400"
                    >
                      {n.sub}
                    </text>
                  )}
                </motion.g>
              );
            })}
          </svg>
        </div>

        {/* Legend */}
        <div className="mt-6 flex flex-wrap gap-5 text-[11px] uppercase tracking-widest font-semibold text-gray-500 dark:text-gray-400">
          <span className="flex items-center gap-2">
            <span className="inline-block w-3 h-3 rounded-sm bg-white dark:bg-white/10 border-2 border-primary dark:border-white/40" />
            Request path
          </span>
          <span className="flex items-center gap-2">
            <span className="inline-block w-3 h-3 rounded-sm bg-white dark:bg-white/10 border-2 border-blue-400" />
            Identity
          </span>
          <span className="flex items-center gap-2">
            <span className="inline-block w-3 h-3 rounded-sm bg-white dark:bg-white/10 border-2 border-emerald-500 dark:border-emerald-400" />
            Data plane
          </span>
        </div>
      </div>
    </section>
  );
};

export default SystemDiagram;

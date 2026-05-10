import React from 'react';

/**
 * Hide sections at build time via the VITE_HIDDEN_SECTIONS env var:
 *
 *   VITE_HIDDEN_SECTIONS=workflow,code,architecture
 *
 * Section IDs accepted: workflow, impact, skills, experience,
 *                       writing, achievements, architecture, code, projects.
 *
 * Empty / missing env => everything visible.
 */

const RAW = (import.meta.env.VITE_HIDDEN_SECTIONS as string | undefined) ?? '';
const HIDDEN = new Set(
  RAW.split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean),
);

export function isSectionHidden(id: string): boolean {
  return HIDDEN.has(id.toLowerCase());
}

interface SectionProps {
  id: string;
  children: React.ReactNode;
}

/** Wrapper that renders nothing if the section is hidden via env. */
const Section: React.FC<SectionProps> = ({ id, children }) => {
  if (isSectionHidden(id)) return null;
  return <>{children}</>;
};

export default Section;

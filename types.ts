import type { LucideIcon } from 'lucide-react';

export interface SkillCategory {
  id: string;
  category: string;
  icon: LucideIcon;
  items: string[];
}

export interface ProjectPillar {
  title: string;
  items: string[];
}

export interface ProjectDetails {
  title: string;
  description: string;
  pillars: ProjectPillar[];
  highlights: string[];
  technologies: string[];
}

export interface CompanyProject {
  name: string;
  icon: LucideIcon;
  summary: string;
  highlights: string[];
  details: ProjectDetails;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  projects?: CompanyProject[];
  achievements?: string[];
  skills?: string[];
}

export interface FeaturedProject {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  type: string;
  link?: string;
  github?: string;
  featured: boolean;
  highlights: string[];
}

export interface SocialLinks {
  github: string;
  linkedin: string;
  twitter: string;
  email: string;
}

export interface HeroStat {
  label: string;
  value: number;
  suffix: string;
  icon: LucideIcon;
}

export interface ImpactStat {
  value: string;
  suffix: string;
  label: string;
  description: string;
  icon: LucideIcon;
}

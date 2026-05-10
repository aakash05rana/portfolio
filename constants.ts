import {
  Brain, Layers, Zap, Code, Server, Monitor, Database, Cloud, Shield,
  Sparkles, Cpu, Activity, GaugeCircle, Briefcase, Trophy, BookOpen, Users,
  FileText,
} from 'lucide-react';
import type {
  SkillCategory, ExperienceItem, FeaturedProject, SocialLinks,
  ImpactStat, HeroStat,
} from './types';

export const SOCIAL_LINKS: SocialLinks = {
  github: "https://github.com/aakash05rana",
  linkedin: "https://www.linkedin.com/in/aakash05rana/",
  twitter: "https://x.com/aakash05rana",
  email: "mailto:aakash05rana@gmail.com",
};

export const HERO_STATUS = "Available · Senior remote roles";

export const HERO_INTRO = (
  "I'm Aakash Rana — Tech Lead and Senior Backend Engineer. I design, build, and operate platform-scale systems end-to-end: authorization, multi-tenant SaaS, AI agent infrastructure. Promoted youngest Team Lead at my company while still shipping code, deploying, and taking pager duty every week."
);

export const HERO_STATS: HeroStat[] = [
  { label: 'YEARS BUILDING BACKENDS', value: 5,    suffix: '+', icon: Briefcase },
  { label: 'SERVICES OWNED',          value: 8,    suffix: '+', icon: Server    },
  { label: 'PRODUCTION RELEASES',     value: 50,   suffix: '+', icon: Sparkles  },
  { label: 'EVENTS / SEC AT PEAK',    value: 1000, suffix: '+', icon: Activity  },
];

export const IMPACT_STATS: ImpactStat[] = [
  {
    value: '99.9',
    suffix: '%',
    label: 'Uptime · 12+ months',
    description:
      'Sustained across 8+ multi-tenant platform services for 12+ rolling months. OpenTelemetry-traced, Prometheus-alerted, on-call playbooks tested in production.',
    icon: GaugeCircle,
  },
  {
    value: '~80',
    suffix: '',
    label: 'Endpoints unified across 8 services',
    description:
      'Per-service hand-rolled RBAC replaced with one OpenFGA-backed authorization service behind a Python SDK. One source of truth, one audit trail, one place to revoke during an incident.',
    icon: Shield,
  },
  {
    value: '1K',
    suffix: '+/sec',
    label: 'Real-Time Events',
    description:
      'Kafka pipelines feeding Qdrant for vector similarity search and Redis Streams for fan-out. Powers the agentic workflow runtime serving every backend service that needs real-time agent state.',
    icon: Activity,
  },
  {
    value: '<45',
    suffix: 'min',
    label: 'RTO · RPO <60s',
    description:
      'Multi-region disaster recovery on Kafka MirrorMaker2 + Azure Flexible Server replication. RTO under 45 min, RPO under 60 sec, validated via simulated regional failover.',
    icon: Cpu,
  },
];

export const SKILLS: SkillCategory[] = [
  {
    id: 'languages',
    category: 'Programming Languages',
    icon: Code,
    items: ['Python', 'TypeScript', 'JavaScript', 'C#', 'C++', 'SQL', 'Bash', 'Java'],
  },
  {
    id: 'backend',
    category: 'Backend & Workflows',
    icon: Server,
    items: ['FastAPI', 'Node.js', 'Nest.js', '.NET', 'Temporal.io', 'async SQLAlchemy', 'Pydantic', 'gRPC'],
  },
  {
    id: 'authz',
    category: 'Authorization & Identity',
    icon: Shield,
    items: ['OpenFGA', 'Keycloak', 'OIDC', 'OAuth 2.0 + PKCE', 'SSO', 'JWT', 'Azure AD / Entra'],
  },
  {
    id: 'data',
    category: 'Data & Streaming',
    icon: Database,
    items: ['PostgreSQL', 'MongoDB', 'Redis Cluster', 'Kafka', 'Qdrant', 'Elasticsearch', 'MySQL'],
  },
  {
    id: 'ai',
    category: 'AI & Agents',
    icon: Brain,
    items: ['LangChain', 'Pydantic AI', 'Azure OpenAI', 'OpenAI', 'Anthropic', 'Google LLMs', 'MCP', 'SSE Streaming'],
  },
  {
    id: 'cloud',
    category: 'Cloud & DevOps',
    icon: Cloud,
    items: ['Kubernetes', 'Helm', 'Azure AKS', 'AWS', 'Docker', 'APISIX', 'ArgoCD', 'Azure Pipelines'],
  },
  {
    id: 'observability',
    category: 'Observability',
    icon: Activity,
    items: ['OpenTelemetry', 'Prometheus', 'Grafana', 'structlog', 'Incident Response'],
  },
  {
    id: 'frontend',
    category: 'Frontend',
    icon: Monitor,
    items: ['React', 'Next.js', 'Tailwind', 'GraphQL', 'Jinja2 + Alpine.js'],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'ex2',
    role: 'Tech Lead → Senior Software Engineer',
    company: 'EX Squared India',
    period: 'June 2021 — Present',
    description:
      "Promoted to Tech Lead — youngest in the company — while remaining a hands-on IC across three client engagements. Won the 'Exceeding Expectations' award at Parv 2024.",
    projects: [
      {
        name: 'Autonomize.ai',
        icon: Brain,
        summary: 'Sole owner of authorization. Core platform engineer across 8+ production repos.',
        highlights: ['OpenFGA + Keycloak', '50+ SDK releases', 'Multi-region DR'],
        details: {
          title: 'Tech Lead — Autonomize.ai (Healthcare AI Platform)',
          description:
            'Embedded full-time as the platform / authorization engineer at Autonomize.ai — an enterprise multi-tenant AI agent platform for healthcare. Designed Genesis AuthZ from scratch, ship the Python SDK consumed by every backend service, and run platform-wide incidents on Azure AKS.',
          pillars: [
            {
              title: 'Authorization & Identity',
              items: [
                'Designed and built Genesis AuthZ — central fine-grained authz (OpenFGA + FastAPI + Postgres) replacing per-service RBAC. ~80 endpoints across 8+ services migrated behind a unified Python SDK.',
                'Modeled the OpenFGA graph: a four-tier scope hierarchy (System → Org → Project → User) with parent-tuple inheritance and migration tooling for model versioning.',
                'Designed the dual-role system: 1-hop platform roles (auto-provisioned via Keycloak event listeners) and 3-hop solution roles for app-defined RBAC, both behind the same FGA store.',
                'Customized Keycloak end-to-end — custom SPIs (event listeners, account adapters, org extensions), packaged server image, OIDC brokering to Azure AD / Microsoft Entra and Cigna SSO.',
                'Driving Postgres RLS-based tenant isolation across ai-studio-v2-backend and genesis-authz — role-per-tenant with SET LOCAL ROLE per transaction, cloud-IAM-authenticated connections (no static DB passwords), RLS policies enforcing organization_id at the database layer.',
              ],
            },
            {
              title: 'Distributed Systems',
              items: [
                'Architected multi-region disaster recovery on Kafka MirrorMaker2 + Azure Flexible Server replication. RTO <45 min, RPO <60 sec, 99.9% uptime sustained.',
                'Real-time pipelines on Kafka (1k+ events/sec) and Qdrant for vector similarity search; Redis Cluster + Streams for cache and event fan-out.',
                'Tuned Postgres pool lifecycle and idle-in-transaction behavior for FastAPI SSE streaming under long-lived async sessions.',
                'Led a Temporal.io PoC for durable, resumable LLM workflow execution across multi-step agents.',
              ],
            },
            {
              title: 'AI Platform & Delivery',
              items: [
                'Built the agentic workflows platform from scratch — autonomous AI orchestration integrating LangChain with multi-provider routing across Azure OpenAI, OpenAI, Anthropic, and Google.',
                'Authored and ship autonomize-sdk — Python client distribution with semver tagging, contract tests against the live OpenAPI spec, and 50+ tagged releases.',
                'Led the Care Management Reimagine launch — production Helm chart, idempotent enterprise seeder, cross-team Azure AKS deploy.',
                'Improved observability with OpenTelemetry, Prometheus / Grafana, structlog; automated CI/CD with ArgoCD and Azure Pipelines.',
              ],
            },
          ],
          highlights: [
            'Resolved a P0 production incident in under 3 minutes during a live customer demo — async SSE session crossed Postgres idle_in_transaction_session_timeout; patched live, then authored RCA + 4-phase rollout.',
            'Built the multi-tenant Tenant Management portal (FastAPI + Jinja2 SSR + Alpine.js) — App Roles UI with permission-matrix accordions and live OpenFGA tuple inspection.',
            'Wrote and shipped the Helm chart + post-deploy seeder for an enterprise care-management product launch.',
            'Promoted to Team Lead — youngest in the company.',
          ],
          technologies: [
            'Python', 'FastAPI', 'OpenFGA', 'Keycloak', 'Temporal.io', 'LangChain', 'Kafka',
            'Qdrant', 'PostgreSQL', 'MongoDB', 'Redis Streams', 'Azure AKS', 'Helm', 'APISIX',
            'ArgoCD', 'OpenTelemetry',
          ],
        },
      },
      {
        name: 'Nexus Utility',
        icon: Layers,
        summary: 'Microservices on Nest.js + Docker + AWS for a utility-management platform.',
        highlights: ['Nest.js + K8s', 'RBAC engine', 'Reports scheduler'],
        details: {
          title: 'Nexus Utility — Microservices Backend',
          description:
            'Architected a decoupled microservices ecosystem for utility management. Owned service boundaries, deployment, perf tuning, and core platform features end-to-end.',
          pillars: [
            {
              title: 'Core Infrastructure',
              items: [
                'Designed the microservices mesh on Nest.js + Docker + Kubernetes + AWS for high horizontal scalability.',
                'Engineered MySQL schemas across multiple services for data integrity and sub-second retrieval on admin workflows.',
                'Standardized Docker CI/CD pipelines across services to reduce deployment overhead.',
              ],
            },
            {
              title: 'Platform Features',
              items: [
                'Implemented and integrated RBAC, Announcements, and the Reports Scheduler features end-to-end.',
                'Contributed to the Nexus admin dashboard frontend in React, including real-time monitoring views.',
                'Built a centralized announcement system with real-time propagation across services.',
              ],
            },
          ],
          highlights: [
            'Engineered the reports scheduler that automates aggregation for large utility clients.',
            'Optimized MySQL schemas to handle high-frequency transaction logs.',
            'Hardened RBAC across the service mesh for multi-level permission management.',
          ],
          technologies: ['Nest.js', 'React', 'Docker', 'Kubernetes', 'AWS', 'MySQL', 'Node.js', 'TypeScript'],
        },
      },
      {
        name: 'HomLuv',
        icon: Zap,
        summary: '.NET 6 modernization, BFF architecture, ML-driven recommendations.',
        highlights: ['.NET 6 migration', 'BFF pattern', '18-21% perf gain'],
        details: {
          title: 'HomLuv — Real Estate Platform Modernization',
          description:
            'Led the modernization of a real-estate platform: migrated legacy .NET, introduced a BFF layer, and built an Elasticsearch-driven matching engine across millions of records.',
          pillars: [
            {
              title: 'Modernization',
              items: [
                'Migrated production application from .NET Core 2.2 → .NET 6 with zero errors or delays.',
                'Engineered a Backend-for-Frontend layer to decouple UI needs from core microservices.',
                'Achieved zero-downtime migration with full feature parity.',
              ],
            },
            {
              title: 'Search & ML',
              items: [
                'Built a personalized home-recommendation system using user-preference signals.',
                'Engineered global search + matching algorithm on Elasticsearch — ranked results from 1M+ records in under a second.',
                'Optimized API + Elasticsearch queries for an 18–21% performance improvement across core endpoints.',
              ],
            },
          ],
          highlights: [
            'Reduced API surface complexity through the BFF architectural pattern.',
            'Engineered a matching algorithm processing millions of data points for personalization.',
            'Optimized heavy data aggregation queries in Elasticsearch, lowering compute costs.',
          ],
          technologies: ['.NET 6', 'C#', 'Elasticsearch', 'BFF Architecture', 'PostgreSQL', 'Redis'],
        },
      },
    ],
    skills: [
      'Python', 'TypeScript', 'C#', 'FastAPI', 'Node.js', 'Nest.js', '.NET',
      'OpenFGA', 'Keycloak', 'Temporal.io', 'Kafka', 'Kubernetes', 'Helm',
      'Azure AKS', 'PostgreSQL', 'MongoDB', 'Redis', 'Elasticsearch',
    ],
  },
  {
    id: 'cn',
    role: 'Problem Setter & Reviewer',
    company: 'Coding Ninjas',
    period: 'Sept 2020 — Jan 2021',
    description:
      "Created algorithmic problems and reviewed submissions for one of India's largest coding-education platforms during the final year of my BTech.",
    achievements: [
      'Authored 50+ CodeStudio problems across difficulty levels and Interview Experiences.',
      'Served as technical reviewer, providing feedback to other problem setters.',
      'Designed problems for competitive programming contests and structured curricula.',
      'Contributed to a problem bank used by thousands of learners.',
    ],
    skills: ['Algorithm Design', 'Problem Solving', 'Technical Writing', 'Code Review', 'C++', 'Data Structures'],
  },
];

export const PROJECTS: FeaturedProject[] = [
  {
    id: 'durable-llm',
    title: 'durable-llm-workflows',
    description:
      'Resumable, checkpointed LLM research agent built on Temporal.io. Survives worker crashes mid-execution.',
    longDescription:
      'A small, readable demo of durable LLM agents on Temporal. The research workflow decomposes a question into sub-questions, gathers evidence per sub-question, and synthesizes a final answer — every step checkpointed so a worker crash mid-execution loses no progress and never duplicates work.',
    technologies: ['Python', 'Temporal.io', 'Pydantic', 'pytest', 'asyncio', 'uv'],
    type: 'Open Source · Platform',
    github: 'https://github.com/aakash05rana/durable-llm-workflows',
    featured: true,
    highlights: [
      'Workflow + activities split: workflows are deterministic; LLM calls and I/O live in activities for safe retry.',
      'Time-skipping in-process Temporal test environment — the entire end-to-end suite runs without a server.',
      'Provider-agnostic LLM layer: stub for tests, Ollama for free local, Anthropic for production.',
      'Pydantic data converter wired in for clean, type-safe payloads across the task-queue boundary.',
    ],
  },
  {
    id: 'paperpilot',
    title: 'PaperPilot — AI Research Assistant',
    description:
      'AI tool that analyzes, summarizes, and extracts insights from scientific papers using NLP + vector search.',
    longDescription:
      'PaperPilot helps researchers process scientific papers efficiently. PDF processing pipeline using LangChain + PyPDFLoader, FAISS for vector storage and similarity search, and dynamic prompts adapting to user expertise level. Hugging Face for local LLM support.',
    technologies: ['LangChain', 'FAISS', 'Hugging Face', 'FastAPI', 'React', 'Python', 'Docker', 'Redis'],
    type: 'AI / ML',
    github: 'https://github.com/aakash05rana/research-assistant',
    featured: true,
    highlights: [
      'PDF processing pipeline with LangChain + PyPDFLoader.',
      'FAISS for vector storage and semantic similarity search.',
      'Dynamic prompt engineering tailored to user expertise.',
      'Dockerized for portable deployment.',
    ],
  },
  {
    id: 'solar',
    title: 'Chandigarh Solar Portal',
    description:
      'Government renewable-energy portal — built features for the Chandigarh Administration\'s solar initiative.',
    longDescription:
      'Contributed to the Chandigarh Administration\'s renewable-energy initiative. Implemented a robust RESCO registration system with secure file uploads, automated document generation, and a legacy database migration to the new system.',
    technologies: ['.NET MVC', 'C#', 'SQL Server', 'jQuery', 'Bootstrap'],
    type: 'Government Project',
    link: 'https://solar.chd.gov.in',
    featured: true,
    highlights: [
      'Secure RESCO registration with file-upload pipeline.',
      'Automated Excel report generation for application processing.',
      'Dual-notification system for admin + user communication.',
      'Successful legacy → new database migration.',
    ],
  },
  {
    id: 'match11',
    title: 'Match11 — Fantasy Sports Backend',
    description:
      'Real-time scoring + contest backend for a fantasy sports platform — secure payments, WebSocket streaming.',
    longDescription:
      'Engineered the backend for a fantasy sports platform: schema design for users, contests, and matches; REST APIs with secure payment-gateway integration; WebSocket-driven real-time score updates and notifications.',
    technologies: ['Node.js', 'Express', 'PostgreSQL', 'Redis', 'WebSocket', 'Docker'],
    type: 'Full Stack',
    featured: false,
    highlights: [
      'Schema design for users, contests, matches, and contest entries.',
      'Real-time scoring system handling many concurrent contestants.',
      'Secure payment-gateway integration and wallet management.',
      'WebSocket-driven live score updates and push notifications.',
    ],
  },
];

export const WRITING = [
  {
    title: 'What Two Years of OpenFGA in a Multi-Tenant SaaS Taught Me About Modeling Authority',
    publication: 'Medium',
    date: 'May 2026',
    summary:
      'On scope hierarchies, the platform-vs-solution role split, and why visibility cascades but authority doesn\'t. A field report from running OpenFGA in production across a healthcare AI platform.',
    href: 'https://medium.com/@aakash_rana/what-two-years-of-openfga-in-a-multi-tenant-saas-taught-me-about-modeling-authority-0225777cca49',
    icon: FileText,
    tags: ['OpenFGA', 'Authorization', 'Multi-Tenant SaaS'],
  },
];

export const ACHIEVEMENTS = [
  {
    title: '"Exceeding Expectations" — Parv 2024',
    detail: 'EX Squared India\'s annual award ceremony.',
    icon: Trophy,
  },
  {
    title: 'Promoted to Tech Lead',
    detail: 'Youngest in the company.',
    icon: Sparkles,
  },
  {
    title: 'Foundation For Excellence Scholar',
    detail: 'Merit-based undergraduate scholarship.',
    icon: BookOpen,
  },
  {
    title: 'B.Tech IT, 8.8 CGPA',
    detail: 'J.C. Bose UST, YMCA — Faridabad.',
    icon: Users,
  },
];

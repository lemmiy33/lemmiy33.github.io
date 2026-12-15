export type PortfolioCategory =
  | 'All'
  | 'Full-Stack & AI'
  | 'Environmental'
  | 'SIA'
  | 'DIT & Systems';

export const PORTFOLIO_CATEGORIES: readonly PortfolioCategory[] = [
  'All',
  'Full-Stack & AI',
  'Environmental',
  'SIA',
  'DIT & Systems',
] as const;

export interface PortfolioProjectSummary {
  num: string;
  slug: string;
  name: string;
  category: Exclude<PortfolioCategory, 'All'>;
  typology: string;
  location: string;
  year: string;
  scopeMetric: string;
  badge: string;
  src: string;
  tags: string[];
  dek: string;
}

export const PORTFOLIO_ASSETS = {
  excavator: './src/assets/images/excavator_ai_telemetry_1797333227818.jpg',
  missionControl: './src/assets/images/mission_control_console_1797333235461.jpg',
  cloudRack: './src/assets/images/cloud_dit_server_rack_1797333236397.jpg',
  filmDit: './src/assets/images/film_set_dit_rigging_1797333234812.jpg',
  coastalSurvey: './src/assets/images/sarawak_coastal_survey_1797333238090.jpg',
  sibuSurvey: './src/assets/images/sibu_field_urban_survey_1797333238097.jpg',
  propguardPlate: './src/assets/images/propguard_chart_plate.svg',
  repairPlate: './src/assets/images/repair_architecture_plate.svg',
  credentialsPlate: './src/assets/images/field_credentials_plate.svg',
} as const;

export const PORTFOLIO_PROJECTS: readonly PortfolioProjectSummary[] = [
  {
    num: '01',
    slug: 'repair',
    name: 'repAIr',
    category: 'Full-Stack & AI',
    typology: 'Capstone · Team Ichiban',
    location: 'Kuching, Sarawak',
    year: '2026',
    scopeMetric: '0.951 PR-AUC',
    badge: 'CENTEXS Capstone',
    src: PORTFOLIO_ASSETS.excavator,
    tags: ['Python & FastAPI', 'LightGBM + 1D-CNN', 'LangGraph & Chroma RAG'],
    dek: '48-hour hydraulic excavator failure-prediction and diagnostics platform combining LightGBM, 1D-CNN cycle checks, SHAP explainability, LangGraph + Gemini work-order approvals, and ESP32/Wokwi MQTT telemetry.',
  },
  {
    num: '02',
    slug: 'akustika-mission-control',
    name: 'Akustika Mission Control',
    category: 'Full-Stack & AI',
    typology: 'Real-Time CLI Telemetry',
    location: 'Kuching, Sarawak',
    year: '2026',
    scopeMetric: 'SSE + xterm.js',
    badge: 'Playwright E2E',
    src: PORTFOLIO_ASSETS.missionControl,
    tags: ['Express & SSE', 'xterm.js + node-pty', 'Playwright E2E'],
    dek: 'Real-time mission control dashboard mirroring live Claude Code and Antigravity CLI sessions with atomic lock-guarded state persistence, automatic secret redaction, and token/context tracking.',
  },
  {
    num: '03',
    slug: 'propguard-mt5',
    name: 'PropGuard MT5',
    category: 'Full-Stack & AI',
    typology: 'Trading & Risk Guardian',
    location: 'Local IPC / Web',
    year: '2026',
    scopeMetric: 'Auto-Lockout',
    badge: 'Simulator Fallback',
    src: PORTFOLIO_ASSETS.propguardPlate,
    tags: ['Python 3.12 & FastAPI', 'WebSockets + React 18', 'Lightweight Charts'],
    dek: 'Local MetaTrader 5 trading terminal, automated drawdown risk guardian, and multi-timeframe market analyst featuring an MT5 IPC bridge with local simulator fallback and confluence bots.',
  },
  {
    num: '04',
    slug: 'ai-cloud-pipelines',
    name: 'AI & Cloud Pipelines',
    category: 'DIT & Systems',
    typology: 'CENTEXS · Gamelan Resources',
    location: 'Kuching, Sarawak',
    year: '2024–2026',
    scopeMetric: 'MD5 / xxHash',
    badge: '',
    src: PORTFOLIO_ASSETS.cloudRack,
    tags: ['MongoDB Atlas Vector', 'RAID / NAS / Cold', 'Web3 Audit Hygiene'],
    dek: 'MongoDB Atlas cluster deployment, vector search index configuration, checksum-verified MD5/xxHash data offload pipelines with redundant storage, and technical compliance reporting.',
  },
  {
    num: '05',
    slug: 'film-production-dit',
    name: 'Film Production & DIT',
    category: 'DIT & Systems',
    typology: 'Anak Kapal 47 · 21 Ways Film',
    location: 'Sarawak & Malaysia',
    year: '2021–2024',
    scopeMetric: 'Zero Incidents',
    badge: '',
    src: PORTFOLIO_ASSETS.filmDit,
    tags: ['On-Set Checksums', 'Camera & Grip Rigging', 'Gear Logistics'],
    dek: 'On-set checksum offloads, redundant storage and clip metadata ingestion, camera/grip rigging and lighting support for broadcast productions, call sheets, and mission-critical gear logistics.',
  },
  {
    num: '06',
    slug: 'environmental-monitoring',
    name: 'Environmental Compliance',
    category: 'Environmental',
    typology: 'JPS · JBALB · Sri Datai · Daya Rancang',
    location: 'Sarikei–Limbang · Kuching · Mukah · Kapit',
    year: '2019–2025',
    scopeMetric: 'ISMP · EMP · EMR',
    badge: 'JPS 2025',
    src: PORTFOLIO_ASSETS.coastalSurvey,
    tags: ['ISMP Coastal Baseline', 'EMP & Mining EMR', 'Hydrology & Runoff'],
    dek: 'ISMP Sarikei–Limbang coastal baseline documentation for JPS Malaysia (2025), KCLD Kuching EMP audits, MEM-B1 & BEM Ulu Balingian EMR audits, Sut Nikal Dam monitoring, and BC3MW2 Coal Mine hydrology inspections.',
  },
  {
    num: '07',
    slug: 'socioeconomic-sia-surveys',
    name: 'Socioeconomic & SIA',
    category: 'SIA',
    typology: 'LCDA / PELITA · MINCO',
    location: 'Sibu · Labuan–Sabah',
    year: '2017–2023',
    scopeMetric: 'Census & SIA',
    badge: '',
    src: PORTFOLIO_ASSETS.sibuSurvey,
    tags: ['Bukit Assek SIA', 'Kampung Dato Census', 'Labuan–Sabah Study'],
    dek: 'Field enumeration, socioeconomic surveys, household interviews, site photography, and stakeholder data validation for Labuan–Sabah Bridge Study, Bukit Assek Redevelopment SIA, and Kampung Dato Resettlement.',
  },
] as const;

export function filterProjectsByCategory(
  projects: readonly PortfolioProjectSummary[],
  category: PortfolioCategory
): PortfolioProjectSummary[] {
  if (category === 'All') {
    return [...projects];
  }
  return projects.filter((project) => project.category === category);
}

export function getCategoryCounts(
  projects: readonly PortfolioProjectSummary[]
): Record<PortfolioCategory, number> {
  const counts: Record<PortfolioCategory, number> = {
    All: projects.length,
    'Full-Stack & AI': 0,
    Environmental: 0,
    SIA: 0,
    'DIT & Systems': 0,
  };
  for (const project of projects) {
    counts[project.category] += 1;
  }
  return counts;
}

export function resolveProjectSlug(
  rawSlug: string | null | undefined,
  availableSlugs: readonly string[],
  fallbackSlug = 'repair'
): string {
  const normalized = (rawSlug ?? '').trim().toLowerCase();
  if (normalized && availableSlugs.includes(normalized)) {
    return normalized;
  }
  return fallbackSlug;
}

export function isValidEmail(email: string): boolean {
  const trimmed = email.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

export interface InquiryBriefInput {
  name: string;
  email: string;
  location: string;
  notes: string;
}

export interface ValidationResult {
  valid: boolean;
  message: string;
}

export function validateInquiryBrief(
  input: InquiryBriefInput,
  scopeLabel: string
): ValidationResult {
  const name = input.name.trim();
  const email = input.email.trim();
  const location = input.location.trim();
  const notes = input.notes.trim();

  if (!name || !isValidEmail(email) || !location || !notes) {
    return {
      valid: false,
      message:
        'Please complete your name, a valid email address, organization/location, and project notes.',
    };
  }

  return {
    valid: true,
    message: `Thank you, ${name}. Your ${scopeLabel} inquiry for ${location} has been logged—Alim Nasrudin will reply to ${email} within 24–48 hours.`,
  };
}

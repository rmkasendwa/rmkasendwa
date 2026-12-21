import type { Key } from '@/i18n/translate';
type CareerKey = Extract<Key, `career.${string}`>;
type ExperienceEntry = {
  role: CareerKey;
  company: string;
  period: CareerKey | number;
  type?: 'experience.concurrent' | 'experience.contract';
  logo?: string;
  logoWidth?: number;
  description: CareerKey;
  contributions: CareerKey[];
  tags: (string | { label: CareerKey })[];
};

export const experience: ExperienceEntry[] = [
  {
    role: 'career.localsRole',
    company: 'Locals Technologies / Rumble',
    period: 'career.localsPeriod',
    logo: 'locals.svg',
    logoWidth: 133,
    description: 'career.localsDescription',
    contributions: ['career.localsContributions1', 'career.localsContributions2'],
    tags: ['TypeScript', 'Solid.js', 'Lit', 'CI/CD'],
  },

  {
    role: 'career.tensoraRole',
    company: 'Tensora / Patrol',
    period: 2025,
    type: 'experience.concurrent',
    logo: 'tensora.svg',
    logoWidth: 183,
    description: 'career.tensoraDescription',
    contributions: ['career.tensoraContributions1', 'career.tensoraContributions2'],
    tags: ['TypeScript', 'ClickHouse', 'AWS', 'Pulumi'],
  },

  {
    role: 'career.paywayRole',
    company: 'PayWay Uganda',
    period: 2025,
    type: 'experience.concurrent',
    logo: 'payway.png',
    logoWidth: 125,
    description: 'career.paywayDescription',
    contributions: ['career.paywayContributions1', 'career.paywayContributions2'],
    tags: [
      { label: 'career.paywayTags1' },
      { label: 'career.paywayTags2' },
      { label: 'career.paywayTags3' },
    ],
  },

  {
    role: 'career.topologyRole',
    company: 'Formula Monks / TheoremOne',
    period: 'career.topologyPeriod',
    logo: 'monks.svg',
    logoWidth: 132,
    description: 'career.topologyDescription',
    contributions: ['career.topologyContributions1', 'career.topologyContributions2'],
    tags: ['TypeScript', 'React', 'TsED', 'MongoDB', 'Airtable'],
  },

  {
    role: 'career.screeningRole',
    company: 'TheoremOne',
    logo: 'theoremone.svg',
    logoWidth: 184,
    period: 'career.screeningPeriod',
    type: 'experience.concurrent',
    description: 'career.screeningDescription',
    contributions: ['career.screeningContributions1'],
    tags: [{ label: 'career.screeningTags1' }, { label: 'career.screeningTags2' }],
  },

  {
    role: 'career.awamoRole',
    company: 'awamo GmbH',
    period: 'career.awamoPeriod',
    logo: 'awamo.svg',
    logoWidth: 84,
    description: 'career.awamoDescription',
    contributions: ['career.awamoContributions1', 'career.awamoContributions2'],
    tags: ['React', 'TypeScript', 'Node.js', { label: 'career.awamoTags4' }],
  },

  {
    role: 'career.xischeRole',
    company: 'Xische & Co',
    period: 'career.xischePeriod',
    type: 'experience.contract',
    description: 'career.xischeDescription',
    contributions: [],
    tags: [],
  },

  {
    role: 'career.infoclanRole',
    company: 'Infoclan Uganda',
    period: 'career.infoclanPeriod',
    description: 'career.infoclanDescription',
    contributions: ['career.infoclanContributions1'],
    tags: [
      { label: 'career.infoclanTags1' },
      { label: 'career.infoclanTags2' },
      { label: 'career.infoclanTags3' },
    ],
  },

  {
    role: 'career.teachingRole',
    company: 'Kampala International University',
    period: 'career.teachingPeriod',
    description: 'career.teachingDescription',
    contributions: [],
    tags: [],
  },

  {
    role: 'career.designRole',
    company: 'Webmania / KillerDesignz',
    period: 2014,
    description: 'career.designDescription',
    contributions: [],
    tags: [],
  },
];

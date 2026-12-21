type ExperienceEntry = {
  role: string;
  company: string;
  period: string;
  type?: 'experience.concurrent' | 'experience.contract';
  logo?: string;
  logoWidth?: number;
  description: string;
  contributions: string[];
  tags: string[];
};

export const experience: ExperienceEntry[] = [
  {
    role: 'Senior Frontend Engineer',
    company: 'Locals Technologies / Rumble',
    period: 'Jan 2024 – Sep 2026',
    logo: 'locals.svg',
    logoWidth: 133,
    description:
      'Built creator-facing products across subscriptions, publishing, authentication and payments.',
    contributions: [
      'At Locals, developed account, onboarding and two-factor authentication experiences, alongside API integration and monorepo tooling.',
      'At Rumble, built reusable unified checkout components covering billing, plans, promotions, cards and payment status; collaborated with backend and QA on integration.',
    ],
    tags: ['TypeScript', 'Solid.js', 'Lit', 'CI/CD'],
  },

  {
    role: 'Full-Stack Engineer',
    company: 'Tensora / Patrol',
    period: '2025',
    type: 'experience.concurrent',
    logo: 'tensora.svg',
    logoWidth: 183,
    description: 'Built data-driven products for Bittensor network and staking workflows.',
    contributions: [
      'Developed backend APIs and indexing pipelines over ClickHouse datasets.',
      'Provisioned AWS infrastructure using Pulumi, ECS/Fargate and load balancers.',
    ],
    tags: ['TypeScript', 'ClickHouse', 'AWS', 'Pulumi'],
  },

  {
    role: 'Full-Stack Developer',
    company: 'PayWay Uganda',
    period: '2025',
    type: 'experience.concurrent',
    logo: 'payway.png',
    logoWidth: 125,
    description: 'Developed and supported PayWay Express payment and transaction workflows.',
    contributions: [
      'Worked on scheduled payments, authorization logic and API integrations.',
      'Investigated production issues and maintained payment functionality.',
    ],
    tags: ['Payments', 'REST APIs', 'Automation'],
  },

  {
    role: 'Software Engineer',
    company: 'Formula Monks / TheoremOne',
    period: 'Jul 2023 – Jul 2024',
    logo: 'monks.svg',
    logoWidth: 132,
    description: 'Led full-stack development of Topology, an operational workflow application.',
    contributions: [
      'Designed REST APIs, authentication and operational data flows.',
      'Built a configurable automation engine and contributed to architecture, testing and deployments.',
    ],
    tags: ['TypeScript', 'React', 'TsED', 'MongoDB', 'Airtable'],
  },

  {
    role: 'Technical Screener',
    company: 'TheoremOne',
    logo: 'theoremone.svg',
    logoWidth: 184,
    period: 'Oct 2021 – 2024',
    type: 'experience.concurrent',
    description: 'Evaluated engineering candidates through practical technical assessments.',
    contributions: ['Reviewed candidate code, problem-solving approaches and maintainability.'],
    tags: ['Code review', 'Technical assessment'],
  },

  {
    role: 'Senior Web Developer',
    company: 'awamo GmbH',
    period: 'May 2017 – Sep 2022',
    logo: 'awamo.svg',
    logoWidth: 84,
    description:
      'Built and maintained core banking applications supporting loans, savings, deposits, shares and transactions.',
    contributions: [
      'Delivered financial workflows across awamo360 Cockpit and Backoffice.',
      'Collaborated with product and QA on requirements, automated testing, release validation and production support.',
    ],
    tags: ['React', 'TypeScript', 'Node.js', 'Financial systems'],
  },

  {
    role: 'Senior Frontend Developer',
    company: 'Xische & Co',
    period: 'Aug – Sep 2021',
    type: 'experience.contract',
    description: 'Short-term frontend development engagement.',
    contributions: [],
    tags: [],
  },

  {
    role: 'Chief Technology Officer',
    company: 'Infoclan Uganda',
    period: 'Nov 2015 – May 2017',
    description:
      'Led technical delivery of client web and mobile products, infrastructure and deployments.',
    contributions: ['Mentored trainees and interns in practical technical skills.'],
    tags: ['Technical leadership', 'Web development', 'Infrastructure'],
  },

  {
    role: 'Graphic & Web Design Instructor',
    company: 'Kampala International University',
    period: 'Jun – Aug 2015',
    description:
      'Taught graphic and web design, developing practical technical communication skills.',
    contributions: [],
    tags: [],
  },

  {
    role: 'Early-career web and design work',
    company: 'Webmania / KillerDesignz',
    period: '2014',
    description: 'Combined graphic design and web technology in client-facing digital work.',
    contributions: [],
    tags: [],
  },
];

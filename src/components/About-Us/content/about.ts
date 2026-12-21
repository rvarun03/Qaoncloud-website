// Copy and data for the About-us "Our story" and "Our testing expertise" sections.
// Square-bracket text is placeholder copy: keep it as-is until the real facts are approved.

export type Fact = {
  label: string;
  value: string;
};

export type Service = {
  title: string;
  description: string;
  /** Existing route only. Leave undefined until the page exists. */
  href?: string;
};

export const ourStory = {
  heading: { title: 'Our', highlight: 'story' },
  label: 'Who we are',
  story:
    '[2 to 3 sentences: why QAonCloud was founded, the problem it set out to solve, and what it focuses on today.]',
  promise:
    "We don't promise bug-free software. We promise to find the problems that matter, show you the evidence and help your team fix them before users see them.",
  glance: {
    title: 'QAonCloud at a glance',
    /** Internal note; rendered in development only. */
    footnote: 'Verified facts only.',
    facts: [
      { label: 'Founded', value: '[Year]' },
      { label: 'Headquarters and offices', value: '[Locations]' },
      { label: 'Team size', value: '[Number, as of month and year]' },
      {
        label: 'Services',
        value:
          'Test automation, performance testing, security testing, continuous testing, ETL testing, Salesforce testing, test data management',
      },
      { label: 'Industries', value: 'Media & Entertainment, Travel Tech, [others]' },
      { label: 'Clients', value: '[Verified number or approved statement]' },
      { label: 'Engagement models', value: '[Dedicated team, project-based, managed service]' },
    ] satisfies Fact[],
  },
};

export const testingExpertise = {
  heading: { title: 'Our', highlight: 'testing expertise', description: 'What we do' },
  services: [
    {
      title: 'Test Automation',
      description: 'Frameworks, suites and maintenance built in your repository.',
      href: '/test-automation-testing-services',
    },
    // TODO: add href when an AI-assisted test automation page exists.
    {
      title: 'AI-Assisted Test Automation',
      description: 'AI-drafted tests and repairs, reviewed by engineers.',
    },
    {
      title: 'Performance Testing',
      description: 'Load, stress and endurance testing with clear reports.',
      href: '/performance-testing',
    },
    // TODO: add href when a security testing page exists.
    {
      title: 'Security Testing',
      description: 'Vulnerability assessment and penetration testing.',
    },
    // TODO: add href when a continuous testing page exists.
    {
      title: 'Continuous Testing',
      description: 'Test triggers, quality gates and triage in your pipeline.',
    },
    // TODO: add href when an ETL testing page exists.
    {
      title: 'ETL Testing',
      description: 'Source-to-target validation and data quality testing.',
    },
    // TODO: add href when a Salesforce testing page exists.
    {
      title: 'Salesforce Testing',
      description: 'Workflows, customizations, integrations and regression.',
    },
    // TODO: add href when a test data management page exists.
    {
      title: 'Test Data Management',
      description: 'Test data creation, masking and reusable data sets.',
    },
  ] satisfies Service[],
  industries: {
    label: 'Industries we know best:',
    items: ['Media & Entertainment', 'Travel Tech'],
  },
};

// ── "What clients can expect from us" (How we work) ──

export type Principle = {
  title: string;
  description: string;
  /** Only confirmed principles render. */
  confirmed: boolean;
};

export const howWeWork = {
  heading: { title: 'What clients can', highlight: 'expect from us', description: 'How we work' },
  // TODO: verify each principle reflects how QAonCloud genuinely works, then keep `confirmed: true`.
  principles: [
    {
      title: 'Independent view',
      description:
        'Our testers sit outside your build team, so they challenge assumptions instead of sharing them.',
      confirmed: true,
    },
    {
      title: 'Tests built around real journeys',
      description: 'We test how users and systems actually behave, not just individual features.',
      confirmed: true,
    },
    {
      title: 'Clear, shared reporting',
      description: 'You see the same results, evidence and defect status our engineers see.',
      confirmed: true,
    },
    {
      title: 'Work you own',
      description:
        "Test code lives in your repository, with documentation and handover so your team isn't locked in.",
      confirmed: true,
    },
  ] satisfies Principle[],
};

// ── "Meet the people behind QAonCloud" (Leadership and team) ──

export type Leader = {
  name: string;
  title: string;
  bio: string;
  /** Number only, e.g. "12". Rendered as "12 years in QA and testing". */
  years: string;
  expertise: string[];
  certifications: string;
  /** Leave empty to hide the LinkedIn link. */
  linkedin: string;
  /** Path under /public. Leave empty for the silhouette placeholder. */
  photo: string;
  /** Written approval received. Production renders approved leaders only. */
  approved: boolean;
};

export type TeamStat = {
  value: string;
  label: string;
};

// TODO: replace with real profiles and set `approved: true` only after written approval.
const placeholderLeader: Leader = {
  name: '[Name]',
  title: '[Title]',
  bio: '[2 to 3 sentences about their background and what they lead at QAonCloud.]',
  years: '[X]',
  expertise: ['[Expertise]', '[Expertise]', '[Expertise]'],
  certifications: '[Certifications]',
  linkedin: '',
  photo: '',
  approved: false,
};

export const team = {
  heading: { title: 'Meet the people', highlight: 'behind QAonCloud' },
  leaders: [placeholderLeader, placeholderLeader, placeholderLeader, placeholderLeader] satisfies Leader[],
  // TODO: fill in verified numbers. The strip is hidden in production until every value is set.
  stats: [
    { value: '[X]', label: 'QA engineers' },
    { value: '[X] yrs', label: 'Average experience' },
    { value: '[X]', label: 'Certified professionals' },
    { value: '[X]', label: 'Countries' },
  ] satisfies TeamStat[],
  areas: {
    label: 'Team areas:',
    items: [
      'Test automation',
      'Performance engineering',
      'Security testing',
      'Manual and exploratory testing',
      'Delivery management',
    ],
  },
  buttons: {
    // TODO: set when a full team page exists.
    meetFullTeam: { label: 'Meet the Full Team', href: '' },
    joinTeam: { label: 'Join Our Team', href: '/Careers' },
  },
};

// ── "Credentials and independent recognition" ──

export type Credential = {
  /** Orange label, e.g. "Certifications". */
  category: string;
  title: string;
  /** Line under the title: "{issuer} · {year}", or "{rating} · {count} reviews" for reviews. */
  detail: string;
  /** Issuing body, used for the logo's alt text ("{issuer} logo"). */
  issuer?: string;
  /** Path under /public. Empty = fallback circle. */
  logo?: string;
  /** Reviews only: live profile URL, opened in a new tab. */
  url?: string;
};

// TODO: before launch, replace every placeholder below with verified
// certifications, partnerships, awards and the LIVE review rating and count
// (never estimated or hard-coded from memory), or set showCredentials to false.
export const showCredentials = true;

export const credentials = {
  heading: {
    title: 'Credentials and',
    highlight: 'independent recognition',
    description: 'Shown with the issuing body and year.',
  },
  items: [
    {
      category: 'Certifications',
      title: '[ISO / ISTQB / other]',
      detail: '[Issuing body] · [Year]',
    },
    {
      category: 'Technology partnerships',
      title: '[Partner program]',
      detail: '[Cloud, CI/CD or test tool vendor] · [Year]',
    },
    {
      category: 'Awards',
      title: '[Award name]',
      detail: '[Issuer] · [Year]',
    },
    {
      category: 'Independent reviews',
      title: '[Clutch / G2 / GoodFirms]',
      detail: '[Rating] · [Review count] reviews',
    },
  ] satisfies Credential[] as Credential[],
};

// ── "See our work in practice" (case studies) ──

export type AboutCaseStudy = {
  industry: string;
  service: string;
  title: string;
  situation: string;
  /** Client-approved result only. Empty = "What changed" is hidden. */
  outcome: string;
  href: string;
};

// TODO: replace with real, client-approved case studies. Placeholder cards never render in production.
export const caseStudies = {
  heading: { title: 'See our work', highlight: 'in practice' },
  items: [
    {
      industry: '[Industry]',
      service: '[Service]',
      title: '[Regression automation for a weekly release team]',
      situation: '[...]',
      outcome: '[Verified outcome]',
      href: '/portfolio', // TODO: link to the individual case study once it exists
    },
    {
      industry: '[Industry]',
      service: '[Service]',
      title: '[Booking and payment testing for a travel platform]',
      situation: '[...]',
      outcome: '[Verified outcome]',
      href: '/portfolio', // TODO: link to the individual case study once it exists
    },
    {
      industry: '[Industry]',
      service: '[Service]',
      title: '[Cross-device QA for a streaming launch]',
      situation: '[...]',
      outcome: '[Verified outcome]',
      href: '/portfolio', // TODO: link to the individual case study once it exists
    },
  ] satisfies AboutCaseStudy[],
  links: {
    viewAll: { label: 'View All Case Studies', href: '/portfolio' },
    clients: { label: 'Meet Our Clients →', href: '/Clients' },
    // TODO: no Client Testimonials page exists yet; set href when it does. Hidden while empty.
    testimonials: { label: 'Read Client Testimonials →', href: '' },
  },
};

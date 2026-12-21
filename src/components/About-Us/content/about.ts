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

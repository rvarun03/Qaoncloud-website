/**
 * Engagement Models page copy.
 * Bracketed values ("[...]") are placeholders to confirm: they render in
 * development (with a console warning) and are hidden in production.
 */

export type EngagementVariant = 'black' | 'blue';
export type EngagementButtonVariant = 'primary' | 'secondary';

export interface EngagementDetail {
  term: string;
  value: string;
}

export interface EngagementModel {
  id: 'project' | 'dedicated' | 'flexible';
  variant: EngagementVariant;
  label: string;
  title: string;
  tagline: string;
  details: EngagementDetail[];
  button: {
    label: string;
    variant: EngagementButtonVariant;
    href: string;
  };
}

/* The contact form does not read a ?model= parameter yet, so every button
   links to the contact page itself. */
const CONTACT_HREF = '/Contact-us';

export const engagementOptions = {
  heading: {
    title: 'Choose the engagement',
    highlight: 'that fits your work',
    description: 'Three ways to work with us.',
  },
  models: [
    {
      id: 'project',
      variant: 'black',
      label: 'Defined scope',
      title: 'Project-Based QA Testing',
      tagline: 'A defined scope, timeline and deliverable.',
      details: [
        { term: 'Best for', value: 'Launches, migrations, audits, framework builds and one-time test automation or performance projects' },
        { term: 'How it runs', value: 'We agree scope, milestones and exit criteria up front, then deliver against them' },
        { term: 'You get', value: 'A clear plan, defined outputs and a closing report' },
        { term: 'Billing basis', value: '[Fixed price per scope or milestone; confirm]' },
      ],
      button: { label: 'Discuss a project', variant: 'secondary', href: CONTACT_HREF },
    },
    {
      id: 'dedicated',
      variant: 'blue',
      label: 'Ongoing product',
      title: 'Dedicated QA Team',
      tagline: 'Engineers who work only on your product.',
      details: [
        { term: 'Best for', value: 'Ongoing products, long roadmaps and teams that need deep product knowledge' },
        { term: 'How it runs', value: 'QA engineers and a lead join your sprints, standups and tools' },
        { term: 'You get', value: 'A stable team that learns your product and builds up coverage over time' },
        { term: 'Billing basis', value: '[Monthly team rate; confirm]' },
      ],
      button: { label: 'Build my team', variant: 'primary', href: CONTACT_HREF },
    },
    {
      id: 'flexible',
      variant: 'black',
      label: 'Variable workload',
      title: 'Flexible QA Services',
      tagline: 'Scale capacity up or down as your releases change.',
      details: [
        { term: 'Best for', value: 'Variable workloads, seasonal peaks, evolving scope and teams that need extra hands around a release' },
        { term: 'How it runs', value: 'You draw on QA capacity as needed, by sprint, release or month' },
        { term: 'You get', value: 'Support when you need it, without committing to a full team' },
        { term: 'Billing basis', value: '[Hourly, daily or monthly pool; confirm]' },
      ],
      button: { label: 'Get flexible capacity', variant: 'secondary', href: CONTACT_HREF },
    },
  ] satisfies EngagementModel[],
  managedService: {
    // TODO: confirm that a Managed QA Service is offered before launch.
    enabled: true,
    label: 'Optional · if offered',
    title: 'Managed QA Service',
    text: 'We own the QA function end to end and report on outcomes.',
    link: { label: 'Ask about managed QA', href: CONTACT_HREF },
  },
};

/* ── "Project-based, dedicated team and flexible QA compared" ── */

export interface ComparisonCell {
  text: string;
  /** Real copy that still needs sign-off: shows a "[confirm]" note in development only. */
  needsConfirm?: boolean;
}

export interface EngagementComparisonRow {
  aspect: string;
  project: ComparisonCell;
  dedicated: ComparisonCell;
  flexible: ComparisonCell;
}

export const engagementComparison = {
  heading: {
    title: 'Project-based, dedicated team and flexible QA',
    highlight: 'compared',
    description: 'Compare at a glance.',
  },
  /* Column order matches the cards above; "dedicated" is the highlighted column. */
  columns: [
    { key: 'project', label: 'Project-Based' },
    { key: 'dedicated', label: 'Dedicated Team', highlighted: true },
    { key: 'flexible', label: 'Flexible' },
  ] as const,
  rows: [
    {
      aspect: 'Scope',
      project: { text: 'Defined and bounded' },
      dedicated: { text: 'Ongoing and evolving' },
      flexible: { text: 'Variable' },
    },
    {
      aspect: 'Team',
      project: { text: 'Assembled for the project' },
      dedicated: { text: 'Fixed, long-term' },
      flexible: { text: 'Scaled to demand' },
    },
    {
      aspect: 'Product knowledge',
      project: { text: 'Built during the project' },
      dedicated: { text: 'Deepens over time' },
      // TODO: confirm this claim before launch.
      flexible: { text: 'Retained across engagements', needsConfirm: true },
    },
    {
      aspect: 'Your involvement',
      project: { text: 'Review at milestones' },
      dedicated: { text: 'Daily collaboration' },
      flexible: { text: 'As needed' },
    },
    {
      aspect: 'Handling change',
      project: { text: 'Through scope changes' },
      dedicated: { text: 'Absorbed in the backlog' },
      flexible: { text: 'Adjust capacity' },
    },
    {
      aspect: 'Billing basis',
      project: { text: '[Fixed; confirm]' },
      dedicated: { text: '[Monthly; confirm]' },
      flexible: { text: '[Hourly or pool; confirm]' },
    },
    {
      aspect: 'Time to start',
      project: { text: '[X weeks; confirm]' },
      dedicated: { text: '[X weeks; confirm]' },
      flexible: { text: '[X weeks; confirm]' },
    },
    {
      aspect: 'Best for',
      project: { text: 'One-off deliverables' },
      dedicated: { text: 'Long-term products' },
      flexible: { text: 'Changing workloads' },
    },
  ] satisfies EngagementComparisonRow[],
};

/* ── "Find your starting point" ── */

export interface StartingPointCard {
  situation: string;
  /** Model name, rendered as the accent-blue link */
  highlight: string;
  /** Text after the model name (may be empty) */
  rest: string;
  href: string;
  /** Only confirmed cards render */
  confirmed: boolean;
}

/* The model cards in "Choose the engagement" have no ids of their own,
   so model links point to that section's heading. */
const MODELS_ANCHOR = '#engagement-options-heading';

export const findStartingPoint = {
  sectionId: 'fit',
  heading: {
    title: 'Find your',
    highlight: 'starting point',
    description: 'Which model fits?',
  },
  cards: [
    {
      situation: 'Our scope is clear and has an end date.',
      highlight: 'Project-based QA testing',
      rest: '',
      href: MODELS_ANCHOR,
      confirmed: true,
    },
    {
      situation: 'We ship continuously and need QA inside the team.',
      highlight: 'Dedicated QA team',
      rest: '',
      href: MODELS_ANCHOR,
      confirmed: true,
    },
    {
      situation: 'Our workload swings with releases and campaigns.',
      highlight: 'Flexible QA services',
      rest: '',
      href: MODELS_ANCHOR,
      confirmed: true,
    },
    {
      situation: 'Requirements are still changing.',
      highlight: 'Dedicated or flexible.',
      rest: 'A fixed scope rarely survives shifting requirements.',
      href: MODELS_ANCHOR,
      confirmed: true,
    },
    {
      situation: "We're new to outsourced QA and want to test the fit.",
      highlight: 'Start with a focused pilot',
      rest: 'on one product area or pipeline, then decide.',
      href: CONTACT_HREF,
      // TODO: confirm that a focused pilot is offered; set to false to hide this card.
      confirmed: true,
    },
    {
      situation: 'We have no QA function today.',
      highlight: 'Dedicated team or managed service',
      rest: ', with us setting up the process and tools.',
      href: CONTACT_HREF,
      // TODO: confirm that a managed service is offered; set to false to hide this card.
      confirmed: true,
    },
  ] satisfies StartingPointCard[],
  banner: {
    lead: "You don't have to stay in one model.",
    text: 'Many teams start with a project or pilot, move to a dedicated team and flex capacity around peaks. We review the fit with you at regular intervals.',
    button: { label: 'Find the Right Model', href: CONTACT_HREF },
  },
};

/* ── "Commitments in every model" (closes "What stays the same") ── */

export interface Commitment {
  text: string;
  /** Only confirmed items render */
  confirmed: boolean;
}

export interface ServicesLinePart {
  text: string;
  /** Existing service route; omit to render plain text */
  href?: string;
}

export const commitments = {
  title: 'Commitments in every model',
  items: [
    // TODO: confirm items 1, 2, 4 and 5 with QAonCloud ("keep only what QAonCloud can honor");
    // set confirmed: false on any that can't be promised.
    { text: 'A named lead and clear point of contact', confirmed: true },
    { text: 'Test assets and code kept in your repository', confirmed: true },
    { text: 'Transparent reporting: you see what we see', confirmed: true },
    { text: "Knowledge transfer and documentation so you're never locked in", confirmed: true },
    { text: 'Confidentiality and IP terms agreed in the contract', confirmed: true },
  ] satisfies Commitment[],
  servicesLine: [
    { text: 'Our ' },
    { text: 'test automation', href: '/test-automation-testing-services' },
    { text: ', ' },
    { text: 'performance testing', href: '/performance-testing' },
    { text: ', ' },
    // TODO: link once a security testing service page exists.
    { text: 'security testing' },
    { text: ' and ' },
    // TODO: link once a continuous testing service page exists.
    { text: 'continuous testing' },
    { text: ' services work under any of these models.' },
  ] satisfies ServicesLinePart[],
};

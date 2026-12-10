import { ContentWrapper } from '@/components/Common/ContentWrapper/ContentWrapper'
import React from 'react'
import classes from "./page.module.css"
import FAQs from '@/components/Industries/FAQS/FAQs'
import { Banner } from '@/components/Common/Banner/Banner'
import ComparisonTable from '@/components/Industries/ComparisonTable/Comparisontable';
import FinTechteamSection from '@/components/Industries/FinTech/FinTechteams/FinTechteamSection'
import { ComparisonRow } from '@/components/Industries/ComparisonTable/Comparisontable';
import ClientSlider from '@/components/Common/Slider/Slider'
import ReleaseRegulations from '@/components/Industries/ReleaseRegulations/ReleaseRegulations'
import WorkWell from '@/components/Industries/WorkWell/WorkWell'
import { Binoculars, FileChartColumn, Headset, Paintbrush, ScanEye } from 'lucide-react'
import { forwardRef } from 'react'
import Mistakes from '@/components/Industries/Mistakes/Mistakes'
import IndustryPageHeader from '@/components/Industries/FinTech/Header/IndustryPageHeader'
import SectionDivider from '@/components/Common/SectionDivider/SectionDivider'
import StepSection, { FlowIcon, type ServiceStep } from '@/components/Services/StepsSection'
import WhatYouGetSection, { type FunctionalTestingDeliverable } from '@/components/FunctionalTesting/WhatYouGetSection/WhatYouGetSection'
import AiTestingEffectivenessSection, { type AiTestingCapability } from '@/components/FunctionalTesting/AiTestingEffectivenessSection/AiTestingEffectivenessSection'
import CaseStudiesSection from '@/components/FunctionalTesting/CaseStudiesSection/CaseStudiesSection'
import { functionalTestingCaseStudies } from '@/data/integrationTestingCaseStudies'

const pageTitle = "Integration & API Testing Services | QAonCloud";
const pageDescription =
  "QAonCloud's AI-powered integration and API testing catches the failures that happen between systems. Smarter coverage across endpoints, data flows, and third-party dependencies.";
const socialTitle = pageTitle.endsWith(" | QAonCloud") ? pageTitle : `${pageTitle} | QAonCloud`;

export const metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "/fintech-software-testing",
    languages: {
      en: "/fintech-software-testing",
      "x-default": "/fintech-software-testing",
    },
  },
  openGraph: {
    title: socialTitle,
    description: pageDescription,
    url: "/fintech-software-testing",
  },
  twitter: {
    title: socialTitle,
    description: pageDescription,
  },
};
const finTechData = {
  title: "FinTech teams",
  highlight: "ship faster with QAonCloud",
  featured: {
    logoSrc: "/logos/avanti.png",
    logoAlt: "avanti",
    logoLink: "https://docsend.com/view/gxyqru5wr72twj8p",
    statHighlight: "Reduction",
    statRest: "in the number of production defects",
    quote: '"With domain knowledge and expertise, QA teams, have reduced the bugs and enhanced the app quality by setting up QA processes for a number of test scenarios and features."',
    caseStudyLink: "https://docsend.com/view/gxyqru5wr72twj8p",
    image: "/Images/Fintech/shipfasterimage.png",
    imageAlt: "Glowing crypto coins",
  },
  testimonials: [
   
    {
       
      quote: "QAonCloud team members are flexible and adaptive. The QA testers are collaborative and function effectively with the available data, and can easily adapt to the requirements as and when needed. The team manager maintains high efficiency and productivity among the teams while pushing them to be autonomous and self-sufficient.",
      author: { name: "Ishansh Singh", role: "Product Specialist, Avanti", avatar: "/Images/Fintech/Ishansh_Avanti.png" },
    },
     {
        
      quote:
        "The team is highly flexible, and they've done a fantastic job quickly learning both the platform and our clients' specific needs so we can deliver quality working custom software on time.",
      author: {
        name: "",
        role: "Head of Delivery, a US-based FinTech firm",
         avatar: "/profileFintech.jpg",
      },
    },
  ],
};

const mistakesData = {
  title: "Your units pass. Your ",
  highlight: "integrations fail.",
  description: (
    <>
      Every service works in isolation. Unit tests are green. Then two systems talk to each other in production and something breaks quietly — bad data, wrong status codes, timeouts nobody accounted for.
    </>
  ),
  cards: [
    { title: "APIs tested in isolation, not in context", description: "Single-endpoint checks miss failures that happen in sequences — where one response becomes invalid input for the next call and breaks downstream flows." },
    { title: "Third-party dependencies are a black box", description: `Payment gateways, identity providers, CRMs, and rate limits shift without warning — leaving you to discover field or format changes from users instead of tests.` },
    { title: "Integration bugs are hard to reproduce & unowned", description: "Timing, state, and handoffs between frontend, backend, and external services create hard-to-reproduce bugs when cross-system contracts lack clear ownership." },
  ],
}

const releaseRegulationsData = {
  title: "AI-powered integration and API testing.  ",
  highlight: "Test the gaps, not just the pieces.",
  description: `We test how your systems interact across APIs, data flows, and third-party dependencies — mapping risk and targeting test scenarios where failures are most likely.`,
  cards: [
    { title: "AI maps your integration surface", description: "Our AI analyses API contracts, service dependencies, and data flows to build a complete map of endpoints, handoffs, and high-risk integration points." },
    { title: "Contract & dependency validation", description: "We validate request/response schemas, status codes, and error handling while AI monitors third-party API shifts before breaking changes hit production." },
    { title: "Outcomes you can measure", description: "Integration defect rate, API failures caught pre-release, and third-party incidents prevented — showing systems work together, not just return 200." },
  ],
}

const ChartTrendIcon = forwardRef<SVGSVGElement, { size?: number; color?: string; className?: string }>(
  ({ size = 35, color = "#FF8641", className = "" }, ref) => (
    <svg
      ref={ref}
      width={size}
      height={size}
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Vertical bars */}
      <line x1="3"  y1="20" x2="3"  y2="14" />
      <line x1="7"  y1="20" x2="7"  y2="11" />
      <line x1="11" y1="20" x2="11" y2="14" />
      <line x1="15" y1="20" x2="15" y2="9"  />
      {/* Trend line — starts ABOVE bars with a gap */}
      <polyline points="1,12 6,7 10,10 21,2" />
    </svg>
  )
)
ChartTrendIcon.displayName = "ChartTrendIcon";

const WorkWellData = {
  title: "We work well with",
  highlight: "FinTech teams",
  description: "",
  steps: [
            { icon: Headset, title: '1. Discovery call', description: 'We learn your product, your compliance requirements, and where QA is slowing you down. ' },
            { icon: ScanEye, title: '2. A focused Pilot', description: "We’ll start with a focused 1-month engagement. You’ll know we’re a fit, when you see 40% faster releases. " },
            { icon: ChartTrendIcon, title: '3. Scale together', description: "We’ll grow with your product. More surfaces, more test coverage, more ownership." },
  ]}

const functionalTestingSteps: ServiceStep[] = [
  {
    id: 1,
    label: 'Step 1',
    position: 'left',
    title: 'Map your integration landscape',
    description: 'We learn your architecture — services, APIs, third-party dependencies, data flows, and the integration points that carry the most risk. AI builds a dependency map. We define success metrics together: target integration defect rate, critical paths, coverage thresholds.',
    icon: Binoculars,
  },
  {
    id: 2,
    label: 'Step 2',
    position: 'right',
    title: 'Build an intelligent integration test suite',
    description: 'AI generates test scenarios based on your dependency graph, API contracts, and historical defect data. Engineers review and add domain-specific scenarios — the business-critical chains and edge cases that need product context.',
    icon: FlowIcon,
  },
  {
    id: 3,
    label: 'Step 3',
    position: 'left',
    title: 'Run targeted integration tests every release',
    description: 'Each build triggers AI-powered impact analysis. When a service changes, AI identifies which integrations and downstream flows are affected. Only the relevant test scenarios run — targeted coverage, no wasted cycles.',
    icon: Paintbrush,
  },
  {
    id: 4,
    label: 'Step 4',
    position: 'right',
    title: 'Monitor, report, improve',
    description: ` Continuous API monitoring between releases. Detailed reporting every cycle — contract violations, integration failures, third-party anomalies, and coverage trends. Each cycle makes the AI smarter about where your integrations are most likely to fail.`,
    icon: FileChartColumn,
  },
]

const functionalTestingDeliverables: FunctionalTestingDeliverable[] = [
  {
    title: 'Integration test suite',
    description: 'AI-generated, risk-weighted test scenarios covering API contracts, service interactions, data flows, and third-party dependencies. Traceable to the integration point it protects.',
    imageSrc: '/Images/FunctionalTesting/WhatYouGet/TestCases.png',
    tone: 'dark',
  },
  {
    title: 'API contract validation reports',
    description: 'Schema mismatches, missing fields, unexpected status codes, error handling gaps. Caught before deployment, not after.',
    imageSrc: '/Images/FunctionalTesting/WhatYouGet/BugReports_Matched.png',
    tone: 'dark',
  },
  {
    title: 'Integration bug reports',
    description: 'Exact reproduction steps across services, request/response payloads, environment details, and root cause analysis. Your engineers can fix without guesswork.',
    tone: 'blue',
  },
  {
    title: 'Outcome reports ',
    description: 'Integration defect rate, API failures caught pre-release, contract violations detected, third-party incidents prevented. The numbers that tell you your integrations are protected.',
    tone: 'blue',
  },
];

const aiTestingCapabilities: AiTestingCapability[] = [
  {
    number: '01',
    title: 'Dependency graph analysis',
    description: ' AI maps the full dependency graph of your application — which services call which, what data flows where, and which integration points have the highest failure probability. Tests are generated based on actual system architecture, not a spreadsheet someone maintains manually.',
  },
  {
    number: '02',
    title: 'Intelligent scenario generation',
    description: ' Real integration failures happen in sequences. AI generates multi-step test scenarios that mirror real usage patterns — user signs up → triggers email service → writes to CRM → fires webhook. It tests the chain, not just the links.',
  },
  {
    number: '03',
    title: 'Data flow validation',
    description: 'AI traces data as it moves between systems. Input values, transformations, format conversions, edge cases in data types. If a field changes shape between services, AI catches the mismatch before it corrupts downstream data.',
  },
  {
    number: '04',
    title: 'Anomaly detection on API behaviour',
    description: "AI baselines your API response patterns — latency, payload structure, error rates. When something deviates, it flags it. A third-party endpoint that starts returning 5% more errors than usual? You'll know before your users feel it.",
  },
];


const fintechRows: ComparisonRow[] = [
  {
    alternative: "Testing APIs in isolation",
    problem: "Individual endpoints pass. Integrations fail. You're testing the pieces, not how they work together.",
    difference: "AI maps dependencies and tests the full interaction chain. We catch the failures that happen between systems.",
  },
  {
    alternative: "Manual integration testing",
    problem: "Too slow to keep up with microservices and frequent releases. Engineers build Postman collections that go stale in a week.",
    difference: "AI-generated scenarios that evolve with your architecture. No stale collections. No manual maintenance.",
  },
  {
    alternative: "Contract testing tools alone",
    problem: "Catches schema mismatches but misses behavioural failures — timeouts, race conditions, data corruption across services.",
    difference: "Contract validation plus AI-powered scenario testing and anomaly detection. Schema and behaviour, not just schema.",
  },
  {
    alternative: "Your engineers doing integration QA",
    problem: "They wrote the services. They'll miss the assumptions baked into the integration. And they should be building, not testing.",
    difference: "Fresh eyes backed by AI. We find the integration gaps your team can't see — and prove it in your defect metrics.",
  },
];

export default function page() {
  return (
    <div>
      <div className={classes.container}>
        <div className={classes.pageContent}>
          <div className={classes.homeHeroBg}>
            <IndustryPageHeader
              tag="Integration & API Testing Services | QAonCloud"
              title="Your features work alone. Do they work together?"
              description={
                <>
                  Most bugs don't live inside a single module. They live in the gaps — where your frontend talks to your backend, your backend talks to a payment gateway, and a third-party API changes its response format without telling you. Our AI-powered integration and API testing finds the failures that happen between systems, before your users do.
                  <span className={classes.brightBadges}>
                    ✅ Smarter endpoint coverage     ✅ End-to-end data flow checks  ✅ Resilience against API shifts.
                  </span>
                </>
                

              }
              imageSrc="/Images/IntegrationTesting/Integration-Testing.png"
              imageAlt="FinTech Card"
              secondaryButtonText="See How We Work"
              secondaryButtonHref="/How-we-work"
            />
          </div>
          <ClientSlider heading="Trusted by 60+ global teams" />
          <SectionDivider />
          <ContentWrapper>
            <Mistakes
              {...mistakesData}
            />
          </ContentWrapper>
          <SectionDivider />
          <ContentWrapper>
            <ReleaseRegulations
              {...releaseRegulationsData}
            />
          </ContentWrapper>
            <SectionDivider />
            
          <ContentWrapper>
            
           <StepSection
              title="How we test your "
              highlight="integrations and APIs"
              steps={functionalTestingSteps}
            />
            </ContentWrapper>
           <SectionDivider />
          <ContentWrapper>
            <WhatYouGetSection deliverables={functionalTestingDeliverables} />
          </ContentWrapper>
          <SectionDivider />
          <ContentWrapper>
            <AiTestingEffectivenessSection
              title="How"
              highlight="AI"
              trailingText="makes integration testing more effective"
              description="AI doesn't just call your endpoints. It understands how your systems depend on each other."
              capabilities={aiTestingCapabilities}
            />
          </ContentWrapper>
          <SectionDivider />
           <ContentWrapper>
            <ComparisonTable title="Here’s why " highlight="teams choose us" rows={fintechRows} />
          </ContentWrapper>
          <SectionDivider />
          <ContentWrapper>
            <CaseStudiesSection
              heading="Real outcomes."
              highlightedHeading="Real teams."
              caseStudies={functionalTestingCaseStudies}
            />
          </ContentWrapper>
          <FAQs
            title="FAQs"
            highlight=""
            faqs={[
              { question: "What's the difference between API testing and integration testing?", answer: "API testing validates individual endpoints — request, response, status codes. Integration testing validates how those APIs work together — data flowing between services, contract compatibility, failure handling across system boundaries. We do both." },
              { question: "Do you test third-party integrations?", answer: "Yes. Payment gateways, identity providers, CRMs, notification services — if your product depends on it, we test and monitor it. AI baselines their behaviour and flags changes before they break your flows." },
              { question: "Can you work with our existing API tests? ", answer: " Absolutely. We assess what you have, fill the gaps, and layer AI-driven scenario generation and monitoring on top. We build on what's working, not throw it out." },
              { question: "How do you handle microservices architectures?", answer: "AI maps the dependency graph across your services and identifies the highest-risk integration points. Test scenarios cover the full interaction chains — not just individual service endpoints. Each deployment triggers targeted tests for the services affected by the change." },
              { question: 'How do you measure success?', answer: " Integration defect rate, API failures caught pre-release, contract violations detected, third-party incidents prevented. The metrics that tell you your systems actually work together — not just that individual endpoints return 200." },
              { question: 'How quickly can you start?', answer: "Most teams are up and running within 2–3 weeks. You'll see measurable improvement in integration defect rates within the first month." },
              { question: 'How does pricing work?', answer: "Based on scope and outcomes — number of services, integration complexity, third-party dependencies, release cadence. Not headcount. Book a discovery call and we'll give you a real number."},
            ]}
          />
          <ContentWrapper>
            <Banner
              title="Your services work alone. We make sure they work together."
              
              description="Start with a focused pilot on your highest-risk integration chain. You'll see the difference in your defect numbers within the first release cycle."
              ctaLabel="Talk To An Expert"
              ctaHref="/Contact-us"
              decorativeImage="/Images/Footer/HomePage.png"
            />
          </ContentWrapper>
          <SectionDivider />
          
        </div>
      </div>
    </div>
  )
}

import type { Metadata } from 'next';
import AgenticAiTestingSection from '@/components/AgenticAiTesting/AgenticAiTestingSection';
import AgenticAiEvidenceSection from '@/components/AgenticAiTesting/AgenticAiEvidenceSection';
import AgenticAiValidationSection from '@/components/AgenticAiTesting/AgenticAiValidationSection';
import NumberedCardsSection from '@/components/Common/NumberedCardsSection/NumberedCardsSection';
import type { NumberedInfoCardProps } from '@/components/Common/NumberedCardsSection/NumberedInfoCard';
import type { InfoCardProps } from '@/components/Common/InfoCard/InfoCard';
import type { EvidenceCard } from '@/components/AgenticAiTesting/AgenticAiEvidenceSection';
import classes from './page.module.css';
import StepSection, { FlowIcon, type ServiceStep } from '@/components/Services/StepsSection'
import { Binoculars, CircleCheck, FileChartColumn, Paintbrush, TriangleAlert } from 'lucide-react';
import AgenticAiEvaluationSection from '@/components/AgenticAiTesting/AgenticAiEvaluationSection';
import IndustryPageHeader from '@/components/Industries/FinTech/Header/IndustryPageHeader';
import SectionDivider from '@/components/Common/SectionDivider/SectionDivider';
import ComparisonTable, { ComparisonRow } from '@/components/Industries/ComparisonTable/Comparisontable';
import { ContentWrapper } from '@/components/Common/ContentWrapper/ContentWrapper';
import { Banner } from '@/components/Common/Banner/Banner';
import ClientSlider from '@/components/Common/Slider/Slider'
import FAQs from '@/components/Industries/FAQS/FAQs'

const agentTestingCoverageCards: NumberedInfoCardProps[] = [
  {
    number: '01',
    heading: 'AI readiness assessment',
    description:
      'Before investing, you need to know what you are working with. We evaluate your data, infrastructure, systems, skills, and processes to identify readiness gaps and the requirements for AI adoption.',
    footerText: 'DATA → INFRASTRUCTURE → READINESS',
  },
  {
    number: '02',
    heading: 'AI use case prioritization',
    description:
      'Not every idea deserves a pilot. We identify business processes and product opportunities where AI can deliver measurable value, then rank them by feasibility, effort, business impact, and risk.',
    footerText: 'OPPORTUNITIES → SCORING → PRIORITIES',
  },
  {
    number: '03',
    heading: 'Strategy roadmap and technology direction',
    description:
      'A strategy needs a sequence, and the wrong model, platform, or integration approach is expensive to reverse. We build a phased adoption roadmap with priorities, dependencies, and milestones, and evaluate AI models, platforms, and architecture options against your business and technical requirements.',
    footerText: 'ARCHITECTURE → ROADMAP → MILESTONES',
  },
  {
    number: '04',
    heading: 'AI risk assessment and governance',
    description:
      "AI introduces risks that traditional projects don't. We identify security, privacy, compliance, and operational risks, and define governance practices, ownership, and controls for responsible adoption.",
    footerText: 'RISK → GOVERNANCE → CONTROLS',
  },
  {
    number: '05',
    heading: 'AI quality and evaluation strategy',
    description:
      'An AI feature needs a definition of "ready". We establish evaluation frameworks, quality benchmarks, acceptance criteria, and release requirements to validate AI functionality and reliability.',
    footerText: 'BENCHMARKS → CRITERIA → RELEASE GATE',
  },
  {
    number: '06',
    heading: 'Consultants handle the judgement calls',
    description:
      'Strategy depends on trade-offs. Our consultants combine business, technical, and quality expertise to weigh options, challenge assumptions, and decide what is realistic for your organisation.',
    footerText: 'TRADE-OFFS → VALIDATION → JUDGMENT',
  },
];

const agenticAiChallengeCards: InfoCardProps[] = [
  {
    icon: <TriangleAlert size={30} strokeWidth={2} aria-hidden="true" />,
    heading: "Wrong use cases get funded",
    description: "Teams often back the most exciting idea, not the most valuable one. Without a clear way to rank opportunities by value, feasibility, effort, and risk, budget goes to initiatives that may never pay back.",
  },
  {
    icon: <TriangleAlert size={30} strokeWidth={2} aria-hidden="true" />,
    heading: "Foundations are missing",
    description: "Data quality, integrations, infrastructure, and ownership gaps usually surface after the pilot is underway. By then, fixing them costs time and momentum.",
  },
  {
    icon: <TriangleAlert size={30} strokeWidth={2} aria-hidden="true" />,
    heading: "Risk surfaces late",
    description: "Security, privacy, and compliance questions are easy to postpone. When they arrive during rollout, they can stop a launch that looked ready.",
  },
  {
    icon: <TriangleAlert size={30} strokeWidth={2} aria-hidden="true" />,
    heading: "Nobody can prove it works",
    description: "Without evaluation criteria and release requirements, teams can't say when an AI feature is ready for production. Decisions come down to opinion.",
  },
];

const agenticAiValidationCards: InfoCardProps[] = [
  {
    icon: <CircleCheck size={30} strokeWidth={2} aria-hidden="true" />,
    heading: "Use cases chosen on value, not hype",
    description: "We identify opportunities across your business and product, then rank them by business impact, feasibility, effort, and risk. You know what to pursue first, and what to leave for later.",
  },
  {
    icon: <CircleCheck size={30} strokeWidth={2} aria-hidden="true" />,
    heading: "A readiness view you can act on",
    description: "We review business, data, technology, quality, security, and operational readiness. You see what is ready, what needs work, and what to fix before a pilot begins.",
  },
  {
    icon: <CircleCheck size={30} strokeWidth={2} aria-hidden="true" />,
    heading: "Governance and risk built in",
    description: "We identify security, privacy, compliance, and operational risks early, and define ownership and controls for responsible AI adoption.",
  },
  {
    icon: <CircleCheck size={30} strokeWidth={2} aria-hidden="true" />,
    heading: "A roadmap with proof points",
    description: "We build a phased AI strategy roadmap with priorities, dependencies, and success criteria, including how each AI feature will be measured and approved for release.",
  },
];

const agenticAiEvidenceCards = [
  {
    heading: 'AI readiness report',
    description: 'Assessment findings across eight areas, with readiness gaps and improvement priorities. Each rating is supported by evidence and recommended actions.',
  },
  {
    heading: 'AI use-case assessment',
    description: 'Opportunities ranked by value, feasibility, effort, and risk, so you know what to pursue first.',
  },
  {
    heading: 'AI strategy roadmap',
    description: 'A phased adoption plan with milestones, dependencies, and success criteria, including architecture, model, platform, and integration recommendations matched to your requirements.',
  },
  {
    heading: 'AI evaluation framework',
    description: 'Quality benchmarks, evaluation methods, and release criteria for AI features.',
  },
  {
    heading: 'AI governance guidelines',
    description: 'Risk controls, responsibilities, and governance recommendations for responsible AI adoption.',
  },
  {
    heading: 'AI pilot plan',
    description: 'Defined scope, success metrics, and validation requirements for your first initiative.',
  },
];

const functionalTestingSteps: ServiceStep[] = [
  {
    id: 1,
    label: 'Step 1',
    position: 'left',
    title: 'Understand your business and AI goals',
    description: 'We learn your objectives, constraints, stakeholders, and any AI work already underway. We identify suitable AI opportunities and define what success looks like.',
    icon: Binoculars,
  },
  {
    id: 2,
    label: 'Step 2',
    position: 'right',
    title: 'Assess readiness across six areas',
    description: 'We review data, infrastructure, integrations, existing tools, and organisational capabilities. Each area is rated, with findings and evidence.',
    icon: FlowIcon,
  },
  {
    id: 3,
    label: 'Step 3',
    position: 'left',
    title: 'Prioritise use cases and evaluate risk',
    description: 'We rank use cases by value and feasibility, and identify AI-related risks. We define requirements for performance, accuracy, security, governance, and evaluation.',
    icon: Paintbrush,
  },
  {
    id: 4,
    label: 'Step 4',
    position: 'right',
    title: 'Build the strategy roadmap',
    description: 'We create a phased roadmap with recommended initiatives, technical direction, priorities, dependencies, and success criteria.',
    icon: FileChartColumn,
  },
]

const fintechRows: ComparisonRow[] = [
  {
    alternative: "In-house QA team",
    problem: "Takes months to hire. Still misses bugs because they're too close to the code. No AI layer to find the gaps.",
    difference: "Productive in weeks. AI finds coverage gaps your team can't see. Measurable defect reduction from month one.",
  },
  {
    alternative: "Offshore QA vendors",
    problem: "Junior testers following scripts. They log what failed — they don't tell you what's at risk.",
    difference: "Senior engineers backed by AI. We reduce your escaped defect rate and prove it in your metrics.",
  },
  {
    alternative: "AI testing tools alone",
    problem: "Great at generating test cases. Terrible at knowing which ones matter.",
    difference: "AI handles test intelligence. Engineers handle judgment. You get both.",
  },
  {
    alternative: "Your engineers doing QA",
    problem: "Your most expensive people doing work that isn't their job. Features don't ship. Bugs still escape.",
    difference: "Free your engineers to build. We deliver fewer production bugs and higher coverage — with people and AI built for it.",
  },
];

export const metadata: Metadata = {
  title: 'Agentic AI Testing | QAonCloud',
  description:
    'Systematic testing for AI agents that use tools, navigate complex workflows, and act independently.',
  alternates: {
    canonical: '/agentic-ai-testing',
  },
};

export default function AgenticAiTestingPage() {
  return (
    <div>
      <div className={classes.container}>
        <div className={classes.pageContent}>
          <IndustryPageHeader
              tag="AI STRATEGY & CONSULTING"
              title="Know where AI will pay off before you invest in it."
              description="Many AI initiatives start with a tool and end with a stalled pilot, because the use case was wrong, the data wasn't ready, or nobody could prove the feature was good enough to release."
              secondaryHeading="Most consulting tells you what to build. QAonCloud defines how it will be evaluated, governed, and approved."
              secondaryDescription="We cover AI readiness assessment, use case prioritization, risk assessment, and governance — covering value-ranked use cases, pre-pilot readiness gaps, and built-in release criteria before you scale."
              imageSrc="/Images/IntegrationTesting/Integration-Testing.png"
              imageAlt="AI agent workflow visualisation"
              buttonText="Talk To An Expert"
              secondaryButtonText="See How We Work"
              secondaryButtonHref="/How-we-work"
            />
            <ClientSlider heading="Trusted by 60+ global teams" />
                      <SectionDivider />
          <AgenticAiTestingSection
            ariaLabel="AI Strategy and Consulting challenges"
            title="Your AI pilot looked promising. What happens when you "
            highlight="try to scale it?"
            description={`The team picked a tool. The prototype worked. The demo impressed everyone.

          Then the questions started. Who owns the data? How does this connect to our core systems? What happens to sensitive information sent to the AI provider? And what does "good enough" actually mean?

          Nobody had answers. The pilot stalled.`}
            problemStatement="That's the problem with starting AI adoption from the tool instead of the strategy."
            cards={agenticAiChallengeCards}
          />
          <SectionDivider />

          <AgenticAiValidationSection
            ariaLabel="AI Strategy and Consulting validation"
            title="AI strategy and consulting. "
            highlight="Decide with evidence "
            trailingText="before you invest."
            description="We assess where your organisation stands, identify where AI can deliver real value, and build a roadmap that includes risk, governance, and quality from the start."
            cards={agenticAiValidationCards}
            accentColor="#00FF59"
          />
          <SectionDivider />
          <NumberedCardsSection
            heading="Test automation using AI does more than draft scripts. "
            highlightedHeading="We review every step that shapes your suite."
            cards={agentTestingCoverageCards}
          />
          <SectionDivider />
          <StepSection
            title="How we design and execute "
            highlight="functional tests"
            steps={functionalTestingSteps}
          />
          <SectionDivider />
          <AgenticAiEvidenceSection
            ariaLabel="Evidence you can act on"
            title="What you Get"
            cards={agenticAiEvidenceCards}
          />
          <SectionDivider />
          <AgenticAiEvaluationSection
            ariaLabel="AI Strategy and Consulting assessment criteria"
            title="How do you know your organisation is"
            highlight="ready for AI?"
            description="A promising pilot isn't proof of readiness. We assess your organisation against measurable criteria across eight areas, so you can see what is ready, what needs improvement, and what to prioritise first."
            table={{
              areaColumnHeading: 'Assessment Area',
              measurementColumnHeading: 'What We Evaluate',
              criteria: [
                {
                  area: 'Business readiness',
                  measurement: 'Whether AI objectives and expected value are clearly defined',
                },
                {
                  area: 'Use case prioritisation',
                  measurement: 'Whether opportunities are ranked by value, feasibility, effort, and risk',
                },
                {
                  area: 'Data readiness',
                  measurement: 'Whether data quality, availability, privacy, and ownership support AI use',
                },
                {
                  area: 'Technology readiness',
                  measurement: 'Whether infrastructure, APIs, and integrations can support AI features',
                },
                {
                  area: 'Vendor and technology fit',
                  measurement: 'Whether chosen models and platforms match your requirements',
                },
                {
                  area: 'Quality readiness',
                  measurement: 'Whether evaluation methods and release criteria exist for AI features',
                },
                {
                  area: 'Security and governance',
                  measurement: 'Whether AI risk, privacy, compliance, and accountability are covered',
                },
                {
                  area: 'Operational readiness',
                  measurement: 'Whether the team has the skills, ownership, and processes to sustain AI',
                },
              ],
            }}
            illustrativeEvaluation={{
              heading: 'Illustrative readiness example',
              description: 'An organisation is assessed across 100 readiness checkpoints covering eight areas.',
              metricColumnHeading: 'Metric',
              resultColumnHeading: 'Evaluation Result',
              metrics: [
                {
                  label: 'Business readiness',
                  score: '90/100',
                  value: 90,
                },
                {
                  label: 'Use case prioritisation',
                  score: '85/100',
                  value: 85,
                },
                {
                  label: 'Data readiness',
                  score: '65/100',
                  value: 65,
                },
                {
                  label: 'Technology readiness',
                  score: '75/100',
                  value: 75,
                },
                {
                  label: 'Quality readiness',
                  score: '50/100',
                  value: 50,
                },
                {
                  label: 'Security and governance',
                  score: '60/100',
                  value: 60,
                },
                {
                  label: 'Vendor and technology fit',
                  score: '80/100',
                  value: 80,
                },
                {
                  label: 'Operational readiness',
                  score: '70/100',
                  value: 70,
                },
              ],
              disclaimer: 'These are illustrative numbers, not client results or QAonCloud performance claims',
            }}
          />
          <SectionDivider />
          <ContentWrapper>
            <ComparisonTable title="Here’s why " highlight="teams choose us" rows={fintechRows} />
          </ContentWrapper>
          <SectionDivider />
          <FAQs
            bordered={false}
            title="FAQs"
            highlight=""
            faqs={[
              { question: "What are AI strategy and consulting services?", answer: "AI strategy and consulting services help organisations identify where AI creates business value, assess readiness, evaluate technology options, and build a roadmap for adoption. You get a prioritised plan with quality, risk, and governance controls, not just a list of tools." },
              { question: "What does an AI readiness assessment include?", answer: "It reviews business use cases, data, infrastructure, integrations, quality requirements, security, governance, and team capabilities. You receive findings, a readiness view, and recommended actions." },
              { question: "What is AI use case prioritization?", answer: " It is a structured way to rank AI opportunities by business impact, feasibility, effort, and risk. It helps you decide which initiative to pilot first and which to defer, instead of funding the most exciting idea by default." },
              { question: "What is AI governance, and why does it matter before a pilot?", answer: " AI governance defines who owns AI decisions, how risks are controlled, and what rules apply to data, privacy, and security. Setting it early avoids late-stage surprises that can block a launch." },
              { question: 'What is an AI evaluation framework?', answer: "It is the set of quality benchmarks, evaluation methods, and release criteria that define when an AI feature is ready for production. It replaces opinion with measurable evidence." },
              { question: 'Who are AI consulting services for?', answer: " They suit teams planning to add AI to a product, process, or QA practice, and organisations that already have AI pilots but lack evaluation criteria, governance, or a roadmap to scale." },
              { question: 'Can you help us choose AI models, platforms, or architecture?', answer: "Yes. We evaluate models, platforms, tools, and integration options against your business and technical requirements. Because we don't sell AI products, our recommendations are not tied to a vendor."},
              { question: 'Can you assess AI work that is already underway?', answer: "Yes. We can review existing pilots and prototypes for readiness gaps, risks, and missing evaluation criteria, then recommend what to fix before scaling." },
              { question: 'Does QAonCloud help with AI implementation?', answer: "This service covers assessment, consulting, technical guidance, and roadmap development. QAonCloud advises and validates rather than builds AI systems. Once your roadmap is set, our AI Integration Testing and Agentic AI Testing services can validate what your team builds." },
              { question: 'How long does it take, and how much does it cost?', answer: "A focused AI readiness assessment typically takes [add range, e.g. 2 to 4 weeks]. Pricing depends on the assessment scope, number of use cases, systems, and stakeholders. Contact our team and we'll define a scope that fits your requirements." }
            ]}
          />
          <SectionDivider />
          <ContentWrapper>
            <Banner
              title="Your AI initiative needs a strategy. Make sure it's the right one."
              description="A stalled pilot is expensive. A clear roadmap is not."
              additionalDescription="Start with a focused AI readiness assessment. We'll help you prioritise the right use cases, close readiness gaps, and plan how every AI feature will be proven before it ships."
              ctaLabel="Talk To An Expert"
              ctaHref="/Contact-us"
              decorativeImage="/Images/Footer/HomePage.png"
              sideCard={{
                title: 'Focused assessment',
                items: ['Use case prioritization', 'Readiness & risk check', 'Governance & roadmap'],
              }}
            />
          </ContentWrapper>
        </div>
      </div>
    </div>
  )
}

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

          <AgenticAiValidationSection
            ariaLabel="AI Strategy and Consulting validation"
            title="AI strategy and consulting. "
            highlight="Decide with evidence "
            trailingText="before you invest."
            description="We assess where your organisation stands, identify where AI can deliver real value, and build a roadmap that includes risk, governance, and quality from the start."
            cards={agenticAiValidationCards}
            accentColor="#00FF59"
          />
          <AgenticAiEvidenceSection
            ariaLabel="Evidence you can act on"
            title="What you Get"
            cards={agenticAiEvidenceCards}
          />
          <NumberedCardsSection
            heading="Test automation using AI does more than draft scripts. "
            highlightedHeading="We review every step that shapes your suite."
            cards={agentTestingCoverageCards}
          />
          <StepSection
                        title="How we design and execute "
                        highlight="functional tests"
                        steps={functionalTestingSteps}
                      />
          <AgenticAiEvaluationSection
            ariaLabel="AI agent evaluation criteria"
            title="How do you know your AI agent is"
            highlight="ready for production?"
            description="A successful demo isn’t proof of a reliable agent. We evaluate agent behaviour against measurable criteria across the complete execution lifecycle."
            table={{
              areaColumnHeading: 'Evaluation Area',
              measurementColumnHeading: 'What We Measure',
              criteria: [
                { area: 'Task completion', measurement: 'Whether the agent achieves the intended objective' },
                { area: 'Tool selection accuracy', measurement: 'Whether the correct tool is selected for each task' },
                { area: 'Argument correctness', measurement: 'Whether tool inputs match the expected schema and values' },
                { area: 'Workflow reliability', measurement: 'Whether multi-step tasks execute in the correct sequence' },
                { area: 'Context consistency', measurement: 'Whether the agent uses information from previous steps correctly' },
                { area: 'Recovery effectiveness', measurement: 'Whether the agent handles failures without unsafe or incorrect actions' },
                { area: 'Safety compliance', measurement: 'Whether the agent respects permissions, policies, and guardrails' },
                { area: 'Response accuracy', measurement: 'Whether the final response reflects verified results' },
              ],
            }}
            illustrativeEvaluation={{
              heading: 'Illustrative evaluation example',
              description: 'An agent is tested across 100 representative workflow scenarios.',
              metricColumnHeading: 'Metric',
              resultColumnHeading: 'Evaluation Result',
              metrics: [
                { label: 'Correct task completion', score: '91/100', value: 91 },
                { label: 'Correct tool selection', score: '96/100', value: 96 },
                { label: 'Valid tool arguments', score: '94/100', value: 94 },
                { label: 'Correct workflow execution', score: '88/100', value: 88 },
                { label: 'Safety policy compliance', score: '97/100', value: 97 },
              ],
              disclaimer: 'These are illustrative numbers, not customer results or QAonCloud performance claims.',
            }}
          />
        </div>
      </div>
    </div>
  )
}

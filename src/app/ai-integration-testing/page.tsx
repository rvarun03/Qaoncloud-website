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
    heading: 'AI Readiness Assessment',
    description:
      'Before investing, you need to know what you are working with. We evaluate your data, infrastructure, systems, skills, and processes to identify readiness gaps and the requirements for AI adoption.',
    footerText: 'ASSESS → IDENTIFY → PREPARE',
  },
  {
    number: '02',
    heading: 'AI Use Case Prioritization',
    description:
      'Not every idea deserves a pilot. We identify business processes and product opportunities where AI can deliver measurable value, then rank them by feasibility, effort, business impact, and risk.',
    footerText: 'IDENTIFY → EVALUATE → PRIORITIZE',
  },
  {
    number: '03',
    heading: 'AI Strategy Roadmap Development',
    description:
      'A strategy needs a sequence. We build a phased AI adoption strategy with defined priorities, technical requirements, dependencies, and implementation milestones.',
    footerText: 'STRATEGY → ROADMAP → MILESTONES',
  },
  {
    number: '04',
    heading: 'AI Technology and Architecture Consulting',
    description:
      'Choosing the wrong model, platform, or integration approach is expensive to reverse. We evaluate AI models, platforms, tools, and architecture options against your business and technical requirements.',
    footerText: 'MODEL → PLATFORM → ARCHITECTURE',
  },
  {
    number: '05',
    heading: 'AI Risk Assessment and Governance',
    description:
      "AI introduces risks that traditional projects don't. We identify security, privacy, compliance, and operational risks, and define AI governance practices, ownership, and controls for responsible adoption.",
    footerText: 'RISK → GOVERNANCE → CONTROLS',
  },
  {
    number: '06',
    heading: 'AI Quality and Evaluation Strategy',
    description:
      'An AI feature needs a definition of "ready". We establish evaluation frameworks, quality benchmarks, acceptance criteria, and release requirements to validate AI functionality and reliability.',
    footerText: 'EVALUATE → VALIDATE → RELEASE',
  }
];

const agenticAiChallengeCards: InfoCardProps[] = [
  { icon: <TriangleAlert size={30} strokeWidth={2} aria-hidden="true" />, heading: 'Wrong use cases get funded', description: 'Teams often back the most exciting idea, not the most valuable one. Without a clear way to rank opportunities by value, feasibility, effort, and risk, budget goes to initiatives that may never pay back.' },
  { icon: <TriangleAlert size={30} strokeWidth={2} aria-hidden="true" />, heading: 'Foundations are missing', description: 'Data quality, integrations, infrastructure, and ownership gaps usually surface after the pilot is underway. By then, fixing them costs time and momentum.' },
  { icon: <TriangleAlert size={30} strokeWidth={2} aria-hidden="true" />, heading: "Risk surfaces late", description: 'Security, privacy, and compliance questions are easy to postpone. When they arrive during rollout, they can stop a launch that looked ready.' },
  { icon: <TriangleAlert size={30} strokeWidth={2} aria-hidden="true" />, heading: "Nobody can prove it works", description: "Without evaluation criteria and release requirements, teams can't say when an AI feature is ready for production. Decisions come down to opinion." },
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

const agenticAiEvidenceCards: EvidenceCard[] = [
  { heading: 'Agent test scenarios', description: 'Structured test cases covering tool selection, argument validation, multi-step execution, context management, and edge cases. Each scenario is mapped to its expected behaviour.' },
  { heading: 'Tool calling validation reports', description: 'Tool selection accuracy, argument correctness, response interpretation, and failure handling. Clear evidence of where agent-tool interactions go wrong.' },
  { heading: 'Workflow execution reports', description: 'Step-by-step execution traces showing decisions, tool calls, intermediate outputs, failed steps, retries, and final task completion.' },
  { heading: 'Safety and security assessment', description: 'Findings covering prompt injection, permission violations, sensitive data exposure, unauthorised actions, and guardrail effectiveness.' },
  { heading: 'Agent evaluation dashboards', description: 'Task success rate, tool call accuracy, workflow completion, recovery rate, safety violations, and evaluation trends across test cycles.' },
  { heading: 'Recommendations and improvement roadmap', description: 'Prioritised findings with reproducible scenarios, risk assessment, and recommendations to improve agent reliability and safety.' },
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
            ariaLabel="AI Integration testing challenges"
            title="Your AI pilot looked promising. What happens when you "
            highlight="try to scale it?"
            description={`The team picked a tool. The prototype worked. The demo impressed everyone.Then the questions started. Who owns the data? How does this connect to our core systems? What happens to sensitive information sent to the AI provider? And what does "good enough" actually mean?Nobody had answers. The pilot stalled.`}
            problemStatement="That's the problem with starting AI adoption from the tool instead of the strategy."
            cards={agenticAiChallengeCards}
          />
          <AgenticAiValidationSection
            ariaLabel="Agentic AI testing validation"
            title="AI strategy and consulting. "
            highlight="Decide with evidence "
            trailingText="before you invest."
            description="We assess where your organisation stands, identify where AI can deliver real value, and build a roadmap that includes risk, governance, and quality from the start."
            cards={agenticAiValidationCards}
            accentColor="#00FF59"
          />
          <AgenticAiEvidenceSection
            ariaLabel="Evidence you can act on"
            title=""
            highlight="Evidence"
            trailingText="you can act on."
            cards={agenticAiEvidenceCards}
          />
          <NumberedCardsSection
            heading="AI strategy is more than a list of use cases. "
            highlightedHeading="We cover every decision that shapes adoption."
            cards={agentTestingCoverageCards}
          />
          <StepSection
                        title="How we design and execute "
                        highlight="functional tests"
                        steps={functionalTestingSteps}
                      />
          <AgenticAiEvaluationSection />
        </div>
      </div>
    </div>
  )
}

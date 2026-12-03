import type { Metadata } from 'next';
import AgenticAiTestingSection from '@/components/AgenticAiTesting/AgenticAiTestingSection';
import AgenticAiEvidenceSection from '@/components/AgenticAiTesting/AgenticAiEvidenceSection';
import AgenticAiValidationSection from '@/components/AgenticAiTesting/AgenticAiValidationSection';
import NumberedCardsSection from '@/components/Common/NumberedCardsSection/NumberedCardsSection';
import type { NumberedInfoCardProps } from '@/components/Common/NumberedCardsSection/NumberedInfoCard';
import classes from './page.module.css';

const agentTestingCoverageCards: NumberedInfoCardProps[] = [
  {
    number: '01',
    heading: 'Tool selection and argument validation',
    description:
      'An agent has access to multiple tools. Does it choose the right one for the task? Does it send the correct parameters? We test tool selection, argument accuracy, required fields, data types, and response handling across expected and unexpected scenarios.',
    footerText: 'TOOL → INPUT → RESPONSE',
  },
  {
    number: '02',
    heading: 'Multi-step workflow validation',
    description:
      'Real agent tasks rarely finish in one interaction. We test sequences involving multiple tools, conditional decisions, intermediate results, and dependent actions. If one step fails, we validate whether the agent follows the correct recovery path.',
    footerText: 'PLAN → EXECUTE → VERIFY',
  },
  {
    number: '03',
    heading: 'Context and memory consistency',
    description:
      'Agents need to retain relevant information across multiple steps. We test whether they maintain context, use previous tool results correctly, avoid conflicting information, and prevent incorrect assumptions from carrying into subsequent actions.',
    footerText: 'RETAIN → RECALL → RECONCILE',
  },
  {
    number: '04',
    heading: 'Safety and guardrail validation',
    description:
      'We challenge agents with prompt injection attempts, unauthorised requests, sensitive data exposure scenarios, and actions outside their defined permissions. We validate whether safety controls prevent inappropriate actions and whether the agent responds correctly when a request cannot be fulfilled.',
    footerText: 'PERMISSION → POLICY → APPROVAL',
  },
  {
    number: '05',
    heading: 'Failure recovery and exception handling',
    description:
      'Tool calls time out. APIs return unexpected responses. External services become unavailable. We test how agents respond to these failures — whether they retry appropriately, select an alternative path, request clarification, or stop safely instead of continuing with unreliable information.',
    footerText: 'TIMEOUT → RETRY → SAFE STOP',
  },
  {
    number: '06',
    heading: 'Engineers handle the complex scenarios',
    description:
      'AI-powered testing helps generate scenarios, analyse execution traces, and identify behavioural patterns. QA engineers validate business logic, assess safety implications, investigate unexpected decisions, and determine whether the agent\'s behaviour is acceptable in the real world.',
    footerText: 'AI SCALE + HUMAN JUDGEMENT',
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
          <AgenticAiTestingSection />
          <AgenticAiValidationSection />
          <AgenticAiEvidenceSection />
          <NumberedCardsSection
            heading="An AI agent does more than generate responses."
            highlightedHeading="We test every action it takes."
            cards={agentTestingCoverageCards}
          />
        </div>
      </div>
    </div>
  )
}

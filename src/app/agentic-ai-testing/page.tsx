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
import { ContentWrapper } from '@/components/Common/ContentWrapper/ContentWrapper';
import ComparisonTable from '@/components/Industries/ComparisonTable/Comparisontable';
import { ComparisonRow } from '@/components/Industries/ComparisonTable/Comparisontable';
import FAQs from '@/components/Industries/FAQS/FAQs'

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

const fintechRows: ComparisonRow[] = [
  {
    alternative: "Traditional chatbot testing",
    problem: "Checks prompts and responses but misses tool execution and multi-step failures.",
    difference: "We validate the complete agent lifecycle — from planning and tool calls to task completion.",
  },
  {
    alternative: "LLM evaluation tools alone",
    problem: "Evaluate response quality but may miss workflow execution, permission violations, and unsafe actions.",
    difference: "We combine response evaluation with execution trace analysis, tool validation, and safety testing.",
  },
  {
    alternative: "Manual testing",
    problem: "Complex agent workflows have too many decision paths and failure combinations to validate manually.",
    difference: "Structured, repeatable scenarios cover normal, edge, and adversarial conditions.",
  },
  {
    alternative: "Developers testing their own agents",
    problem: "Developers know the intended behaviour but may overlook unexpected interactions and assumptions.",
    difference: "Independent QA engineers bring systematic validation and a fresh perspective.",
  },
];

const agenticAiChallengeCards: InfoCardProps[] = [
  { icon: <TriangleAlert size={30} strokeWidth={2} aria-hidden="true" />, heading: 'Tool calls are unpredictable', description: 'Your agent has access to APIs, databases, browsers, and external services. But does it select the right tool, pass the correct arguments, and handle the response properly? A single incorrect tool call can compromise the entire task.' },
  { icon: <TriangleAlert size={30} strokeWidth={2} aria-hidden="true" />, heading: 'Multi-step workflows break silently', description: 'An agent might need to research information, validate it, update a database, and notify a user. Every step depends on the previous one. One incorrect decision can send the entire workflow off track.' },
  { icon: <TriangleAlert size={30} strokeWidth={2} aria-hidden="true" />, heading: "Safety checks aren't always enough", description: 'What happens when an agent receives a malicious instruction, encounters sensitive information, or attempts an action outside its permissions? Without systematic testing, safety gaps remain hidden until real users encounter them.' },
  { icon: <TriangleAlert size={30} strokeWidth={2} aria-hidden="true" />, heading: "You can't trust an answer just because it sounds right", description: "An agent can produce a confident final response even after making incorrect decisions along the way. Without evaluating its actions, tool usage, intermediate outputs, and final results, you're testing only half the system." },
];

const agenticAiValidationCards: InfoCardProps[] = [
  { icon: <CircleCheck size={30} strokeWidth={2} aria-hidden="true" />, heading: "Tool calling that does what it's supposed to", description: 'We validate whether agents select the correct tools, construct accurate arguments, interpret tool responses, and handle failed or unexpected calls. Every interaction is tested against the intended task and expected behaviour.' },
  { icon: <CircleCheck size={30} strokeWidth={2} aria-hidden="true" />, heading: 'Multi-step workflows that stay on track', description: 'We test complete agent workflows, including planning, execution, decision-making, retries, and task completion. When a step fails, we check whether the agent recovers, adapts, or stops appropriately.' },
  { icon: <CircleCheck size={30} strokeWidth={2} aria-hidden="true" />, heading: 'Safety checks built into agent behaviour', description: "We test permission boundaries, prompt injection resistance, sensitive data handling, action approvals, and policy compliance. The goal is to prevent agents from taking actions they shouldn't." },
  { icon: <CircleCheck size={30} strokeWidth={2} aria-hidden="true" />, heading: 'Outcomes you can measure', description: "We track task completion accuracy, tool selection accuracy, argument correctness, workflow reliability, policy violations, and recovery behaviour. You'll know where your agents perform well — and where they need improvement." },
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
    title: 'Understand your agent architecture',
    description: 'We learn how your agent operates — its underlying model, system instructions, available tools, permissions, memory, integrations, and intended workflows. We identify critical use cases and define what successful and safe execution looks like.',
    icon: Binoculars,
  },
  {
    id: 2,
    label: 'Step 2',
    position: 'right',
    title: 'Map tool calls and agent workflows',
    description: 'We document the tools your agent can access, the actions it can perform, and the decisions it makes at every stage. We map multi-step workflows, dependencies, conditional branches, and potential failure points.',
    icon: FlowIcon,
  },
  {
    id: 3,
    label: 'Step 3',
    position: 'left',
    title: 'Design scenarios and execute agent tests',
    description: 'We create test scenarios covering tool selection, argument validation, workflow execution, context retention, safety boundaries, and exception handling. Tests include normal requests, edge cases, adversarial inputs, and unexpected tool responses.',
    icon: Paintbrush,
  },
  {
    id: 4,
    label: 'Step 4',
    position: 'right',
    title: 'Evaluate, report, and improve',
    description: 'We analyse execution traces, tool call sequences, intermediate decisions, and final outputs. Each cycle identifies reliability gaps, safety risks, and areas for improvement. Regression tests help validate that agent behaviour remains consistent as prompts, models, tools, and workflows evolve.',
    icon:   FileChartColumn,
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
          <div className={classes.homeHeroBg}>
            <IndustryPageHeader
              tag="AGENTIC AI TESTING"
              title="Your AI agent works. Can you trust its decisions?"
              description=" An AI agent can answer a question correctly and still fail the task — calling the wrong tool, skipping a step, using bad data, or taking unsafe actions."
              secondaryHeading="Traditional testing checks what AI says; agentic AI testing checks what AI does."
              secondaryDescription="QAonCloud tests tool calling, multi-step workflows, decision-making, and safety controls so your agents behave reliably even when things go off-script."
              imageSrc="/Images/IntegrationTesting/Integration-Testing.png"
              imageAlt="AI agent workflow visualisation"
              buttonText="Talk To An Expert"
              secondaryButtonText="See How We Work"
              secondaryButtonHref="/How-we-work"
            />
          </div>
          <AgenticAiTestingSection
            ariaLabel="Agentic AI testing challenges"
            title="Your AI agent passed the demo. What happens when it"
            highlight="acts on its own?"
            description="Your agent understood the prompt. It generated a response. The demo looked perfect. Then a real user asked it to complete a task involving multiple tools, conflicting information, and an unexpected error. It called the wrong API, skipped a validation step, and returned a result that looked convincing but was completely wrong."
            problemStatement="That’s the problem with testing agentic AI like a chatbot."
            cards={agenticAiChallengeCards}
          />
          <SectionDivider />
          <AgenticAiValidationSection
            ariaLabel="Agentic AI testing validation"
            title="Agentic AI testing."
            highlight="Validate every decision,"
            trailingText="not just the final answer."
            description="We test how your AI agents think through tasks, interact with tools, manage context, and execute actions. From the first tool call to the final response, every critical step is validated."
            cards={agenticAiValidationCards}
            accentColor="#00FF59"
          />
          <SectionDivider />
          <AgenticAiEvidenceSection
            ariaLabel="Evidence you can act on"
            title=""
            highlight="Evidence"
            trailingText="you can act on."
            cards={agenticAiEvidenceCards}
          />
          <SectionDivider />
          <NumberedCardsSection
            heading="An AI agent does more than generate responses."
            highlightedHeading="We test every action it takes."
            cards={agentTestingCoverageCards}
          />
          <SectionDivider />
          <StepSection
                        title="How we test your "
                        highlight="agentic AI systems"
                        steps={functionalTestingSteps}
                      />
          <SectionDivider />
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
          <ContentWrapper>
            <ComparisonTable title="Here’s why " highlight="teams choose us" rows={fintechRows} />
          </ContentWrapper>
          <FAQs
            title="FAQs"
            highlight=""
            faqs={[
              { question: "What is agentic AI testing?", answer: "Agentic AI testing validates AI systems that independently plan tasks, make decisions, interact with external tools, and execute multi-step workflows. It goes beyond checking responses to evaluate tool calls, execution paths, safety controls, and task completion." },
              { question: "How is agentic AI testing different from chatbot testing?", answer: "Chatbot testing focuses primarily on conversational accuracy and response quality. Agentic AI testing evaluates what happens when AI takes action — calling APIs, accessing data, executing workflows, and making decisions across multiple steps. Both are important, but agentic systems need additional layers of validation." },
              { question: "What is tool calling testing?", answer: "Tool calling testing validates whether an AI agent selects the correct tool, passes accurate arguments, handles tool responses, and takes the appropriate next action. It also checks how the agent responds when a tool fails or returns unexpected data." },
              { question: "How do you test multi-step AI agent workflows?", answer: "We create end-to-end scenarios that validate the complete workflow, including planning, tool selection, intermediate decisions, execution order, and final task completion. We also test failures, conditional branches, retries, and recovery paths." },
              { question: 'How do you test AI agent safety?', answer: "We evaluate prompt injection resistance, permission boundaries, sensitive data handling, unauthorised tool access, approval requirements, and policy compliance. We also test whether agents stop safely when they encounter restricted or ambiguous requests." },
              { question: 'Can you test agents built using different frameworks?', answer: "Yes. Testing scope can be adapted to the agent architecture, available interfaces, tools, and workflows. We assess the implementation and define an appropriate testing strategy for the system." },
              { question: 'How do you measure agent performance?', answer: "We measure task completion accuracy, tool selection accuracy, argument correctness, workflow reliability, recovery effectiveness, response accuracy, and safety compliance. The evaluation criteria are mapped to the agent's intended behaviour and business requirements."},
              { question: 'Do you test agents that use external APIs and third-party tools?', answer: "Yes. We validate agent interactions with APIs, databases, CRMs, browsers, and other integrated services. Testing covers request construction, response handling, dependency failures, and data consistency across the workflow." },
              { question: 'How quickly can you start?', answer: "The timeline depends on agent complexity, the number of tools, workflow coverage, and safety requirements. We begin with an assessment of your agent architecture and define a focused testing scope." },
              { question: 'How does pricing work?', answer: "Pricing depends on the number of agents, tool integrations, workflow complexity, evaluation requirements, and testing frequency. Book a discovery call and we'll define a scope that fits your requirements." }
            ]}
          />
        </div>
      </div>
    </div>
  )
}

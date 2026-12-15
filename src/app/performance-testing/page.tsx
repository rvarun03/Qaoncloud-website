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
import { Banner } from '@/components/Common/Banner/Banner';
import ComparisonTable from '@/components/Industries/ComparisonTable/Comparisontable';
import { ComparisonRow } from '@/components/Industries/ComparisonTable/Comparisontable';
import ClientSlider from '@/components/Common/Slider/Slider'
import FAQs from '@/components/Industries/FAQS/FAQs'

const agentTestingCoverageCards: NumberedInfoCardProps[] = [
  {
    number: '01',
    heading: 'Load testing',
    description:
      'Simulates expected user volumes to check that response times and throughput meet your targets at normal and peak traffic.',
    footerText: 'Can we handle the traffic we expect?',
  },
  {
    number: '02',
    heading: 'Stress testing',
    description:
      'Pushes the system beyond expected capacity to find the breaking point, observe how it fails and check whether it recovers.',
    footerText: 'What happens when traffic exceeds our plans?',
  },
  {
    number: '03',
    heading: 'Endurance testing',
    description:
      'Runs a sustained load over hours or days to expose memory leaks, connection exhaustion and gradual slowdowns.',
    footerText: 'Does it stay stable over time?',
  },
  {
    number: '04',
    heading: 'Spike testing',
    description:
      'Applies sudden surges, such as a campaign launch or flash sale, to see how quickly the system absorbs and recovers from them.',
    footerText: 'Can we survive a sudden rush?',
  },
  {
    number: '05',
    heading: 'Scalability testing',
    description:
      'Measures how performance changes as load, users or infrastructure grow, so you can plan capacity.',
    footerText: 'How far can we scale?',
  },
  {
    number: '06',
    heading: 'Bottleneck analysis',
    description:
      'We correlate test results with server, database and application metrics to find where time is being lost and what to fix first.',
    footerText: 'METRICS → TRACE → ROOT CAUSE',
  }
];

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

const agenticAiChallengeCards: InfoCardProps[] = [
  { icon: <TriangleAlert size={30} strokeWidth={2} aria-hidden="true" />, heading: 'Slowdowns reach users first', description: 'Without load testing, capacity limits show up as customer complaints, not as test results.' },
  { icon: <TriangleAlert size={30} strokeWidth={2} aria-hidden="true" />, heading: 'Breaking points are unknown', description: 'Teams know what the system handles on a normal day. Few know what happens at twice the load, or how it recovers afterwards.' },
  { icon: <TriangleAlert size={30} strokeWidth={2} aria-hidden="true" />, heading: 'Long-run problems stay hidden', description: "Memory leaks and resource exhaustion don't appear in short tests. They show up after hours of running, usually in production." },
  { icon: <TriangleAlert size={30} strokeWidth={2} aria-hidden="true" />, heading: "Results don't lead to action", description: "Raw graphs and averages don't tell developers what to fix or tell leaders whether to release." },
];

const agenticAiValidationCards: InfoCardProps[] = [
  { icon: <CircleCheck size={30} strokeWidth={2} aria-hidden="true" />, heading: 'Validate expected load', description: 'Confirm response times and throughput at normal and peak traffic.' },
  { icon: <CircleCheck size={30} strokeWidth={2} aria-hidden="true" />, heading: 'Find the breaking point', description: 'See where the system fails, how it fails and whether it recovers.' },
  { icon: <CircleCheck size={30} strokeWidth={2} aria-hidden="true" />, heading: 'Prove long-term stability', description: 'Run extended tests to expose leaks and gradual slowdowns.' },
  { icon: <CircleCheck size={30} strokeWidth={2} aria-hidden="true" />, heading: 'Get reports you can act on', description: 'Receive findings that name the bottleneck, explain the likely cause and give a release recommendation.' },
];

const agenticAiEvidenceCards: EvidenceCard[] = [
  { heading: 'Performance test strategy', description: 'Scope, scenarios, workload models and targets, agreed before testing begins.' },
  { heading: 'Test scripts and data', description: 'Reusable scripts delivered to your repository, ready to rerun.' },
  { heading: 'Test execution results', description: 'Detailed results for every load, stress and endurance run.' },
  { heading: 'Bottleneck analysis', description: 'Where the system slows or fails, the likely cause and what to fix first.' },
  { heading: 'Performance test report', description: 'Metrics, trends and a clear release recommendation for technical and business readers.' },
  { heading: 'Capacity recommendations', description: 'Guidance on the load your current setup can support and what is needed to scale.' },
];

const functionalTestingSteps: ServiceStep[] = [
   {
    id: 1,
    label: 'Step 1',
    position: 'left',
    title: 'Understand your goals and traffic patterns',
    description: 'We review your architecture, usage patterns, peak events and business targets, and define what good performance means for your application.',
    icon: Binoculars,
  },
  {
    id: 2,
    label: 'Step 2',
    position: 'right',
    title: 'Design scenarios and set targets',
    description: 'We model realistic user journeys and load profiles, and agree the performance targets and pass criteria.',
    icon: FlowIcon,
  },
  {
    id: 3,
    label: 'Step 3',
    position: 'left',
    title: 'Build scripts and prepare the environment',
    description: 'We develop test scripts, prepare test data and set up monitoring, so results can be traced to their cause.',
    icon: Paintbrush,
  },
  {
    id: 4,
    label: 'Step 4',
    position: 'right',
    title: 'Execute tests and analyze results',
    description: 'We run load, stress and endurance tests, monitor the full stack and analyze response times, errors and resource usage.',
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
          <div className={classes.homeHeroBg}>
            <IndustryPageHeader
              tag="PERFORMANCE TESTING"
              title="Performance Testing Services to Identify Bottlenecks Before Release"
              description="QAonCloud’s performance testing services cover load testing, stress testing and endurance testing, with the key metrics and reports to back every result. We find the bottlenecks, explain the cause and tell you whether the release is ready."
              imageSrc="/Images/IntegrationTesting/Integration-Testing.png"
              imageAlt="AI agent workflow visualisation"
              buttonText="Talk To An Expert"
              secondaryButtonText="See How We Work"
              secondaryButtonHref="/How-we-work"
            />
          </div>
          <ClientSlider heading="Trusted by 60+ global teams" />
          <SectionDivider />
          <AgenticAiTestingSection
            ariaLabel="Performance testing challenges"
            title="It passed testing. "
            highlight="Will it survive launch day?"
            description="Your release passed every functional test. Then a campaign went live, traffic tripled, and checkout slowed to a crawl. Pages timed out and the team spent the night firefighting."
            problemStatement="Nobody had tested how the system behaves at that volume."
            cards={agenticAiChallengeCards}
          />
          <SectionDivider />
          <AgenticAiValidationSection
            ariaLabel="Performance testing validation"
            title="Performance testing services. "
            highlight="Clear limits, clear answers."
            description="We test your application under expected and extreme conditions, then turn the results into decisions."
            cards={agenticAiValidationCards}
            accentColor="#00FF59"
          />
          <SectionDivider />
          <NumberedCardsSection
            heading="Different tests answer "
            highlightedHeading="different questions."
            cards={agentTestingCoverageCards}
          />
          <SectionDivider />
          <StepSection
            title="How we deliver "
            highlight="performance testing services"
            steps={functionalTestingSteps}
          />
          <SectionDivider />
          <AgenticAiEvidenceSection
            ariaLabel="Performance testing evidence"
            title="What You Get"
            cards={agenticAiEvidenceCards}
          />
          <SectionDivider />
          <AgenticAiEvaluationSection
            ariaLabel="AI agent evaluation criteria"
            title="How do you know your "
            highlight="application performs well?"
            description="Fast on average doesn’t mean fast for everyone. We track the metrics that show what users experience and what the system can sustain."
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
          <SectionDivider />
          <ContentWrapper>
            <Banner
              title="Your AI agent can take action. Make sure it takes the right action."
              description="A wrong answer is a problem. A wrong action can be much bigger."
              additionalDescription="Start with a focused pilot covering your highest-risk agent workflows. We'll identify tool calling failures, workflow gaps, and safety risks before they reach production."
              ctaLabel="Talk To An Expert"
              ctaHref="/Contact-us"
              decorativeImage="/Images/Footer/HomePage.png"
              sideCard={{
                title: 'Focused pilot',
                items: ['Tool calls', 'Workflow execution', 'Safety boundaries'],
              }}
            />
          </ContentWrapper>
        </div>
      </div>
    </div>
  )
}

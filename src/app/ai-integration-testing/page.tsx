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

const agentTestingCoverageCards: NumberedInfoCardProps[] = [
  {
    number: '01',
    heading: 'API contract and payload validation',
    description:
      'AI applications exchange structured and unstructured data with LLM APIs, internal microservices, and third-party platforms. Our AI API integration testing, LLM integration testing, and third-party AI integration testing check request formatting, headers, authentication, response parsing, required fields, data types, and error codes across normal and malformed payloads.',
    footerText: 'REQUEST → SCHEMA → RESPONSE',
  },
  {
    number: '02',
    heading: 'Retrieval and knowledge pipeline validation',
    description:
      'Many AI features rely on search indexes, document stores, or vector databases. Through RAG pipeline testing, vector database testing, and AI data integration testing, we validate ingestion, chunking, metadata filtering, retrieval accuracy, permission enforcement, and consistency when source data changes.',
    footerText: 'INGEST → INDEX → RETRIEVE',
  },
  {
    number: '03',
    heading: 'End-to-end workflow and data flow validation',
    description:
      'Real features cross multiple system boundaries in sequence. We use AI system integration testing and AI workflow testing across multi-hop flows from user input through retrieval, model calls, business logic, and database or API writes to verify data integrity at every step.',
    footerText: 'INPUT → FLOW → WRITE-BACK',
  },
  {
    number: '04',
    heading: 'Resilience, timeouts, and fallback handling',
    description:
      'External endpoints slow down, throttle requests, or return 4xx/5xx errors. We simulate network delays, rate limits, partial responses, and service outages to verify retries, circuit breakers, fallbacks, and clean error states.',
    footerText: 'TIMEOUT → RETRY → FALLBACK',
  },
  {
    number: '05',
    heading: 'Security and data-boundary checks',
    description:
      'Data moves across network calls, caches, logs, and external endpoints. We test auth boundaries, tenant or permission isolation in retrieval, and sensitive data handling across integrated services.',
    footerText: 'AUTH → ISOLATION → COMPLIANCE',
  },
  {
    number: '06',
    heading: 'Engineers handle the complex scenarios',
    description:
      'Automated AI integration testing and synthetic data help exercise endpoints, edge cases, and failure states at scale. QA engineers inspect traces, logs, and database states to catch subtle data mismatches, race conditions, and business-logic breaks.',
    footerText: 'AUTOMATION → TRACES → VALIDATION',
  },
];

const agenticAiChallengeCards: InfoCardProps[] = [
  {
    icon: <TriangleAlert size={30} strokeWidth={2} aria-hidden="true" />,
    heading: "APIs and services fail in unexpected ways",
    description: "AI systems depend on LLM endpoints, microservices, webhooks, and external services. Without AI API integration testing and third-party AI integration testing, rate limits, latency spikes, schema changes, and partial failures can break a feature even when the model itself is fine.",
  },
  {
    icon: <TriangleAlert size={30} strokeWidth={2} aria-hidden="true" />,
    heading: "Data and retrieval pipelines drift",
    description: "When ingestion pipelines, embeddings, chunking, or vector indexes fall out of sync, gaps in RAG pipeline testing, vector database testing, and AI data integration testing leave the AI pulling incomplete or wrong context before a response is generated.",
  },
  {
    icon: <TriangleAlert size={30} strokeWidth={2} aria-hidden="true" />,
    heading: "Boundaries between systems are blind spots",
    description: "An AI feature rarely lives alone. It reads from databases, calls external services, and writes back to core applications. Bugs often hide at those handoffs rather than inside the prompt.",
  },
  {
    icon: <TriangleAlert size={30} strokeWidth={2} aria-hidden="true" />,
    heading: "A passing model check doesn't prove system reliability",
    description: "A model can return a fluent answer built on stale data, a dropped field, or an unhandled error code. Without AI system integration testing and AI workflow testing across every boundary, hidden failures reach users.",
  },
];

const agenticAiValidationCards: InfoCardProps[] = [
  {
    icon: <CircleCheck size={30} strokeWidth={2} aria-hidden="true" />,
    heading: "Integrations that handle real-world traffic",
    description: "Through LLM integration testing, AI API integration testing, and third-party AI integration testing, we validate API contracts, authentication, retries, timeouts, rate limits, and error responses across model providers and connected services so transient issues don't take down user flows.",
  },
  {
    icon: <CircleCheck size={30} strokeWidth={2} aria-hidden="true" />,
    heading: "Data and retrieval that stay aligned",
    description: "With RAG pipeline testing, vector database testing, and AI data integration testing, we check data ingestion, indexing, query filtering, and context assembly so the information reaching your AI matches source systems and access rules.",
  },
  {
    icon: <CircleCheck size={30} strokeWidth={2} aria-hidden="true" />,
    heading: "End-to-end flows that hold together",
    description: "We apply AI system integration testing and AI workflow testing across full request-to-response and write-back paths — checking transformations, state handoffs, and side effects across connected applications.",
  },
  {
    icon: <CircleCheck size={30} strokeWidth={2} aria-hidden="true" />,
    heading: "Results you can measure",
    description: "We track integration pass rates, schema and contract validity, retrieval relevance and freshness, error-handling accuracy, and workflow reliability so you know where connections are strong and where they fail.",
  },
];

const agenticAiEvidenceCards = [
  {
    heading: 'Integration test suite and scenarios',
    description: 'Structured test cases and automated AI integration testing scripts covering API contracts, retrieval flows, workflows, permissions, and error/fallback conditions.',
  },
  {
    heading: 'API and contract validation report',
    description: 'AI API integration testing, LLM integration testing, and third-party AI integration testing findings on request/response schemas, authentication, status-code handling, rate limits, and payload mismatches across connected services.',
  },
  {
    heading: 'Data and retrieval validation report',
    description: 'RAG pipeline testing, vector database testing, and AI data integration testing evidence on ingestion accuracy, index freshness, metadata/access filtering, and context alignment with source data.',
  },
  {
    heading: 'End-to-end flow and failure report',
    description: 'Step-by-step traces and defect logs from AI system integration testing and AI workflow testing showing where multi-system flows succeed or break under normal load, delays, and outages.',
  },
  {
    heading: 'Integration test metrics summary',
    description: 'Pass rates, contract and retrieval checks, error-handling coverage, and trend tracking across test runs.',
  },
  {
    heading: 'Prioritised fix list and recommendations',
    description: 'Actionable findings ranked by severity and impact, with reproducible steps and guidance to harden system connections.',
  },
];

const functionalTestingSteps: ServiceStep[] = [
  {
    id: 1,
    label: 'Step 1',
    position: 'left',
    title: 'Map your AI architecture and integrations',
    description: 'We review how your AI feature connects to models, vector/relational databases, APIs, queues, and downstream apps, along with auth flows, data pipelines, and key user journeys.',
    icon: Binoculars,
  },
  {
    id: 2,
    label: 'Step 2',
    position: 'right',
    title: 'Identify integration risks and failure points',
    description: 'We map data handoffs, external dependencies, schema contracts, permission boundaries, and failure modes — such as stale retrieval, API timeouts, or bad write-backs.',
    icon: FlowIcon,
  },
  {
    id: 3,
    label: 'Step 3',
    position: 'left',
    title: 'Build scenarios and execute integration tests',
    description: 'We design and run AI system integration testing, LLM integration testing, RAG pipeline testing, vector database testing, AI API integration testing, AI data integration testing, AI workflow testing, and third-party AI integration testing across normal, edge, permission, and failure conditions using realistic data.',
    icon: Paintbrush,
  },
  {
    id: 4,
    label: 'Step 4',
    position: 'right',
    title: 'Report, fix, and regression-test',
    description: 'We share defect findings, trace logs, and integration metrics so teams can resolve issues, then re-test and maintain automated AI integration testing coverage as models, APIs, and pipelines change.',
    icon: FileChartColumn,
  },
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
              tag="AI INTEGRATION TESTING"
              title="Your AI works in isolation. Can it survive your actual stack?"
              description="An AI model or prompt can pass unit tests and still fail in production — when an LLM API times out, a RAG pipeline pulls stale context, a vector database returns mismatched records, or downstream systems receive bad data."
              secondaryHeading="Testing a model in isolation checks how it thinks. AI integration testing checks how it connects."
              secondaryDescription="Our AI integration testing combines AI system integration testing, LLM integration testing, RAG pipeline testing, vector database testing, AI API integration testing, AI data integration testing, and AI workflow testing — backed by automated AI integration testing and third-party AI integration testing before release."
              imageSrc="/Images/IntegrationTesting/Integration-Testing.png"
              imageAlt="AI agent workflow visualisation"
              buttonText="Talk To An Expert"
              secondaryButtonText="See How We Work"
              secondaryButtonHref="/How-we-work"
            />
            <ClientSlider heading="Trusted by 60+ global teams" />
            <SectionDivider />
          <AgenticAiTestingSection
            ariaLabel="AI Integration testing challenges"
            title="Your AI feature worked in the sandbox. What happens when you "
            highlight="wire it into production?"
            description={`The model answered well. The prompt looked solid. The local demo ran without a hitch.

            Then it met the rest of your stack. An authentication token expired mid-flow, a retrieval query pulled outdated documents, a third-party API returned a partial payload, and a downstream CRM or database got corrupted data.`}
              problemStatement="That's the problem with testing AI components in isolation instead of running thorough AI integration testing."
              cards={agenticAiChallengeCards}
            />
          <SectionDivider />

          <AgenticAiValidationSection
            ariaLabel="AI Integration testing validation"
            title="AI integration testing. "
            highlight="Validate every connection, "
            trailingText="payload, and data flow."
            description="We test how your AI components communicate with models, data stores, APIs, and enterprise systems. From request construction and retrieval to downstream updates, every boundary is verified."
            cards={agenticAiValidationCards}
            accentColor="#00FF59"
          />
          <SectionDivider />

          <NumberedCardsSection
            heading="How we run your "
            highlightedHeading="AI integration testing engagement"
            cards={agentTestingCoverageCards}
          />
          <SectionDivider />
          <StepSection
            title="How we run your "
            highlight="AI integration testing engagement"
            steps={functionalTestingSteps}
          />
          <SectionDivider />

          <AgenticAiEvidenceSection
            ariaLabel="Evidence you can act on"
            title="What You get"
            cards={agenticAiEvidenceCards}
          />
          <SectionDivider />
          <AgenticAiEvaluationSection
            ariaLabel="AI integration testing evaluation criteria"
            title="How do you know your AI integrations are"
            highlight="ready for production?"
            description="A working local call isn't proof of integration reliability. We evaluate connected AI systems against clear criteria across key integration areas."
            table={{
              areaColumnHeading: 'Integration Area',
              measurementColumnHeading: 'What We Validate',
              criteria: [
                {
                  area: 'API & service contracts',
                  measurement: 'Whether requests, headers, auth, schemas, and error responses match expectations',
                },
                {
                  area: 'Data & retrieval pipelines',
                  measurement: 'Whether ingested and retrieved data is accurate, fresh, and properly scoped',
                },
                {
                  area: 'End-to-end data flow',
                  measurement: 'Whether inputs, transformations, and write-backs stay consistent across hops',
                },
                {
                  area: 'Fault & error handling',
                  measurement: 'Whether timeouts, rate limits, and service errors fail safely or recover',
                },
                {
                  area: 'Access & data boundaries',
                  measurement: 'Whether permissions, tenant isolation, and sensitive data rules hold across calls',
                },
                {
                  area: 'Latency & reliability',
                  measurement: 'Whether integrated calls meet response expectations without cascading failures',
                },
              ],
            }}
            illustrativeEvaluation={{
              heading: 'Illustrative evaluation example',
              description: 'An AI integration suite is run across 100 workflow and boundary test scenarios.',
              metricColumnHeading: 'Metric',
              resultColumnHeading: 'Evaluation Result',
              metrics: [
                {
                  label: 'Workflow pass rate',
                  score: '90/100',
                  value: 90,
                },
                {
                  label: 'API contract & payload validity',
                  score: '95/100',
                  value: 95,
                },
                {
                  label: 'Retrieval accuracy & freshness',
                  score: '87/100',
                  value: 87,
                },
                {
                  label: 'Timeout & error fallback handling',
                  score: '89/100',
                  value: 89,
                },
                {
                  label: 'Permission & data-boundary checks',
                  score: '96/100',
                  value: 96,
                },
              ],
              disclaimer: 'These are illustrative numbers, not client results or QAonCloud performance claims.',
            }}
          />

          <SectionDivider />
          <ContentWrapper>
            <ComparisonTable title="Here’s why " highlight="teams choose us" rows={fintechRows} />
          </ContentWrapper>
          <SectionDivider />
          <ContentWrapper>
            <Banner
              title="Your AI connects to real systems. Make sure the connections hold."
              description="A broken integration can stall a feature or corrupt live data. A tested integration keeps it running."
              additionalDescription="Start with a focused AI integration testing scope covering your core data flows, workflows, and external dependencies. We'll find connection issues, data mismatches, and failure gaps before they hit production."
              ctaLabel="Talk To An Expert"
              ctaHref="/Contact-us"
              decorativeImage="/Images/Footer/HomePage.png"
              sideCard={{
                title: 'Focused scope',
                items: ['API & service contracts', 'Data & retrieval pipelines', 'End-to-end workflows'],
              }}
            />
          </ContentWrapper>
        </div>
      </div>
    </div>
  )
}

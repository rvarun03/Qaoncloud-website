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
import VideoTestimonials, { type VideoTestimonial } from '@/components/Clients/VideoTestimonials/VideoTestimonials'
import ThirdPartyReviews, { type ReviewPlatform } from '@/components/Clients/ThirdPartyReviews/ThirdPartyReviews'
import ClientStories, { type ClientStory } from '@/components/Clients/ClientStories/ClientStories'
import Testimonials from "@/components/HomePage/TestimonialsSection/Testimonials";

// Only add a url for a verified profile. Platforms without a url are hidden in production,
// and the whole section is hidden if none has one. Ratings must match what the platform shows.
const reviewPlatforms: ReviewPlatform[] = [
  { platform: 'Clutch', rating: null, reviewCount: null, url: '' },
  { platform: 'G2', rating: null, reviewCount: null, url: '' },
  { platform: 'GoodFirms', rating: null, reviewCount: null, url: '' },
];

// outcome must be a client-verified result; leave it empty to hide "What changed".
const clientStories: ClientStory[] = [
  {
    id: 'story-1',
    industry: '[Industry]',
    service: '[Service]',
    title: '[Regression automation for a weekly release team]',
    situation: '[...]',
    outcome: '[Verified outcome]',
    href: '/portfolio',
  },
  {
    id: 'story-2',
    industry: '[Industry]',
    service: '[Service]',
    title: '[Booking and payment testing for a travel platform]',
    situation: '[...]',
    outcome: '[Verified outcome]',
    href: '/portfolio',
  },
  {
    id: 'story-3',
    industry: '[Industry]',
    service: '[Service]',
    title: '[Cross-device QA for a streaming launch]',
    situation: '[...]',
    outcome: '[Verified outcome]',
    href: '/portfolio',
  },
];

// Item 0 is the featured video; items 1–2 fill the right column (the 3rd is optional).
// Add videoSrc (+ captionsSrc .vtt) or embedUrl, posterSrc and transcript for each video.
const clientVideoTestimonials: VideoTestimonial[] = [
  {
    id: 'video-1',
    title: "[Short headline from the client's own words]",
    name: '[Full name]',
    jobTitle: '[Job title]',
    company: '[Company or approved description, e.g. “Fintech platform, North America”]',
    service: '[Service]',
    industry: '[Industry]',
    durationLabel: '[Duration]',
    recordedLabel: '[Month Year]',
    transcript: '[Full transcript of the video. Separate paragraphs with a blank line.]',
  },
  {
    id: 'video-2',
    title: "[Short headline from the client's own words]",
    name: '[Name]',
    jobTitle: '[Job title]',
    company: '[Company]',
    service: '[Service]',
    industry: '[Industry]',
    durationLabel: '[Duration]',
    recordedLabel: '[Month Year]',
    transcript: '[Full transcript of the video. Separate paragraphs with a blank line.]',
  },
  {
    id: 'video-3',
    title: "[Short headline from the client's own words]",
    name: '[Name]',
    jobTitle: '[Job title]',
    company: '[Company]',
    service: '[Service]',
    industry: '[Industry]',
    durationLabel: '[Duration]',
    recordedLabel: '[Month Year]',
    transcript: '[Full transcript of the video. Separate paragraphs with a blank line.]',
  },
];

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
    title: 'Understand your product',
    description: 'We learn your application inside out — features, user roles, business rules, integrations, and the edge cases that keep your team up at night. We define success metrics together: target defect rates, coverage thresholds, the flows that matter most.',
    icon: Binoculars,
  },
  {
    id: 2,
    label: 'Step 2',
    position: 'right',
    title: 'Map critical user flows',
    description: 'Every path a user can take, from onboarding to checkout. Each flow prioritised by business impact and historical defect density. Not guesswork — data.',
    icon: FlowIcon,
  },
  {
    id: 3,
    label: 'Step 3',
    position: 'left',
    title: 'AI-powered test design + engineering review',
    description: 'AI generates risk-weighted test cases across positive paths, negative paths, boundary values, and edge cases. Engineers review, refine, and add the domain-specific scenarios only someone who knows your product would think of.',
    icon: Paintbrush,
  },
  {
    id: 4,
    label: 'Step 4',
    position: 'right',
    title: 'Execute, measure and improve',
    description: 'Tests run against your staging environment every cycle. You get reporting — not just pass/fail, but coverage progress, defect trends, and risk flags. Each cycle feeds back into the AI, making coverage smarter over time.',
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
              tag="Blog Landing Page"
              title="Software Testing Insights, Guides and Updates"
              description="Explore practical insights from QAonCloud on software testing, test automation, AI testing, performance engineering, and quality assurance. Discover guides, technical articles, and industry perspectives to help your team build and deliver reliable software."
              imageSrc="/Images/IntegrationTesting/Integration-Testing.png"
              imageAlt="AI agent workflow visualisation"
              buttonText="Talk to an Expert"
              secondaryButtonText="See How We Work"
              secondaryButtonHref="/How-we-work"
            />
          </div>
          <ClientSlider heading="Trusted by 60+ global teams" />
          <SectionDivider />
          <VideoTestimonials videos={clientVideoTestimonials} />
          <SectionDivider />
          <Testimonials />
          <SectionDivider />
          {/* Renders its own divider, so nothing is left behind when it is hidden */}
          <ThirdPartyReviews platforms={reviewPlatforms} />
          
          <ClientStories stories={clientStories} />
          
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

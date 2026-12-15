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
import FeaturedInsights from '@/components/BlogPage/FeaturedInsights/FeaturedInsights'
import ArticleGridSection from '@/components/BlogPage/ArticleGridSection/ArticleGridSection'
import BrowseByCategory, { type BlogCategory } from '@/components/BlogPage/BrowseByCategory/BrowseByCategory'
import LatestInsightsCta from '@/components/BlogPage/LatestInsightsCta/LatestInsightsCta'
import type { BlogPost } from '@/components/BlogPage/types'

// Article links point to /blog/<slug>. Update once the article template route exists.
const featuredPost: BlogPost = {
  href: '/blog/regression-testing-strategy-that-scales',
  title: 'How to Build a Regression Testing Strategy That Scales',
  description:
    'Learn how to prioritize critical journeys, balance manual and automated checks, and keep your regression suite useful as your product changes.',
  category: 'Software Testing',
  date: 'Jun 16, 2026',
  dateTime: '2026-06-16',
  readTime: '8 min read',
}

const latestPosts: BlogPost[] = [
  {
    href: '/blog/what-to-automate-first',
    title: 'What to Automate First in Your Test Suite',
    description: 'Prioritize checks by business risk, execution frequency, and maintenance cost.',
    category: 'Test Automation',
    date: 'Jun 11, 2026',
    dateTime: '2026-06-11',
    readTime: '7 min read',
  },
  {
    href: '/blog/evaluate-ai-features-before-release',
    title: 'How to Evaluate AI Features Before Release',
    description: 'Turn open-ended behavior into measurable tests with scenario coverage, rubrics, and human review.',
    category: 'AI Testing',
    date: 'Jun 9, 2026',
    dateTime: '2026-06-09',
    readTime: '8 min read',
  },
  {
    href: '/blog/practical-guide-to-load-testing',
    title: 'A Practical Guide to Load Testing',
    description: 'Define realistic traffic, choose the right metrics, and identify bottlenecks before launch.',
    category: 'Performance Testing',
    date: 'Jun 4, 2026',
    dateTime: '2026-06-04',
    readTime: '6 min read',
  },
  {
    href: '/blog/what-to-include-in-an-api-test-plan',
    title: 'What to Include in an API Test Plan',
    description: 'Cover contracts, error responses, and dependencies without duplicating every UI check.',
    category: 'API Testing',
    date: 'Jun 2, 2026',
    dateTime: '2026-06-02',
    readTime: '7 min read',
  },
  {
    href: '/blog/mobile-testing-checklist-for-release-day',
    title: 'A Mobile Testing Checklist for Release Day',
    description: 'Check device coverage, permissions, connectivity, and high-risk customer journeys.',
    category: 'Mobile Application Testing',
    date: 'May 28, 2026',
    dateTime: '2026-05-28',
    readTime: '5 min read',
  },
  {
    href: '/blog/qa-release-checklist',
    title: 'Build a QA Release Checklist That Teams Will Use',
    description: 'Define clear release criteria, owners, and evidence your team can review quickly.',
    category: 'Quality Assurance Best Practices',
    date: 'May 26, 2026',
    dateTime: '2026-05-26',
    readTime: '6 min read',
  },
]

// Most read: picked by readership. Placeholder selection until real analytics are wired in.
const mostReadPosts: BlogPost[] = [featuredPost, latestPosts[0], latestPosts[2]]

// Category links point to /blog/category/<slug>. Update once the archive route exists.
const blogCategories: BlogCategory[] = [
  { name: 'Software Testing', href: '/blog/category/software-testing' },
  { name: 'Test Automation', href: '/blog/category/test-automation' },
  { name: 'AI Testing', href: '/blog/category/ai-testing' },
  { name: 'Performance Testing', href: '/blog/category/performance-testing' },
  { name: 'API Testing', href: '/blog/category/api-testing' },
  { name: 'Mobile Application Testing', href: '/blog/category/mobile-application-testing' },
  { name: 'Quality Assurance Best Practices', href: '/blog/category/quality-assurance-best-practices' },
  { name: 'Industry Trends and Insights', href: '/blog/category/industry-trends-and-insights' },
]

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
              tag="AGENTIC AI TESTING"
              title="Your AI agent works. Can you trust its decisions?"
              description="An AI agent can answer a question correctly and still fail the task. It might call the wrong tool, skip a critical step, use incorrect data, or take an action it shouldn't."
              secondaryHeading="Traditional testing checks what AI says. Agentic AI testing checks what AI does."
              secondaryDescription="QAonCloud tests tool calling, multi-step agent workflows, decision-making, and safety controls to make sure your AI agents behave reliably, safely, and as intended — even when things don't go according to plan."
              imageSrc="/Images/IntegrationTesting/Integration-Testing.png"
              imageAlt="AI agent workflow visualisation"
              buttonText="Talk To An Expert"
              secondaryButtonText="See How We Work"
              secondaryButtonHref="/How-we-work"
            />
          </div>
          
          <FeaturedInsights post={featuredPost} />
          <SectionDivider />
          <ArticleGridSection
            id="latest-articles"
            title="Latest"
            highlight="Articles"
            description="Explore our latest articles covering software testing, automation, AI, and software quality."
            posts={latestPosts}
            limit={6}
            viewAllHref="/blog"
          />
          <SectionDivider />
          <BrowseByCategory categories={blogCategories} />
          <SectionDivider />
          <ArticleGridSection
            id="most-read-articles"
            title="Most"
            highlight="Read"
            trailingText="Articles"
            description="Discover popular guides and articles selected based on readership and engagement."
            posts={mostReadPosts}
          />
          <SectionDivider />
          
          <LatestInsightsCta />

          <ContentWrapper>
            <Banner
              title="Looking for Software Testing Expertise?"
              description="Explore QAonCloud's testing services and discover how our team can support your software quality requirements."
              ctaLabel="Explore Our Services"
              ctaHref="/services"
              secondaryCtaLabel="Talk to an Expert"
              secondaryCtaHref="/Contact-us"
              decorativeImage="/Images/Footer/HomePage.png"
            />
          </ContentWrapper>
        </div>
      </div>
    </div>
  )
}

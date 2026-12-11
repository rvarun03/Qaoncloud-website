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
import FAQs from '@/components/Industries/FAQS/FAQs'
import { Banner } from '@/components/Common/Banner/Banner';
import ClientSlider from '@/components/Common/Slider/Slider'

const agentTestingCoverageCards: NumberedInfoCardProps[] = [
  {
    number: '01',
    heading: 'AI test case generation',
    description:
      'Requirements, user stories, and API specifications become draft test cases covering normal flows, edge cases, and negative scenarios. Engineers check each one for correct expectations and meaningful coverage.',
    footerText: 'DRAFT → REVIEW → APPROVE',
  },
  {
    number: '02',
    heading: 'Automation script creation',
    description:
      'AI drafts scripts in your framework from approved test cases. Engineers review code quality, assertions, and structure, then run each script in a staging environment before it is merged.',
    footerText: 'DRAFT → STAGING RUN → MERGE',
  },
  {
    number: '03',
    heading: 'Test script maintenance and self-healing',
    description:
      'When locators or flows change, AI proposes repairs. Engineers review each one, separate UI updates from real defects, and approve or reject the change. Every change is logged and can be rolled back.',
    footerText: 'UI UPDATE → VERIFY → LOG CHANGE',
  },
  {
    number: '04',
    heading: 'Test data and flaky test analysis',
    description:
      'AI helps generate realistic test data and spot unstable tests and likely causes. Engineers verify that test data is valid and free of sensitive information, and fix root causes instead of rerunning blindly.',
    footerText: 'DATA + FLAKY SIGNALS → ROOT CAUSE → VERIFY',
  },
  {
    number: '05',
    heading: 'Regression test selection and human review',
    description:
      'AI suggests which regression tests to run based on what changed. Engineers confirm coverage of critical risks, with human-in-the-loop sign-off, staging verification, and full audit traceability at every gate.',
    footerText: 'CHANGE SCOPE → RISK CHECK → SIGN-OFF',
  },
  {
    number: '06',
    heading: 'Engineers handle the judgment calls',
    description:
      'AI is good at volume and speeds up upkeep. QA engineers handle the judgment calls around business rules, risk, assertions, and whether a test proves the right thing in the real world.',
    footerText: 'AI VOLUME → HUMAN JUDGMENT',
  },
];

const agenticAiChallengeCards: InfoCardProps[] = [
  {
    icon: <TriangleAlert size={30} strokeWidth={2} aria-hidden="true" />,
    heading: "Generated tests can look right and prove nothing",
    description: "AI drafts plausible tests quickly, but weak assertions, wrong expectations, and invented steps can slip through. A large suite is not the same as real coverage.",
  },
  {
    icon: <TriangleAlert size={30} strokeWidth={2} aria-hidden="true" />,
    heading: "Self-healing can hide real defects",
    description: "With self-healing test automation, when a script repairs itself, the test passes. If the change was actually a bug, such as a missing button, the repair hides it.",
  },
  {
    icon: <TriangleAlert size={30} strokeWidth={2} aria-hidden="true" />,
    heading: "Scripts still need an owner",
    description: "Applications change constantly. Without dedicated test script maintenance, even AI-generated suites turn flaky and get ignored.",
  },
  {
    icon: <TriangleAlert size={30} strokeWidth={2} aria-hidden="true" />,
    heading: "Nobody can say who approved what",
    description: "Without human-in-the-loop testing and a clear record, if no one can explain who reviewed a test or why a script changed, the suite is hard to trust and harder to audit.",
  },
];

const agenticAiValidationCards: InfoCardProps[] = [
  {
    icon: <CircleCheck size={30} strokeWidth={2} aria-hidden="true" />,
    heading: "AI-assisted test generation",
    description: "Through AI test generation and AI-assisted test automation, AI drafts test cases and automation scripts from your requirements, user stories, and API specifications while engineers validate every one.",
  },
  {
    icon: <CircleCheck size={30} strokeWidth={2} aria-hidden="true" />,
    heading: "Script upkeep that doesn't hide defects",
    description: "With self-healing test automation and structured test script maintenance, AI proposes repairs when the application changes while engineers confirm whether each change is a UI update or a real defect.",
  },
  {
    icon: <CircleCheck size={30} strokeWidth={2} aria-hidden="true" />,
    heading: "Human-in-the-loop testing at every gate",
    description: "Nothing enters your suite without engineer approval, a clean run in a staging environment, and a clear audit record.",
  },
  {
    icon: <CircleCheck size={30} strokeWidth={2} aria-hidden="true" />,
    heading: "Delivery you can use",
    description: "Our AI test automation services deliver scripts in your repository, mapped to requirements, with CI/CD integration and reliable regression test automation reports.",
  },
];

const agenticAiEvidenceCards = [
  {
    heading: 'Reviewed automated test suite',
    description: 'Scripts built through AI-assisted test automation in your framework and delivered to your repository, ready for regression test automation.',
  },
  {
    heading: 'Test case and coverage mapping',
    description: 'Each test linked to the requirement or risk it covers, with visibility into gaps and test case generation coverage.',
  },
  {
    heading: 'Script maintenance and self-healing log',
    description: 'A record of every proposed and approved change across test script maintenance and self-healing test automation updates, including rollbacks.',
  },
  {
    heading: 'Human-in-the-loop approval record',
    description: 'Clear traceability showing who reviewed each test, what was revised or rejected, and staging verification status.',
  },
  {
    heading: 'CI/CD integration and regression reports',
    description: 'Tests wired into your pipeline with pass/fail results, flaky test findings, and defects caught across runs.',
  },
  {
    heading: 'Handover documentation and standards',
    description: 'Assertion guidelines, framework structure, and upkeep practices so your team can maintain and extend the suite.',
  },
];

const functionalTestingSteps: ServiceStep[] = [
  {
    id: 1,
    label: 'Step 1',
    position: 'left',
    title: 'Assess your application and current automation',
    description: 'We review your product, existing tests, framework, CI/CD pipeline, and release process, and identify the flows where AI test automation services will pay off first.',
    icon: Binoculars,
  },
  {
    id: 2,
    label: 'Step 2',
    position: 'right',
    title: 'Set scope, standards, and review gates',
    description: 'We define what AI may generate, how human-in-the-loop testing reviews drafts and self-healing test automation repairs, and what "approved" means for assertions, naming, and stability.',
    icon: FlowIcon,
  },
  {
    id: 3,
    label: 'Step 3',
    position: 'left',
    title: 'Generate, review, and run in staging',
    description: 'Through AI test generation and AI-assisted test automation, AI drafts test cases and scripts while engineers validate, refine, and dry-run them in a staging environment before merging.',
    icon: Paintbrush,
  },
  {
    id: 4,
    label: 'Step 4',
    position: 'right',
    title: 'Integrate, maintain, and report',
    description: 'Approved scripts go into your repository and CI/CD pipeline for regression test automation, supported by ongoing test script maintenance, flaky test analysis, and quality reporting.',
    icon: FileChartColumn,
  },
]

const fintechRows: ComparisonRow[] = [
  {
    alternative: "Manual scripting only",
    problem: "Slow to write and costly to maintain, so coverage lags behind releases.",
    difference: "AI test generation and test script maintenance speed up creation and upkeep while engineers control quality.",
  },
  {
    alternative: "AI test tools alone",
    problem: "Generate quickly, but output may go unreviewed and repairs can hide defects.",
    difference: "Every test and self-healing test automation repair goes through human-in-the-loop testing and staging checks.",
  },
  {
    alternative: "Developers prompting AI assistants",
    problem: "Fast, but standards vary and no one independently checks what the tests verify.",
    difference: "Independent QA engineers apply consistent standards, assertions, and review gates.",
  },
  {
    alternative: "Fully autonomous AI testing",
    problem: "Little human oversight and limited traceability when something goes wrong.",
    difference: "Human-in-the-loop testing at every gate with full logs of approvals, changes, and defects.",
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
              tag="TEST AUTOMATION USING AI"
              title="AI writes the first draft of your tests. Engineers decide what ships."
              description="AI can generate test cases and keep scripts running faster than any team working by hand. But unreviewed AI output can produce tests that pass without proving anything, and repairs that hide real defects."
              secondaryHeading="AI is good at volume. Engineers decide what matters."
              secondaryDescription="QAonCloud's test automation using AI combines AI test generation and test script maintenance with human-in-the-loop testing at every stage — delivering AI test automation services and AI-assisted test automation for regression test automation you can trust."
              imageSrc="/Images/IntegrationTesting/Integration-Testing.png"
              imageAlt="AI agent workflow visualisation"
              buttonText="Talk To An Expert"
              secondaryButtonText="See How We Work"
              secondaryButtonHref="/How-we-work"
            />
          <ClientSlider heading="Trusted by 60+ global teams" />
          <SectionDivider />
          <AgenticAiTestingSection
            ariaLabel="Test Automation using AI challenges"
            title="AI-generated tests are fast. "
            highlight="Are they right?"
            description={`Your team switched on AI test generation. Hundreds of tests appeared overnight. The suite was green.
            Then a checkout bug reached production. When the team looked, many of the generated tests only checked that the page loaded.`}
            problemStatement="That's the problem with trusting AI-assisted test automation without review."
            cards={agenticAiChallengeCards}
          />
          <SectionDivider />

          <AgenticAiValidationSection
            ariaLabel="Test Automation using AI validation"
            title="Test automation using AI. "
            highlight="Fast generation, "
            trailingText="reviewed by engineers."
            description="We use AI for the repetitive work and engineers for the decisions that need judgment. From draft generation to test script maintenance, every change is validated."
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
            title="How we run your test automation using "
            highlight="AI engagement"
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
            ariaLabel="Test automation using AI evaluation criteria"
            title="How do you know AI-generated tests"
            highlight="can be trusted?"
            description="A green suite isn't proof of good tests. We evaluate test automation using AI against measurable criteria before and after it enters your pipeline."
            table={{
              areaColumnHeading: 'Evaluation Area',
              measurementColumnHeading: 'What We Measure',
              criteria: [
                {
                  area: 'Test accuracy',
                  measurement: 'Whether assertions verify the right behavior, not just that a page loads',
                },
                {
                  area: 'Coverage',
                  measurement: 'Whether tests cover the requirements and risks that matter',
                },
                {
                  area: 'Stability',
                  measurement: 'Whether tests pass consistently when the application has not changed',
                },
                {
                  area: 'Maintainability',
                  measurement: 'Whether scripts are readable and follow agreed standards',
                },
                {
                  area: 'Healing accuracy',
                  measurement: 'Whether self-healing test automation repairs were UI changes and not hidden defects',
                },
                {
                  area: 'Defect detection',
                  measurement: 'Whether the suite catches known or seeded defects',
                },
                {
                  area: 'Review outcome',
                  measurement: 'How many AI-generated tests are accepted, revised, or rejected',
                },
                {
                  area: 'Maintenance effort',
                  measurement: 'How much time test script maintenance takes over successive releases',
                },
              ],
            }}
            illustrativeEvaluation={{
              heading: 'Illustrative review outcome',
              description: 'AI-generated tests and script repairs reviewed by engineers.',
              metricColumnHeading: 'Metric',
              resultColumnHeading: 'Review Result',
              metrics: [
                {
                  label: 'AI-generated tests reviewed',
                  score: '100',
                  value: 100,
                },
                {
                  label: 'Accepted as generated',
                  score: '68',
                  value: 68,
                },
                {
                  label: 'Accepted after revision',
                  score: '24',
                  value: 24,
                },
                {
                  label: 'Rejected',
                  score: '8',
                  value: 8,
                },
                {
                  label: 'Self-healing changes reviewed',
                  score: '40',
                  value: 100,
                },
                {
                  label: 'Approved as UI-only changes',
                  score: '34',
                  value: 85,
                },
                {
                  label: 'Revealed real defects',
                  score: '4',
                  value: 10,
                },
                {
                  label: 'Rejected',
                  score: '2',
                  value: 5,
                },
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
              { question: "What is test automation using AI?", answer: "Test automation using AI uses AI to help generate test cases, write automation scripts, and support test script maintenance as the application changes. With human-in-the-loop testing before merging, you get faster regression test automation without giving up control of quality." },
              { question: "Does AI replace QA automation engineers?", answer: "No. AI speeds up repetitive work such as AI test generation and proposing script repairs. Engineers still decide what to test, verify that assertions prove the right behavior, and approve every change." },
              { question: "How does self-healing work, and can it hide bugs?", answer: "Self-healing test automation adjusts scripts when elements such as locators change. It can hide bugs if a real defect is mistaken for a UI change. We review each proposed repair, separate the two, and log every approved change." },
              { question: "How does AI-assisted test automation handle flaky tests and regression selection?", answer: "AI helps identify flaky test patterns and suggest regression test selection based on changes. Engineers verify root causes and confirm that regression test automation covers high-risk areas." },
              { question: 'Which tools and frameworks do you work with?', answer: "Our AI test automation services work with the framework you already use, such as Playwright, Selenium, or Cypress [confirm], and integrate with your CI/CD pipeline. Scripts are delivered to your repository so your team can run and extend them." },
              { question: 'How long does it take, and how much does it cost?', answer: "It depends on application size, the number of flows, existing automation, and how much ongoing test script maintenance you need. We usually start with a pilot on one critical flow or module [confirm]. Contact our team and we'll define a scope that fits." },

            ]}
          />
          <SectionDivider />
          <ContentWrapper>
            <Banner
              title="AI can write tests in minutes. Make sure they're worth keeping"
              description="A green suite that proves nothing is worse than no suite."
              additionalDescription="Start with a focused pilot on one critical flow. We'll generate, review, and deliver a working suite, so you can judge the quality before you scale."
              ctaLabel="Talk To An Expert"
              ctaHref="/Contact-us"
              decorativeImage="/Images/Footer/HomePage.png"
              sideCard={{
                title: 'Focused pilot',
                items: ['AI test generation', 'Engineer review & staging', 'Script maintenance & CI/CD'],
              }}
            />
          </ContentWrapper>
        </div>
      </div>
    </div>
  )
}

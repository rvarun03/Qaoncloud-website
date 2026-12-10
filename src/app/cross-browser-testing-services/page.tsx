import { ContentWrapper } from '@/components/Common/ContentWrapper/ContentWrapper'
import React from 'react'
import classes from "./page.module.css"
import FAQs from '@/components/Industries/FAQS/FAQs'
import { Banner } from '@/components/Common/Banner/Banner'
import ComparisonTable from '@/components/Industries/ComparisonTable/Comparisontable';
import FinTechteamSection from '@/components/Industries/FinTech/FinTechteams/FinTechteamSection'
import { ComparisonRow } from '@/components/Industries/ComparisonTable/Comparisontable';
import ClientSlider from '@/components/Common/Slider/Slider'
import ReleaseRegulations from '@/components/Industries/ReleaseRegulations/ReleaseRegulations'
import WorkWell from '@/components/Industries/WorkWell/WorkWell'
import { Binoculars, FileChartColumn, Headset, Paintbrush, ScanEye } from 'lucide-react'
import { forwardRef } from 'react'
import Mistakes from '@/components/Industries/Mistakes/Mistakes'
import IndustryPageHeader from '@/components/Industries/FinTech/Header/IndustryPageHeader'
import SectionDivider from '@/components/Common/SectionDivider/SectionDivider'
import StepSection, { FlowIcon, type ServiceStep } from '@/components/Services/StepsSection'
import WhatYouGetSection, { type FunctionalTestingDeliverable } from '@/components/FunctionalTesting/WhatYouGetSection/WhatYouGetSection'
import AiTestingEffectivenessSection, { type AiTestingCapability } from '@/components/FunctionalTesting/AiTestingEffectivenessSection/AiTestingEffectivenessSection'
import CaseStudiesSection from '@/components/FunctionalTesting/CaseStudiesSection/CaseStudiesSection'
import { crossbrowserTestingCaseStudies } from '@/data/crossbrowserTestingCaseStudies'

const pageTitle = "Cross Browser Testing Services | QAonCloud";
const pageDescription =
  "QAonCloud's AI-powered cross browser testing catches the visual and functional inconsistencies your users see but your team doesn't. Every browser. Every device. Every breakpoint.";
const socialTitle = pageTitle.endsWith(" | QAonCloud") ? pageTitle : `${pageTitle} | QAonCloud`;

export const metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "/fintech-software-testing",
    languages: {
      en: "/fintech-software-testing",
      "x-default": "/fintech-software-testing",
    },
  },
  openGraph: {
    title: socialTitle,
    description: pageDescription,
    url: "/fintech-software-testing",
  },
  twitter: {
    title: socialTitle,
    description: pageDescription,
  },
};
const finTechData = {
  title: "FinTech teams",
  highlight: "ship faster with QAonCloud",
  featured: {
    logoSrc: "/logos/avanti.png",
    logoAlt: "avanti",
    logoLink: "https://docsend.com/view/gxyqru5wr72twj8p",
    statHighlight: "Reduction",
    statRest: "in the number of production defects",
    quote: '"With domain knowledge and expertise, QA teams, have reduced the bugs and enhanced the app quality by setting up QA processes for a number of test scenarios and features."',
    caseStudyLink: "https://docsend.com/view/gxyqru5wr72twj8p",
    image: "/Images/Fintech/shipfasterimage.png",
    imageAlt: "Glowing crypto coins",
  },
  testimonials: [
   
    {
       
      quote: "QAonCloud team members are flexible and adaptive. The QA testers are collaborative and function effectively with the available data, and can easily adapt to the requirements as and when needed. The team manager maintains high efficiency and productivity among the teams while pushing them to be autonomous and self-sufficient.",
      author: { name: "Ishansh Singh", role: "Product Specialist, Avanti", avatar: "/Images/Fintech/Ishansh_Avanti.png" },
    },
     {
        
      quote:
        "The team is highly flexible, and they've done a fantastic job quickly learning both the platform and our clients' specific needs so we can deliver quality working custom software on time.",
      author: {
        name: "",
        role: "Head of Delivery, a US-based FinTech firm",
         avatar: "/profileFintech.jpg",
      },
    },
  ],
};

const mistakesData = {
  title: "You're testing on Chrome. Your users aren't  ",
  highlight: "all on Chrome.",
  description: (
    <>
      Teams often test on one or two browsers while real users hit dozens of browser, device, and OS combinations with silent failures.

    </>
  ),
  cards: [
    { title: "You don't know where it break", description: " Layouts break on Safari or forms fail silently on mobile Firefox while users leave without reporting the issue." },
    { title: "Manual testing & equal effort fail", description: `Eyeballing six browsers misses subtle UI and touch bugs, while equal effort across browsers wastes time where traffic is low.` },
    { title: "Breakpoints multiply the matrix", description: "Browsers, devices, screen sizes, and orientations create too many combinations to test manually yet too risky to skip." },
  ],
}

const releaseRegulationsData = {
  title: "AI-powered cross browser testing. Test the combinations that matter,  ",
  highlight: "not all of them.",
  description: `We don't run your app on 200 browser-device combos and dump screenshots on you. AI identifies which combinations your users actually use, where visual and functional inconsistencies are most likely, and tests those with precision. Higher defect catch rates. Less noise.`,
  cards: [
    { title: "Analytics-driven matrix & parity", description: "Uses real traffic analytics to prioritise key browser-device pairs and catch both visual shifts and broken interactions or forms." },
    { title: "Rendering anomaly detection", description: "Compares renders to flag real issues — layout shifts, font fallbacks, CSS clashes, and overlaps — without pixel-noise false positives." },
    { title: "Outcomes, not screenshots", description: " Measured by cross-browser defects caught pre-release, inconsistencies resolved, and lower browser-specific bug escape rates." },
  ],
}

const ChartTrendIcon = forwardRef<SVGSVGElement, { size?: number; color?: string; className?: string }>(
  ({ size = 35, color = "#FF8641", className = "" }, ref) => (
    <svg
      ref={ref}
      width={size}
      height={size}
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Vertical bars */}
      <line x1="3"  y1="20" x2="3"  y2="14" />
      <line x1="7"  y1="20" x2="7"  y2="11" />
      <line x1="11" y1="20" x2="11" y2="14" />
      <line x1="15" y1="20" x2="15" y2="9"  />
      {/* Trend line — starts ABOVE bars with a gap */}
      <polyline points="1,12 6,7 10,10 21,2" />
    </svg>
  )
)
ChartTrendIcon.displayName = "ChartTrendIcon";

const WorkWellData = {
  title: "We work well with",
  highlight: "FinTech teams",
  description: "",
  steps: [
            { icon: Headset, title: '1. Discovery call', description: 'We learn your product, your compliance requirements, and where QA is slowing you down. ' },
            { icon: ScanEye, title: '2. A focused Pilot', description: "We’ll start with a focused 1-month engagement. You’ll know we’re a fit, when you see 40% faster releases. " },
            { icon: ChartTrendIcon, title: '3. Scale together', description: "We’ll grow with your product. More surfaces, more test coverage, more ownership." },
  ]}

const functionalTestingSteps: ServiceStep[] = [
  {
    id: 1,
    label: 'Step 1',
    position: 'left',
    title: 'Build your test matrix from real data',
    description: 'We analyse your user analytics — traffic by browser, device, OS, and screen size. AI builds a prioritised test matrix weighted by your actual user base. No generic lab. A matrix built for your product.',
    icon: Binoculars,
  },
  {
    id: 2,
    label: 'Step 2',
    position: 'right',
    title: 'Identify high-risk pages and components',
    description: 'AI analyses your frontend — CSS features, layout patterns, interactive elements, responsive breakpoints — and flags the pages and components most likely to render inconsistently across browsers. These get deeper coverage.',
    icon: FlowIcon,
  },
  {
    id: 3,
    label: 'Step 3',
    position: 'left',
    title: 'Run AI-powered cross browser validation',
    description: 'Visual and functional tests run across your prioritised matrix every release. AI compares rendering, detects anomalies, and flags cross browser inconsistencies. Engineers validate the complex cases and investigate browser-specific behaviour issues.',
    icon: Paintbrush,
  },
  {
    id: 4,
    label: 'Step 4',
    position: 'right',
    title: 'Report, prioritise, improve',
    description: 'Every cycle delivers reporting — which browsers have issues, which pages are affected, severity by user impact. Coverage trends track improvements over time. The matrix evolves as your traffic patterns change.',
    icon: FileChartColumn,
  },
]

const functionalTestingDeliverables: FunctionalTestingDeliverable[] = [
  {
    title: 'Prioritised test matrix',
    description: 'Built from your actual user analytics. Browser-device-OS combinations ranked by traffic volume and risk. Updated as your user base evolves.',
    imageSrc: '/Images/FunctionalTesting/WhatYouGet/TestCases.png',
    tone: 'dark',
  },
  {
    title: 'Cross browser bug reports',
    description: 'Exact browser, device, OS, and viewport. Screenshots, reproduction steps, and root cause analysis. Your frontend team can fix without guessing.',
    imageSrc: '/Images/FunctionalTesting/WhatYouGet/BugReports_Matched.png',
    tone: 'dark',
  },
  {
    title: 'Visual comparison reports',
    description: 'Side-by-side rendering across browsers with anomalies flagged. Meaningful differences highlighted, noise filtered out.',
    tone: 'blue',
  },
  {
    title: 'Outcome dashboards ',
    description: 'Cross browser defects caught pre-release, browser-specific escape rate, coverage by traffic tier, and consistency trends. The metrics that tell you your users are getting the same experience regardless of browser.',
    tone: 'blue',
  },
];

const aiTestingCapabilities: AiTestingCapability[] = [
  {
    number: '01',
    title: 'Traffic-weighted test matrix ',
    description: 'AI builds your test matrix from real user data — browser versions, device types, OS combinations, screen sizes. Testing effort concentrates on the combinations your users actually hit, not a generic list from a testing blog.',
  },
  {
    number: '02',
    title: 'Intelligent visual comparison',
    description: 'AI compares page renders across browsers, identifying real issues like overlapping elements, hidden content, and broken interactions while ignoring harmless differences such as font rendering variations. Fewer false positives, more meaningful bug detection.',
  },
  {
    number: '03',
    title: 'CSS and layout risk analysis',
    description: ' AI analyses your stylesheets and markup to identify CSS features with known cross browser compatibility issues — flexbox gaps, grid rendering, backdrop filters, sticky positioning. It generates targeted tests for these risk areas before you even deploy.',
  },
  {
    number: '04',
    title: 'Responsive breakpoint testing',
    description: " AI maps your responsive breakpoints and tests each one across the relevant device-browser combinations. Layout shifts, overflow issues, touch target sizing, viewport-specific bugs — validated at every breakpoint, not just the ones someone remembered to check.",
  },
];


const fintechRows: ComparisonRow[] = [
  {
    alternative: "Manual cross browser spot-checks",
    problem: "You'll catch the obvious breaks. You'll miss the subtle ones. It doesn't scale past three browsers.",
    difference: "AI-powered visual and functional validation across your full prioritised matrix. Catches what eyeballing misses.",
  },
  {
    alternative: "BrowserStack / LambdaTest alone",
    problem: "Great infrastructure. No intelligence about what to test or what matters. You still need someone to design, run, and interpret the tests.",
    difference: "We use the infrastructure. AI decides what to test and where to focus. Engineers investigate the complex cases. You get coverage, not just access to browsers.",
  },
  {
    alternative: "Your frontend team doing cross browser QA",
    problem: "They're debugging CSS instead of building features. They test on their own devices and call it done.",
    difference: "Free your frontend team. We deliver cross browser consistency across the combinations your users actually use — with AI that finds what humans miss.",
  },
  {
    alternative: "Pixel-perfect visual regression tools",
    problem: "Too many false positives. Your team spends more time dismissing noise than fixing real bugs.",
    difference: "Intelligent anomaly detection. AI learns which differences matter and which don't. Fewer false positives. More real catches.",
  },
];

export default function page() {
  return (
    <div>
      <div className={classes.container}>
        <div className={classes.pageContent}>
          <div className={classes.homeHeroBg}>
            <IndustryPageHeader
              tag="Cross Browser Testing Services | QAonCloud"
              title="Works on Chrome. Works everywhere."
              description={
                <>
                 Your product looks perfect on your developer's MacBook. Then a user opens it on Firefox, or Safari on an older iPhone, or Edge on a corporate laptop — and buttons overlap, forms break, and layouts collapse. Our AI-powered cross browser testing catches the inconsistencies your team doesn't see, across the browser and device combinations your users actually use.
                  <span className={classes.brightBadges}>
                    ✅  Every browser     ✅  Every device  ✅ Every breakpoint.
                  </span>
                </>
                

              }
              imageSrc="/Images/CrossBrowserTesting/CrossBrowserTesting.png"
              imageAlt="FinTech Card"
              secondaryButtonText="See How We Work"
              secondaryButtonHref="/How-we-work"
            />
          </div>
          <ClientSlider heading="Trusted by 60+ global teams" />
          <SectionDivider />
          <ContentWrapper>
            <Mistakes
              {...mistakesData}
            />
          </ContentWrapper>
          <SectionDivider />
          <ContentWrapper>
            <ReleaseRegulations
              {...releaseRegulationsData}
            />
          </ContentWrapper>
            <SectionDivider />
            
          <ContentWrapper>
            
           <StepSection
              title="How we test across "
              highlight="browsers and devices"
              steps={functionalTestingSteps}
            />
            </ContentWrapper>
           <SectionDivider />
          <ContentWrapper>
            <WhatYouGetSection deliverables={functionalTestingDeliverables} />
          </ContentWrapper>
          <SectionDivider />
          <ContentWrapper>
            <AiTestingEffectivenessSection
              title="How"
              highlight="AI"
              trailingText="makes cross browser testing more effective"
              description="AI doesn't just open your app in more browsers. It knows which browsers, which pages, and which elements to watch."
              capabilities={aiTestingCapabilities}
            />
          </ContentWrapper>
          <SectionDivider />
           <ContentWrapper>
            <ComparisonTable title="Here’s why " highlight="teams choose us" rows={fintechRows} />
          </ContentWrapper>
          <SectionDivider />
          <ContentWrapper>
            <CaseStudiesSection
              heading="Real outcomes."
              highlightedHeading="Real teams."
              caseStudies={crossbrowserTestingCaseStudies}
            />
          </ContentWrapper>
          <FAQs
            title="FAQs"
            highlight=""
            faqs={[
              { question: "Which browsers and devices do you test on?", answer: "The ones your users actually use. We build your test matrix from your analytics data — real traffic, real devices, real browsers. Not a generic list." },
              { question: "Do you do visual testing or functional testing across browsers?", answer: "Both. Visual comparison catches layout and rendering inconsistencies. Functional validation catches the buttons that don't fire, forms that don't submit, and interactions that break on specific browsers. Cross browser bugs aren't just visual." },
              { question: "How does AI improve cross browser testing? ", answer: "AI prioritises which browser-device combinations matter most, identifies CSS and layout features with known compatibility risks, and detects rendering anomalies intelligently — filtering noise and surfacing real bugs. Smarter coverage, not just more screenshots." },
              { question: "Can you test responsive designs?", answer: "Yes. AI maps your responsive breakpoints and tests each one across relevant device-browser combinations. Layout shifts, overflow, touch targets, viewport-specific bugs — all covered." },
              { question: 'How do you handle browser updates?', answer: "Browsers update constantly. AI monitors which versions your users migrate to and adjusts the test matrix automatically. When a new browser version ships, we validate your critical flows against it before your users encounter issues." },
              { question: 'How quickly can you start?', answer: "Most teams are up and running within 2–3 weeks. You'll see cross browser defects dropping within the first sprint." },
              { question: 'How does pricing work?', answer: "Based on scope and outcomes — number of critical pages, complexity of your frontend, and the breadth of your user base's browser distribution. Not headcount. Book a discovery call and we'll give you a real number."},
            ]}
          />
          <ContentWrapper>
            <Banner
              title="Same product. Every browser. No surprises."
              
              description="Start with a focused pilot on your highest-traffic pages and the browsers your users actually use. You'll see the difference in your support queue within the first sprint."
              ctaLabel="Talk To An Expert"
              ctaHref="/Contact-us"
              decorativeImage="/Images/Footer/HomePage.png"
            />
          </ContentWrapper>
          <SectionDivider />
          
        </div>
      </div>
    </div>
  )
}

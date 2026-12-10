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
import { crossplatformTestingCaseStudies } from '@/data/crossplatformTestingCaseStudies'

const pageTitle = " Cross Platform Testing Services | QAonCloud";
const pageDescription =
  "QAonCloud's AI-powered cross platform testing ensures your product works consistently across iOS, Android, web, and desktop. Real devices. Real outcomes. No platform-specific surprises.";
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
  title: "Your iOS users and your Android users are using ",
  highlight: "two different products",
  description: (
    <>
      Features behave differently across platforms, data fails to sync reliably, and notifications or flows break silently in production.
    </>
  ),
  cards: [
    { title: "Platform parity is assumed, not tested", description: "Shipping iOS first or assuming mobile parity lets subtle feature, sync, and UI gaps build up quietly across platforms." },
    { title: "Device fragmentation makes it worse", description: `Different OS versions and device skins vary in permissions, notifications, background tasks, and gestures — making manual checks impractical.` },
    { title: "Platform bugs are hard to debug & unowned", description: "Reproducing device-specific bugs takes hours when iOS, Android, and web teams test in silos without owning cross-platform consistency." },
  ],
}

const releaseRegulationsData = {
  title: "AI-powered cross platform testing.  ",
  highlight: "Consistent experience. Every platform",
  description: ` We validate iOS, Android, web, and desktop journeys so features behave consistently, data syncs cleanly, and high-risk divergence points get tested first.`,
  cards: [
    { title: "Platform risk & parity validation:", description: " AI flags high-risk OS, device, and UI differences while verifying feature parity, inputs, and edge cases across platforms." },
    { title: "Data sync & state consistency:", description: "Tests cross-platform flows — like editing on Android and checking on iOS — to catch sync timing, conflict, and state bugs." },
    { title: "Outcomes, not device counts", description: "Measured by platform defects caught pre-release, parity gaps closed, and cross-platform incidents prevented — not device counts." },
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
    title: 'Map your platform landscape',
    description: 'We learn your product across every platform you support — iOS, Android, web, desktop. Features, user journeys, data flows, and the platform-specific behaviours that differ. AI builds a cross platform risk map. We define success metrics together.',
    icon: Binoculars,
  },
  {
    id: 2,
    label: 'Step 2',
    position: 'right',
    title: 'Build a platform-aware test suite',
    description: 'AI generates test scenarios that validate feature parity, data consistency, and platform-specific behaviour across your supported platforms. Engineers add the scenarios that need domain knowledge — the business-critical flows where platform consistency matters most.',
    icon: FlowIcon,
  },
  {
    id: 3,
    label: 'Step 3',
    position: 'left',
    title: 'Run targeted cross platform tests every release',
    description: 'Each build triggers AI-powered analysis. Changed a feature? AI validates it across all platforms. Updated one platform? AI checks for regressions on the others. Targeted testing on the combinations that matter.',
    icon: Paintbrush,
  },
  {
    id: 4,
    label: 'Step 4',
    position: 'right',
    title: 'Report, track parity, improve',
    description: ` Every cycle delivers reporting — parity gaps, platform-specific defects, device coverage by user impact, and consistency trends. You'll see exactly where platforms diverge and which gaps are closing.`,
    icon: FileChartColumn,
  },
]

const functionalTestingDeliverables: FunctionalTestingDeliverable[] = [
  {
    title: 'Cross platform test suite',
    description: 'AI-generated scenarios covering feature parity, data sync, platform-specific behaviour, and device-OS combinations. Weighted by your actual install base.',
    imageSrc: '/Images/FunctionalTesting/WhatYouGet/TestCases.png',
    tone: 'dark',
  },
  {
    title: 'Platform parity reports',
    description: 'Feature-by-feature comparison across platforms. Where behaviour is consistent. Where it diverges. Prioritised by user impact.',
    imageSrc: '/Images/FunctionalTesting/WhatYouGet/BugReports_Matched.png',
    tone: 'dark',
  },
  {
    title: 'Cross platform bug reports ',
    description: 'Exact platform, device, OS version, reproduction steps, and root cause. Your team can fix without spending hours reproducing.',
    tone: 'blue',
  },
  {
    title: 'Outcome dashboards ',
    description: 'Platform-specific defect rate, parity gaps by feature, cross platform regression trends, and device coverage by user impact tier.',
    tone: 'blue',
  },
];

const aiTestingCapabilities: AiTestingCapability[] = [
  {
    number: '01',
    title: 'Platform behaviour mapping',
    description: 'AI maps how each platform handles the same feature — navigation patterns, gesture recognition, permission prompts, background processing, notification delivery. It identifi:es the behavioural differences that cause real user-facing bugs, not theoretical compatibility lists.',
  },
  {
    number: '02',
    title: 'Device-OS combination prioritisation',
    description: 'Not all devices matter equally. AI analyses your install base and usage data to prioritise the platform-device-OS combinations that carry the most user impact. Testing effort goes where your users are, not where a device lab has inventory.',
  },
  {
    number: '03',
    title: 'Cross platform regression detection',
    description: ' When you push an update, AI checks whether the change introduced a platform-specific regression. Feature that still works on iOS but broke on Android? Caught. Data sync that still works on web but times out on mobile? Flagged. Before release.',
  },
  {
    number: '04',
    title: 'OS update impact analysis',
    description: "New iOS or Android version drops. AI maps which features in your app use APIs affected by the update — permissions changes, deprecated methods, new security restrictions. Targeted tests run before your users upgrade and discover the breakage.",
  },
];


const fintechRows: ComparisonRow[] = [
  {
    alternative: "Each platform team testing their own",
    problem: "iOS team tests iOS. Android team tests Android. Nobody tests parity. Cross-cutting bugs live in production.",
    difference: "We test across platforms. AI validates that features, data, and behaviour are consistent everywhere. One team, full picture.",
  },
  {
    alternative: "Testing on emulators only",
    problem: "Emulators miss device-specific bugs — manufacturer skins, hardware quirks, real-world memory and network conditions.",
    difference: "Real devices, prioritised by your install base. AI targets the device-OS combinations where bugs actually cluster.",
  },
  {
    alternative: "Manual cross platform spot-checks",
    problem: "You'll catch the missing feature. You'll miss the subtle data sync issue, the gesture that doesn't register, the notification that doesn't fire.",
    difference: "AI-powered parity validation catches the inconsistencies manual testing misses — functional, visual, and data-level.",
  },
  {
    alternative: "Your engineers doing cross platform QA",
    problem: "They know one platform deeply. They spot-check the others. Platform-specific bugs escape because nobody has the full picture.",
    difference: "Dedicated cross platform coverage. AI finds the divergences. Engineers investigate the complex ones. Your devs build.",
  },
];

export default function page() {
  return (
    <div>
      <div className={classes.container}>
        <div className={classes.pageContent}>
          <div className={classes.homeHeroBg}>
            <IndustryPageHeader
              tag="Cross Platform Testing Services | QAonCloud"
              title="Built for one platform. Works on all of them."
              description={
                <>
                   Your app works on iOS. Does it work on Android? Your web app works on desktop. Does it work on a tablet? Cross platform bugs are silent — features that behave differently, data that syncs wrong, gestures that don't respond. Our AI-powered cross platform testing catches the inconsistencies across every platform your users are on.
                  <span className={classes.brightBadges}>
                    ✅ Consistent feature behavior     ✅ Accurate data syncing  ✅  Responsive touch gestures.
                  </span>
                </>
                

              }
              imageSrc="/Images/CrossPlatformTesting/CrossPlatformTesting_resized.png"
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
              title="How we test "
              highlight="across platforms"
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
              trailingText="makes cross platform testing more effective"
              description="AI doesn't just run your app on more devices. It knows where platforms actually diverge."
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
              caseStudies={crossplatformTestingCaseStudies}
            />
          </ContentWrapper>
          <FAQs
            title="FAQs"
            highlight=""
            faqs={[
              { question: "What platforms do you test?", answer: "iOS, Android, web, and desktop — native apps, hybrid apps, PWAs, and responsive web apps. If your users are on it, we test it." },
              { question: "What's the difference between cross browser and cross platform testing?", answer: "Cross browser testing validates your web app across different browsers (Chrome, Safari, Firefox, Edge). Cross platform testing validates your product across different platforms entirely — iOS vs Android vs web vs desktop. Different operating systems, different app builds, different user experiences. We do both." },
              { question: "Do you test on real devices or emulators? ", answer: " Real devices, prioritised by your install base. Emulators miss device-specific bugs — manufacturer skins, hardware quirks, real-world performance conditions. We use emulators for initial coverage and real devices for validation." },
              { question: "How do you handle device fragmentation on Android?", answer: "AI analyses your install base and prioritises the device-manufacturer-OS combinations that carry the most user impact. Samsung on Android 13 behaves differently from Xiaomi on Android 14. We test the combinations your users actually use, not a generic device list." },
              { question: 'How do you measure success?', answer: "Platform-specific defect rate, parity gaps closed, cross platform regression catch rate, and device coverage by user impact tier. The metrics that tell you your users are getting the same experience regardless of platform." },
              { question: 'How quickly can you start?', answer: "Most teams are up and running within 2–3 weeks. You'll see platform-specific defects dropping within the first month." },
              { question: 'How does pricing work?', answer: "Based on scope and outcomes — number of platforms, device complexity, feature breadth, and release cadence. Not headcount. Book a discovery call and we'll give you a real number."},
            ]}
          />
          <ContentWrapper>
            <Banner
              title="One product. Every platform. Same experience."
              
              description="Start with a focused pilot on your highest-risk platform — the one generating the most user complaints. You'll see the difference in your support queue within the first month."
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

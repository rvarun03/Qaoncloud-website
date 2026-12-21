import { Banner } from '@/components/Common/Banner/Banner'
import { ContentWrapper } from '@/components/Common/ContentWrapper/ContentWrapper'
import React from 'react'
import classes from "./page.module.css"
import Image from 'next/image'
import ContentSection from '@/components/About-Us/ContentSection'
import SectionHeader from '@/components/Common/SectionHeader/SectionHeader'
import PageHeader from '@/components/Common/PageHeader/PageHeader'
import AboutDarkBand from '@/components/About-Us/AboutDarkBand'
import OurStorySection from '@/components/About-Us/OurStorySection'
import TestingExpertiseSection from '@/components/About-Us/TestingExpertiseSection'
import HowWeWorkSection from '@/components/About-Us/HowWeWorkSection'
import LeadershipSection from '@/components/About-Us/LeadershipSection'
import CredentialsSection, { shouldShowCredentials } from '@/components/About-Us/CredentialsSection'
import AboutCaseStudiesSection, { getVisibleCaseStudies } from '@/components/About-Us/AboutCaseStudiesSection'
import FAQs from '@/components/Industries/FAQS/FAQs'



const pageTitle = "About us – Trusted QA & Software Testing Partner";
const pageDescription =
  "Meet the leadership team and the people behind QAonCloud, a global software testing company delivering reliable QA services to help businesses release high-quality software faster.";
const socialTitle = pageTitle.endsWith(" | QAonCloud") ? pageTitle : `${pageTitle} | QAonCloud`;

export const metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "/About-us",
    languages: {
      en: "/About-us",
      "x-default": "/About-us",
    },
  },
  openGraph: {
    title: socialTitle,
    description: pageDescription,
    url: "/About-us",
  },
  twitter: {
    title: socialTitle,
    description: pageDescription,
  },
};
const boardMembers = [
  {
    name: 'Rajiv Kuchhal',
    role: 'Chairman of DesiCrew',
    bio: 'Founding member of Infosys BPO, Ex-COO of OnMobile, Investor in Social Enterprises',
    photo: '/Images/AboutUs/RajivKuchhal.png',
    linkedin: 'https://in.linkedin.com/in/rajiv-kuchhal-4557a42',
  },
  {
    name: 'Saloni Malhotra',
    role: 'Founder, DesiCrew',
    bio: 'Aspen Fellow. Ex-PayTM',
    photo: '/Images/AboutUs/Saloni Malhotra.JPG',
    linkedin: 'https://in.linkedin.com/in/salonimalhotra',
  },
  {
    name: 'JK Manivannan',
    role: 'CEO, DesiCrew',
    bio: 'IIM Bangalore and Anna Univ. Emerging Leaders Fellow - City University (New York)',
    photo: '/Images/AboutUs/Manivannan.png',
    linkedin: 'https://in.linkedin.com/in/manijk',
  },
  {
    name: 'Sarath Naru',
    role: 'Board Member',
    bio: 'Managing Partner, Ventureast',
    photo: '/Images/AboutUs/Sarath_Naru.png',
    linkedin: 'https://in.linkedin.com/in/sarathnaru/',
  },
  {
    name: 'Sandip Sen',
    role: 'Board Member',
    bio: 'Ex-Global CEO, Aegis Ltd',
    photo: '/Images/AboutUs/Sandip Sen1.png',
    linkedin: 'https://in.linkedin.com/in/sandipsen',
  },
]

export default function AboutPage() {
  return (
    <div className={classes.pageWrapper}>

      {/* HEADER */}
      <PageHeader
              title="We are QAonCloud"
              subtitle="The preferred AI-accelerated QA partner for teams looking to ship faster, without cutting corners."
            />

      {/* OUR STORY + OUR TESTING EXPERTISE */}
      <AboutDarkBand>
        <OurStorySection />
        <TestingExpertiseSection />
        <HowWeWorkSection />
        <LeadershipSection />
        {shouldShowCredentials() && <CredentialsSection />}
        {getVisibleCaseStudies().length > 0 && <AboutCaseStudiesSection />}
      </AboutDarkBand>
      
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
      <ContentWrapper>
        <Banner
          title="Want to create experiences users actually come back to?"
          highlight=""
          description=""
          subDescription='30 minutes. No pitch deck. Just a conversation about your setup and whether we can help'
          ctaLabel="Book a 30-Minute Call"
          ctaHref="/Contact-us"
          decorativeImage="/Images/Footer/HomePage.png"
        />
      </ContentWrapper>

    </div>
  )
}

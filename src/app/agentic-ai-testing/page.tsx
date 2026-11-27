import type { Metadata } from 'next';
import AgenticAiTestingSection from '@/components/AgenticAiTesting/AgenticAiTestingSection';
import classes from "./page.module.css"
import { ContentWrapper } from '@/components/Common/ContentWrapper/ContentWrapper';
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
          <ContentWrapper>
            <AgenticAiTestingSection />
          </ContentWrapper>
        </div>
      </div>
    </div>
  )
}

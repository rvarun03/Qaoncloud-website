import Button from '@/components/Common/Button/Button';
import { ContentWrapper } from '@/components/Common/ContentWrapper/ContentWrapper';
import shared from '../shared/BlogShared.module.css';
import styles from './LatestInsightsCta.module.css';

interface LatestInsightsCtaProps {
  title?: string;
  description?: string;
  ctaLabel?: string;
  /** Where "Subscribe to Updates" goes. Update once a newsletter signup exists. */
  ctaHref?: string;
}

export default function LatestInsightsCta({
  title = 'Get the Latest QA Insights',
  description = 'Stay updated with practical software testing guides, AI testing developments, and quality engineering insights from QAonCloud.',
  ctaLabel = 'Subscribe to Updates',
  ctaHref = '/Contact-us',
}: LatestInsightsCtaProps) {
  const headingId = 'latest-insights-cta-heading';

  return (
    <section className={styles.section} aria-labelledby={headingId}>
      <ContentWrapper>
        <div className={`${shared.stepsCard} ${styles.card}`}>
          <div className={styles.text}>
            <h2 id={headingId} className={styles.title}>{title}</h2>
            <p className={styles.description}>{description}</p>
          </div>
          <div className={styles.action}>
            <Button href={ctaHref} variant="secondary" size="content">
              {ctaLabel}
            </Button>
          </div>
        </div>
      </ContentWrapper>
    </section>
  );
}

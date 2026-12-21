import Chip from '@/components/Common/Chip/Chip';
import { ContentWrapper } from '@/components/Common/ContentWrapper/ContentWrapper';
import SectionHeader from '@/components/Common/SectionHeader/SectionHeader';
import { ourStory, testingExpertise } from './content/about';
import { canRender } from './placeholders';
import FactStrip from './FactStrip';
import theme from './AboutTheme.module.css';
import styles from './OurStorySection.module.css';

export default function OurStorySection() {
  const { heading, text, promise, stats, industries, engagementModels } = ourStory;

  const visibleStats = stats.filter(
    (stat) => canRender(stat.value, `story stat "${stat.label}"`) && canRender(stat.label, 'story stat label'),
  );
  const serviceChips = testingExpertise.services
    .map((service) => service.chipLabel ?? '')
    .filter((label) => canRender(label, 'story service chip'));
  const visibleIndustries = industries.filter((item) => canRender(item, 'story industry'));
  const visibleModels = engagementModels.filter((item) => canRender(item, 'story engagement model'));

  return (
    <section id="story" className={`${styles.section} ${theme.theme}`} aria-labelledby="story-heading">
      <ContentWrapper>
        <div className={styles.inner}>
          <SectionHeader
            id="story-heading"
            title={heading.title}
            highlight={heading.highlight}
            description={canRender(text, 'story text') ? text : undefined}
          />

          {canRender(promise, 'story promise') && (
            <blockquote className={styles.quote}>
              <p className={styles.quoteText}>
                <span className={styles.quoteMark} aria-hidden="true">
                  “
                </span>
                {promise}
                <span className={styles.quoteMark} aria-hidden="true">
                  ”
                </span>
              </p>
            </blockquote>
          )}

          <FactStrip stats={visibleStats} />

          {(serviceChips.length > 0 || visibleIndustries.length > 0 || visibleModels.length > 0) && (
            <div className={styles.details}>
              {serviceChips.length > 0 && (
                <ul className={styles.chips} aria-label="Services">
                  {serviceChips.map((label) => (
                    <li key={label}>
                      <Chip label={label} />
                    </li>
                  ))}
                </ul>
              )}

              {(visibleIndustries.length > 0 || visibleModels.length > 0) && (
                <p className={styles.detailLine}>
                  {visibleIndustries.length > 0 && (
                    <span className={styles.detailPart}>Industries: {visibleIndustries.join(' · ')}</span>
                  )}
                  {visibleIndustries.length > 0 && visibleModels.length > 0 && (
                    <span className={styles.detailSeparator} aria-hidden="true">
                      |
                    </span>
                  )}
                  {visibleModels.length > 0 && (
                    <span className={styles.detailPart}>Engagement models: {visibleModels.join(' · ')}</span>
                  )}
                </p>
              )}
            </div>
          )}
        </div>
      </ContentWrapper>
    </section>
  );
}

import { ContentWrapper } from '@/components/Common/ContentWrapper/ContentWrapper';
import SectionHeader from '@/components/Common/SectionHeader/SectionHeader';
import { ourStory } from './content/about';
import Callout from './Callout';
import FactList from './FactList';
import theme from './AboutTheme.module.css';
import styles from './OurStorySection.module.css';

export default function OurStorySection() {
  const { heading, label, story, promise, glance } = ourStory;

  return (
    <section id="story" className={`${styles.section} ${theme.theme}`} aria-labelledby="story-heading">
      <ContentWrapper>
        <div className={styles.inner}>
          <SectionHeader id="story-heading" title={heading.title} highlight={heading.highlight} />

          <div className={styles.columns}>
            <div className={styles.storyColumn}>
              <p className={styles.kicker}>{label}</p>
              <p className={styles.storyText}>{story}</p>
              <Callout tone="header" accent>
                {promise}
              </Callout>
            </div>

            <FactList
              className={theme.cardBlack}
              title={glance.title}
              titleId="glance-heading"
              facts={glance.facts}
              footnote={glance.footnote}
            />
          </div>
        </div>
      </ContentWrapper>
    </section>
  );
}

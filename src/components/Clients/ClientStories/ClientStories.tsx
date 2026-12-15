import SectionHeader from '@/components/Common/SectionHeader/SectionHeader';
import { ContentWrapper } from '@/components/Common/ContentWrapper/ContentWrapper';
import Button from '@/components/Common/Button/Button';
import SectionGlow from '../shared/SectionGlow';
import shared from '../shared/ClientsShared.module.css';
import styles from './ClientStories.module.css';

export interface ClientStory {
  id: string;
  industry: string;
  service: string;
  title: string;
  situation: string;
  /** Client-verified outcome only. Empty = the "What changed" pair is hidden. */
  outcome: string;
  href: string;
}

interface ClientStoriesProps {
  title?: string;
  highlight?: string;
  description?: string;
  stories: ClientStory[];
  viewAllHref?: string;
  viewAllLabel?: string;
}

export default function ClientStories({
  title = 'See the work',
  highlight = 'behind the words',
  description = 'Each testimonial links to a full story: the challenge, what we tested and what changed.',
  stories,
  viewAllHref = '/portfolio',
  viewAllLabel = 'View All Case Studies',
}: ClientStoriesProps) {
  const headingId = 'client-stories-heading';

  if (stories.length === 0) return null;

  return (
    <section className={styles.section} aria-labelledby={headingId}>
      <SectionGlow />
      <ContentWrapper className={styles.content}>
        <SectionHeader id={headingId} title={title} highlight={highlight} description={description} />

        <ul className={styles.list}>
          {stories.map((story) => {
            const details = [
              { label: 'Situation', value: story.situation.trim() },
              { label: 'What changed', value: story.outcome.trim() },
            ].filter((d) => d.value !== '');

            return (
              <li key={story.id}>
                <article className={styles.row}>
                  <div className={styles.titleZone}>
                    <div className={styles.tag}>
                      {story.industry} · {story.service}
                    </div>
                    <h3 className={styles.title}>{story.title}</h3>
                  </div>

                  {details.length > 0 && (
                    <dl className={styles.details}>
                      {details.map((d) => (
                        <div key={d.label} className={styles.pair}>
                          <dt className={styles.label}>{d.label}</dt>
                          <dd className={styles.value}>{d.value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}

                  <div className={styles.action}>
                    <Button href={story.href} variant="heroPrimary" size="content">
                      Read Full Case Study
                      <span className={shared.srOnly}>: {story.title}</span>
                    </Button>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>

        <div className={styles.viewAll}>
          <Button href={viewAllHref} variant="secondary" size="content">
            {viewAllLabel}
          </Button>
        </div>
      </ContentWrapper>
    </section>
  );
}

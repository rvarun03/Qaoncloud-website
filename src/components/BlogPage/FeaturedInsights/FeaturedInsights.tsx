import Button from '@/components/Common/Button/Button';
import { ContentWrapper } from '@/components/Common/ContentWrapper/ContentWrapper';
import SectionHeader from '@/components/Common/SectionHeader/SectionHeader';
import SectionGlow from '@/components/Clients/shared/SectionGlow';
import shared from '../shared/BlogShared.module.css';
import type { BlogPost } from '../types';
import styles from './FeaturedInsights.module.css';

interface FeaturedInsightsProps {
  title?: string;
  highlight?: string;
  post: BlogPost;
}

export default function FeaturedInsights({
  title = 'Featured',
  highlight = 'Insights',
  post,
}: FeaturedInsightsProps) {
  const headingId = 'featured-insights-heading';

  return (
    <section className={styles.section} aria-labelledby={headingId}>
      <SectionGlow />

      <ContentWrapper className={styles.content}>
        <SectionHeader id={headingId} title={title} highlight={highlight} />

        <article className={styles.card}>
          <span className={shared.pill}>{post.category}</span>
          <h3 className={styles.title}>{post.title}</h3>
          <p className={styles.summary}>{post.description}</p>
          <p className={shared.meta}>
            <time dateTime={post.dateTime}>{post.date}</time> · {post.readTime}
          </p>
          <div className={styles.action}>
            <Button href={post.href} variant="heroPrimary" size="content">
              Read Article
            </Button>
          </div>
        </article>
      </ContentWrapper>
    </section>
  );
}

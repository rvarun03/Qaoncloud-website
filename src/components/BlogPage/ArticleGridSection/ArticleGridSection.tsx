import Button from '@/components/Common/Button/Button';
import { ContentWrapper } from '@/components/Common/ContentWrapper/ContentWrapper';
import SectionHeader from '@/components/Common/SectionHeader/SectionHeader';
import SectionGlow from '@/components/Clients/shared/SectionGlow';
import BlogCard from '../BlogCard/BlogCard';
import type { BlogPost } from '../types';
import styles from './ArticleGridSection.module.css';

interface ArticleGridSectionProps {
  /** Anchor id (e.g. so the hero CTA can scroll here). Also used for the heading id. */
  id: string;
  title: string;
  highlight?: string;
  trailingText?: string;
  description?: string;
  posts: BlogPost[];
  /** How many cards to show. Defaults to all. */
  limit?: number;
  viewAllHref?: string;
  viewAllLabel?: string;
}

/** A section with a grid of BlogCards: Latest Articles, Most Read Articles, Related Articles. */
export default function ArticleGridSection({
  id,
  title,
  highlight,
  trailingText,
  description,
  posts,
  limit,
  viewAllHref,
  viewAllLabel = 'View All Articles',
}: ArticleGridSectionProps) {
  const headingId = `${id}-heading`;
  const items = limit ? posts.slice(0, limit) : posts;

  if (items.length === 0) return null;

  return (
    <section id={id} className={styles.section} aria-labelledby={headingId}>
      <SectionGlow />

      <ContentWrapper className={styles.content}>
        <SectionHeader
          id={headingId}
          title={title}
          highlight={highlight}
          trailingText={trailingText}
          description={description}
        />

        <ul className={styles.grid}>
          {items.map((post) => (
            <li key={post.href} className={styles.item}>
              <BlogCard post={post} />
            </li>
          ))}
        </ul>

        {viewAllHref && (
          <div className={styles.viewAll}>
            <Button href={viewAllHref} variant="secondary" size="content">
              {viewAllLabel}
            </Button>
          </div>
        )}
      </ContentWrapper>
    </section>
  );
}

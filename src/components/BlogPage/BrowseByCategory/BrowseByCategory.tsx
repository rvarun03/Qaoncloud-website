import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ContentWrapper } from '@/components/Common/ContentWrapper/ContentWrapper';
import SectionHeader from '@/components/Common/SectionHeader/SectionHeader';
import SectionGlow from '@/components/Clients/shared/SectionGlow';
import shared from '../shared/BlogShared.module.css';
import styles from './BrowseByCategory.module.css';

export interface BlogCategory {
  name: string;
  /** Link to the category archive page */
  href: string;
}

interface BrowseByCategoryProps {
  title?: string;
  highlight?: string;
  description?: string;
  categories: BlogCategory[];
}

export default function BrowseByCategory({
  title = 'Explore Topics That',
  highlight = 'Matter to Your Team',
  description = 'Find articles based on your interests and software testing requirements.',
  categories,
}: BrowseByCategoryProps) {
  const headingId = 'browse-by-category-heading';

  if (categories.length === 0) return null;

  return (
    <section className={styles.section} aria-labelledby={headingId}>
      <SectionGlow />

      <ContentWrapper className={styles.content}>
        <SectionHeader id={headingId} title={title} highlight={highlight} description={description} />

        <ul className={styles.grid}>
          {categories.map((category) => (
            <li key={category.href} className={styles.item}>
              <Link href={category.href} className={`${shared.stepsCard} ${styles.tile}`}>
                <span className={styles.name}>{category.name}</span>
                <ArrowUpRight className={styles.icon} size={18} strokeWidth={2} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </ContentWrapper>
    </section>
  );
}

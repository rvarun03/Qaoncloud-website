import Link from 'next/link';
import clientsShared from '@/components/Clients/shared/ClientsShared.module.css';
import shared from '../shared/BlogShared.module.css';
import type { BlogPost } from '../types';
import styles from './BlogCard.module.css';

interface BlogCardProps {
  post: BlogPost;
  /** Heading level for the title, so the card fits the page outline. Defaults to h3. */
  headingLevel?: 'h3' | 'h4';
}

/** The one article card used on the blog: Latest, Most Read and Related. */
export default function BlogCard({ post, headingLevel = 'h3' }: BlogCardProps) {
  const Heading = headingLevel;

  return (
    <article className={styles.card}>
      {/* Blue top strip with the category */}
      <div className={styles.strip}>
        <span className={styles.category}>{post.category}</span>
      </div>

      <div className={styles.body}>
        <Heading className={styles.title}>
          <Link href={post.href} className={styles.titleLink}>
            {post.title}
          </Link>
        </Heading>
        <p className={styles.description}>{post.description}</p>
        <p className={shared.meta}>
          <time dateTime={post.dateTime}>{post.date}</time> · {post.readTime}
        </p>
        <Link href={post.href} className={styles.readMore}>
          Read More<span className={clientsShared.srOnly}>: {post.title}</span>{' '}
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}

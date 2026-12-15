import { Fragment } from 'react';
import SectionHeader from '@/components/Common/SectionHeader/SectionHeader';
import { ContentWrapper } from '@/components/Common/ContentWrapper/ContentWrapper';
import SectionDivider from '@/components/Common/SectionDivider/SectionDivider';
import SectionGlow from '../shared/SectionGlow';
import shared from '../shared/ClientsShared.module.css';
import styles from './ThirdPartyReviews.module.css';

export interface ReviewPlatform {
  platform: string;
  /** Must match what the platform currently shows. null = not set yet. */
  rating: number | null;
  reviewCount: number | null;
  /** Live profile URL. Empty = no verified profile: the column is hidden in production. */
  url: string;
}

interface ThirdPartyReviewsProps {
  title?: string;
  highlight?: string;
  description?: string;
  platforms: ReviewPlatform[];
}

// Content rule: only platforms with a verified profile are shown. In development,
// unconfigured platforms still render (with placeholders) so the layout can be reviewed.
const SHOW_UNCONFIGURED = process.env.NODE_ENV !== 'production';

/** Five stars, filled to the rating rounded to the nearest half. Decorative. */
function Stars({ rating }: { rating: number | null }) {
  const rounded = rating === null ? 5 : Math.round(Math.min(Math.max(rating, 0), 5) * 2) / 2;
  return (
    <span className={styles.stars} aria-hidden="true">
      <span className={styles.starsBase}>★★★★★</span>
      <span className={styles.starsFill} style={{ width: `${(rounded / 5) * 100}%` }}>
        ★★★★★
      </span>
    </span>
  );
}

export default function ThirdPartyReviews({
  title = 'Reviews on',
  highlight = 'third-party platforms',
  description = 'Independent platforms verify reviewers, so these reviews carry weight with buyers comparing providers.',
  platforms,
}: ThirdPartyReviewsProps) {
  const headingId = 'third-party-reviews-heading';
  const visible = platforms.filter((p) => p.url.trim() !== '' || SHOW_UNCONFIGURED);

  // Hide the whole section (and its divider) when no platform is configured.
  if (visible.length === 0) return null;

  return (
    <>
      <section className={styles.section} aria-labelledby={headingId}>
        <SectionGlow />
        <ContentWrapper className={styles.content}>
          <SectionHeader id={headingId} title={title} highlight={highlight} description={description} />

          <div className={styles.band}>
            {visible.map((p, i) => {
              const ratingText = p.rating === null ? '[Rating]' : p.rating.toFixed(1);
              const countText =
                p.reviewCount === null
                  ? '[Review count] reviews'
                  : `${p.reviewCount} ${p.reviewCount === 1 ? 'review' : 'reviews'}`;
              const hasFigures = p.rating !== null && p.reviewCount !== null;

              return (
                <Fragment key={p.platform}>
                  {i > 0 && <div className={styles.divider} aria-hidden="true" />}
                  <div className={styles.column}>
                    <h3 className={styles.platform}>{p.platform}</h3>

                    <div className={styles.rating} aria-hidden={hasFigures || undefined}>
                      <Stars rating={p.rating} />
                      <span>{ratingText}</span>
                    </div>
                    <div className={styles.count} aria-hidden={hasFigures || undefined}>
                      {countText}
                    </div>
                    {hasFigures && (
                      <span className={shared.srOnly}>
                        Rated {ratingText} out of 5 from {countText}
                      </span>
                    )}

                    {p.url.trim() ? (
                      <a
                        className={styles.link}
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Read QAonCloud reviews on ${p.platform} (opens in a new tab)`}
                      >
                        Read Reviews <span aria-hidden="true">→</span>
                      </a>
                    ) : (
                      // Dev-only preview of an unconfigured platform: no dead link.
                      <span className={styles.link}>Read Reviews →</span>
                    )}
                  </div>
                </Fragment>
              );
            })}
          </div>
        </ContentWrapper>
      </section>
      <SectionDivider />
    </>
  );
}

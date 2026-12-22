import Link from 'next/link';
import { CircleCheck } from 'lucide-react';
import theme from '@/components/About-Us/AboutTheme.module.css';
import surfaces from '@/components/About-Us/AboutSurfaces.module.css';
import { commitments } from './content/engagement_models';
import styles from './CommitmentsBlock.module.css';

/**
 * Closing part of "What stays the same, whichever model you choose":
 * no heading, divider or glow, so it reads as part of the section above.
 */
export default function CommitmentsBlock() {
  const { title, items, servicesLine } = commitments;
  const visibleItems = items.filter((item) => item.confirmed);

  return (
    <div className={`${styles.block} ${theme.theme}`}>
      <div className={styles.inner}>
        {visibleItems.length > 0 && (
          <div className={`${surfaces.header} ${styles.card}`}>
            <h3 className={styles.title}>{title}</h3>
            <ul className={styles.list}>
              {visibleItems.map((item) => (
                <li key={item.text} className={styles.item}>
                  <CircleCheck className={styles.icon} aria-hidden="true" />
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <p className={styles.services}>
          {servicesLine.map((part) =>
            part.href ? (
              <Link
                key={part.text}
                href={part.href}
                className={`${styles.serviceLink} ${styles.focusable}`}
              >
                {part.text}
              </Link>
            ) : (
              <span key={part.text}>{part.text}</span>
            )
          )}
        </p>
      </div>
    </div>
  );
}
